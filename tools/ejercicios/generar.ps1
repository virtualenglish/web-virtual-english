# Builds /ejercicios/ from fichas/*.json. Keep this file ASCII-only (PowerShell 5.1).
#   .\generar.ps1          pilot: opens from disk, noindex
#   .\generar.ps1 -Final   production: root-relative links, indexable
#   .\generar.ps1 -Comprobar -Nivel A1   validates one level, writes nothing
#   .\generar.ps1 -Paquete   writes paquete/ for the real site's tools/build.py
param([switch]$Final, [switch]$Comprobar, [switch]$Paquete, [string]$Nivel = '')
$ErrorActionPreference = 'Stop'
$utf8 = New-Object Text.UTF8Encoding $false
function Read-Text($p) { [IO.File]::ReadAllText((Join-Path $PSScriptRoot $p), $utf8) }
function Write-Text($p, $t) {
  $full = Join-Path $PSScriptRoot $p
  [void][IO.Directory]::CreateDirectory((Split-Path $full))
  [IO.File]::WriteAllText($full, $t, $utf8)
}
function ConvertTo-Attr($s) { ([string]$s).Replace('&', '&amp;').Replace('"', '&quot;').Replace('<', '&lt;') }
function Expand-Template($t, $vars) { foreach ($k in $vars.Keys) { $t = $t.Replace("{{$k}}", [string]$vars[$k]) }; $t }

$site = 'https://virtual-english.com/'; $index = 'index.html'
$robots = '<meta name="robots" content="noindex">'
$menujs = '<script>document.getElementById("burger").onclick=function(){var o=document.getElementById("menu").classList.toggle("open");this.setAttribute("aria-expanded",o)}</script>'
if ($Final) { $site = '/'; $index = ''; $robots = ''; $menujs = '<script src="/assets/site.js" defer></script>' }

$inicio = ''; $atras = '../'
if ($Paquete) { $site = '@/'; $index = ''; $inicio = '@/ejercicios/'; $atras = '@/ejercicios/' }
$paginas = @(); $estilo = '<link rel="stylesheet" href="@/assets/ejercicios.css">'
$base = Read-Text 'plantillas/base.html'
$tFicha = Read-Text 'plantillas/ficha.html'
$tIndice = Read-Text 'plantillas/indice.html'
$fichas = @(Get-ChildItem (Join-Path $PSScriptRoot 'fichas') -Filter "$Nivel*.json" | Sort-Object Name | ForEach-Object {
    $file = $_.Name; try { $o = [IO.File]::ReadAllText($_.FullName, $utf8) | ConvertFrom-Json } catch { throw "${file}: JSON no valido: $_" }
    if (-not $o.slug) { throw "Sin slug: $($_.Name)" }
    $o
  })

# Gap syntax: [[answer|alternative]]  or, with its own options, [[answer::opt1/opt2/opt3]]
$script:gapN = 0
function Format-Gaps($text, $act, $whyId, [bool]$numbered, $aria) {
  $rx = [regex]'\[\[(.+?)\]\]'
  $out = ''; $pos = 0
  foreach ($m in $rx.Matches($text)) {
    $out += $text.Substring($pos, $m.Index - $pos); $pos = $m.Index + $m.Length
    $script:gapN++; $k = $script:gapN
    $body = $m.Groups[1].Value; $opts = @($act.banco | Where-Object { $_ })
    if ($body.Contains('::')) { $parts = $body -split '::'; $body = $parts[0]; $opts = @($parts[1] -split '/') }
    $first = ($body -split '\|')[0]
    $w = if ($numbered) { "$whyId-$k" } else { $whyId }
    $label = "$aria, hueco $k"
    $g = '<span class="g">'
    if ($numbered) { $g += "<sup>$k</sup>" }
    if ($opts.Count -gt 0) {
      if ($opts -cnotcontains $first) { throw "La respuesta '$first' no esta entre las opciones" }
      $g += "<select autocomplete=""off"" class=""gap"" data-a=""$(ConvertTo-Attr $body)"" data-w=""$w"" aria-label=""$label""><option value=""""></option>"
      foreach ($o in $opts) { $g += "<option>$o</option>" }
      $g += '</select>'
    } else {
      $ini = ''
      if ($act.inicial) { $ini = $first.Substring(0, 1); $g += "<span class=""ini"">$ini</span>" }
      $size = [Math]::Max(8, $first.Length + 3)
      $g += "<input type=""text"" class=""gap"" size=""$size"" data-a=""$(ConvertTo-Attr $body)"" data-ini=""$ini"" data-w=""$w"" aria-label=""$label"" autocomplete=""off"" autocapitalize=""off"" autocorrect=""off"" spellcheck=""false"">"
    }
    $out += $g + '</span>'
  }
  $out + $text.Substring($pos)
}

function Format-Activity($act, $n) {
  $id = "a$n"
  $h = "<section class=""card act"" id=""$id""><h2>$n. $($act.titulo)</h2><p class=""instr"">$($act.instr)</p>"
  if ($act.banco -and $act.tipo -ne 'parejas') { $h += '<ul class="banco">' + (($act.banco | ForEach-Object { "<li lang=""en"">$_</li>" }) -join '') + '</ul>' }
  if ($act.tipo -eq 'texto') {
    $script:gapN = 0
    foreach ($p in $act.texto) { $h += "<p class=""passage"" lang=""en"">" + (Format-Gaps $p $act "$id-w" $true "Actividad $n") + '</p>' }
    if ($script:gapN -ne @($act.porque).Count) { throw "Actividad $n ($($act.titulo)): $($script:gapN) huecos y $(@($act.porque).Count) explicaciones" }
    $h += '<ol class="whys" hidden>'; $k = 0
    foreach ($w in $act.porque) { $k++; $h += "<li id=""$id-w-$k"" value=""$k"" hidden>$w</li>" }
    $h += '</ol>'
  } else {
    if ($act.tipo -eq 'parejas') {
      $letters = 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'; $k = 0
      $h += '<ul class="emp">'
      foreach ($o in $act.opciones) { $h += "<li><b>$($letters[$k])</b>$o</li>"; $k++ }
      $h += '</ul>'
      $act | Add-Member -Force banco @($letters[0..($k - 1)])
    }
    $h += '<ol class="items">'; $i = 0
    foreach ($it in $act.items) {
      $i++; $wid = "$id-w$i"; $script:gapN = 0
      $h += '<li class="it">'
      if ($act.tipo -eq 'opcion') {
        if ($it.a -ge @($it.o).Count) { throw "Indice fuera de rango: $($it.p)" }
        $q = $it.p.Replace('___', '<span class="hueco" role="img" aria-label="hueco"></span>')
        $h += "<p class=""it-p q-choice"" id=""$id-q$i"">$q</p><div class=""choice"" role=""radiogroup"" aria-labelledby=""$id-q$i"" data-a=""$($it.a)"" data-w=""$wid"">"
        $k = 0
        foreach ($o in $it.o) { $h += "<label><input type=""radio"" autocomplete=""off"" name=""$id-$i"" value=""$k""><span>$o</span></label>"; $k++ }
        $h += '</div>'
      } else {
        $orig = ''; if ($it.orig) { $orig = "<span class=""orig"" lang=""en"">$($it.orig)</span>" }
        $h += "<div class=""it-p"" lang=""en"">$orig" + (Format-Gaps $it.p $act $wid $false "Actividad $n, frase $i") + '</div>'
        if ($script:gapN -eq 0) { throw "Frase sin hueco: $($it.p)" }
      }
      if (-not $it.w) { throw "Sin explicacion: $($it.p)" }
      $h += "<p class=""why"" id=""$wid"" hidden>$($it.w)</p></li>"
    }
    $h += '</ol>'
  }
  $h + '<div class="row acciones"><button type="button" class="btn m sm comprobar">Comprobar</button><button type="button" class="btn o sm ver" hidden>Ver soluciones</button><span class="res" role="status"></span></div></section>'
}

function Format-Card($f, $here) {
  $buscar = ConvertTo-Attr "$($f.h1) $($f.gancho) $($f.nivel) $($f.destreza) $($f.claves)"
  "<a class=""tc"" href=""$here$($f.slug)/$index"" data-slug=""$($f.slug)"" data-nivel=""$($f.nivel)"" data-destreza=""$($f.destreza)"" data-examen=""$(@($f.examenes) -join '|')"" data-buscar=""$buscar""><span class=""lv"">$($f.nivel)</span><b>$($f.h1)</b><span class=""hook"">$($f.gancho)</span><span class=""pie"">$($f.destreza)</span></a>"
}
# Next sheets of the same level, wrapping round, so every sheet gets linked
function Get-Related($f) {
  $same = @($fichas | Where-Object { $_.nivel -eq $f.nivel }); $i = [array]::IndexOf(@($same.slug), $f.slug)
  for ($k = 1; $k -le [Math]::Min(4, $same.Count - 1); $k++) { $same[($i + $k) % $same.Count] }
}
function Format-Filter($values, $all) {
  "<button type=""button"" data-v="""">$all</button>" + (($values | ForEach-Object { "<button type=""button"" data-v=""$_"">$_</button>" }) -join '')
}

$dup = $fichas | Group-Object slug | Where-Object Count -gt 1
if ($dup) { throw "Slug repetido: $($dup.Name)" }
foreach ($f in $fichas) {
  foreach ($k in "nivel", "destreza", "h1", "gancho", "titulo", "desc", "claves", "intro") { if (-not $f.$k) { throw "$($f.slug): falta $k" } }
  if (@($f.reglas).Count -ne 4) { throw "$($f.slug): deben ser 4 reglas" }
  $n = 0; $acts = ''
  foreach ($a in $f.actividades) { $n++; try { $acts += Format-Activity $a $n } catch { throw "$($f.slug): $_" } }
  if ($Comprobar) { "$($f.slug): ok, $n actividades, $(([regex]::Matches($acts, 'data-a=')).Count) respuestas, titulo $($f.titulo.Length), desc $($f.desc.Length)"; continue }
  $truco = ''; if ($f.truco) { $truco = "<a class=""btn o"" href=""$($site)trucos/$($f.truco)/"">Ver el truco en v&iacute;deo</a>" }
  $main = Expand-Template $tFicha @{
    slug = $f.slug; h1 = $f.h1; nivel = $f.nivel; nivelmin = $f.nivel.ToLower(); destreza = $f.destreza; intro = $f.intro
    reglas = (($f.reglas | ForEach-Object { "<div><b>$($_.t)</b>$($_.d)</div>" }) -join ''); actividades = $acts; truco = $truco
    mas = ((Get-Related $f | ForEach-Object { Format-Card $_ $atras }) -join '')
  }
  if ($Paquete) {
    $body = $estilo + (Expand-Template $main @{ site = $site; here = $atras; index = '' })
    if ($body -match '\{\{|\[\[') { throw "$($f.slug): marcador sin sustituir" }
    $paginas += [pscustomobject]@{ path = "ejercicios/$($f.slug)/"; title = "$($f.titulo) | Virtual English"; desc = $f.desc; body = $body }
    continue
  }
  $page = Expand-Template ($base.Replace('{{main}}', $main)) @{
    title = "$($f.titulo) | Virtual English"; desc = ConvertTo-Attr $f.desc; canonical = "https://virtual-english.com/ejercicios/$($f.slug)/"
    site = $site; here = '../'; index = $index; robots = $robots; menujs = $menujs
  }
  if ($page -match '\{\{|\[\[') { throw "$($f.slug): marcador sin sustituir" }
  Write-Text "ejercicios/$($f.slug)/index.html" $page
}
if ($Comprobar) { return }
$main = Expand-Template $tIndice @{
  fnivel = Format-Filter ($fichas.nivel | Sort-Object -Unique) 'Todos'
  fdestreza = Format-Filter ($fichas.destreza | Sort-Object -Unique) 'Todas'
  fexamen = Format-Filter ($fichas | ForEach-Object { $_.examenes } | Sort-Object -Unique) 'Todos'
  tarjetas = (($fichas | ForEach-Object { Format-Card $_ $inicio }) -join '')
}
if ($Paquete) {
  $body = $estilo + (Expand-Template $main @{ site = $site; here = $inicio; index = '' })
  $title = [Net.WebUtility]::HtmlDecode('Ejercicios de ingl&eacute;s online con soluciones | Virtual English')
  $desc = [Net.WebUtility]::HtmlDecode('Ejercicios de ingl&eacute;s gratis por nivel, destreza y examen, con correcci&oacute;n al instante y explicaciones en espa&ntilde;ol.')
  $paginas = @([pscustomobject]@{ path = 'ejercicios/'; title = $title; desc = $desc; body = $body }) + $paginas
  Write-Text 'paquete/tools/ejercicios_paginas.json' (ConvertTo-Json $paginas -Depth 4)
  Write-Text 'paquete/assets/ejercicios.css' (Read-Text 'ejercicios/recursos/ejercicios.css')
  Write-Text 'paquete/assets/ejercicios.js' (Read-Text 'ejercicios/recursos/ejercicios.js')
  "$($paginas.Count) paginas en el paquete"; return
}
$page = Expand-Template ($base.Replace('{{main}}', $main)) @{
  title = 'Ejercicios de ingl&eacute;s online con soluciones | Virtual English'
  desc = 'Ejercicios de ingl&eacute;s gratis por nivel, destreza y examen, con correcci&oacute;n al instante y explicaciones en espa&ntilde;ol.'
  canonical = 'https://virtual-english.com/ejercicios/'; site = $site; here = ''; index = $index; robots = $robots; menujs = $menujs
}
Write-Text 'ejercicios/index.html' $page
"$($fichas.Count) fichas generadas"
