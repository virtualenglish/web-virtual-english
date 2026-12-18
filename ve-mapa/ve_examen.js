/* VE EXAMEN · portada visual de cursos de examen (Cambridge / Aptis) · Virtual English */
(function(){
'use strict';
var CFG=window.VE_EXAMEN||{};
var BASE=(function(){var s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^\/]*$/,''):'';})();
var EX={89:{n:'Cambridge B2 First',k:'B2',t:'c'},51:{n:'Cambridge C1 Advanced',k:'C1',t:'c'},104:{n:'Cambridge C2 Proficiency',k:'C2',t:'c'},37:{n:'Aptis General',k:'AG',t:'a'},100:{n:'Aptis Advanced',k:'AA',t:'a'}};
/* información de cada parte: [nombre, qué es, minutos recomendados, consejo de Donky] */
var TIP={
 mcc:'Lee el texto entero antes de elegir: muchas veces la respuesta depende de la palabra que va justo después del hueco (collocations y preposiciones).',
 oc:'Piensa en palabras «pequeñas»: preposiciones, artículos, pronombres, auxiliares, conectores. Solo una palabra por hueco.',
 wf:'Mira qué tipo de palabra falta (sustantivo, adjetivo, verbo, adverbio) y si va en negativo o en plural.',
 kwt:'No cambies la palabra dada y usa de 2 a 5 palabras (las contracciones cuentan como 2). Comprueba que el significado es el mismo.',
 mcr:'Lee primero la pregunta, localiza la parte del texto y descarta opciones que dicen algo que el texto no dice.',
 gap:'Fíjate en las palabras de referencia (this, they, however, also) al principio y al final de cada párrafo que quitaron.',
 mm:'Lee primero las preguntas y busca sinónimos en los textos: casi nunca repiten las mismas palabras.',
 ctm:'Primero resume en una frase la opinión de cada autor sobre el tema; después compara quién está de acuerdo con quién.',
 ap1:'Lee la frase completa: el hueco suele depender de una palabra del principio de la frase.',
 ap2:'Busca el orden lógico: tiempo (first, then, later) y referencias (he, this, it) que conectan una frase con la anterior.',
 ap3:'Subraya en cada texto la idea principal y relaciónala con las preguntas por sinónimos.',
 ap4:'Lee el primer y el último párrafo para entender el tema; luego elige el título que resume cada párrafo.'};
var PARTS={
 c:{1:['Multiple-choice cloze','8 huecos · elige A, B, C o D',10,'mcc'],2:['Open cloze','8 huecos · escribe una palabra',10,'oc'],3:['Word formation','8 huecos · transforma la palabra',10,'wf'],4:['Key word transformations','6 frases · reescribe con la palabra dada',15,'kwt'],
    5:['Multiple choice','6 preguntas sobre un texto largo',15,'mcr']},
 B2:{6:['Gapped text','6 párrafos para colocar',15,'gap'],7:['Multiple matching','10 preguntas · varios textos',15,'mm']},
 C1:{6:['Cross-text multiple matching','4 preguntas · 4 opiniones',12,'ctm'],7:['Gapped text','6 párrafos para colocar',15,'gap'],8:['Multiple matching','10 preguntas · varios textos',15,'mm']},
 C2:{6:['Gapped text','7 párrafos para colocar',18,'gap'],7:['Multiple matching','10 preguntas · varios textos',15,'mm']},
 a:{1:['Comprensión de frases','elige la palabra que completa cada frase',7,'ap1'],2:['Orden del texto','ordena las frases de un texto',7,'ap2'],3:['Textos cortos','relaciona opiniones o ideas',8,'ap3'],4:['Texto largo','elige el título de cada párrafo',13,'ap4']}};
function partInfo(ex,p){var x=(PARTS[ex.k]&&PARTS[ex.k][p])||(PARTS[ex.t]&&PARTS[ex.t][p]);return x?{n:x[0],d:x[1],m:x[2],tip:TIP[x[3]]}:null;}

function uid(){var a=document.querySelector('.logininfo a[href*="/user/profile.php?id="]')||document.querySelector('a[href*="/user/profile.php?id="]');var m=a&&a.href.match(/id=(\d+)/);return m?+m[1]:0;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function isAdmin(){return !!document.querySelector('a[href*="/admin/search.php"],a[href$="/admin/index.php"]');}
function enabled(){
  if(!/\/course\/view\.php$/.test(location.pathname))return false;
  if(!/^page-course-view-/.test(document.body.id||''))return false;
  if(document.body.classList.contains('editing'))return false;
  var cid=+(window.M&&M.cfg&&M.cfg.courseId)||0;
  if(!cid||!EX[cid]||(CFG.courses||[]).indexOf(cid)<0)return false;
  var u=CFG.users||[];if(u.length&&u.indexOf(uid())<0)return false;
  return cid;
}
function veIcon(el,emo,name){var c=el.querySelector('.activityiconcontainer');if(!c||c.dataset.veic||/DONKY|CONVERSA/i.test(name||''))return;var n=(name||'').toUpperCase();
  var bg=/LISTEN/.test(n)?'#efe7f7':(/READ/.test(n)?'#e6f1e8':(/GRAM/.test(n)?'#e3ecf7':(/TEST|EXAM|SIMULACRO/.test(n)?'#fbf1d6':(/VOC|WRIT|SPEAK|DONKY|CONVERSA|DICTADO/.test(n)?'#fdeedd':'#e6f1e8'))));
  c.dataset.veic=1;c.innerHTML='<span aria-hidden="true" style="font-size:22px;line-height:1">'+emo+'</span>';c.style.setProperty('background',bg,'important');c.style.setProperty('border-radius','12px','important');c.classList.add('ve-ic');}
function getState(cid){
  return fetch(M.cfg.wwwroot+'/lib/ajax/service.php?sesskey='+M.cfg.sesskey+'&info=core_courseformat_get_state',{method:'POST',credentials:'same-origin',body:JSON.stringify([{index:0,methodname:'core_courseformat_get_state',args:{courseid:cid}}])})
  .then(function(r){return r.json();}).then(function(r){if(!r[0]||r[0].error)throw new Error('state');return JSON.parse(r[0].data);});
}
var SK={u:{n:'Use of English',c:'#1b263b',i:1},g:{n:'Grammar & Vocabulary',c:'#1b263b',i:1},r:{n:'Reading',c:'#3a6ea5',i:2},l:{n:'Listening',c:'#7a5cb0',i:3},w:{n:'Writing con Donky',c:'#e8833a',i:4},s:{n:'Speaking con Donky',c:'#e8833a',i:5}};
function secKind(t){t=(t||'').toUpperCase();
  if(/^USE OF ENGLISH TEST/.test(t))return 'u';if(/^VOCABULARY TEST/.test(t))return 'v';if(/^GRAMMAR TEST/.test(t))return 'gr';if(/^READING TEST/.test(t))return 'r';
  if(/^LISTENING/.test(t))return 'l';if(/^WRITING/.test(t))return 'w';if(/^SPEAKING/.test(t))return 's';if(/^SIMULACRO/.test(t))return 'sim';if(/^EX[AÁ]MENES ORALES/.test(t))return 'oral';if(/INFORMACI/.test(t))return 'i';return 'o';}

function model(cid,st){
  var cms={};st.cm.forEach(function(c){cms[c.id]=c;});
  var secs=[],total=0,done=0,next=null,s0=null;
  st.section.forEach(function(s){
    var all=(s.cmlist||[]).map(function(id){return cms[id];}).filter(function(c){return c&&c.uservisible!==false&&c.visible!==false;});
    if(s.visible===false)return;
    var kind=+s.number===0&&!/INFORMACI/i.test(s.title)?'z':secKind(s.title);
    var items=all.filter(function(c){return c.module!=='label';}).map(function(c){var tr=('completionstate' in c)&&c.istrackeduser;return {c:c,tr:tr,d:tr&&(+c.completionstate===1||+c.completionstate===2),l:c.accessvisible===false&&!isAdmin()};});
    var trk=items.filter(function(i){return i.tr;}),sd=trk.filter(function(i){return i.d;}).length;
    var m=(s.title||'').match(/TEST\s+(\d+)/i);
    var sec={s:s,kind:kind,num:m?+m[1]:0,items:items,trk:trk,done:sd,all:all};
    sec.locked=items.length>0&&items.every(function(i){return i.l;});
    sec.complete=trk.length>0&&sd===trk.length;
    if(kind!=='z'&&kind!=='i'){total+=trk.length;done+=sd;}
    if(+s.number===0)s0=sec;
    secs.push(sec);
  });
  var order=['u','v','r','gr','l','w','s','sim'];
  /* siguiente: primer pendiente siguiendo el orden de las secciones */
  secs.forEach(function(sec){if(sec.kind==='z'||sec.kind==='i')return;sec.items.forEach(function(i){if(!next&&i.tr&&!i.d&&!i.l&&i.c.url){next=i;next.sec=sec;}});});
  return {secs:secs,total:total,done:done,next:next,pct:total?Math.round(done*100/total):0,find:function(re,mod){var r=null;secs.forEach(function(s){if(s.kind!=='z'&&s.kind!=='i'&&s.kind!=='o')return;s.all.forEach(function(c){if(!r&&(!mod||c.module===mod)&&re.test((c.name||'').toUpperCase()))r=c;});});return r;}};
}
function partOf(c){var m=(c.name||'').match(/PART\s+(\d+)/i);return m?+m[1]:0;}
function friendly(ex,c,sec){
  var n=(c.name||'').toUpperCase(),p=partOf(c);
  if(p&&(sec.kind==='u'||sec.kind==='r')){var pi=partInfo(ex,p);return {t:'Part '+p+(pi?' · '+pi.n:''),s:pi?pi.d+' · ≈ '+pi.m+' min':'',p:p,pi:pi};}
  var v=n.match(/\((\d+-\d+)\)/);if(v&&sec.kind==='v')return {t:'Preguntas '+v[1],s:'5 preguntas de vocabulario · ≈ 3 min'};
  if(/WRITING PRACTICE (\d)/.test(n))return {t:'Writing '+n.match(/WRITING PRACTICE (\d)/)[1]+' con Donky',s:'Escribe y Donky te corrige al momento'};
  if(/SPEAKING PRACTICE (\d)/.test(n))return {t:'Speaking '+n.match(/SPEAKING PRACTICE (\d)/)[1]+' con Donky',s:'Habla y Donky te evalúa'};
  if(/LISTENING - TEST (\d)/.test(n))return {t:'Listening · Test '+n.match(/LISTENING - TEST (\d)/)[1],s:'Test completo con audio'};
  if(/GRAMMAR \(EXAMEN ALEATORIO\)/.test(n))return {t:'Grammar · examen aleatorio',s:'25 preguntas distintas cada vez'};
  return null;
}

var CSS='\
.vx{--navy:#1b263b;--navy2:#2c3e5c;--mint:#b4d4b9;--mint2:#e6f1e8;--mut:#5b6678;--line:#e2e9e4;--s1:#2f8a5f;font-family:"League Spartan",system-ui,sans-serif;color:var(--navy);margin:0 0 24px}\
.vx *{box-sizing:border-box}.vx a{text-decoration:none!important}\
.vx-btn{display:inline-flex;align-items:center;gap:8px;background:var(--mint);color:var(--navy)!important;font-weight:800;border-radius:12px;padding:12px 18px;font-size:16px;white-space:nowrap;border:0;cursor:pointer;font-family:inherit}\
.vx-btn.dk{background:var(--navy);color:#fff!important}.vx-btn.sm{padding:7px 12px;font-size:14px;border-radius:10px}\
.vx-hero{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:22px;align-items:center;background:linear-gradient(120deg,var(--navy),var(--navy2));color:#fff;border-radius:18px;padding:20px 24px}\
.vx-ring{width:96px;height:96px;border-radius:50%;display:grid;place-items:center}\
.vx-ring b{width:76px;height:76px;border-radius:50%;background:var(--navy);display:grid;place-items:center;font-size:25px;line-height:1;text-align:center;color:#fff}\
.vx-ring small{display:block;font-size:11px;font-weight:600;color:var(--mint)}\
.vx-hero h3{margin:0;font-size:24px;color:#fff;font-weight:800;line-height:1.15}\
.vx-next{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.09);border-radius:12px;padding:8px 10px;margin-top:10px;max-width:560px;color:#fff!important}\
.vx-next small{display:block;color:#b9c6d6;font-size:13px}\
.vx-ic{width:40px;height:40px;flex:none;border-radius:11px;display:grid;place-items:center;color:#fff;font-size:19px;background:var(--navy2)}\
.vx-chips{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.vx-chip{background:rgba(255,255,255,.12);border-radius:99px;padding:4px 11px;font-size:14px;color:#fff;border:0;font-family:inherit;cursor:default}\
button.vx-chip{cursor:pointer;text-decoration:underline dotted}\
.vx-date{display:none;align-items:center;gap:8px;margin-top:10px;background:#fff;color:var(--navy);border-radius:12px;padding:8px 10px;flex-wrap:wrap}\
.vx-date.on{display:flex}.vx-date input{font-size:16px;border:1px solid var(--line);border-radius:8px;padding:5px 8px;font-family:inherit}\
.vx-hr{display:grid;gap:8px;justify-items:end}.vx-hr .sub{font-size:13px;color:#b9c6d6;text-align:right}\
.vx-tools{display:flex;justify-content:space-between;gap:6px;margin:16px 4px 2px;padding:10px 6px;border-bottom:1px solid var(--line)}\
.vx-tool{background:none;border-radius:12px;padding:4px 2px;flex:1;text-align:center;font-weight:700;font-size:14px;color:var(--navy)!important;cursor:pointer;border:0;font-family:inherit;transition:transform .15s}\
.vx-tool:hover{transform:translateY(-2px)}.vx-tool i{display:grid;place-items:center;width:44px;height:44px;margin:0 auto 4px;border-radius:50%;background:var(--mint2);font-style:normal;font-size:21px}.vx-tool{font-size:13px!important;font-weight:600!important}\
.vx-tool i img{width:44px;height:44px;border-radius:50%;vertical-align:top}.vx-tool.off{opacity:.45;cursor:default}\
.vx-hd{display:flex;align-items:baseline;justify-content:space-between;margin:22px 2px 10px;gap:12px;flex-wrap:wrap}.vx-hd h4{margin:0;font-size:21px;font-weight:800}.vx-hd span{color:var(--mut);font-size:14.5px}\
.vx-sk{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}\
.vx-skc{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;display:flex;flex-direction:column;color:var(--navy)!important;transition:transform .15s,box-shadow .15s}\
.vx-skc:hover{transform:translateY(-3px);box-shadow:0 8px 20px rgba(27,38,59,.12)}\
.vx-skc img{width:100%;aspect-ratio:4/2.6;object-fit:cover;display:block;background:var(--mint)}\
.vx-skc .b{padding:10px 12px 12px}.vx-skc b{font-size:16.5px;font-weight:800}.vx-skc small{display:block;color:var(--mut);font-size:13.5px;margin:2px 0 8px}\
.vx-bar{height:7px;border-radius:9px;background:#e8ecef;overflow:hidden}.vx-bar i{display:block;height:100%;border-radius:9px}\
.vx-mxw{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px;overflow-x:auto}\
table.vx-mx{border-collapse:separate;border-spacing:5px;width:100%;margin:0}\
.vx-mx th{font-size:13px;color:var(--mut);font-weight:700;text-align:center;padding:0;border:0;background:none}\
.vx-mx tr.g th{font-size:14px;color:var(--navy);font-weight:800}\
.vx-mx td{height:36px;border-radius:9px;text-align:center;font-weight:800;font-size:14px;background:#eef0f2;color:#a3abb6;padding:0;border:0;min-width:54px}\
.vx-mx td a{display:grid;place-items:center;width:100%;height:36px;color:inherit!important;border-radius:9px}\
.vx-mx td a:hover{box-shadow:inset 0 0 0 2px var(--navy)}\
.vx-mx td.r{background:none;text-align:left;color:var(--navy);white-space:nowrap;font-size:14.5px;min-width:0}\
.vx-mx td.r a{display:inline;height:auto}\
.vx-mx td.d{background:var(--s1);color:#fff}.vx-mx td.h{background:#9fcfa8;color:var(--navy)}.vx-mx td.n{background:var(--navy);color:#fff;box-shadow:0 0 0 3px var(--mint)}.vx-mx td.l{background:repeating-linear-gradient(45deg,#f1f3f5 0 4px,#e3e7eb 4px 8px)}\
.vx-leg{display:flex;flex-wrap:wrap;gap:12px;margin:10px 2px 0;font-size:14px;color:var(--mut)}\
.vx-leg b{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:5px}\
.vx-orals{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.vx-oral{display:flex;flex-direction:column;align-items:center;gap:6px;background:#1b263b;color:#fff!important;border-radius:14px;padding:14px 10px;text-decoration:none!important;text-align:center}.vx-oral img{width:54px;height:54px;border-radius:50%;background:#b4d4b9;object-fit:cover}.vx-oral b{font-size:15px}.vx-oral small{opacity:.8}.vx-oral span{background:#b4d4b9;color:#1b263b;border-radius:8px;padding:4px 10px;font-weight:700;font-size:13px}.vx-oral span.ok{background:#2f8a5f;color:#fff}.vx-oral:hover{filter:brightness(1.15)}\
.vx-sims{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}\
.vx-sim{background:linear-gradient(140deg,var(--navy),var(--navy2));color:#fff;border-radius:16px;padding:16px}\
.vx-sim h5{margin:0 0 2px;font-size:20px;color:#fff;font-weight:800}.vx-sim small{color:#b9c6d6}\
.vx-pp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}\
.vx-pp a{background:rgba(255,255,255,.08);border-radius:10px;padding:8px 10px;font-size:14px;font-weight:700;display:flex;justify-content:space-between;gap:6px;color:#fff!important}\
.vx-pp a:hover{background:rgba(255,255,255,.16)}.vx-pp .ok{color:var(--mint)}\
.vx-cert{border:1.5px dashed #e2c46a;background:linear-gradient(160deg,#fff9e6,#fff);border-radius:16px;padding:16px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--navy)!important}\
.vx-cert i{font-style:normal;font-size:44px}.vx-cert small{color:var(--mut)}\
.vx-meta{margin-top:12px;color:#b9c6d6;font-size:14.5px}.vx-meta button{background:none;border:0;padding:0;color:var(--mint);font:inherit;font-weight:700;cursor:pointer}.vx-next2{margin-top:6px;color:#cfd9e6;font-size:15.5px}.vx-next2 b{color:#fff}.vx-hero .vx-btn{padding:15px 26px;font-size:18px}.vx-mx tr.vx-more{display:none}.vx-mxw.all tr.vx-more{display:table-row}.vx-all{display:block;margin:8px auto 0;background:none;border:0;color:var(--navy);font:700 14.5px "League Spartan",system-ui,sans-serif;cursor:pointer;text-decoration:underline}details.vx-fold>summary{list-style:none;cursor:pointer}details.vx-fold>summary::-webkit-details-marker{display:none}details.vx-fold>summary .vx-hd h4:after{content:" ▾";color:var(--mut);font-size:15px}details.vx-fold[open]>summary .vx-hd h4:after{content:" ▴"}body.vx-sec li.activity [data-action=toggle-manual-completion]{background:transparent!important;border:1.5px solid #cfd6dd!important;color:#5b6678!important;border-radius:99px!important;font:600 13px "League Spartan",system-ui,sans-serif!important;padding:4px 12px!important;box-shadow:none!important}body.vx-sec li.activity [data-action=toggle-manual-completion][data-toggletype="manual:undo"]{background:#e6f1e8!important;border-color:#e6f1e8!important;color:#2f8a5f!important}li.activity .vx-ok{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#2f8a5f;color:#fff;font-size:12px;margin-left:8px;vertical-align:2px}body.vx-on .course-content ul.topics{display:none!important}\
body.vx-on .ve-pg,body.vx-sec .ve-pg{display:none!important}\
body.vx-sec li#section-0{display:none!important}\
body.vx-sec li.section>.course-section-header{display:none!important}body.vx-sec li.section>.collapse{display:block!important}\
.vx-ban{display:grid;grid-template-columns:280px minmax(0,1fr);border-radius:16px;overflow:hidden;background:var(--navy);color:#fff;margin-bottom:14px}\
.vx-ban img{width:100%;height:100%;min-height:170px;object-fit:cover;background:var(--mint)}\
.vx-ban .c{padding:18px 24px}.vx-ban .k{color:var(--mint);font-weight:700;letter-spacing:.4px}\
.vx-ban h3{margin:2px 0 6px;font-size:30px;color:#fff;font-weight:800}.vx-ban .bk{display:inline-block;color:#b9c6d6!important;font-size:14px;margin-bottom:6px}\
.vx-ban .goal{color:#cfd9e6;font-size:15.5px}\
.vx-nav{display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-top:14px}.vx-nav a.pv{color:#b9c6d6!important;font-size:14px;font-weight:600}\
.vx-nav a.nt,a.vx-ntb{display:inline-flex;align-items:center;gap:8px;background:#b4d4b9;color:#1b263b!important;border-radius:14px;padding:12px 22px;font-size:18px;font-weight:800;text-decoration:none!important;box-shadow:0 4px 14px rgba(0,0,0,.18);transition:transform .15s}\
.vx-nav a.nt:hover,a.vx-ntb:hover{transform:translateY(-2px)}\
.vx-ntw{text-align:center;margin:22px 0 8px}a.vx-ntb{background:#1b263b;color:#fff!important;font-size:19px;padding:14px 28px}\
.vx-tip{display:flex;gap:12px;align-items:center;background:#fff3e8;border-radius:14px;padding:12px 14px;margin:12px 0;font-size:15.5px;color:var(--navy)}\
.vx-tip img{width:50px;height:50px;border-radius:50%;flex:none}\
li.activity .vx-fn{display:block;font-family:"League Spartan",system-ui,sans-serif;color:#1b263b;line-height:1.2}\
li.activity .vx-fn b{font-size:16.5px;font-weight:800}li.activity .vx-fn small{display:block;font-size:13.5px;color:#5b6678;font-weight:500}\
li.activity.vx-has-fn .instancename{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
li.activity.vx-nx .activity-item{outline:2.5px solid #1b263b;outline-offset:-2px}\
@media (prefers-reduced-motion:reduce){.vx-skc,.vx-tool{transition:none}}\
@media (max-width:900px){.vx-sk{grid-template-columns:repeat(2,minmax(0,1fr))}.vx-hero{grid-template-columns:auto minmax(0,1fr)}.vx-hr{grid-column:1/-1;justify-items:start}.vx-hr .sub{text-align:left}}\
@media (max-width:600px){.vx-hero{padding:16px;gap:14px}.vx-ring{width:72px;height:72px}.vx-ring b{width:56px;height:56px;font-size:19px}.vx-hero h3{font-size:19px}.vx-hr .vx-btn{width:100%;justify-content:center}\
.vx-tools{overflow-x:auto;justify-content:flex-start}.vx-tool{flex:0 0 72px}.vx-hero .vx-btn{width:100%;justify-content:center}\
.vx-sk{grid-template-columns:minmax(0,1fr);gap:8px}.vx-skc{flex-direction:row;align-items:center}.vx-skc img{width:78px;height:62px;aspect-ratio:auto;border-radius:10px;margin:8px 0 8px 8px}.vx-skc .b{flex:1}\
.vx-ban{grid-template-columns:1fr}.vx-ban img{min-height:0;height:130px}.vx-ban h3{font-size:24px}.vx-mx td{min-width:40px;font-size:12.5px}}\
';
function injectCSS(){if(document.getElementById('vx-css'))return;var s=document.createElement('style');s.id='vx-css';s.textContent=CSS;document.head.appendChild(s);}
function anchor(){return document.querySelector('#region-main .course-content')||document.querySelector('#region-main [role="main"]');}
function cap(t){return t.charAt(0)+t.slice(1).toLowerCase().replace(/english/,'English').replace(/donky/,'Donky');}
function secUrl(cid,n){return M.cfg.wwwroot+'/course/view.php?id='+cid+'&section='+n;}
function streak(){var p=document.getElementById('ve-ra-pill');var m=p&&(p.getAttribute('title')||'').match(/(\d+)/);return m?+m[1]:null;}
function firstName(){var a=document.querySelector('.logininfo a[href*="/user/profile.php"]');return a?a.textContent.trim().split(/\s+/)[0]:'';}
function daysTo(d){if(!d)return null;var p=d.split('-');var t=new Date(+p[0],+p[1]-1,+p[2]);var n=new Date();n.setHours(0,0,0,0);return Math.round((t-n)/864e5);}
function fmtDate(d){var p=d.split('-');var ms=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];return (+p[2])+' de '+ms[+p[1]-1];}

/* ---------- PORTADA ---------- */
function renderMap(cid,md){
  var ex=EX[cid],nm=firstName(),nx=md.next,pct=md.pct;
  var dkey='vx_fecha_'+cid,fecha=ls(dkey),dd=daysTo(fecha);
  var title=(dd!==null&&dd>=0)?(nm?nm+', tu ':'Tu ')+ex.n+(dd===0?' es HOY. ¡A por ello!':' es en '+dd+' '+(dd===1?'día':'días')):(nm?'¡Vamos, '+nm+'! ':'')+'Prepárate para el '+ex.n;
  var pend=md.total-md.done,sub='';
  if(dd!==null&&dd>0&&pend>0){var pd=Math.ceil(pend/dd);sub='Con '+pd+' '+(pd===1?'actividad':'actividades')+' al día llegas a todo';}
  var h='<div class="vx-hero"><div class="vx-ring" style="background:conic-gradient(#b4d4b9 0 '+pct+'%,rgba(255,255,255,.15) 0)"><b>'+pct+'%<small>preparado</small></b></div><div style="min-width:0"><h3>'+esc(title)+'</h3>';
  if(nx){var f=friendly(ex,nx.c,nx.sec)||{t:nx.c.name,s:''};h+='<div class="vx-next2">Te toca: <b>'+esc(cap(nx.sec.s.title))+' · '+esc(f.t)+'</b></div>';}
  var sk=streak();
  h+='<div class="vx-meta">'+(sk!==null?'🔥 '+sk+' '+(sk===1?'día':'días')+' · ':'')+md.done+' de '+md.total+' actividades · <button data-vx="fecha">📅 '+(fecha?'Examen el '+fmtDate(fecha):'Pon la fecha de tu examen')+'</button></div>';
  h+='<div class="vx-date" id="vx-date"><b>Fecha de tu examen:</b><input type="date" id="vx-fi" value="'+esc(fecha||'')+'"><button class="vx-btn dk sm" data-vx="guardar">Guardar</button>'+(fecha?'<button class="vx-btn sm" data-vx="borrar">Quitar</button>':'')+'</div></div>';
  h+='<div class="vx-hr">'+(nx?'<a class="vx-btn" href="'+esc(nx.c.url)+'">Continuar ▶</a>':'')+(sub?'<span class="sub">'+esc(sub)+'</span>':'')+'</div></div>';
  /* herramientas */
  var guide=md.find(/GU[IÍ]A DEL EXAMEN/),pdf=md.find(/GU[IÍ]A COMPLETA/),bank=md.find(/BANCO DE ERRORES/),cert=null,ruta=null;
  md.secs.forEach(function(s){s.items.forEach(function(i){if(i.c.module==='customcert')cert=i;});s.all.forEach(function(c){if(c.module==='label'&&/TU RUTA/.test((c.name||'').toUpperCase()))ruta=c;});});
  function tool(c,ico,txt){return c&&c.url&&c.accessvisible!==false?'<a class="vx-tool" href="'+esc(c.url)+'"><i>'+ico+'</i>'+txt+'</a>':(c?'<span class="vx-tool off"><i>'+ico+'</i>'+txt+' 🔒</span>':'');}
  h+='<div class="vx-tools">'+tool(guide,'🧭','Guía del examen')+tool(pdf,'📘','Guía en PDF')+
    '<button class="vx-tool" data-vx="donky"><i><img src="'+BASE+'img/donky.png" alt=""></i>Pregunta a Donky</button>'+tool(bank,'📒','Banco de errores')+
    (ruta?'<button class="vx-tool" data-vx="ruta" data-id="'+esc(ruta.id)+'"><i>🗓️</i>Mi ruta</button>':'')+
    '<a class="vx-tool" href="'+M.cfg.wwwroot+'/blocks/xp/index.php/ladder/'+cid+'"><i>🏆</i>Ranking</a>'+
    (cert?(cert.l||!cert.c.url?'<span class="vx-tool off"><i>🎓</i>Certificado 🔒</span>':'<a class="vx-tool" href="'+esc(cert.c.url)+'"><i>🎓</i>Certificado</a>'):'')+'</div>';
  /* destrezas */
  var PATHM=window.VE_CAMINO&&(VE_CAMINO.path||[]).indexOf(+cid)>=0;
  if(PATHM)h+='<div class="vx-hd"><h4>Tu camino</h4></div><div id="vt-slot"></div>';
  if(!PATHM){
  var groups=ex.t==='c'?[['u',['u']],['r',['r']],['l',['l']],['w',['w']],['s',['s']]]:[['g',['gr','v']],['r',['r']],['l',['l']],['w',['w']],['s',['s']]];
  h+='<div class="vx-hd"><h4>Las 5 partes del examen</h4></div><div class="vx-sk">';
  groups.forEach(function(g){
    var ss=md.secs.filter(function(s){return g[1].indexOf(s.kind)>=0;});if(!ss.length)return;
    var t=0,d=0;ss.forEach(function(s){t+=s.trk.length;d+=s.done;});
    var tgt=ss.filter(function(s){return !s.complete&&!s.locked;})[0]||ss[0];
    var tests=ss.filter(function(s){return s.num;}).length;
    var desc=g[0]==='u'||g[0]==='r'?tests+' tests':(g[0]==='g'?'Grammar aleatorio + '+tests+' tests de vocabulario':(g[0]==='l'?'Test con audio':ss[0].trk.length+' prácticas'));
    var k=SK[g[0]];
    h+='<a class="vx-skc" href="'+secUrl(cid,tgt.s.number)+'"><img src="'+BASE+'img/ex'+k.i+'.jpg" alt="" loading="lazy"><div class="b"><b>'+esc(k.n)+'</b><small>'+esc(desc)+' · '+d+' de '+t+'</small><div class="vx-bar"><i style="width:'+(t?Math.round(d*100/t):0)+'%;background:'+k.c+'"></i></div></div></a>';
  });
  h+='</div>';
  /* cuadrícula */
  var cols=[],rowsN={};
  function addCols(kind,label){
    var ss=md.secs.filter(function(s){return s.kind===kind&&s.num;});if(!ss.length)return;
    var parts={};ss.forEach(function(s){rowsN[s.num]=1;s.items.forEach(function(i){var p=partOf(i.c);if(p)parts[p]=1;});});
    var ps=Object.keys(parts).map(Number).sort(function(a,b){return a-b;});
    if(!ps.length)ps=[0];
    ps.forEach(function(p){cols.push({kind:kind,p:p,label:p?'Part '+p:'Vocabulary',grp:label});});
  }
  if(ex.t==='c')addCols('u','USE OF ENGLISH');else addCols('v','VOCABULARY');
  addCols('r','READING');
  var rows=Object.keys(rowsN).map(Number).sort(function(a,b){return a-b;});
  if(cols.length&&rows.length){
    h+='<details class="vx-fold" open><summary><div class="vx-hd"><h4>Tus tests, parte por parte</h4><span>Pulsa una casilla para ir a esa parte</span></div></summary><div class="vx-mxw"><table class="vx-mx"><tr class="g"><th></th>';
    var gs=[];cols.forEach(function(c){var l=gs[gs.length-1];if(l&&l.g===c.grp)l.n++;else gs.push({g:c.grp,n:1});});
    gs.forEach(function(g){h+='<th colspan="'+g.n+'">'+esc(g.g)+'</th>';});
    h+='</tr><tr><th></th>'+cols.map(function(c){return '<th>'+esc(c.label)+'</th>';}).join('')+'</tr>';
    var nRow=md.next&&md.next.sec&&md.next.sec.num||1,hid=0;
    rows.forEach(function(r){
      var more=r>3&&r!==nRow;if(more)hid++;
      h+='<tr'+(more?' class="vx-more"':'')+'><td class="r">Test '+r+'</td>';
      cols.forEach(function(c){
        var sec=md.secs.filter(function(s){return s.kind===c.kind&&s.num===r;})[0];
        if(!sec){h+='<td></td>';return;}
        var its=sec.items.filter(function(i){return c.p?partOf(i.c)===c.p:true;});
        if(!its.length){h+='<td></td>';return;}
        var tr=its.filter(function(i){return i.tr;}),dn=tr.filter(function(i){return i.d;}).length,lk=its.every(function(i){return i.l;});
        var isN=md.next&&its.indexOf(md.next)>=0;
        var cls=(tr.length&&dn===tr.length)?'d':(lk?'l':(isN?'n':(dn?'h':'')));
        var txt=cls==='d'?'✓':(lk?'🔒':(isN?'▶':(dn?dn+'/'+tr.length:'')));
        var url=its.length===1&&its[0].c.url&&!lk?its[0].c.url:secUrl(cid,sec.s.number);
        h+='<td class="'+cls+'"><a href="'+esc(url)+'" title="Test '+r+' · '+esc(c.label)+'">'+txt+'</a></td>';
      });
      h+='</tr>';
    });
    h+='</table><div class="vx-leg"><span><b style="background:#2f8a5f"></b>Hecha</span><span><b style="background:#9fcfa8"></b>A medias</span><span><b style="background:#1b263b"></b>La siguiente</span><span><b style="background:#eef0f2"></b>Pendiente</span></div>'+(hid?'<button class="vx-all" data-vx="all">Ver los '+rows.length+' tests</button>':'')+'</div></details>';
  }
  }
  /* simulacros */
  var simSec=md.secs.filter(function(s){return s.kind==='sim';})[0];
  if(simSec){
    var sims={};
    simSec.items.forEach(function(i){var m=(i.c.name||'').match(/SIMULACRO\s+(\d+)\s*·\s*(\d+)\s+(.+)$/i);if(!m)return;var n=+m[1],k=+m[2];sims[n]=sims[n]||{};var prev=sims[n][k];if(!prev||/DONKY/i.test(i.c.name))sims[n][k]={i:i,t:m[3].replace(/&amp;/g,'&').replace(/\s*\(.*$/,'')};});
    h+='<details class="vx-fold" open><summary><div class="vx-hd"><h4>🎯 La meta: simulacros de examen</h4><span>Exámenes completos, con el tiempo real</span></div></summary><div class="vx-sims">';
    Object.keys(sims).sort().forEach(function(n){
      var ps=sims[n],ks=Object.keys(ps).sort(),dn=ks.filter(function(k){return ps[k].i.d;}).length;
      h+='<div class="vx-sim"><h5>Simulacro '+n+'</h5><small>'+dn+' de '+ks.length+' partes hechas</small><div class="vx-pp">'+ks.map(function(k){var p=ps[k],t=cap(p.t);var ok=p.i.d;var url=p.i.c.url||secUrl(cid,simSec.s.number);
        return '<a href="'+esc(url)+'"><span>'+esc(t)+'</span><span class="'+(ok?'ok':'')+'">'+(ok?'✓':(p.i.l?'🔒':'▶'))+'</span></a>';}).join('')+'</div></div>';
    });
    if(cert)h+='<a class="vx-cert" href="'+esc(cert.l||!cert.c.url?secUrl(cid,simSec.s.number):cert.c.url)+'"><i>🎓</i><b>Certificado Virtual English</b><small>'+(cert.l||!cert.c.url?'Se desbloquea al completar el Simulacro 1':'¡Ya puedes descargarlo!')+'</small></a>';
    h+='</div></details>';
  }
  /* examenes orales con Donky */
  var oralSec=md.secs.filter(function(s){return s.kind==='oral';})[0];
  if(oralSec&&oralSec.items.length){
    var spkDone={};if(simSec)simSec.items.forEach(function(i){var m=(i.c.name||'').match(/SIMULACRO\s+(\d+)\s*·\s*\d+\s+SPEAKING/i);if(m&&i.d)spkDone[+m[1]]=1;});
    h+='<details class="vx-fold" open><summary><div class="vx-hd"><h4>🎙️ Exámenes orales con Donky</h4><span>El speaking completo, de principio a fin, con Donky de examinador</span></div></summary><div class="vx-orals">';
    oralSec.items.forEach(function(i,ix){var m=(i.c.name||'').match(/(\d+)/),n=m?+m[1]:ix+1,ok=spkDone[n];var url=i.c.url||secUrl(cid,oralSec.s.number);
      h+='<a class="vx-oral" href="'+esc(url)+'"><img src="'+BASE+'img/donky.png" alt=""><b>Examen oral '+n+'</b><small>Con los tiempos oficiales</small><span class="'+(ok?'ok':'')+'">'+(i.l?'🔒':(ok?'✓ Hecho':'▶ Empezar'))+'</span></a>';});
    h+='</div></details>';
  }
  var box=document.createElement('div');box.className='vx';box.id='vx-root';box.innerHTML=h;
  var a=anchor();if(!a)return;a.parentNode.insertBefore(box,a);
  if(PATHM){var tries=0,slot=box.querySelector('#vt-slot');(function go(){if(window.VE_CAMINO_PATH){window.VE_CAMINO_PATH(slot,+cid,window.__vxSt);}else if(tries++<40)setTimeout(go,150);})();}
  document.body.classList.add('vx-on');
  if(window.innerWidth<=600)[].forEach.call(box.querySelectorAll('details.vx-fold'),function(d){d.open=false;});
  box.addEventListener('click',function(e){
    var t=e.target.closest('[data-vx]');if(!t)return;var act=t.dataset.vx;
    if(act==='all'){e.preventDefault();t.parentNode.classList.add('all');t.remove();}
    if(act==='fecha'){e.preventDefault();document.getElementById('vx-date').classList.toggle('on');}
    if(act==='guardar'){e.preventDefault();var v=document.getElementById('vx-fi').value;if(v){ls(dkey,v);location.reload();}}
    if(act==='borrar'){e.preventDefault();try{localStorage.removeItem(dkey);}catch(x){}location.reload();}
    if(act==='donky'){e.preventDefault();var fab=document.getElementById('ve-dk-fab');if(fab)fab.click();}
    if(act==='ruta'){e.preventDefault();var el=document.getElementById('module-'+t.dataset.id);if(!el)return;var w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:10000;background:rgba(27,38,59,.6);display:grid;place-items:center;padding:20px';w.innerHTML='<div style="background:#fff;border-radius:20px;max-width:760px;width:100%;max-height:85vh;overflow:auto;padding:22px;position:relative"><button class="vx-btn sm" style="position:absolute;top:12px;right:12px">Cerrar ✕</button></div>';var c=el.querySelector('.contentwithoutlink,.no-overflow,.activity-altcontent')||el;w.firstChild.appendChild(c.cloneNode(true));w.addEventListener('click',function(ev){if(ev.target===w||ev.target.closest('.vx-btn'))w.remove();});document.body.appendChild(w);}
  });
}

/* ---------- SECCIÓN (un test, writing, speaking...) ---------- */
function renderSection(cid,n,md){
  var ex=EX[cid],sec=md.secs.filter(function(s){return +s.s.number===n;})[0];if(!sec)return;
  var li=document.getElementById('section-'+n);if(!li)return;var ul=li.querySelector('ul.section');if(!ul)return;
  document.body.classList.add('vx-sec');var cl=li.querySelector(':scope>.collapse');if(cl)cl.classList.add('show');
  var kk=sec.kind==='v'||sec.kind==='gr'?'g':sec.kind,k=SK[kk];
  var im=k?BASE+'img/ex'+k.i+'.jpg':(sec.kind==='sim'?BASE+'img/ex6.jpg':BASE+'img/ex2.jpg');
  var nx=md.next&&md.next.sec===sec?md.next:null;
  var same=md.secs.filter(function(s){return s.kind===sec.kind&&s.num;}),ix=same.indexOf(sec);
  var nav='';if(sec.num){var pv=same[ix-1],nt=same[ix+1];nav='<div class="vx-nav">'+(nt?'<a class="nt" href="'+secUrl(cid,nt.s.number)+'">Siguiente: Test '+nt.num+' ▶</a>':'')+(pv?'<a class="pv" href="'+secUrl(cid,pv.s.number)+'">◀ Test '+pv.num+'</a>':'')+'</div>';}
  var ttl=sec.s.title.charAt(0)+sec.s.title.slice(1).toLowerCase();
  var h='<div class="vx-ban"><img src="'+im+'" alt=""><div class="c"><a class="bk" href="'+M.cfg.wwwroot+'/course/view.php?id='+cid+'">← Volver a la portada del curso</a><div class="k">'+esc(ex.n.toUpperCase())+(k?' · '+esc(k.n.toUpperCase()):'')+'</div><h3>'+esc(ttl.replace(/english/,'English'))+'</h3><div class="vx-chips"><span class="vx-chip">✅ '+sec.done+' de '+sec.trk.length+' hechas</span>'+(sec.complete?'<span class="vx-chip">🏅 Completado</span>':'')+'</div>'+nav+'</div></div>';
  var tip=null;
  if(sec.kind==='u'||sec.kind==='r'){var tgt=nx||sec.items.filter(function(i){return i.tr&&!i.d;})[0];if(tgt){var pi=partInfo(ex,partOf(tgt.c));if(pi)tip='<b>Consejo de Donky para la Part '+partOf(tgt.c)+' ('+esc(pi.n)+'):</b> '+esc(pi.tip);}}
  if(tip)h+='<div class="vx-tip"><img src="'+BASE+'img/donky.png" alt="">'+'<div>'+tip+'</div></div>';
  var top=document.createElement('div');top.className='vx';top.id='vx-root';top.innerHTML=h;li.insertBefore(top,li.firstChild);
  if(sec.num&&same[ix+1]){var nb=document.createElement('div');nb.className='vx-ntw';nb.innerHTML='<a class="vx-ntb" href="'+secUrl(cid,same[ix+1].s.number)+'">Siguiente: Test '+same[ix+1].num+' ▶</a>';ul.parentNode.insertBefore(nb,ul.nextSibling);}
  var byId={};sec.items.forEach(function(i){byId[i.c.id]=i;});
  [].slice.call(ul.querySelectorAll(':scope>li.activity')).forEach(function(el){
    var id=(el.id||'').replace('module-','');var it=byId[id];if(!it)return;
    var f=friendly(ex,it.c,sec),a=el.querySelector('.activityname a, a.aalink');
    if(f&&a&&!el.querySelector('.vx-fn')){var fn=document.createElement('span');fn.className='vx-fn';fn.innerHTML='<b>'+esc(f.t)+'</b>'+(f.s?'<small>'+esc(f.s)+'</small>':'');a.appendChild(fn);el.classList.add('vx-has-fn');}
    var em=f&&f.p?(sec.kind==='u'?'🧩':'📖'):(/LISTEN/i.test(it.c.name)?'🎧':(/WRIT/i.test(it.c.name)?'✍️':(/SPEAK/i.test(it.c.name)?'🎙️':(/VOCAB|\(\d+-\d+\)/i.test(it.c.name)?'🧩':(/GRAMMAR/i.test(it.c.name)?'📘':(it.c.module==='customcert'?'🎓':(/SIMULACRO/i.test(it.c.name)?'🎯':'📄')))))));
    veIcon(el,em,sec.kind==='u'?'GRAM':(sec.kind==='r'?'READ':it.c.name));
    if(nx&&nx.c.id===id)el.classList.add('vx-nx');
  });
}

function run(){
  if(window.__vxRan)return;var cid=enabled();if(!cid)return;window.__vxRan=1;
  var n=+(new URLSearchParams(location.search).get('section')||0);
  injectCSS();if(!n)document.body.classList.add('vx-on');
  getState(cid).then(function(st){window.__vxSt=st;var md=model(cid,st);if(n)renderSection(cid,n,md);else renderMap(cid,md);})
  .catch(function(e){document.body.classList.remove('vx-on');if(window.console)console.warn('VE EXAMEN',e);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
