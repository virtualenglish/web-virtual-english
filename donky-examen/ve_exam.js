/* Virtual English · Examen oral completo con Donky examinador.
   Se activa en las páginas con <div class="ve-spk" data-exam="APTIS|APTISADV|B2F|C1A|C2P">.
   Guiones y audios: VE_EXAM_BASE + 'guiones.json' y VE_EXAM_BASE + 'audio/<clave>.mp3'. */
(function () {
  if (window.VE_EXAM_ON) return; window.VE_EXAM_ON = 1;
  var box = document.querySelector('.ve-spk[data-exam]'); if (!box) return;
  var EXAM = box.getAttribute('data-exam'); if (!/^(APTIS|APTISADV|B2F|C1A|C2P)$/.test(EXAM)) return;
  var m = location.search.match(/[?&]id=(\d+)/); var CM = m ? m[1] : ''; if (!CM) return;
  var BASE = window.VE_EXAM_BASE || ''; var EXEC = 'https:' + '//script.google.com/macros/s/AKfycby02m4N5jJB_QEc3fAs4fCxLX4rJZVsmS-3-ocwys5iR7aSThcFFU106uHTytcuuRhIIg/exec';
  var CAM = /^(B2F|C1A|C2P)$/.test(EXAM); var SP = window.VE_EXAM_SPEED || 1;
  var NAMES = { APTIS: 'Aptis General', APTISADV: 'Aptis Advanced', B2F: 'Cambridge B2 First', C1A: 'Cambridge C1 Advanced', C2P: 'Cambridge C2 Proficiency' };
  var mc = document.body.className.match(/course-(\d+)/); var CID = mc ? mc[1] : '';
  var u = document.querySelector('[data-userid]'); var UID = u ? u.getAttribute('data-userid') : ''; var NAME = '';
  var DONKY = (document.querySelector('.ve-dk-hdr img, #ve-dk-fab img, img[src^="data:image/png"][alt*="Donky"]') || {}).src || (BASE + 'donky.png');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- estilos ---------- */
  var css = '.vx{font-family:"League Spartan",system-ui,sans-serif;color:#1b263b}' +
    '.vx-card{display:flex;gap:16px;align-items:center;background:#1b263b;color:#fff;border-radius:18px;padding:16px 18px;margin:0 auto 16px;max-width:860px;flex-wrap:wrap}' +
    '.vx-card img{width:86px;height:86px;border-radius:50%;background:#b4d4b9;object-fit:contain}.vx-card h3{margin:0 0 4px;font-size:21px;color:#fff}.vx-card p{margin:0;color:#d9e6dc;font-size:15px}' +
    '.vx-b{font:inherit;font-weight:700;border:0;border-radius:12px;padding:11px 18px;min-height:44px;cursor:pointer;background:#b4d4b9;color:#1b263b}.vx-b.d{background:#1b263b;color:#fff}.vx-b.g{background:#e6ebf1;color:#1b263b}.vx-b:disabled{opacity:.45;cursor:default}' +
    '#vx-ov{position:fixed;inset:0;z-index:100000;background:#1b263b;overflow:auto;display:flex;justify-content:center;align-items:flex-start;padding:18px 10px}' +
    '.vx-sh{background:#fff;border-radius:22px;max-width:900px;width:100%;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.35)}' +
    '.vx-top{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#b4d4b9;padding:10px 16px;font-weight:700;flex-wrap:wrap}' +
    '.vx-pts{display:flex;gap:6px}.vx-pts i{font-style:normal;min-width:30px;height:30px;border-radius:15px;display:grid;place-items:center;background:#fff;font-size:14px;padding:0 6px}.vx-pts i.on{background:#1b263b;color:#fff}.vx-pts i.ok{background:#3f8f55;color:#fff}' +
    '.vx-pr{height:8px;background:#e6ebf1}.vx-pr b{display:block;height:100%;width:0;background:#1b263b;transition:width .3s}' +
    '.vx-st{display:grid;grid-template-columns:130px minmax(0,1fr);gap:18px;padding:18px 20px;align-items:start}@media(max-width:560px){.vx-st{grid-template-columns:minmax(0,1fr)}.vx-av{margin:0 auto}}' +
    '.vx-av{width:130px;height:130px;border-radius:50%;background:#eef5ef;position:relative}.vx-av img{width:100%;height:100%;object-fit:contain;border-radius:50%}' +
    '.vx-av.t::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:5px solid #b4d4b9;animation:vxp 1s infinite}@keyframes vxp{50%{inset:-13px;opacity:.3}}' +
    '.vx-who{font-weight:800;font-size:14px;color:#4a5a70}.vx-say{font-size:19px;font-weight:600;line-height:1.35;margin:4px 0 8px;white-space:pre-line}' +
    '.vx-clk{font-size:44px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1}' +
    '.vx-tag{display:inline-flex;align-items:center;gap:8px;font-weight:700;border-radius:99px;padding:4px 12px;background:#eef5ef;font-size:15px}' +
    '.vx-tag.r{background:#fde4e2;color:#a52a2a}.vx-tag.r::before{content:"";width:11px;height:11px;border-radius:50%;background:#d6453d;animation:vxb 1s infinite}@keyframes vxb{50%{opacity:.2}}' +
    '.vx-meter{height:10px;border-radius:5px;background:#e6ebf1;overflow:hidden;margin:8px 0;max-width:320px}.vx-meter b{display:block;height:100%;width:0;background:#3f8f55}' +
    '.vx-imgs{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.vx-imgs figure{margin:0;flex:1 1 200px;max-width:100%;position:relative}.vx-imgs img{width:100%;border-radius:10px;display:block}.vx-imgs figcaption{position:absolute;top:6px;left:6px;background:#1b263b;color:#fff;border-radius:8px;padding:1px 8px;font-size:13px;font-weight:700}' +
    '.vx-bul{margin:6px 0;padding-left:20px}.vx-bul li{margin:2px 0;font-weight:600}' +
    '.vx-ctl{display:flex;gap:10px;padding:0 20px 18px;flex-wrap:wrap;align-items:center}.vx-n{font-size:14px;color:#4a5a70}' +
    '.vx-res{padding:18px 20px}.vx-big{font-size:58px;font-weight:800;line-height:1}.vx-sc{background:#1b263b;color:#fff;border-radius:16px;padding:18px;margin-bottom:14px}' +
    '.vx-cr{margin:8px 0}.vx-cr .t{display:flex;justify-content:space-between;font-weight:700}.vx-cr .b{height:11px;background:#e6ebf1;border-radius:6px;overflow:hidden}.vx-cr .b i{display:block;height:100%;background:#b4d4b9}.vx-cr .c{font-size:14px;color:#4a5a70}' +
    '.vx-res details{background:#f7f9fb;border-radius:12px;padding:10px 12px;margin:8px 0}.vx-res summary{cursor:pointer;font-weight:700}.vx-res del{background:#fde2e1;color:#a52a2a}.vx-res ins{background:#dff3e3;color:#1e6b34;text-decoration:none;font-weight:700}' +
    '.vx-dlg{position:fixed;inset:0;background:rgba(0,0,0,.5);display:grid;place-items:center;z-index:100001}.vx-dlg>div{background:#fff;border-radius:16px;padding:18px;max-width:380px;margin:10px}' +
    '@media(prefers-reduced-motion:reduce){.vx *{animation:none!important;transition:none!important}}';
  css += '.vx-pb{margin-top:10px}.vx-pb .vx-b{font-size:15px;padding:9px 16px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- datos de la página (fotos) ---------- */
  var PR = +(box.getAttribute('data-practice') || 1);
  var SPK = (window.VE_SPK_DATA || [])[PR - 1] || [];
  function RF(s) { if (String(s).indexOf('file:') == 0) { var e = document.querySelector('.ve-spk-files img[data-n="' + s.slice(5) + '"]'); return e ? e.getAttribute('src') : ''; } return s; }
  function img(ref) { var p = SPK[ref[0]]; return p && p.imgs && p.imgs[ref[1]] ? RF(p.imgs[ref[1]]) : ''; }

  var G = null;
  /* ---------- tarjeta de entrada ---------- */
  var card = document.createElement('div'); card.className = 'vx';
  card.innerHTML = '<div class="vx-card"><img alt="Donky" src="' + esc(DONKY) + '"><div style="flex:1;min-width:220px"><h3>🎙️ Examen oral completo con Donky examinador</h3>' +
    '<p>El speaking de ' + NAMES[EXAM] + ' de principio a fin, sin pausas, con los tiempos oficiales. Donky te hace las preguntas en voz alta' + (CAM ? ', hace de compañero en las partes en pareja' : '') + ' y al final te da la nota con los criterios del examen.</p>' +
    '<p style="margin-top:6px;font-size:13px">Necesitas micrófono y unos ' + (CAM ? (EXAM == 'B2F' ? '16' : EXAM == 'C1A' ? '17' : '20') : '13') + ' minutos sin interrupciones. Mejor con auriculares.</p></div>' +
    '<button class="vx-b" id="vx-go">▶ Empezar el examen</button></div>';
  box.parentNode.insertBefore(card, box);
  var last = null; try { last = JSON.parse(localStorage.getItem('VEX_LAST_' + CM) || 'null'); } catch (e) { }
  if (last && last.html) { var lb = document.createElement('button'); lb.className = 'vx-b g'; lb.style.margin = '0 0 0 8px'; lb.textContent = 'Ver mi última nota'; card.querySelector('.vx-card').appendChild(lb); lb.onclick = function () { overlay(); OV.querySelector('.vx-sh').innerHTML = last.html + '<div class="vx-ctl"><button class="vx-b d" id="vx-x">Cerrar</button></div>'; OV.querySelector('#vx-x').onclick = closeOv; }; }
  var ONLY = null;
  function loadG() { return G ? Promise.resolve(G) : fetch(BASE + 'guiones.json').then(function (r) { return r.json(); }).then(function (all) { G = all[CM]; if (!G) throw new Error('Este examen aún no tiene guion.'); return G; }); }
  card.querySelector('#vx-go').onclick = function () {
    var b = this; b.disabled = true; b.textContent = 'Cargando…';
    loadG().then(function () { b.disabled = false; b.textContent = '▶ Empezar el examen'; ONLY = null; start(); })
      .catch(function (e) { b.disabled = false; b.textContent = '▶ Empezar el examen'; alertBox('No se ha podido cargar el examen. ' + (e.message || '')); });
  };
  /* ---------- práctica por partes: botón en cada parte del bloque de práctica ---------- */
  function barInfo() { var bar = box.querySelector('#vs-main .bar'); if (!bar) return null; var m = bar.textContent.match(/Part\s*(\d)\s*·\s*([A-Za-z]+)/); return m ? { n: +m[1], w: m[2].toLowerCase(), t: bar.textContent } : null; }
  function partIdx(bi) {
    var key = 'part ' + bi.n + ' · ' + bi.w;
    for (var i = 0; i < G.parts.length; i++) if (G.parts[i].title.toLowerCase().indexOf(key) == 0) return i;
    for (i = 0; i < G.parts.length; i++) if (G.parts[i].n == bi.n) return i;
    return -1;
  }
  function addPartBtn() {
    var go = box.querySelector('#vs-go'); if (!go || go.parentNode.querySelector('.vx-pb')) return;
    var bi = barInfo(); if (!bi) return;
    var pair = /collaborative/i.test(bi.t);
    var w = document.createElement('div'); w.className = 'vx vx-pb';
    w.innerHTML = '<button class="vx-b vx-pbb">🗣️ Hacer esta parte con Donky ' + (pair ? 'de compañero' : 'examinador') + '</button>' +
      '<div class="vx-n" style="margin-top:4px">' + (pair ? 'Como en el examen: Donky te explica la tarea y habla contigo como el otro candidato. Tú le contestas y le preguntas.' : 'Como en el examen: Donky te hace las preguntas en voz alta' + (CAM && bi.w == 'long' && EXAM == 'B2F' && !/SIMULACRO/i.test(document.title) ? ', hace su parte de compañero' : '') + ' y tú contestas por el micrófono.') + '</div>';
    go.insertAdjacentElement('afterend', w);
    w.querySelector('button').onclick = function () {
      var b = this; b.disabled = true; var tx = b.textContent; b.textContent = 'Cargando…';
      loadG().then(function () { b.disabled = false; b.textContent = tx; var i = partIdx(barInfo() || bi); if (i < 0) throw new Error('Esta parte no tiene guion.'); ONLY = i; start(); })
        .catch(function (e) { b.disabled = false; b.textContent = tx; alertBox('No se ha podido cargar. ' + (e.message || '')); });
    };
  }
  try { new MutationObserver(function () { addPartBtn(); }).observe(box, { childList: true, subtree: true }); } catch (e) { }
  setTimeout(addPartBtn, 300); setTimeout(addPartBtn, 1500);

  /* ---------- overlay ---------- */
  var OV = null, S = {};
  function overlay() {
    OV = document.createElement('div'); OV.id = 'vx-ov'; OV.className = 'vx';
    OV.innerHTML = '<div class="vx-sh"></div>'; document.body.appendChild(OV); document.documentElement.style.overflow = 'hidden';
  }
  function closeOv() { if (OV) OV.remove(); OV = null; document.documentElement.style.overflow = ''; }
  function alertBox(msg, btns) {
    return new Promise(function (res) {
      var d = document.createElement('div'); d.className = 'vx-dlg vx';
      d.innerHTML = '<div><p style="margin-top:0">' + esc(msg) + '</p><div style="display:flex;gap:8px;flex-wrap:wrap">' + (btns || ['Vale']).map(function (t, i) { return '<button class="vx-b ' + (i ? 'g' : 'd') + '" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div></div>';
      document.body.appendChild(d); d.querySelectorAll('button').forEach(function (b) { b.onclick = function () { d.remove(); res(+b.getAttribute('data-i')); }; });
    });
  }
  function shell() {
    var parts = G.parts.map(function (p, i) { return '<i data-p="' + i + '">' + (i + 1) + '</i>'; }).join('');
    OV.querySelector('.vx-sh').innerHTML = '<div class="vx-top"><span>' + NAMES[EXAM] + ' · Speaking' + (ONLY != null ? ' · ' + esc(G.parts[ONLY].title.split(' (')[0].split(':')[0]) : '') + '</span><span class="vx-pts">' + parts + '</span></div><div class="vx-pr"><b id="vx-pr"></b></div>' +
      '<div class="vx-st"><div class="vx-av" id="vx-av"><img alt="Donky" src="' + esc(DONKY) + '"></div><div><div class="vx-who" id="vx-who"></div><div class="vx-say" id="vx-say"></div><div id="vx-x"></div>' +
      '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:6px"><div class="vx-clk" id="vx-clk"></div><span class="vx-tag" id="vx-tag"></span></div><div class="vx-meter" id="vx-mt" style="display:none"><b></b></div></div></div>' +
      '<div class="vx-ctl"><button class="vx-b d" id="vx-done" style="display:none">He terminado ⏭</button><label class="vx-n" id="vx-subl"><input type="checkbox" id="vx-sub"> Ver las preguntas escritas</label><span style="flex:1"></span><button class="vx-b g" id="vx-quit">Salir</button></div>';
    var sub = OV.querySelector('#vx-sub'); sub.checked = !CAM; sub.onchange = function () { S.sub = sub.checked; if (S.lastSay) setSay(S.lastSay.who, S.lastSay.txt, S.lastSay.show); };
    S.sub = !CAM;
    OV.querySelector('#vx-quit').onclick = function () { alertBox('¿Salir del examen? Se perderá lo grabado.', ['Seguir con el examen', 'Salir']).then(function (i) { if (i == 1) { abort(); closeOv(); } }); };
    OV.querySelector('#vx-done').onclick = function () { if (S.done) S.done(); };
  }
  function $(id) { return OV ? OV.querySelector('#' + id) : null; }
  function setSay(who, txt, show) { S.lastSay = { who: who, txt: txt, show: show }; $('vx-who').textContent = who; $('vx-say').textContent = (show || S.sub) ? txt : (who.indexOf('Donky') == 0 ? '🔊 Escucha a Donky…' : txt); }
  function setX(html) { $('vx-x').innerHTML = html || ''; }
  function imgsHtml(list) { if (!list || !list.length) return ''; return '<div class="vx-imgs">' + list.map(function (r, i) { var s = img(r); return s ? '<figure><img alt="Foto ' + (i + 1) + '" src="' + esc(s) + '"><figcaption>' + (i + 1) + '</figcaption></figure>' : ''; }).join('') + '</div>'; }
  function bulHtml(b) { return b && b.length ? '<ul class="vx-bul">' + b.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
  function tag(t, rec) { var e = $('vx-tag'); e.className = 'vx-tag' + (rec ? ' r' : ''); e.textContent = t; }
  function partOn(pi) { OV.querySelectorAll('.vx-pts i').forEach(function (e, i) { e.className = i < pi ? 'ok' : i == pi ? 'on' : ''; }); }

  /* ---------- audio de Donky ---------- */
  var AU = new Audio(); AU.preload = 'auto';
  function speak(step) {
    return new Promise(function (res) {
      $('vx-av').classList.add('t'); var done = false, tries = 0;
      function fin() { if (done) return; done = true; $('vx-av').classList.remove('t'); res(); }
      function fail() { // nunca otra voz: reintenta y, si no hay forma, muestra el texto
        if (done) return;
        if (tries++ < 2) return setTimeout(function () { AU.src = BASE + 'audio/' + step.a + '.mp3?r=' + tries; var p = AU.play(); if (p && p.catch) p.catch(fail); }, 1200);
        $('vx-say').textContent = step.x; setTimeout(fin, Math.max(2500, step.x.split(' ').length * 420));
      }
      S.skip = fin; AU.onended = fin; AU.onerror = fail;
      AU.src = BASE + 'audio/' + step.a + '.mp3';
      var p = AU.play(); if (p && p.catch) p.catch(fail);
    });
  }
  function beep() { try { var c = S.ac, o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .25); } catch (e) { } return sleep(350); }
  function preload(i) { var n = 0; for (var k = i; k < G.steps.length && n < 3; k++) { var s = G.steps[k]; if (s.a) { (new Audio()).src = BASE + 'audio/' + s.a + '.mp3'; n++; } } }

  /* ---------- micrófono, grabación y detector de voz ---------- */
  function level() { var a = S.an, d = S.buf; a.getFloatTimeDomainData(d); var s = 0; for (var i = 0; i < d.length; i++) s += d[i] * d[i]; return Math.sqrt(s / d.length); }
  function meterLoop() { if (!OV || !S.an) return; var l = level(); S.lv = l; var b = OV.querySelector('#vx-mt b'); if (b) b.style.width = Math.min(100, l / Math.max(.02, S.th * 2.5) * 100) + '%'; requestAnimationFrame(meterLoop); }
  function talking() { return S.lv > S.th; }
  function mime() { var t = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']; for (var i = 0; i < t.length; i++) if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t[i])) return t[i]; return ''; }
  function recFor(p) {
    if (S.recP === p && S.rec) return S.rec;
    recClose();
    var t = mime(); var r = new MediaRecorder(S.stream, t ? { mimeType: t, audioBitsPerSecond: 32000 } : {}); var ch = [];
    r.ondataavailable = function (e) { if (e.data && e.data.size) ch.push(e.data); };
    r.onstop = function () { S.blobs[p] = { blob: new Blob(ch, { type: r.mimeType || t || 'audio/webm' }), mime: r.mimeType || t || 'audio/webm', secs: S.talk[p] || 0 }; };
    r.start(1000); S.rec = r; S.recP = p; S.canPause = typeof r.pause == 'function'; if (S.canPause) r.pause();
    return r;
  }
  function recOn(p) { var r = recFor(p); if (r.state == 'paused') r.resume(); S.t0 = Date.now(); }
  function recOff() { var r = S.rec; if (r && r.state == 'recording' && S.canPause) r.pause(); if (S.t0) { S.talk[S.recP] = (S.talk[S.recP] || 0) + (Date.now() - S.t0) / 1000; S.t0 = 0; } }
  function recClose() { recOff(); if (S.rec && S.rec.state != 'inactive') S.rec.stop(); S.rec = null; S.recP = null; }
  function abort() { S.dead = true; try { recClose(); } catch (e) { } try { AU.pause(); } catch (e) { } try { S.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { } clearInterval(S.iv); }

  /* turno del alumno: graba hasta fin de tiempo, "He terminado" o silencio */
  function turn(o) { // o: {p, sec, vad, min, silence, deadline, label}
    return new Promise(function (res) {
      recOn(o.p); $('vx-mt').style.display = ''; $('vx-done').style.display = ''; tag(o.label || 'Grabando · tu turno', true);
      var t0 = Date.now(), spoke = 0, lastV = Date.now(), fin = false; o.sec = o.sec / SP;
      function end(why) { if (fin) return; fin = true; clearInterval(S.iv); recOff(); $('vx-mt').style.display = 'none'; $('vx-done').style.display = 'none'; S.done = null; res(why); }
      S.done = function () { end('btn'); };
      S.iv = setInterval(function () {
        if (S.dead) return end('dead');
        var now = Date.now(), el = (now - t0) / 1000;
        var left = o.deadline ? (o.deadline - now) / 1000 : o.sec - el;
        $('vx-clk').textContent = fmt(o.deadline ? Math.min(left, o.sec - el) : left);
        if (talking()) { spoke += .2; lastV = now; }
        if (left <= 0 || (o.deadline && el >= o.sec)) return end('time');
        if (o.vad && el > (o.min || 4) && spoke >= 1.5 && (now - lastV) / 1000 >= (o.silence || 3.5)) return end('silence');
        if (o.vad && o.idle && spoke < .4 && el >= o.idle) return end('idle');
      }, 200);
    });
  }
  function countdown(sec, label, btn) {
    return new Promise(function (res) {
      var t0 = Date.now(), fin = false; sec = sec / SP; tag(label); $('vx-done').style.display = btn ? '' : 'none'; $('vx-done').textContent = btn || 'He terminado ⏭';
      function end() { if (fin) return; fin = true; clearInterval(S.iv); $('vx-done').style.display = 'none'; $('vx-done').textContent = 'He terminado ⏭'; S.done = null; res(); }
      S.done = end;
      S.iv = setInterval(function () { if (S.dead) return end(); var l = sec - (Date.now() - t0) / 1000; $('vx-clk').textContent = fmt(l); if (l <= 0) end(); }, 200);
    });
  }

  /* ---------- prueba de micro ---------- */
  function micCheck() {
    return new Promise(function (res) {
      setSay('Antes de empezar', 'Prueba de micrófono: di en voz alta tu nombre y de dónde eres. La barra verde debe moverse.', 1);
      setX('<div class="vx-n">Consejo: usa auriculares para que tu micrófono no grabe la voz de Donky.</div>');
      $('vx-clk').textContent = ''; tag('Escuchando…', true); $('vx-mt').style.display = '';
      var t0 = Date.now(), noise = [], ok = 0;
      S.th = .02;
      S.iv = setInterval(function () {
        var l = S.lv || 0, el = (Date.now() - t0) / 1000;
        if (el < 1) { noise.push(l); return; }
        if (el >= 1 && noise.length) { noise.sort(function (a, b) { return a - b; }); var n = noise[Math.floor(noise.length * .3)] || 0; S.th = Math.min(.035, Math.max(.012, n * 3)); noise = []; }
        if (l > S.th) ok += .2;
        if (ok >= 1.4) { clearInterval(S.iv); $('vx-mt').style.display = 'none'; tag('✅ Te oímos bien'); setTimeout(res, 900); }
        else if (el > 12) { clearInterval(S.iv); $('vx-mt').style.display = 'none'; alertBox('No te oímos bien. Revisa que el micrófono no esté silenciado y acércate un poco.', ['Probar otra vez', 'Seguir igualmente']).then(function (i) { if (i == 0) micCheck().then(res); else res(); }); }
      }, 200);
    });
  }

  /* ---------- motor ---------- */
  function start() {
    if (!navigator.mediaDevices || !window.MediaRecorder) return alertBox('Tu navegador no permite grabar aquí. Abre el curso en Chrome o Safari actualizados.');
    overlay(); OV.querySelector('.vx-sh').innerHTML = '<div class="vx-res"><h3 style="margin-top:0">Cómo funciona</h3><ul class="vx-bul" style="font-weight:400">' +
      '<li>Es como el examen real: Donky habla y, cuando termina, empieza tu tiempo. No se puede pausar ni repetir.</li>' +
      (CAM ? '<li>En las partes en pareja Donky es tu compañero: escúchale, contéstale y pregúntale tú también.</li>' : '<li>Empieza a hablar cuando oigas el pitido.</li>') +
      '<li>Si terminas antes, pulsa «He terminado». Si te quedas callado unos segundos, Donky pasa a la siguiente pregunta.</li>' +
      '<li>Al final Donky escucha todas tus respuestas y te da la nota con los criterios oficiales (tarda 1-3 minutos).</li></ul>' +
      '<div class="vx-ctl" style="padding:10px 0 0"><button class="vx-b d" id="vx-ok">🎙️ Permitir el micrófono y empezar</button><button class="vx-b g" id="vx-no">Ahora no</button></div></div>';
    OV.querySelector('#vx-no').onclick = closeOv;
    OV.querySelector('#vx-ok').onclick = function () {
      var AC = window.AudioContext || window.webkitAudioContext; S.ac = new AC(); S.ac.resume && S.ac.resume();
      var fk = (G.steps.filter(function (x) { return x.a; })[0] || {}).a; AU.src = BASE + 'audio/' + fk + '.mp3'; AU.muted = true;
      var pp = AU.play(); if (pp && pp.then) pp.then(function () { AU.pause(); AU.muted = false; }).catch(function () { AU.muted = false; }); else AU.muted = false;
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (stream) {
        S = { stream: stream, ac: S.ac, blobs: {}, talk: {}, sub: !CAM };
        var src = S.ac.createMediaStreamSource(stream); S.an = S.ac.createAnalyser(); S.an.fftSize = 1024; S.buf = new Float32Array(S.an.fftSize); src.connect(S.an);
        shell(); meterLoop(); micCheck().then(run);
      }).catch(function (e) { OV.querySelector('.vx-sh').innerHTML = '<div class="vx-res"><p><b>No hay acceso al micrófono.</b></p><p>Pulsa el candado 🔒 junto a la dirección de la página, permite el micrófono y vuelve a cargar la página.</p><button class="vx-b d" id="vx-c">Cerrar</button></div>'; OV.querySelector('#vx-c').onclick = closeOv; });
    };
  }
  async function run() {
    var steps = G.steps, curPart = -1;
    if (ONLY != null) { var a0 = -1, b0 = steps.length; for (var k = 0; k < steps.length; k++) if (steps[k].t == 'part') { if (steps[k].n == G.parts[ONLY].n && a0 < 0) a0 = k; else if (a0 >= 0) { b0 = k; break; } } steps = steps.slice(Math.max(0, a0), b0); }
    for (var i = 0; i < steps.length; i++) {
      if (S.dead) return;
      var s = steps[i]; $('vx-pr').style.width = (i / steps.length * 100) + '%'; preload(i + 1);
      $('vx-clk').textContent = ''; $('vx-done').style.display = 'none';
      if (s.t == 'part') { curPart = s.n - 1; partOn(curPart); setX(''); continue; }
      if (s.t == 'say') {
        setSay(s.s == 'dk' ? 'Donky · tu compañero' : 'Donky · examinador', s.x, s.show); if (s.imgs) setX(imgsHtml(s.imgs));
        tag(s.s == 'dk' ? 'Habla tu compañero' : 'Habla el examinador'); await speak(s); await sleep(250); continue;
      }
      if (s.t == 'prep') {
        setSay('Tú', s.show, 1); setX(imgsHtml(s.imgs) + bulHtml(s.bul));
        await countdown(s.sec, s.label || 'Prepárate', 'Ya estoy listo ▶'); continue;
      }
      if (s.t == 'ans') {
        var hide = CAM && !S.sub && !s.imgs.length && (s.p == 0 || s.p == 3);
        setSay('Tú', hide ? 'Responde a la pregunta de Donky.' : s.show, 1); setX(imgsHtml(s.imgs));
        if (!CAM) await beep();
        await turn({ p: s.p, sec: s.sec, vad: s.vad, min: s.min || 5, silence: s.sec >= 60 ? 6 : 3.5, label: 'Grabando · tu respuesta' });
        await sleep(300); continue;
      }
      if (s.t == 'disc') { await discuss(s); continue; }
    }
    recClose(); $('vx-pr').style.width = '100%'; partOn(ONLY != null ? ONLY + 1 : G.parts.length);
    await sleep(800); grade();
  }
  async function discuss(s) {
    var end = Date.now() + s.sec * 1000 / SP, li = 0, who = s.first;
    setX(imgsHtml(s.imgs) + bulHtml(s.bul));
    var clk = setInterval(function () { if ($('vx-clk') && who == 'dk') $('vx-clk').textContent = fmt((end - Date.now()) / 1000); }, 300);
    while (Date.now() < end - 2500 && !S.dead) {
      if (who == 'dk' && li < s.lines.length) {
        setSay('Donky · tu compañero', s.lines[li].x, 0); tag('Habla tu compañero'); await speak(s.lines[li]); li++; who = 'st'; continue;
      }
      setSay('Tú', s.show + (li < s.lines.length ? '\n\nResponde a Donky y da tu opinión.' : '\n\nSigue: habla de otras opciones y llegad a un acuerdo.'), 1);
      await turn({ p: s.p, sec: li < s.lines.length ? s.turn : (end - Date.now()) / 1000, deadline: end, vad: 1, min: 3, silence: 2.6, idle: 9, label: 'Grabando · tu turno' });
      who = 'dk';
    }
    clearInterval(clk);
    if (s.close && !S.dead) { setSay('Donky · tu compañero', s.close.x, 0); tag('Habla tu compañero'); await speak(s.close); }
  }

  /* ---------- corrección y nota ---------- */
  var SCALE = { B2F: [[0, 122], [1, 140], [2, 150], [3, 160], [4, 175], [5, 190]], C1A: [[0, 142], [1, 160], [2, 170], [3, 180], [4, 195], [5, 210]], C2P: [[0, 162], [1, 180], [2, 190], [3, 200], [4, 215], [5, 230]] };
  var GRADES = { B2F: [[180, 'B2 · Grade A (nivel C1)'], [173, 'B2 · Grade B'], [160, 'B2 · Grade C'], [140, 'Nivel B1 (no llega a B2)'], [0, 'Por debajo de B1']],
    C1A: [[200, 'C1 · Grade A (nivel C2)'], [193, 'C1 · Grade B'], [180, 'C1 · Grade C'], [160, 'Nivel B2 (no llega a C1)'], [0, 'Por debajo de B2']],
    C2P: [[220, 'C2 · Grade A'], [213, 'C2 · Grade B'], [200, 'C2 · Grade C'], [180, 'Nivel C1 (no llega a C2)'], [0, 'Por debajo de C1']] };
  function interp(t, x) { for (var i = 1; i < t.length; i++) if (x <= t[i][0]) { var a = t[i - 1], b = t[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return t[t.length - 1][1]; }
  function b64(blob) { return new Promise(function (r) { var f = new FileReader(); f.onload = function () { r(String(f.result).split(',')[1] || ''); }; f.readAsDataURL(blob); }); }
  async function grade() {
    try { S.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { }
    var sh = OV.querySelector('.vx-sh'); var R = [];
    sh.innerHTML = '<div class="vx-res"><div class="vx-st" style="padding:0"><div class="vx-av t"><img alt="Donky" src="' + esc(DONKY) + '"></div><div><h3 style="margin-top:0">' + (ONLY != null ? '¡Parte terminada! 👏' : '¡Examen terminado! 👏') + '</h3><p>Donky está escuchando tus respuestas' + (ONLY != null ? '' : ' parte por parte') + '. No cierres la página.</p><div id="vx-gp"></div></div></div></div>';
    var gp = sh.querySelector('#vx-gp');
    for (var i = 0; i < G.parts.length; i++) {
      if (ONLY != null && i != ONLY) continue;
      var P = G.parts[i], B = S.blobs[i];
      gp.innerHTML += '<div id="vx-g' + i + '">⏳ ' + esc(P.title.split(' (')[0]) + '…</div>';
      var el = gp.querySelector('#vx-g' + i);
      if (!B || B.blob.size < 3000 || (B.secs || 0) < 3) { R[i] = null; el.textContent = '⚠️ ' + P.title.split(' (')[0] + ': no se ha grabado tu voz.'; continue; }
      var body = { mode: 'speaking', exam: EXAM, part: P.n, practice: PR, qs: P.qs, ptitle: P.title, ptime: P.ptime, expect: P.expect, secs: Math.round(B.secs), mime: B.mime, audio: await b64(B.blob), uid: UID, name: NAME, course: CID };
      var ok = false;
      for (var a = 0; a < 2 && !ok; a++) {
        try { var j = await fetch(EXEC, { method: 'POST', body: JSON.stringify(body) }).then(function (x) { return x.json(); }); if (!j.ok) throw new Error(j.error || 'Error'); R[i] = j.fb; ok = true; el.textContent = '✅ ' + P.title.split(' (')[0] + ': ' + j.fb.part_score + ' / ' + j.fb.part_max; }
        catch (e) { R[i] = { err: e.message || String(e) }; el.textContent = '❌ ' + P.title.split(' (')[0] + ': ' + (e.message || e); await sleep(2500); }
      }
      await sleep(1200);
    }
    if (ONLY != null) resultsPart(R[ONLY], G.parts[ONLY]); else results(R);
  }
  function partDetail(r, p, open) {
    return '<details' + (open ? ' open' : '') + '><summary>' + esc(p.title) + ' · ' + r.part_score + ' / ' + r.part_max + ' · ' + esc(r.cefr) + '</summary><p>' + esc(r.summary) + '</p>' +
      '<p><b>Lo que dijiste:</b><br>' + esc(r.transcript) + '</p>' +
      (r.corrections && r.corrections.length ? '<p><b>Errores y por qué</b></p><ol>' + r.corrections.map(function (c) { return '<li><del>' + esc(c.original) + '</del> → <ins>' + esc(c.corrected) + '</ins><div class="vx-n">' + esc(c.why) + '</div></li>'; }).join('') + '</ol>' : '<p>👏 Sin errores claros.</p>') +
      '<p><b>👍 Bien:</b> ' + esc((r.strengths || []).join(' · ')) + '</p><p><b>🎯 Para mejorar:</b> ' + esc((r.next_steps || []).join(' · ')) + '</p>' +
      '<details><summary>💡 Respuesta modelo</summary><p style="white-space:pre-line">' + esc(r.better_answer) + '</p></details></details>';
  }
  function resultsPart(r, p) {
    var html = '<div class="vx-res">';
    if (!r || r.err) { html += '<h3>No se ha podido corregir esta parte</h3><p>' + esc(r && r.err || 'No se grabó tu voz. Revisa el micrófono y vuelve a intentarlo.') + '</p></div>'; }
    else {
      html += '<div class="vx-sc"><div class="vx-n" style="color:#b4d4b9">' + NAMES[EXAM] + ' · ' + esc(p.title.split(' (')[0].split(':')[0]) + '</div><div class="vx-big">' + r.part_score + ' / ' + r.part_max + '</div><div style="font-size:19px;font-weight:700">Nivel estimado ' + esc(r.cefr) + '</div>' +
        '<div class="vx-n" style="color:#d9e6dc;margin-top:8px">Nota orientativa de Donky con los criterios ' + (CAM ? 'oficiales de Cambridge' : 'del examen Aptis') + '. No es una nota oficial.</div></div>';
      html += '<h3>Criterios</h3>' + (r.criteria || []).map(function (c) { var v = Math.round(c.score / c.max * 10) / 2; return '<div class="vx-cr"><div class="t"><span>' + esc(c.name) + '</span><span>' + String(v).replace('.', ',') + ' / 5</span></div><div class="b"><i style="width:' + v * 20 + '%"></i></div><div class="c">' + esc(c.comment || '') + '</div></div>'; }).join('');
      html += '<h3>Tu respuesta</h3>' + partDetail(r, p, true) + '</div>';
    }
    OV.querySelector('.vx-sh').innerHTML = html + '<div class="vx-ctl"><button class="vx-b d" id="vx-x">Cerrar</button><button class="vx-b g" id="vx-r">Repetir esta parte</button></div>';
    OV.querySelector('#vx-x').onclick = closeOv; OV.querySelector('#vx-r').onclick = function () { closeOv(); start(); };
  }
  function results(R) {
    var good = R.filter(function (r) { return r && !r.err; }); var html = '<div class="vx-res">';
    if (!good.length) { html += '<h3>No se ha podido corregir el examen</h3><p>Revisa el micrófono y vuelve a intentarlo.</p></div>'; OV.querySelector('.vx-sh').innerHTML = html + '<div class="vx-ctl"><button class="vx-b d" id="vx-x">Cerrar</button></div>'; OV.querySelector('#vx-x').onclick = closeOv; return; }
    var t = 0, mx = 0, crit = {};
    R.forEach(function (r, i) { if (r && !r.err) { t += r.part_score; mx += r.part_max; (r.criteria || []).forEach(function (c) { var k = c.name; crit[k] = crit[k] || { s: 0, m: 0, n: 0, c: [] }; crit[k].s += c.score / c.max * 5; crit[k].n++; if (c.comment) crit[k].c.push(c.comment); }); } else mx += (CAM ? 5 : (G.parts[i].n == 4 ? 6 : 5)); });
    var big, lab;
    if (CAM) { var avg = t / mx * 5, sc = Math.round(interp(SCALE[EXAM], avg)); big = sc; lab = 'Cambridge English Scale · ' + GRADES[EXAM].filter(function (g) { return sc >= g[0]; })[0][1]; }
    else { big = Math.round(t / mx * 50) + ' / 50'; var cf = {}; good.forEach(function (r) { cf[r.cefr] = (cf[r.cefr] || 0) + 1; }); lab = 'Speaking ' + NAMES[EXAM] + ' · nivel estimado ' + Object.keys(cf).sort(function (a, b) { return cf[b] - cf[a]; })[0]; }
    html += '<div class="vx-sc"><div class="vx-n" style="color:#b4d4b9">Tu resultado estimado · ' + NAMES[EXAM] + '</div><div class="vx-big">' + esc(big) + '</div><div style="font-size:19px;font-weight:700">' + esc(lab) + '</div>' +
      '<div style="margin-top:8px">' + G.parts.map(function (p, i) { var r = R[i]; return '<div>' + esc(p.title.split(' (')[0].split(':')[0]) + ' · ' + (r && !r.err ? r.part_score + ' / ' + r.part_max : 'sin nota') + '</div>'; }).join('') + '</div>' +
      '<div class="vx-n" style="color:#d9e6dc;margin-top:8px">Nota orientativa de Donky con los criterios oficiales del examen. ' + (R.length > good.length ? 'Faltan partes sin nota, así que cuentan como 0. ' : '') + 'No es una nota oficial.</div></div>';
    html += '<h3>Criterios ' + (CAM ? 'oficiales de Cambridge (0-5)' : 'del examen Aptis (0-5)') + '</h3>' + Object.keys(crit).map(function (k) { var c = crit[k], v = Math.round(c.s / c.n * 2) / 2; return '<div class="vx-cr"><div class="t"><span>' + esc(k) + '</span><span>' + String(v).replace('.', ',') + ' / 5</span></div><div class="b"><i style="width:' + v * 20 + '%"></i></div><div class="c">' + esc(c.c[0] || '') + '</div></div>'; }).join('');
    html += '<h3>Parte por parte</h3>' + G.parts.map(function (p, i) {
      var r = R[i]; if (!r || r.err) return '<details><summary>' + esc(p.title) + ' · sin nota</summary><p>' + esc(r && r.err || 'No se grabó tu voz en esta parte.') + '</p></details>';
      return '<details><summary>' + esc(p.title) + ' · ' + r.part_score + ' / ' + r.part_max + ' · ' + esc(r.cefr) + '</summary><p>' + esc(r.summary) + '</p>' +
        '<p><b>Lo que dijiste:</b><br>' + esc(r.transcript) + '</p>' +
        (r.corrections && r.corrections.length ? '<p><b>Errores y por qué</b></p><ol>' + r.corrections.map(function (c) { return '<li><del>' + esc(c.original) + '</del> → <ins>' + esc(c.corrected) + '</ins><div class="vx-n">' + esc(c.why) + '</div></li>'; }).join('') + '</ol>' : '<p>👏 Sin errores claros.</p>') +
        '<p><b>👍 Bien:</b> ' + esc((r.strengths || []).join(' · ')) + '</p><p><b>🎯 Para mejorar:</b> ' + esc((r.next_steps || []).join(' · ')) + '</p>' +
        '<details><summary>💡 Respuesta modelo</summary><p style="white-space:pre-line">' + esc(r.better_answer) + '</p></details></details>';
    }).join('') + '</div>';
    try { localStorage.setItem('VEX_LAST_' + CM, JSON.stringify({ t: Date.now(), html: html })); } catch (e) { }
    OV.querySelector('.vx-sh').innerHTML = html + '<div class="vx-ctl"><button class="vx-b d" id="vx-x">Cerrar</button><button class="vx-b g" id="vx-r">Repetir el examen</button></div>';
    OV.querySelector('#vx-x').onclick = closeOv; OV.querySelector('#vx-r').onclick = function () { closeOv(); start(); };
    OV.scrollTop = 0;
  }
  window.__vx = function () { return S; };
  if (UID) fetch('/user/profile.php?id=' + UID, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) { var p = new DOMParser().parseFromString(h, 'text/html'); var e = p.querySelector('.page-header-headings h1, h1'); if (e) NAME = e.textContent.replace(/\s+/g, ' ').trim(); }).catch(function () { });
})();
