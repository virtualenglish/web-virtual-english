/* VE CLASE · portada visual de los cursos personales (OB) · Virtual English */
(function(){
'use strict';
var BASE=(function(){var s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^\/]*$/,''):'';})();
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function title(){var h=document.querySelector('.page-header-headings h1, #page-header h1');return h?h.textContent.trim():'';}
function sec0(){return document.getElementById('section-0');}
function enabled(){
  if(!/^page-course-view-/.test(document.body.id||''))return false;
  if(document.body.classList.contains('editing'))return false;
  if(new URLSearchParams(location.search).get('section'))return false;
  if(!/^OB\s*\d+/i.test(title()))return false;
  var s=sec0();if(!s)return false;
  var st=s.querySelector('.sectionname, h3');if(!st||!/TU PR[AÁ]CTICA/i.test(st.textContent))return false;
  return +(window.M&&M.cfg&&M.cfg.courseId)||0;
}
function veIcon(el,emo,name){var c=el.querySelector('.activityiconcontainer');if(!c||c.dataset.veic)return;var n=(name||'').toUpperCase();
  var bg=/LISTEN/.test(n)?'#efe7f7':(/READ/.test(n)?'#e6f1e8':(/GRAM/.test(n)?'#e3ecf7':(/TEST|EXAM|SIMULACRO/.test(n)?'#fbf1d6':(/VOC|WRIT|SPEAK|DONKY|CONVERSA|DICTADO/.test(n)?'#fdeedd':'#e6f1e8'))));
  c.dataset.veic=1;c.innerHTML='<span aria-hidden="true" style="font-size:22px;line-height:1">'+emo+'</span>';c.style.setProperty('background',bg,'important');c.style.setProperty('border-radius','12px','important');c.classList.add('ve-ic');}
function getState(cid){
  return fetch(M.cfg.wwwroot+'/lib/ajax/service.php?sesskey='+M.cfg.sesskey+'&info=core_courseformat_get_state',{method:'POST',credentials:'same-origin',body:JSON.stringify([{index:0,methodname:'core_courseformat_get_state',args:{courseid:cid}}])})
  .then(function(r){return r.json();}).then(function(r){if(!r[0]||r[0].error)throw new Error('state');return JSON.parse(r[0].data);});
}
function firstName(){var a=document.querySelector('.logininfo a[href*="/user/profile.php"]');return a?a.textContent.trim().split(/\s+/)[0]:'';}
function streak(){var p=document.getElementById('ve-ra-pill');var m=p&&(p.getAttribute('title')||'').match(/(\d+)/);return m?+m[1]:null;}
var PN={1:'Multiple-choice cloze',2:'Open cloze',3:'Word formation',4:'Key word transformations',5:'Multiple choice',6:'Gapped text',7:'Multiple matching',8:'Multiple matching'};
function friendly(c){
  var n=(c.name||'').toUpperCase(),m;
  if(c.module==='googlemeet')return {t:'Tu clase en directo',i:'🎥',k:'sp'};
  if(/CORRIGE TU WRITING|WRITING.*DONKY/.test(n))return {t:'Writing con Donky',s:'Escribe y Donky te corrige',i:'✍️',k:'wr'};
  if(/SPEAKING.*DONKY/.test(n))return {t:'Speaking con Donky',s:'Habla y Donky te evalúa',i:'🎙️',k:'wr'};
  if((m=n.match(/USE OF ENGLISH T(\d+) - PART (\d)/)))return {t:'Use of English · Part '+m[2],s:PN[m[2]]||'',i:'🧩',k:'ue'};
  if((m=n.match(/READING T(\d+) - PART (\d)/)))return {t:'Reading · Part '+m[2],s:PN[m[2]]||'',i:'📖',k:'rd'};
  if((m=n.match(/READING (?:TEST )?(\d+) - PART (\d)/)))return {t:'Reading · Part '+m[2],i:'📖',k:'rd'};
  if((m=n.match(/LISTENING - TEST (\d+)/)))return {t:'Listening · Test '+m[1],s:'Test con audio',i:'🎧',k:'li'};
  if((m=n.match(/WRITING PRACTICE (\d)/)))return {t:'Writing practice '+m[1],s:'Tarea de writing del examen',i:'✍️',k:'wr'};
  if((m=n.match(/SPEAKING PRACTICE (\d)/)))return {t:'Speaking practice '+m[1],s:'Prepara las preguntas del examen',i:'🎙️',k:'wr'};
  if((m=n.match(/VOCABULARY TEST (\d+)/)))return {t:'Vocabulary · Test '+m[1],i:'🧩',k:'ue'};
  if(/GRAMMAR/.test(n)&&/APTIS/.test(n))return {t:'Grammar',i:'📘',k:'ue'};
  if((m=n.match(/\bU(\d\d) - (VOC|GRAM|READING|LISTENING|WRITING|SPEAKING|FUNCTIONS)\s*(\d?)/))){
    var D={VOC:['Vocabulario','🧩','vo'],GRAM:['Gramática','📘','ue'],READING:['Reading','📖','rd'],LISTENING:['Listening','🎧','li'],WRITING:['Writing','✍️','wr'],SPEAKING:['Speaking','🎙️','wr'],FUNCTIONS:['Functions','💬','rd']}[m[2]];
    return {t:D[0]+(m[3]?' '+m[3]:''),s:'Unit '+(+m[1]),i:D[1],k:D[2]};
  }
  return null;
}
var CSS='\
.vc{--navy:#1b263b;--navy2:#2c3e5c;--mint:#b4d4b9;--mint2:#e6f1e8;--mut:#5b6678;--line:#e2e9e4;--g:#2f8a5f;font-family:"League Spartan",system-ui,sans-serif;color:var(--navy);margin:0 0 16px}\
.vc *{box-sizing:border-box}.vc a{text-decoration:none!important}\
.vc-hero{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:20px;align-items:center;background:linear-gradient(120deg,var(--navy),var(--navy2));color:#fff;border-radius:18px;padding:20px 24px}\
.vc-ring{width:88px;height:88px;border-radius:50%;display:grid;place-items:center}.vc-ring b{width:70px;height:70px;border-radius:50%;background:var(--navy);display:grid;place-items:center;font-size:23px;text-align:center;line-height:1;color:#fff}.vc-ring small{display:block;font-size:11px;color:var(--mint);font-weight:600}\
.vc-hero h3{margin:0;font-size:24px;font-weight:800;color:#fff;line-height:1.15}.vc-t{color:#cfd9e6;margin-top:6px;font-size:15.5px}.vc-t b{color:#fff}.vc-m{color:#b9c6d6;margin-top:10px;font-size:14.5px}\
.vc-btn{display:inline-flex;gap:8px;align-items:center;justify-content:center;background:var(--mint);color:var(--navy)!important;font-weight:800;border-radius:12px;padding:15px 24px;font-size:18px;white-space:nowrap}\
.vc-btn.meet{background:#fff}.vc-go{display:grid;gap:8px}.vc-go .sec{background:transparent;color:#fff!important;border:1.5px solid rgba(255,255,255,.35);font-size:15px;padding:10px 16px}\
.vc-strip{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#fff8e6;border:1px solid #f1e2b4;border-radius:12px;padding:9px 14px;margin:12px 0 0;font-size:15px;color:var(--navy)}\
.vc-strip.gift{background:var(--mint2);border-color:#d3e6d6}.vc-strip code{background:var(--mint);border-radius:6px;padding:1px 8px;font-weight:700;font-family:inherit;font-size:14px;color:var(--navy)}\
.vc-strip.gift code{background:var(--navy);color:#fff}\
.vc-strip .vc-sb{margin-left:auto;background:var(--navy);color:#fff!important;border-radius:9px;padding:7px 14px;font-weight:800;font-size:14px;white-space:nowrap}\
.vc-strip.gift .vc-sb{background:#fff;color:var(--navy)!important;border:1.5px solid var(--navy)}\
#vc-reco-slot .ve-reco>div{margin:12px 0 0!important}\
.vc-tools{display:flex;gap:6px;margin:14px 4px 0;padding:6px 6px 12px;border-bottom:1px solid var(--line)}\
.vc-tool{width:104px;text-align:center;font-size:13px;font-weight:600;color:var(--navy)!important;background:none;border:0;cursor:pointer;font-family:inherit;padding:0}\
.vc-tool i{display:grid;place-items:center;width:44px;height:44px;margin:0 auto 4px;border-radius:50%;background:var(--mint2);font-style:normal;font-size:21px}.vc-tool i img{width:44px;height:44px;border-radius:50%}\
.vc h4{font-size:20px;margin:20px 2px 4px;font-weight:800}\
body.vc-on .ve-pg{display:none!important}\
body.vc-on #section-0>.section-item>.course-section-header,body.vc-on #section-0>.course-section-header{display:none!important}\
body.vc-on #section-0 .collapse{display:block!important}\
body.vc-on #section-0 li.vc-hide{display:none!important}\
body.vc-on #section-0 ul.section{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}\
body.vc-on #section-0 ul.section>li.activity{margin:0!important}\
body.vc-on #section-0 ul.section>li.modtype_label{grid-column:1/-1}\
body.vc-on #section-0 li.activity .activity-item{border-radius:12px!important;height:100%}\
\
li.activity .vc-fi{width:40px;height:40px;border-radius:11px;display:inline-grid;place-items:center;font-size:19px;flex:none;margin-right:10px;vertical-align:middle}\
.vc-ue{background:#e3ecf7}.vc-vo{background:#fdeedd}.vc-rd{background:#e6f1e8}.vc-li{background:#efe7f7}.vc-wr,.vc-sp{background:#fdeedd}\
li.activity .vc-fn{display:inline-block;vertical-align:middle;font-family:"League Spartan",system-ui,sans-serif;color:#1b263b;line-height:1.2}\
li.activity .vc-fn b{font-size:16px;font-weight:800;display:block}li.activity .vc-fn small{display:block;font-size:13.5px;color:#5b6678;font-weight:500}\
li.activity.vc-card .instancename{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
li.activity.vc-nx .activity-item{outline:2.5px solid #1b263b;outline-offset:-2px}\
body.vc-on #section-0 [data-action=toggle-manual-completion]{background:transparent!important;border:1.5px solid #cfd6dd!important;color:#5b6678!important;border-radius:99px!important;font:600 13px "League Spartan",system-ui,sans-serif!important;padding:4px 12px!important;box-shadow:none!important}\
body.vc-on #section-0 [data-action=toggle-manual-completion][data-toggletype="manual:undo"]{background:#e6f1e8!important;border-color:#e6f1e8!important;color:#2f8a5f!important}\
@media (max-width:900px){.vc-hero{grid-template-columns:auto minmax(0,1fr)}.vc-go{grid-column:1/-1}}\
@media (max-width:600px){.vc-hero{padding:16px;gap:14px}.vc-ring{width:66px;height:66px}.vc-ring b{width:52px;height:52px;font-size:18px}.vc-hero h3{font-size:19px}.vc-tool{width:78px}.vc-strip .vc-sb{margin-left:0}body.vc-on #section-0 ul.section{grid-template-columns:1fr}}\
';
function render(cid,st){
  var li0=sec0(),ul=li0.querySelector('ul.section');if(!ul)return;
  var cms={};st.cm.forEach(function(c){cms[c.id]=c;});
  var s0=st.section.filter(function(s){return +s.number===0;})[0];if(!s0)return;
  var list=s0.cmlist.map(function(id){return cms[id];}).filter(function(c){return c&&c.uservisible!==false&&c.visible!==false;});
  var meet=list.filter(function(c){return c.module==='googlemeet'&&c.url;})[0];
  var acts=list.filter(function(c){return c.module!=='label'&&c.module!=='googlemeet'&&c.module!=='folder'&&c.module!=='forum'&&c.module!=='resource'&&!/RECURSOS|APUNTES|BANCO DE ERRORES/i.test(c.name);});
  var tools=list.filter(function(c){return (c.module==='folder'||c.module==='resource'||/RECURSOS|APUNTES|BANCO DE ERRORES/i.test(c.name))&&c.url&&c.accessvisible!==false;});
  var trk=acts.filter(function(c){return ('completionstate' in c)&&c.istrackeduser;});
  var done=trk.filter(function(c){return +c.completionstate===1||+c.completionstate===2;});
  var nx=trk.filter(function(c){return !(+c.completionstate===1||+c.completionstate===2)&&c.accessvisible!==false&&c.url;})[0]||null;
  var nm=firstName(),sk=streak(),tot=trk.length,dn=done.length;
  var nf=nx?(friendly(nx)||{t:nx.name}):null;
  var h='<div class="vc-hero"><div class="vc-ring" style="background:conic-gradient(#b4d4b9 0 '+(tot?Math.round(dn*100/tot):0)+'%,rgba(255,255,255,.15) 0)"><b>'+dn+'/'+tot+'<small>hechos</small></b></div>';
  h+='<div style="min-width:0"><h3>'+(nm?'¡Hola, '+esc(nm)+'! ':'')+'Tu práctica de estas 2 semanas</h3>';
  h+=nf?'<div class="vc-t">Te toca: <b>'+esc(nf.t)+'</b></div>':(tot?'<div class="vc-t"><b>¡Lo tienes todo hecho! 🎉</b></div>':'');
  h+='<div class="vc-m">'+(sk!==null?'🔥 '+sk+' '+(sk===1?'día':'días')+' · ':'')+'Ejercicios nuevos cada 2 semanas</div></div>';
  h+='<div class="vc-go">'+(nx?'<a class="vc-btn" href="'+esc(nx.url)+'">Continuar ▶</a>':'')+'</div></div>';
  /* avisos: desbloquear y regalar (solo los que Moodle muestra a este alumno) */
  [].slice.call(ul.querySelectorAll(':scope>li.modtype_label')).forEach(function(l){
    var txt=l.textContent||'',a;
    if(l.querySelector('.ve-reco'))return; /* Cursos que te recomendamos: se queda como está */
    if((a=l.querySelector('a[href*="buy.stripe.com"]'))){
      var code=(a.getAttribute('href').match(/prefilled_promo_code=([A-Z0-9]+)/i)||[])[1];
      var p1=l.querySelector('p');var crs=((p1?p1.textContent:'').match(/curso online de (.+)$/i)||[])[1]||'';
      var free=/GRATIS/i.test(txt);
      h+='<div class="vc-strip"><span>🎓</span><span><b>Desbloquea el curso completo'+(crs?' de '+esc(crs.trim()):'')+'</b> '+(free?'gratis':'con tu 75 % de descuento')+(code?': <code>'+esc(code)+'</code>':'')+'</span><a class="vc-sb" href="'+esc(a.href)+'" target="_blank">🔓 Desbloquear el curso</a></div>';
      l.classList.add('vc-hide');
    }else if(/regala ingl/i.test(txt)&&(a=l.querySelector('a[href]'))){
      var gc=(txt.match(/c[oó]digo\s+([A-Z0-9]{5,})/)||[])[1];
      h+='<div class="vc-strip gift"><span>🎁</span><span>Regala inglés estas Navidades'+(gc?': 30 € menos con <code>'+esc(gc)+'</code>':'')+'</span><a class="vc-sb" href="'+esc(a.href)+'" target="_blank">🎄 Regalar</a></div>';
      l.classList.add('vc-hide');
    }else if(/^\s*✍️\s*Tu muestra/i.test(txt)){l.classList.add('vc-hide');}
  });
  h+='<div id="vc-reco-slot"></div>';
  h+='<div class="vc-tools">'+tools.map(function(c){var i=/BANCO/i.test(c.name)?'📒':(c.module==='folder'?'📁':'📄');var t=/BANCO/i.test(c.name)?'Banco de errores':(c.name.charAt(0)+c.name.slice(1).toLowerCase());return '<a class="vc-tool" href="'+esc(c.url)+'"><i>'+i+'</i>'+esc(t)+'</a>';}).join('')+
    (document.getElementById('ve-dk-fab')?'<button class="vc-tool" data-vc="donky"><i><img src="'+BASE+'img/donky.png" alt=""></i>Pregunta a Donky</button>':'')+'</div>';
  h+='<h4>Tus ejercicios</h4>';
  var box=document.createElement('div');box.className='vc';box.id='vc-root';box.innerHTML=h;
  li0.insertBefore(box,li0.firstChild);
  /* Cursos que te recomendamos: arriba, debajo de los avisos */
  var slot=box.querySelector('#vc-reco-slot');
  [].slice.call(ul.querySelectorAll(':scope>li.modtype_label .ve-reco')).forEach(function(r){var li=r.closest('li.modtype_label');slot.appendChild(r);if(li)li.classList.add('vc-hide');});
  box.addEventListener('click',function(e){var t=e.target.closest('[data-vc=donky]');if(t){e.preventDefault();var f=document.getElementById('ve-dk-fab');if(f)f.click();}});
  /* tarjetas */
  /* enlace de clase (Meet): tarjeta verde de siempre, justo debajo del recuadro azul */
  if(meet){var ml=document.getElementById('module-'+meet.id);if(ml){var mu=document.createElement('ul');mu.className='section vc-meet';mu.style.cssText='list-style:none;padding:0;margin:12px 0 0;display:block';ml.classList.remove('vc-hide');mu.appendChild(ml);box.querySelector('.vc-hero').after(mu);}}
  tools.forEach(function(c){var el=document.getElementById('module-'+c.id);if(el)el.classList.add('vc-hide');});
  acts.forEach(function(c){
    var el=document.getElementById('module-'+c.id);if(!el)return;var f=friendly(c),a=el.querySelector('.activityname a, a.aalink');
    if(f&&a&&!el.querySelector('.vc-fn')){
      var fn=document.createElement('span');fn.className='vc-fn';fn.innerHTML='<b>'+esc(f.t)+'</b>'+(f.s?'<small>'+esc(f.s)+'</small>':'');
      a.appendChild(fn);veIcon(el,f.i,{ue:'GRAM',vo:'VOC',rd:'READ',li:'LISTEN',wr:'WRIT',sp:'WRIT'}[f.k]);el.classList.add('vc-card');
    }
    if(nx&&nx.id===c.id)el.classList.add('vc-nx');
  });
  /* si no se oculta ninguna actividad, se ven también las etiquetas que no son avisos (vídeo, etc.) */
  setTimeout(function(){var sk2=streak(),m=box.querySelector('.vc-m');if(m&&sk2!==null&&sk===null)m.textContent='🔥 '+sk2+' '+(sk2===1?'día':'días')+' · Ejercicios nuevos cada 2 semanas';},2500);
}
function run(){
  if(window.__vcRan)return;var cid=enabled();if(!cid)return;window.__vcRan=1;
  if(!document.getElementById('vc-css')){var s=document.createElement('style');s.id='vc-css';s.textContent=CSS;document.head.appendChild(s);}
  document.body.classList.add('vc-on');
  getState(cid).then(function(st){render(cid,st);}).catch(function(e){document.body.classList.remove('vc-on');if(window.console)console.warn('VE CLASE',e);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
