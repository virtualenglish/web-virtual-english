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
var APN={1:'Sentence comprehension',2:'Text cohesion',3:'Opinion matching',4:'Long text comprehension'};
var PN={1:'Multiple-choice cloze',2:'Open cloze',3:'Word formation',4:'Key word transformations',5:'Multiple choice',6:'Gapped text',7:'Multiple matching',8:'Multiple matching'};
function friendly(c){
  var n=(c.name||'').toUpperCase(),m;
  if(c.module==='googlemeet')return {t:'Tu clase en directo',i:'🎥',k:'sp'};
  if(/CORRIGE TU WRITING|WRITING.*DONKY/.test(n))return {t:'Writing con Donky',s:'Escribe y Donky te corrige',i:'✍️',k:'wr'};
  if(/SPEAKING.*DONKY/.test(n))return {t:'Speaking con Donky',s:'Habla y Donky te evalúa',i:'🎙️',k:'wr'};
  if((m=n.match(/USE OF ENGLISH T(\d+) - PART (\d)/)))return {t:'Use of English · Part '+m[2],s:PN[m[2]]||'',i:'🧩',k:'ue'};
  if((m=n.match(/READING T(\d+) - PART (\d)/)))return {t:'Reading · Part '+m[2],s:(/APTIS/.test(n)?APN:PN)[m[2]]||'',i:'📖',k:'rd'};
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
.vc-top{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:12px;align-items:stretch}.vc-top .vc-hero{grid-template-columns:auto minmax(0,1fr);gap:16px;padding:18px 20px}.vc-top .vc-hero h3{font-size:20px}.vc-top .vc-ring{width:72px;height:72px}.vc-top .vc-ring b{width:58px;height:58px;font-size:19px}.vc-top .vc-go{grid-column:2;justify-items:start;margin-top:-4px}.vc-top .vc-btn{padding:9px 18px;font-size:15.5px}.vc-top .vc-m{margin-top:6px}.vc-meetc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;background:#fff;border:2px solid #00ac47;border-radius:18px;padding:16px}.vc-meetc i{width:46px;height:40px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2048%2040%27%3E%3Cpath%20d%3D%27M10%206h20a4%204%200%200%201%204%204v10H2V14z%27%20fill%3D%27%2300ac47%27%2F%3E%3Cpath%20d%3D%27M2%2014l8-8v14H2z%27%20fill%3D%27%23ea4335%27%2F%3E%3Cpath%20d%3D%27M2%2020h32v10a4%204%200%200%201-4%204H6a4%204%200%200%201-4-4z%27%20fill%3D%27%230066da%27%2F%3E%3Cpath%20d%3D%27M2%2020h8v14H6a4%204%200%200%201-4-4z%27%20fill%3D%27%232684fc%27%2F%3E%3Cpath%20d%3D%27M34%2015l10-7.5c1.3-1%203%200%203%201.6v21.8c0%201.6-1.7%202.6-3%201.6L34%2025z%27%20fill%3D%27%2300832d%27%2F%3E%3C%2Fsvg%3E\") center/contain no-repeat}.vc-meetc b{color:var(--navy);font-size:17px;font-weight:800;line-height:1.2}.vc-meetc a{background:#00ac47;color:#fff!important;border-radius:999px;padding:9px 20px;font-weight:800;font-size:15.5px;white-space:nowrap;text-decoration:none}@media (max-width:760px){.vc-top{grid-template-columns:1fr}.vc-meetc{flex-direction:row;flex-wrap:wrap;padding:12px 14px}}\
.vc-duo{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.vc-duo .vc-strip{margin:0;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:14px}.vc-duo .vc-strip>span:first-child{display:none}.vc-duo .vc-strip .vc-sb{margin-left:0}@media (max-width:760px){.vc-duo{grid-template-columns:1fr}}\
.vc-tools{display:flex;gap:6px;margin:14px 4px 0;padding:6px 6px 12px;border-bottom:1px solid var(--line)}\
.vc-tool{width:104px;text-align:center;font-size:13px;font-weight:600;color:var(--navy)!important;background:none;border:0;cursor:pointer;font-family:inherit;padding:0}\
.vc-tool i{display:grid;place-items:center;width:44px;height:44px;margin:0 auto 4px;border-radius:50%;background:var(--mint2);font-style:normal;font-size:21px}.vc-tool i img{width:44px;height:44px;border-radius:50%}\
.vc h4{font-size:20px;margin:20px 2px 4px;font-weight:800}\
body.vc-on #section-0 ul.section>li.vc-gh{grid-column:1/-1;list-style:none;display:flex;align-items:center;gap:10px;margin:14px 2px 0;padding:0 0 6px;border-bottom:1px solid #e2e9e4;font-family:"League Spartan",system-ui,sans-serif;color:#1b263b}\
li.vc-gh i{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-style:normal;font-size:17px}li.vc-gh b{font-size:18px;font-weight:800}\
li.vc-gh span{margin-left:auto;font-size:13.5px;font-weight:600;color:#5b6678}li.vc-gh span.ok{color:#2f8a5f}\
body.vc-grp .vc h4{display:none}\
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

var GRP=[['gv','📘','Gramática y vocabulario','#e3ecf7'],['rd','📖','Reading','#e6f1e8'],['li','🎧','Listening','#efe7f7'],['wr','✍️','Writing','#fdeedd'],['sp','🎙️','Speaking','#fbe4e4'],['ot','⭐','Más práctica','#fbf1d6']];
function grpOf(c){var f=friendly(c),n=(c.name||'').toUpperCase();
  if(/SPEAK|CONVERSA|REPITE/.test(n)||(f&&/Speaking/.test(f.t)))return 'sp';
  if(/WRIT/.test(n)||(f&&/Writing/.test(f.t)))return 'wr';
  if(!f)return /LISTEN/.test(n)?'li':(/READ/.test(n)?'rd':(/GRAM|VOC|USE OF ENGLISH/.test(n)?'gv':'ot'));
  return {ue:'gv',vo:'gv',rd:'rd',li:'li'}[f.k]||'ot';}
function pk(c){var n=(c.name||'').toUpperCase(),m=n.match(/PART (\d)/);var b=/LISTEN/.test(n)?50:(/READING/.test(n)&&!/USE OF/.test(n)?10:0);return b+(m?+m[1]:9)+(/DONKY/.test(n)?0.5:0);}
function isDone(c){return +c.completionstate===1||+c.completionstate===2;}
function groupCards(ul,acts,box){
  var by={};acts.forEach(function(c){var el=document.getElementById('module-'+c.id);if(!el||el.classList.contains('vc-hide'))return;var g=grpOf(c);(by[g]=by[g]||[]).push([c,el]);});
  var T=(title()+' '+acts.map(function(c){return c.name;}).join(' ')).toUpperCase(),G=GRP;
  if(/USE OF ENGLISH|CAMBRIDGE|ADVANCED|PROFICIENCY|FIRST/.test(T)&&!/APTIS/.test(T)){if(by.rd||by.gv){by.gv=(by.gv||[]).concat(by.rd||[]);delete by.rd;}
    G=[['gv','📖','Reading and Use of English','#e6f1e8'],['wr','✍️','Writing','#fdeedd'],['li','🎧','Listening','#efe7f7'],['sp','🎙️','Speaking','#fbe4e4'],['ot','⭐','Más práctica','#fbf1d6']];}
  else if(/APTIS/.test(T))G=[['gv','📘','Grammar & Vocabulary','#e3ecf7'],['rd','📖','Reading','#e6f1e8'],['li','🎧','Listening','#efe7f7'],['wr','✍️','Writing','#fdeedd'],['sp','🎙️','Speaking','#fbe4e4'],['ot','⭐','Más práctica','#fbf1d6']];
  var used=G.filter(function(g){return by[g[0]];});if(used.length<2)return;
  used.forEach(function(g){var it=by[g[0]],tr=it.filter(function(x){return 'completionstate' in x[0];}),dn=tr.filter(function(x){return isDone(x[0]);}).length;
    var hd=document.createElement('li');hd.className='vc-gh';
    hd.innerHTML='<i style="background:'+g[3]+'">'+g[1]+'</i><b>'+esc(g[2])+'</b>'+(tr.length?'<span class="'+(dn===tr.length?'ok':'')+'">'+(dn===tr.length?'✓ Hecho':dn+' de '+tr.length)+'</span>':'');
    ul.appendChild(hd);it.sort(function(a,b){return pk(a[0])-pk(b[0]);});it.forEach(function(x){ul.appendChild(x[1]);});});
  document.body.classList.add('vc-grp');
}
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
  var h=(meet?'<div class="vc-top">':'')+'<div class="vc-hero"><div class="vc-ring" style="background:conic-gradient(#b4d4b9 0 '+(tot?Math.round(dn*100/tot):0)+'%,rgba(255,255,255,.15) 0)"><b>'+dn+'/'+tot+'<small>hechos</small></b></div>';
  h+='<div style="min-width:0"><h3>'+(nm?'¡Hola, '+esc(nm)+'! ':'')+'Tu práctica de estas 2 semanas</h3>';
  h+=nf?'<div class="vc-t">Te toca: <b>'+esc(nf.t)+'</b></div>':(tot?'<div class="vc-t"><b>¡Lo tienes todo hecho! 🎉</b></div>':'');
  h+='<div class="vc-m">'+(sk!==null?'🔥 '+sk+' '+(sk===1?'día':'días')+' · ':'')+'Ejercicios nuevos cada 2 semanas</div></div>';
  h+='<div class="vc-go">'+(nx?'<a class="vc-btn" href="'+esc(nx.url)+'">Continuar ▶</a>':'')+'</div></div>';
  if(meet)h+='<div class="vc-meetc"><i></i><b>Tu clase en directo</b><a href="'+esc(meet.url)+'">🎥 Entrar a clase</a></div></div>';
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
  /* «Pregunta a Donky» ya está en la burbuja: aquí solo recursos/apuntes/banco de errores */
  if(tools.length)h+='<div class="vc-tools">'+tools.map(function(c){var i=/BANCO/i.test(c.name)?'📒':(c.module==='folder'?'📁':'📄');var t=/BANCO/i.test(c.name)?'Banco de errores':(c.name.charAt(0)+c.name.slice(1).toLowerCase());return '<a class="vc-tool" href="'+esc(c.url)+'"><i>'+i+'</i>'+esc(t)+'</a>';}).join('')+'</div>';
  h+='<h4>Tus ejercicios</h4>';
  var box=document.createElement('div');box.className='vc';box.id='vc-root';box.innerHTML=h;
  li0.insertBefore(box,li0.firstChild);
  /* avisos (desbloquear / regalar) en dos cuadrados */
  var sts=box.querySelectorAll(':scope>.vc-strip');if(sts.length>=2){var duo=document.createElement('div');duo.className='vc-duo';sts[0].parentNode.insertBefore(duo,sts[0]);[].forEach.call(sts,function(x){duo.appendChild(x);});}
  /* Cursos que te recomendamos: arriba, debajo de los avisos */
  var slot=box.querySelector('#vc-reco-slot');
  [].slice.call(ul.querySelectorAll(':scope>li.modtype_label .ve-reco')).forEach(function(r,i){var li=r.closest('li.modtype_label');if(i===0)slot.appendChild(r);if(li)li.classList.add('vc-hide');});
  trialInit(slot);
  /* tarjetas */
  if(meet){var ml=document.getElementById('module-'+meet.id);if(ml)ml.classList.add('vc-hide');}
  tools.forEach(function(c){var el=document.getElementById('module-'+c.id);if(el)el.classList.add('vc-hide');});
  acts.forEach(function(c){
    var el=document.getElementById('module-'+c.id);if(!el)return;var f=friendly(c),a=el.querySelector('.activityname a, a.aalink');
    if(f&&a&&!el.querySelector('.vc-fn')){
      var fn=document.createElement('span');fn.className='vc-fn';fn.innerHTML='<b>'+esc(f.t)+'</b>'+(f.s?'<small>'+esc(f.s)+'</small>':'');
      a.appendChild(fn);veIcon(el,f.i,{ue:'GRAM',vo:'VOC',rd:'READ',li:'LISTEN',wr:'WRIT',sp:'WRIT'}[f.k]);el.classList.add('vc-card');
    }
    if(nx&&nx.id===c.id)el.classList.add('vc-nx');
  });
  groupCards(ul,acts,box);
  /* si no se oculta ninguna actividad, se ven también las etiquetas que no son avisos (vídeo, etc.) */
  setTimeout(function(){var sk2=streak(),m=box.querySelector('.vc-m');if(m&&sk2!==null&&sk===null)m.textContent='🔥 '+sk2+' '+(sk2===1?'día':'días')+' · Ejercicios nuevos cada 2 semanas';},2500);
}
/* ---- Prueba gratis 7 días de los cursos recomendados (auto-matriculación con clave de grupo) ---- */
var TRIAL_ON=false; /* false = solo lo ven administradores (vista previa) */
var TRIAL={ /* enlace de Stripe del curso -> [id del curso en Moodle, clave del grupo «Prueba gratuita 7 días»] */
  'aFa00jdKw4zI6g3eCq1VK2I':[108,'Prueba108-43pwht'],
  'bJe3cvdKwfemawj51Q1VK2J':[109,'Prueba109-ubr7me'],
  '00w4gz35SaY633R3XM1VK2L':[110,'Prueba110-mx2nsz']
};
var TRIAL_CSS='.vc-try{background:#b4d4b9;color:#1b263b!important;border:0;border-radius:999px;padding:7px 16px;font-weight:700;font-size:.92em;font-family:inherit;cursor:pointer;text-decoration:none!important;white-space:nowrap}.vc-try[disabled]{opacity:.6;cursor:default}.vc-try.go{background:#1b263b;color:#fff!important}.vc-try-note{flex-basis:100%;font-size:.88em;color:#55606e;margin-top:-2px}.vc-try-note b{color:#1b263b}';
function isAdmin(){return !!document.querySelector('a[href*="/admin/search.php"],a[href$="/admin/index.php"]');}
function trialPage(cid){return fetch(M.cfg.wwwroot+'/enrol/index.php?id='+cid,{credentials:'same-origin'}).then(function(r){
  if(/\/course\/view\.php/.test(r.url))return {st:'in'};
  return r.text().then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var inp=d.querySelector('form input[name=enrolpassword]');return inp?{st:'can',form:inp.form}:{st:'used'};});
});}
function trialInit(slot){
  if(!(TRIAL_ON||isAdmin()||localStorage.getItem('veTrialPreview')))return;
  if(!document.getElementById('vc-try-css')){var s=document.createElement('style');s.id='vc-try-css';s.textContent=TRIAL_CSS;document.head.appendChild(s);}
  var rows=[];
  [].forEach.call(slot.querySelectorAll('a[href*="buy.stripe.com/"]'),function(a){
    var k=(a.getAttribute('href').match(/buy\.stripe\.com\/([A-Za-z0-9]+)/)||[])[1],t=TRIAL[k];if(!t)return;
    var b=document.createElement('button');b.type='button';b.className='vc-try';b.textContent='🎁 Probar gratis 7 días';b.disabled=true;
    a.parentNode.insertBefore(b,a);rows.push({a:a,b:b,cid:t[0],key:t[1]});
  });
  if(!rows.length)return;
  var checked=false,det=slot.querySelector('details');
  function check(){if(checked)return;checked=true;
    /* de uno en uno, para no cargar el servidor */
    rows.reduce(function(p,x){return p.then(function(){return trialPage(x.cid).then(function(r){paint(x,r.st);}).catch(function(){x.b.style.display='none';});});},Promise.resolve());
  }
  function paint(x,st){
    var b=x.b;b.disabled=false;
    if(st==='in'){var g=document.createElement('a');g.className='vc-try go';g.href=M.cfg.wwwroot+'/course/view.php?id='+x.cid;g.textContent='▶ Entrar al curso';b.replaceWith(g);x.b=g;}
    else if(st==='used'){b.remove();var n=document.createElement('div');n.className='vc-try-note';n.innerHTML='Tu semana de prueba ya ha terminado. <b>Desbloquéalo con tu 75 % de descuento</b> y sigues donde lo dejaste.';x.a.parentNode.appendChild(n);}
    else b.onclick=function(){start(x);};
  }
  function start(x){
    var b=x.b;b.disabled=true;b.textContent='Abriendo tu prueba…';
    trialPage(x.cid).then(function(r){
      if(r.st==='in'){location.href=M.cfg.wwwroot+'/course/view.php?id='+x.cid;return;}
      if(r.st!=='can'){paint(x,'used');return;}
      var fd=new FormData(r.form);fd.set('enrolpassword',x.key);
      var sb=r.form.querySelector('[type=submit][name]');if(sb)fd.set(sb.name,sb.value);
      return fetch(new URL(r.form.getAttribute('action')||'/enrol/index.php',M.cfg.wwwroot+'/').href,{method:'POST',body:fd,credentials:'same-origin'}).then(function(){
        return trialPage(x.cid).then(function(r2){
          if(r2.st==='in')location.href=M.cfg.wwwroot+'/course/view.php?id='+x.cid;
          else{b.disabled=false;b.textContent='🎁 Probar gratis 7 días';var n=document.createElement('div');n.className='vc-try-note';n.textContent='No hemos podido abrir la prueba. Escríbenos y te la activamos.';x.a.parentNode.appendChild(n);}
        });
      });
    }).catch(function(){b.disabled=false;b.textContent='🎁 Probar gratis 7 días';});
  }
  if(det){if(det.open)check();det.addEventListener('toggle',function(){if(det.open)check();});}else check();
}
function run(){
  if(window.__vcRan)return;var cid=enabled();if(!cid)return;window.__vcRan=1;
  if(!document.getElementById('vc-css')){var s=document.createElement('style');s.id='vc-css';s.textContent=CSS;document.head.appendChild(s);}
  document.body.classList.add('vc-on');
  getState(cid).then(function(st){render(cid,st);}).catch(function(e){document.body.classList.remove('vc-on');if(window.console)console.warn('VE CLASE',e);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
