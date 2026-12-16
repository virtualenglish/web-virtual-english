(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEY = 've-ejercicios';
  function leer() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function guardar(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* sin almacenamiento */ } }
  function quitaTildes(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }

  /* ---------- Ficha ---------- */
  function norm(s) {
    return s.toLowerCase().replace(/[‘’´`]/g, "'").replace(/\s+/g, ' ').replace(/\s*'\s*/g, "'").replace(/[.,!?;:]+$/, '').trim();
  }
  function elegido(u) { return $('input:checked', u); }
  function valor(u) {
    if (u.classList.contains('choice')) { var c = elegido(u); return c ? c.value : ''; }
    return u.value.trim();
  }
  function validas(u) { return u.dataset.a.split('|'); }
  function acierta(u) {
    var v = norm(valor(u)), ini = (u.dataset.ini || '').toLowerCase();
    if (!v) return false;
    return validas(u).some(function (a) {
      a = norm(a);
      return v === a || (ini && ini + v === a);
    });
  }
  function solucion(u) {
    if (u.classList.contains('choice')) return $('input[value="' + u.dataset.a + '"]', u).parentNode.textContent.trim();
    return validas(u)[0];
  }
  function limpia(u) {
    u.classList.remove('ok', 'ko');
    u.removeAttribute('aria-invalid');
    if (u.classList.contains('choice')) $$('label', u).forEach(function (l) { l.classList.remove('ok', 'ko'); });
    else { var m = u.parentNode.querySelector('.marca'); if (m) m.remove(); var s = u.parentNode.querySelector('.sol'); if (s) s.remove(); }
  }
  function pinta(u, bien) {
    limpia(u);
    var c = bien ? 'ok' : 'ko';
    if (u.classList.contains('choice')) {
      var i = elegido(u); if (i) i.parentNode.classList.add(c);
    } else {
      u.classList.add(c);
      if (!bien) u.setAttribute('aria-invalid', 'true');
      var m = document.createElement('span');
      m.className = 'marca ' + c; m.textContent = bien ? '✓' : '✗';
      u.parentNode.appendChild(m);
    }
  }

  function ficha(f) {
    var acts = $$('.act', f), notas = acts.map(function () { return null; });

    acts.forEach(function (act, n) {
      var us = $$('[data-a]', act), bC = $('.comprobar', act), bV = $('.ver', act), res = $('.res', act);
      var avisado = false, resuelta = false;

      function explica(todo) {
        $$('.why, .whys li', act).forEach(function (w) {
          var mias = us.filter(function (u) { return u.dataset.w === w.id; });
          w.hidden = !(todo || mias.every(acierta));
        });
        var lista = $('.whys', act);
        if (lista) lista.hidden = !$$('li', lista).some(function (l) { return !l.hidden; });
      }

      bC.addEventListener('click', function () {
        var vacias = us.filter(function (u) { return !valor(u); }).length;
        if (vacias && !avisado) {
          avisado = true;
          res.textContent = (vacias === 1 ? 'Te falta 1 respuesta.' : 'Te faltan ' + vacias + ' respuestas.') + ' Pulsa otra vez para comprobar igualmente.';
          return;
        }
        var ok = us.filter(function (u) { var b = acierta(u); pinta(u, b); return b; }).length;
        explica(false);
        if (notas[n] === null) notas[n] = ok;
        resuelta = ok === us.length;
        res.textContent = ok + ' de ' + us.length + (resuelta ? '. ¡Perfecto!' : '. Corrige lo marcado en rojo o mira las soluciones.');
        bV.hidden = resuelta;
        termina();
      });

      bV.addEventListener('click', function () {
        us.forEach(function (u) {
          if (acierta(u)) return;
          pinta(u, false);
          if (u.classList.contains('choice')) $('input[value="' + u.dataset.a + '"]', u).parentNode.classList.add('ok');
          else {
            var s = document.createElement('span'); s.className = 'sol'; s.textContent = solucion(u);
            u.parentNode.appendChild(s);
          }
        });
        explica(true);
        us.forEach(function (u) { (u.classList.contains('choice') ? $$('input', u) : [u]).forEach(function (e) { e.disabled = true; }); });
        bV.hidden = true; bC.hidden = true;
        res.textContent = 'Soluciones a la vista.';
      });

      act.addEventListener('input', function (e) {
        var u = e.target.closest('[data-a]'); if (u) limpia(u);
      });
      act.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.matches('input.gap')) {
          e.preventDefault();
          var g = $$('.gap', act), i = g.indexOf(e.target);
          (g[i + 1] || bC).focus();
        }
      });
    });

    function termina() {
      if (notas.some(function (x) { return x === null; }) || !$('#final').hidden) return;
      var total = $$('[data-a]', f).length;
      var pct = Math.round(100 * notas.reduce(function (a, b) { return a + b; }, 0) / total);
      $('#nota').textContent = pct + ' %';
      $('#nota-msg').textContent = pct >= 85 ? '¡Tema dominado! Prueba con otra ficha.' : pct >= 60 ? 'Vas bien. Repasa los fallos y repítela en unos días.' : 'Este tema necesita un repaso. Lee otra vez el recuadro del principio y vuelve a intentarlo.';
      $('#final').hidden = false;
      var o = leer(); o[f.dataset.slug] = Math.max(pct, o[f.dataset.slug] || 0); guardar(o);
    }
    $('#repetir').addEventListener('click', function () { location.hash = ''; scrollTo(0, 0); location.reload(); });

    /* Impresión */
    var sol = $('#soluciones'), h = document.createElement('h2'); h.textContent = 'Soluciones'; sol.appendChild(h);
    acts.forEach(function (act) {
      var p = document.createElement('p'), b = document.createElement('b');
      b.textContent = $('h2', act).textContent + ': ';
      p.appendChild(b);
      var n = 0;
      var partes = $$('.it', act).length
        ? $$('.it', act).map(function (it) { n++; return n + ') ' + $$('[data-a]', it).map(solucion).join(' / '); })
        : $$('[data-a]', act).map(function (u) { n++; return n + ') ' + solucion(u); });
      p.appendChild(document.createTextNode(partes.join('   ')));
      sol.appendChild(p);
    });
    $('#imprimir').addEventListener('click', function () { document.body.classList.remove('con-sol'); print(); });
    $('#imprimir-sol').addEventListener('click', function () { document.body.classList.add('con-sol'); print(); });
  }

  /* ---------- Índice ---------- */
  function indice() {
    var sel = { nivel: '', destreza: '', examen: '' }, q = $('#buscar'), tarjetas = $$('#lista .tc');
    function aplica() {
      var palabras = quitaTildes(q.value).split(/\s+/).filter(Boolean), n = 0;
      tarjetas.forEach(function (t) {
        var txt = quitaTildes(t.dataset.buscar);
        var ok = palabras.every(function (p) { return txt.indexOf(p) >= 0; }) &&
          Object.keys(sel).every(function (k) { return !sel[k] || t.dataset[k].split('|').indexOf(sel[k]) >= 0; });
        t.hidden = !ok; if (ok) n++;
      });
      $('#cuenta').textContent = n === 1 ? '1 ficha' : n + ' fichas';
      $('#vacio').hidden = n > 0;
    }
    function marca() {
      $$('[data-grupo]').forEach(function (g) {
        $$('button', g).forEach(function (b) {
          var on = b.dataset.v === sel[g.dataset.grupo];
          b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
        });
      });
    }
    $$('[data-grupo]').forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        sel[g.dataset.grupo] = b.dataset.v; marca(); aplica();
      });
    });
    q.addEventListener('input', aplica);
    $('#limpiar').addEventListener('click', function () { sel = { nivel: '', destreza: '', examen: '' }; q.value = ''; marca(); aplica(); q.focus(); });
    marca(); aplica();
  }

  var notas = leer();
  $$('.tc[data-slug]').forEach(function (t) {
    if (notas[t.dataset.slug] !== undefined) $('.pie', t).textContent = 'Tu mejor nota: ' + notas[t.dataset.slug] + ' %';
  });
  if ($('#ficha')) ficha($('#ficha'));
  if ($('#indice')) indice();
})();
