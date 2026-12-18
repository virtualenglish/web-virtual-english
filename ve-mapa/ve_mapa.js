/* VE MAPA · mapa de unidades + unidad por pasos + celebración (Virtual English) */
(function(){
'use strict';
var CFG=window.VE_MAPA||{};
var BASE=(function(){var s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^\/]*$/,''):'';})();
var LV={93:'A1',95:'A2',96:'B1',97:'B2',98:'C1',99:'C2',108:'Pronunciación',109:'Pronunciación avanzada',110:'Inglés para viajar',111:'Erasmus',112:'Trabajar en el extranjero',113:'Viajar a Estados Unidos'};
var STEPD108_={a:'el sonido explicado',p:'entrena el oído',k:'graba tu voz y Donky te corrige'};
var STEPDX={108:STEPD108_,109:STEPD108_,110:{a:'frases clave del viaje',p:'entiende lo que te dicen',k:'role-play, dictado y repite con Donky'}};STEPDX[111]={a:'frases clave',p:'entiende lo que te dicen',k:'role-play, dictado y repite con Donky'};STEPDX[112]=STEPDX[111];STEPDX[113]=STEPDX[111];
var CURMD=null;
function revRng(s){var secs=CURMD?CURMD.secs:[],us=[],seen=[];for(var i=0;i<secs.length;i++){var x=secs[i];if(x===s)break;if(x.type==='r')us=[];else if(x.type==='u')us.push(x.num);}return us.length?us[0]+'-'+us[us.length-1]:((s.num-1)*3+1)+'-'+(s.num*3);}
var STEP={a:{n:'Aprende',d:'vocabulario y gramática',c:'#2f8a5f',e:'📘'},p:{n:'Practica',d:'reading, listening y frases útiles',c:'#3a6ea5',e:'✏️'},k:{n:'Con Donky',d:'escribe, habla y escucha con corrección al momento',c:'#e8833a',e:''},t:{n:'Test',d:'demuestra lo que sabes',c:'#c99a1e',e:'🏁'}};
var ORDER=['a','p','k','t'];

function uid(){var a=document.querySelector('.logininfo a[href*="/user/profile.php?id="]')||document.querySelector('a[href*="/user/profile.php?id="]');var m=a&&a.href.match(/id=(\d+)/);return m?+m[1]:0;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function sentence(t){t=String(t).toLowerCase();return t.charAt(0).toUpperCase()+t.slice(1);}

function enabled(){
  if(!/\/course\/view\.php$/.test(location.pathname))return false;
  if(!/^page-course-view-/.test(document.body.id||''))return false;
  if(document.body.classList.contains('editing'))return false;
  var cid=+(window.M&&M.cfg&&M.cfg.courseId)||0;
  if(!cid||(CFG.courses||[]).indexOf(cid)<0)return false;
  var u=CFG.users||[];if(u.length&&u.indexOf(uid())<0)return false;
  return cid;
}

/* clasificación de actividades */
function stepOf(c){
  var n=(c.name||'').toUpperCase();
  if(/UNIT TEST|REVIEW TEST|FINAL - EXAM/.test(n))return 't';
  if(/DONKY|WRITING|SPEAKING|CONVERSA|DICTADO/.test(n))return 'k';
  if(/READING|LISTENING|FUNCTIONS/.test(n))return 'p';
  if(c.module==='customcert')return 't';
  return 'a';
}
var FN=[[/SIMULACRO: EL VIAJE/,'Simulacro: el viaje completo','🧳',15],[/SIMULACRO/,'Simulacro con Donky','🧳',15],[/FRASES CLAVE/,'Frases clave','💬',15],[/ROLE-PLAY/,'Role-play con Donky','🗣️',10],[/QU[EÉ] HAS O[IÍ]DO/,'¿Qué has oído?','🎧',10],[/EXAMEN ORAL/,'Examen oral con Donky','🎙️',15],[/EL SONIDO/,'El sonido explicado','👄',15],[/PARES M[IÍ]NIMOS/,'Pares mínimos','🎧',10],[/QU[EÉ] OYES/,'¿Qué oyes?','🎧',10],[/UNIT TEST/,'Test de la unidad','📝',30],[/REVIEW TEST/,'Test de repaso','📝',30],[/FINAL - EXAM/,'Examen final','🏆',75],[/FINAL - INSTRUCTIONS/,'Instrucciones del examen','📋',5],
 [/CERTIFICADO/,'Tu certificado','🎓',0],[/CAN-DO/,'¿Qué sé hacer ya?','✅',10],[/GRAMMAR REVIEW/,'Repaso de gramática','🧩',25],[/VOCABULARY REVIEW/,'Repaso de vocabulario','📚',25],
 [/VOC (\d)/,'Vocabulario $1','📚',20],[/GRAM (\d)/,'Gramática $1','🧩',20],[/READING/,'Reading','📖',20],[/LISTENING/,'Listening','🎧',15],[/FUNCTIONS/,'Frases útiles','💬',15],
 [/WRITING/,'Writing con Donky','✍️',25],[/EVAL[UÚ]A TU SPEAKING/,'Evalúa tu speaking con Donky','🎙️',10],[/REPITE|SPEAKING PRACTICE/,'Repite con Donky','🎙️',10],[/CONVERSA/,'Conversa con Donky','🗣️',5],[/DICTADO/,'Dictado con Donky','🎧',10]];
function friendly(c,subs){
  var n=(c.name||'').toUpperCase(),r={t:c.name,e:'📄',m:0,s:''};
  for(var i=0;i<FN.length;i++){var m=n.match(FN[i][0]);if(m){r.t=FN[i][1].replace('$1',m[1]||'');r.e=FN[i][2];r.m=FN[i][3];break;}}
  var k=(c.name||'').match(/^([ABC][12] (?:U\d\d|R\d|FINAL) - [A-Z0-9 \-]+?)(?:\s*·|\s*$|\s+-\s)/);
  if(k&&subs&&subs[k[1].trim()])r.s=subs[k[1].trim()];
  return r;
}

/* datos del curso */
function veIcon(el,emo,name){var c=el.querySelector('.activityiconcontainer');if(!c||c.dataset.veic||/DONKY|CONVERSA/i.test(name||''))return;var n=(name||'').toUpperCase();
  var bg=/LISTEN/.test(n)?'#efe7f7':(/READ/.test(n)?'#e6f1e8':(/GRAM/.test(n)?'#e3ecf7':(/TEST|EXAM|SIMULACRO/.test(n)?'#fbf1d6':(/VOC|WRIT|SPEAK|DONKY|CONVERSA|DICTADO/.test(n)?'#fdeedd':'#e6f1e8'))));
  c.dataset.veic=1;c.innerHTML='<span aria-hidden="true" style="font-size:22px;line-height:1">'+emo+'</span>';c.style.setProperty('background',bg,'important');c.style.setProperty('border-radius','12px','important');c.classList.add('ve-ic');}
function getState(cid){
  return fetch(M.cfg.wwwroot+'/lib/ajax/service.php?sesskey='+M.cfg.sesskey+'&info=core_courseformat_get_state',{method:'POST',credentials:'same-origin',body:JSON.stringify([{index:0,methodname:'core_courseformat_get_state',args:{courseid:cid}}])})
  .then(function(r){return r.json();}).then(function(r){if(!r[0]||r[0].error)throw new Error('state');return JSON.parse(r[0].data);});
}
var _subs=null;
function getSubs(){if(_subs)return Promise.resolve(_subs);return fetch(BASE+'subs.json').then(function(r){return r.json();}).then(function(j){_subs=j;return j;}).catch(function(){_subs={};return _subs;});}

function model(st){
  var cms={};st.cm.forEach(function(c){cms[c.id]=c;});
  var secs=[],total=0,done=0,next=null,s0=null;
  st.section.forEach(function(s){
    var all=(s.cmlist||[]).map(function(id){return cms[id];}).filter(function(c){return c&&c.uservisible!==false&&c.visible!==false;});
    if(+s.number===0){s0={s:s,cms:all};return;}
    if(s.visible===false)return;
    var t=(s.title||'').toUpperCase(),type=/^REVIEW/.test(t)?'r':(/^FINAL/.test(t)?'f':'u');
    var items=[];
    all.forEach(function(c){
      if(c.module==='label')return;
      var tr=('completionstate' in c)&&c.istrackeduser;
      var d=tr&&(+c.completionstate===1||+c.completionstate===2);
      items.push({c:c,step:stepOf(c),tr:tr,d:d,l:c.accessvisible===false});
    });
    var trk=items.filter(function(i){return i.tr;});
    var sd=trk.filter(function(i){return i.d;}).length;
    total+=trk.length;done+=sd;
    var m=t.match(/(UNIT|REVIEW)\s+(\d+)\s*[–-]\s*(.+)$/);
    var sec={s:s,type:type,items:items,trk:trk,done:sd,num:m?+m[2]:0,name:m?sentence(m[3]):sentence(s.title),labels:all.filter(function(c){return c.module==='label';})};
    sec.locked=items.length>0&&items.every(function(i){return i.l;});
    sec.complete=trk.length>0&&sd===trk.length;
    var test=items.filter(function(i){return i.step==='t'&&i.c.module==='quiz';})[0];
    sec.testDone=!!(test&&test.d);sec.test=test;
    sec.steps={};ORDER.forEach(function(k){var x=trk.filter(function(i){return i.step===k;});sec.steps[k]={n:x.length,d:x.filter(function(i){return i.d;}).length};});
    secs.push(sec);
  });
  secs.forEach(function(sec){sec.items.forEach(function(i){if(!next&&i.tr&&!i.d&&!i.l&&i.c.url){next=i;next.sec=sec;}});});
  return {secs:secs,total:total,done:done,next:next,s0:s0,pct:total?Math.round(done*100/total):0};
}

/* CSS */
var CSS='\
.vm{--navy:#1b263b;--navy2:#2c3e5c;--mint:#b4d4b9;--mint2:#e6f1e8;--mut:#5b6678;--line:#e2e9e4;--s1:#2f8a5f;--s2:#3a6ea5;--s3:#e8833a;--s4:#c99a1e;font-family:"League Spartan",system-ui,sans-serif;color:var(--navy);margin:0 0 24px}\
.vm *{box-sizing:border-box}.vm a{text-decoration:none!important}\
.vm-btn{display:inline-flex;align-items:center;gap:8px;background:var(--mint);color:var(--navy)!important;font-weight:800;border-radius:12px;padding:12px 18px;font-size:16px;white-space:nowrap;border:0;cursor:pointer}\
.vm-btn:hover{filter:brightness(.96)}.vm-btn.dk{background:var(--navy);color:#fff!important}.vm-btn.sm{padding:8px 12px;font-size:14.5px;border-radius:10px}\
.vm-hero{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:22px;align-items:center;background:linear-gradient(120deg,var(--navy),var(--navy2));color:#fff;border-radius:18px;padding:20px 24px}\
.vm-ring{width:96px;height:96px;border-radius:50%;display:grid;place-items:center;flex:none}\
.vm-ring b{width:76px;height:76px;border-radius:50%;background:var(--navy);display:grid;place-items:center;font-size:25px;line-height:1;text-align:center;color:#fff}\
.vm-ring small{display:block;font-size:11px;font-weight:600;color:var(--mint)}\
.vm-hero h3{margin:0;font-size:24px;color:#fff;font-weight:800;line-height:1.15}\
.vm-next{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.09);border-radius:12px;padding:8px 10px;margin-top:10px;max-width:560px;color:#fff!important}\
.vm-next small{display:block;color:#b9c6d6;font-size:13px}.vm-next b{font-weight:700}\
.vm-chips{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.vm-chip{background:rgba(255,255,255,.12);border-radius:99px;padding:4px 11px;font-size:14px;color:#fff}\
.vm-ic{width:40px;height:40px;flex:none;border-radius:11px;display:grid;place-items:center;color:#fff;font-size:19px}\
.vm-unl{display:flex;align-items:center;gap:12px;background:#fff3e8;border:1.5px solid #f3c79f;border-radius:14px;padding:10px 14px;margin-top:12px;font-weight:700}\
.vm-unl span{flex:1}\
.vm-tools{display:flex;justify-content:space-between;gap:6px;margin:16px 4px 2px;padding:10px 6px;border-bottom:1px solid var(--line,#e2e9e4)}\
.vm-tool{background:none;border-radius:12px;padding:4px 2px;flex:1;text-align:center;font-weight:600;font-size:13px;color:var(--navy)!important;cursor:pointer;border:0;font-family:inherit;transition:transform .15s}\
.vm-tool:hover{transform:translateY(-2px)}.vm-tool i{display:grid;place-items:center;width:44px;height:44px;margin:0 auto 4px;border-radius:50%;background:var(--mint2);font-style:normal;font-size:21px}\
.vm-tool i img{width:44px;height:44px;border-radius:50%;vertical-align:top}.vm-tool.off{opacity:.45}\
.vm-hd{display:flex;align-items:baseline;justify-content:space-between;margin:22px 2px 6px;gap:12px;flex-wrap:wrap}\
.vm-hd h4{margin:0;font-size:21px;font-weight:800}\
.vm-flt{display:flex;gap:6px}.vm-flt button{border:0;border-radius:99px;padding:5px 12px;font-size:14px;background:#eef2f0;font-weight:700;color:var(--mut);cursor:pointer;font-family:inherit}\
.vm-flt button.on{background:var(--navy);color:#fff}\
.vm-blk{display:flex;align-items:center;gap:10px;margin:16px 2px 8px;font-weight:800;font-size:14.5px;color:var(--mut);letter-spacing:.3px}\
.vm-blk:after{content:"";flex:1;height:2px;background:var(--line)}\
.vm-map{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\
.vm-u{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;position:relative;box-shadow:0 2px 8px rgba(27,38,59,.05);display:flex;flex-direction:column;color:var(--navy)!important;transition:transform .15s,box-shadow .15s}\
.vm-u:hover{transform:translateY(-3px);box-shadow:0 8px 20px rgba(27,38,59,.12)}\
.vm-u .im{width:100%;aspect-ratio:4/2.6;object-fit:cover;display:block;background:var(--mint)}\
.vm-u .b{padding:10px 12px 12px}\
.vm-u .n{font-size:12.5px;font-weight:700;color:var(--mut);letter-spacing:.4px;display:flex;justify-content:space-between;gap:6px}\
.vm-u .t{font-size:17px;font-weight:800;margin:1px 0 8px;line-height:1.15}\
.vm-seg{display:grid;grid-template-columns:repeat(4,1fr);gap:3px}.vm-seg i{height:7px;border-radius:9px;background:#e8ecef}\
.vm-st{position:absolute;top:10px;right:10px;border-radius:99px;padding:3px 10px;font-size:13px;font-weight:800;background:#fff;color:var(--mut)}\
.vm-st.ok{background:var(--s1);color:#fff}\
.vm-sc{position:absolute;top:10px;left:10px;background:#fff;border-radius:99px;padding:3px 9px;font-size:13px;font-weight:800;color:var(--s1)}\
.vm-u.lk .im{filter:grayscale(1) opacity(.45)}.vm-u.lk .t{color:var(--mut)}\
.vm-u .ul{margin-top:8px;font-size:13.5px;font-weight:800;color:var(--s3)}\
.vm-cur{grid-column:span 2;flex-direction:row;outline:3px solid var(--navy);outline-offset:-1px}\
.vm-cur .im{width:44%;aspect-ratio:auto;height:auto;min-height:100%}\
.vm-cur .b{flex:1;display:flex;flex-direction:column;gap:6px;padding:12px 14px}.vm-cur .t{font-size:21px;margin:0}\
.vm-now{background:var(--navy);color:#fff;border-radius:99px;padding:2px 9px;font-size:12.5px}\
.vm-s4{display:grid;gap:5px}.vm-s4 div{display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:700;border-radius:9px;padding:5px 8px;background:#f5f7f6}\
.vm-s4 em{font-style:normal;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;color:#fff;flex:none;background:#c5ccd3}\
.vm-s4 span{margin-left:auto;font-size:13px;color:var(--mut)}.vm-s4 .on{background:var(--mint2);outline:2px solid var(--navy)}\
.vm-rev{background:linear-gradient(160deg,#fff9e6,#fff);border:1.5px dashed #e2c46a;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px;gap:4px;color:var(--navy)!important}\
.vm-rev:hover{background:#fff6d6}\
.vm-med{width:70px;height:70px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a6,#d9a521);display:grid;place-items:center;font-weight:800;color:#5a3f00;font-size:22px;box-shadow:0 4px 0 #b88a14;flex:none}\
.vm-rev.lk .vm-med,.vm-rev.pend .vm-med{background:#e8ecef;color:#8d96a1;box-shadow:0 4px 0 #cfd5db}\
.vm-rev b{font-size:17px}.vm-rev small{color:var(--mut);font-size:13.5px}\
.vm-rev.w{grid-column:span 4;flex-direction:row;justify-content:flex-start;gap:14px;padding:10px 16px;text-align:left}.vm-rev.w .vm-med{width:50px;height:50px;font-size:17px}\
.vm-ok{display:inline-block;background:var(--mint2);color:var(--s1);border-radius:99px;padding:2px 9px;font-size:13px;font-weight:800}\
.vm-fin{grid-column:span 4;display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,var(--navy),var(--navy2));color:#fff!important;border-radius:16px;padding:16px 20px}\
.vm-fin .tr{font-size:44px}.vm-fin b{font-size:20px}.vm-fin small{display:block;color:#b9c6d6;font-size:14px}.vm-fin .sp{flex:1}\
.vm-meta{margin-top:12px;color:#b9c6d6;font-size:14.5px}.vm-next2{margin-top:6px;color:#cfd9e6;font-size:15.5px}.vm-next2 b{color:#fff}.vm-hero .go .vm-btn{padding:15px 26px;font-size:18px}\
body.vm-unit li.activity [data-action=toggle-manual-completion]{background:transparent!important;border:1.5px solid #cfd6dd!important;color:#5b6678!important;border-radius:99px!important;font:600 13px "League Spartan",system-ui,sans-serif!important;padding:4px 12px!important;box-shadow:none!important}body.vm-unit li.activity [data-action=toggle-manual-completion][data-toggletype="manual:undo"]{background:#e6f1e8!important;border-color:#e6f1e8!important;color:#2f8a5f!important}\
.vm-leg{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0 0;font-size:14px;color:var(--mut)}\
.vm-leg b{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:5px}\
.vm-list{display:block;margin:14px auto 0;background:none;border:0;color:var(--mut);font-size:14px;text-decoration:underline;cursor:pointer;font-family:inherit}\
body.vm-on .course-content ul.topics{display:none!important}\
body.vm-on .ve-pg,body.vm-unit .ve-pg{display:none!important}\
body.vm-unit li#section-0{display:none!important}\
body.vm-unit li.section>.course-section-header{display:none!important}body.vm-unit li.section>.collapse{display:block!important}\
/* unidad */\
.vm-ban{display:grid;grid-template-columns:280px minmax(0,1fr);border-radius:16px;overflow:hidden;background:var(--navy);color:#fff}\
.vm-ban .im{width:100%;height:100%;min-height:170px;object-fit:cover;background:var(--mint);display:grid;place-items:center;font-size:70px}\
.vm-ban .c{padding:18px 24px}.vm-ban .k{color:var(--mint);font-weight:700;letter-spacing:.4px}\
.vm-ban h3{margin:2px 0 6px;font-size:30px;color:#fff;font-weight:800}\
.vm-ban .bk{display:inline-block;color:#b9c6d6!important;font-size:14px;margin-bottom:6px}\
.vm-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:14px 0}\
.vm-tab{border-radius:12px;padding:10px 12px;font-weight:800;font-size:15px;background:#eef2f0;color:var(--mut);display:flex;gap:8px;align-items:center;border:0;border-bottom:5px solid transparent;cursor:pointer;font-family:inherit;text-align:left}\
.vm-tab em{font-style:normal;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#fff;font-size:14px;flex:none}\
.vm-tab small{margin-left:auto;font-weight:700;font-size:13px}\
.vm-tab.ok{background:var(--mint2);color:var(--s1);border-bottom-color:var(--s1)}.vm-tab.ok em{background:var(--s1);color:#fff}\
.vm-tab.on{background:#fff;color:var(--navy);box-shadow:inset 0 0 0 2px var(--navy)}\
.vm-grp{border:1px solid var(--line);border-radius:16px;margin:0 0 12px;background:#fff;font-family:"League Spartan",system-ui,sans-serif}\
.vm-grp>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:13px 16px;font-weight:800;font-size:18px;color:var(--navy)}\
.vm-grp>summary::-webkit-details-marker{display:none}\
.vm-grp>summary .r{margin-left:auto;font-size:14px;font-weight:700;color:var(--mut)}\
.vm-grp>summary .r:after{content:" ▾"}.vm-grp[open]>summary .r:after{content:" ▴"}\
.vm-grp>summary .d{font-size:14.5px;font-weight:500;color:var(--mut)}\
.vm-grp>summary img{width:30px;height:30px;border-radius:50%}\
.vm-grp.done>summary{color:var(--s1)}\
.vm-grp>ul{list-style:none;margin:0;padding:0 14px 8px!important}\
.vm-grp li.activity{margin:0 0 8px!important}\
.vm-grp li.activity .activity-item{border-radius:12px!important}\
.vm-grp.k li.activity .activity-item{background:#fff8f2}\
li.activity.vm-nx .activity-item{outline:2.5px solid #1b263b;outline-offset:-2px}\
li.activity .vm-fn{display:block;font-family:"League Spartan",system-ui,sans-serif;color:#1b263b;line-height:1.2}\
li.activity .vm-fn b{font-size:16.5px;font-weight:800}li.activity .vm-fn small{display:block;font-size:13.5px;color:#5b6678;font-weight:500}\
li.activity.vm-has-fn .instancename{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\
.vm-intro{margin:12px 0 4px}\
/* celebración */\
.vm-cel{position:fixed;inset:0;z-index:10000;background:rgba(27,38,59,.6);display:grid;place-items:center;padding:20px;font-family:"League Spartan",system-ui,sans-serif;animation:vmf .25s}\
@keyframes vmf{from{opacity:0}}@keyframes vmp{from{transform:scale(.8);opacity:0}}@keyframes vmc{to{transform:translateY(110vh) rotate(540deg)}}\
.vm-mod{background:#fff;border-radius:24px;width:min(460px,100%);text-align:center;padding:26px 22px 20px;position:relative;box-shadow:0 20px 60px rgba(0,0,0,.3);animation:vmp .35s cubic-bezier(.2,1.4,.4,1);color:#1b263b}\
.vm-mod .dk{width:110px;height:110px;border-radius:50%;background:#b4d4b9;margin:-80px auto 6px;border:6px solid #fff;display:block}\
.vm-mod h3{font-size:29px;margin:4px 0;font-weight:800;color:#1b263b}.vm-mod p{color:#5b6678;margin:4px 0 12px;font-size:16px}\
.vm-bdg{display:inline-flex;align-items:center;gap:8px;background:#e6f1e8;border-radius:14px;padding:8px 12px;font-weight:800;margin:4px;font-size:15px}\
.vm-mod .bt{display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap}\
.vm-mod .x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:22px;color:#8d96a1;cursor:pointer}\
.vm-cf{position:fixed;top:-20px;width:10px;height:16px;border-radius:3px;z-index:10001;animation:vmc linear forwards;pointer-events:none}\
.vm-rt{position:fixed;inset:0;z-index:10000;background:rgba(27,38,59,.6);display:grid;place-items:center;padding:20px}\
.vm-rt>div{background:#fff;border-radius:20px;max-width:760px;width:100%;max-height:85vh;overflow:auto;padding:22px;position:relative}\
@media (prefers-reduced-motion:reduce){.vm-u,.vm-tool{transition:none}.vm-mod,.vm-cel{animation:none}.vm-cf{display:none}}\
@media (max-width:900px){.vm-map{grid-template-columns:repeat(2,minmax(0,1fr))}.vm-cur,.vm-fin,.vm-rev.w{grid-column:span 2}.vm-hero{grid-template-columns:auto minmax(0,1fr)}.vm-hero .go{grid-column:1/-1}.vm-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}}\
@media (max-width:600px){.vm-hero{padding:16px;gap:14px}.vm-ring{width:72px;height:72px}.vm-ring b{width:56px;height:56px;font-size:19px}.vm-hero h3{font-size:19px}.vm-hero .go .vm-btn{width:100%;justify-content:center}\
.vm-tools{overflow-x:auto;justify-content:flex-start;scroll-snap-type:x mandatory}.vm-tool{flex:0 0 72px;scroll-snap-align:start}.vm-leg{display:none}\
.vm-map{grid-template-columns:minmax(0,1fr);gap:8px}.vm-cur,.vm-fin,.vm-rev.w{grid-column:auto}\
.vm-u,.vm-cur{flex-direction:row;align-items:center}.vm-u .im,.vm-cur .im{width:78px;height:62px;min-height:0;aspect-ratio:auto;border-radius:10px;margin:8px 0 8px 8px}\
.vm-u .b{flex:1;padding:8px 10px}.vm-u .t{font-size:15.5px;margin-bottom:5px}.vm-st,.vm-sc{position:static;display:inline-block;margin-right:8px;font-size:12px;padding:2px 8px}.vm-u .tags{display:flex;order:3;padding-right:8px;flex-direction:column;gap:4px}\
.vm-cur .vm-s4{display:none}.vm-rev{flex-direction:row;justify-content:flex-start;text-align:left;padding:8px 12px;gap:10px}.vm-rev .vm-med{width:40px;height:40px;font-size:14px}\
.vm-fin{gap:12px;padding:12px 14px}.vm-fin .tr{font-size:32px}.vm-fin b{font-size:16px}.vm-fin .vm-btn{display:none}\
.vm-ban{grid-template-columns:1fr}.vm-ban .im{min-height:0;height:140px}.vm-ban h3{font-size:24px}.vm-tab{font-size:13.5px;padding:8px}}\
';

function injectCSS(){if(document.getElementById('vm-css'))return;var s=document.createElement('style');s.id='vm-css';s.textContent=CSS;document.head.appendChild(s);}
function anchor(){return document.querySelector('#region-main .course-content')||document.querySelector('#region-main [role="main"]');}
function secUrl(cid,n){return M.cfg.wwwroot+'/course/view.php?id='+cid+'&section='+n;}
function img(cid,sec){return sec.type==='u'?BASE+'img/'+cid+'_u'+('0'+sec.num).slice(-2)+'.jpg':'';}
function segHTML(sec){return '<div class="vm-seg">'+ORDER.map(function(k){var x=sec.steps[k];var c=x.n&&x.d===x.n?STEP[k].c:(x.d?STEP[k].c+'66':'#e8ecef');return '<i style="background:'+c+'"></i>';}).join('')+'</div>';}
function streak(){var p=document.getElementById('ve-ra-pill');var m=p&&(p.getAttribute('title')||'').match(/(\d+)/);return m?+m[1]:null;}
function firstName(){var a=document.querySelector('.logininfo a[href*="/user/profile.php"]');return a?a.textContent.trim().split(/\s+/)[0]:'';}
function s0find(md,re,mod){if(!md.s0)return null;return md.s0.cms.filter(function(c){return (!mod||c.module===mod)&&re.test((c.name||'').toUpperCase());})[0]||null;}

/* ---------- MAPA ---------- */
function renderMap(cid,md,subs){CURMD=md;
  var lv=LV[cid]||'',nm=firstName(),nx=md.next,pct=md.pct;
  var units=md.secs.filter(function(s){return s.type==='u';});
  var udone=units.filter(function(s){return s.complete;}).length;
  var cur=nx?nx.sec:null;
  var msg=pct===0?'¡Empecemos'+(nm?', '+nm:'')+'!':pct<100?'¡Vas genial'+(nm?', '+nm:'')+'!':'¡Curso completado'+(nm?', '+nm:'')+'! 🏆';
  var where=cur?(cur.type==='u'?' Estás en la Unit '+cur.num+' de '+units.length:(cur.type==='r'?' Toca el Repaso '+cur.num:' Toca el examen final')):'';
  var h='<div class="vm-hero"><div class="vm-ring" style="background:conic-gradient(#b4d4b9 0 '+pct+'%,rgba(255,255,255,.15) 0)"><b>'+pct+'%<small>del curso</small></b></div><div style="min-width:0"><h3>'+esc(msg)+esc(where)+'</h3>';
  if(nx){var f=friendly(nx.c,subs);h+='<div class="vm-next2">Te toca: <b>'+esc(f.t)+(f.s?' · '+esc(f.s):'')+'</b></div>';}
  var sk=streak();
  h+='<div class="vm-meta"><span id="vm-sk">'+(sk!==null?'🔥 '+sk+' '+(sk===1?'día':'días')+' · ':'')+'</span>'+md.done+' de '+md.total+' actividades · '+udone+' de '+units.length+' unidades</div></div>';
  h+='<div class="go">'+(nx?'<a class="vm-btn" href="'+esc(nx.c.url)+'">Continuar ▶</a>':'')+'</div></div>';
  var buy=document.querySelector('#section-0 a[href*="buy.stripe.com"]');
  if(buy&&buy.offsetParent!==null)h+='<div class="vm-unl">🔓<span>Estás en la prueba gratis: tienes abierta la Unit 1. Desbloquea el curso completo, con todas las unidades, el examen final y el certificado.</span><a class="vm-btn dk sm" href="'+esc(buy.href)+'" target="_blank" rel="noopener">Desbloquear →</a></div>';
  /* herramientas */
  var bank=s0find(md,/BANCO DE ERRORES/),pdf=s0find(md,/GRAM[AÁ]TICA .* PDF/),cert=null;
  md.secs.forEach(function(s){s.items.forEach(function(i){if(i.c.module==='customcert')cert=i;});});
  var ruta=md.s0&&md.s0.cms.filter(function(c){return c.module==='label'&&/TU RUTA/.test((c.name||'').toUpperCase());})[0];
  var pdfOk=pdf&&pdf.accessvisible!==false&&pdf.url;
  h+='<div class="vm-tools">'+
    '<button class="vm-tool" data-vm="donky"><i><img src="'+BASE+'img/donky.png" alt=""></i>Pregunta a Donky</button>'+
    (bank&&bank.url?'<a class="vm-tool" href="'+esc(bank.url)+'"><i>📒</i>Banco de errores</a>':'')+
    (pdf?(pdfOk?'<a class="vm-tool" href="'+esc(pdf.url)+'"><i>📄</i>Gramática PDF</a>':'<span class="vm-tool off" title="Disponible con el curso completo"><i>📄</i>Gramática PDF 🔒</span>'):'')+
    (ruta?'<button class="vm-tool" data-vm="ruta" data-id="'+esc(ruta.id)+'"><i>🗓️</i>Mi ruta</button>':'')+
    '<a class="vm-tool" href="'+M.cfg.wwwroot+'/blocks/xp/index.php/ladder/'+cid+'"><i>🏆</i>Ranking</a>'+
    (cert?(cert.l||!cert.c.url?'<span class="vm-tool off" title="Al aprobar el examen final"><i>🎓</i>Certificado 🔒</span>':'<a class="vm-tool" href="'+esc(cert.c.url)+'"><i>🎓</i>Certificado</a>'):'')+
  '</div>';
  h+='<div class="vm-hd"><h4>Tu camino · '+(/^[ABC][12]$/.test(lv)?'General English '+esc(lv):esc(lv))+'</h4></div>';
  var PATHM=window.VE_CAMINO&&(VE_CAMINO.path||[]).indexOf(+cid)>=0;
  if(PATHM)h+='<div id="vt-slot"></div>';
  /* bloques */
  if(!PATHM){
  var blocks=[],b=[];
  md.secs.forEach(function(s){if(s.type==='f')return;b.push(s);if(s.type==='r'){blocks.push(b);b=[];}});
  if(b.length)blocks.push(b);
  var fin=md.secs.filter(function(s){return s.type==='f';})[0];
  blocks.forEach(function(bl,bi){
    var us=bl.filter(function(s){return s.type==='u';}),rv=bl.filter(function(s){return s.type==='r';})[0];
    var allDone=bl.every(function(s){return s.complete;}),has=cur&&bl.indexOf(cur)>=0;
    var rng=us.length?'UNITS '+us[0].num+'-'+us[us.length-1].num:'';
    h+='<div class="vm-blk" data-b="'+(allDone?'done':'pend')+'">BLOQUE '+(bi+1)+' · '+rng+(allDone?' · ✓ COMPLETADO':(has?' · EN CURSO':''))+'</div><div class="vm-map" data-b="'+(allDone?'done':'pend')+'">';
    var wide=has&&cur.type==='u';
    us.forEach(function(s){h+=card(cid,s,s===cur,subs,md);});
    if(rv)h+=revCard(cid,rv,wide||us.length!==3);
    h+='</div>';
  });
  if(fin){
    var fl=fin.locked,fd=fin.complete;
    h+='<div class="vm-map" style="margin-top:22px"><a class="vm-fin" href="'+secUrl(cid,fin.s.number)+'"><span class="tr">🏆</span><div><b>Examen final '+esc(lv)+' + certificado</b><small>'+(fd?'¡Aprobado! Descarga tu certificado':(fin.testDone?'Ya has hecho el examen':'Cuando termines los 4 bloques: aprueba con 6/10 y descarga tu certificado'))+'</small></div><span class="sp"></span><span class="vm-btn'+(fl?'" style="opacity:.6':'')+'">'+(fl?'🔒 Bloqueado':(fd?'✓ Hecho':'Ver examen ▶'))+'</span></a></div>';
  }
  h+='<div class="vm-leg"><span><b style="background:#2f8a5f"></b>Aprende</span><span><b style="background:#3a6ea5"></b>Practica</span><span><b style="background:#e8833a"></b>Con Donky</span><span><b style="background:#c99a1e"></b>Test</span></div>';
  }
  var box=document.createElement('div');box.className='vm';box.id='vm-root';box.innerHTML=h;
  var a=anchor();if(!a)return;a.parentNode.insertBefore(box,a);
  document.body.classList.add('vm-on');
  bind(box,cid,md);
  if(PATHM){var tries=0,slot=box.querySelector('#vt-slot');(function go(){if(window.VE_CAMINO_PATH){window.VE_CAMINO_PATH(slot,+cid,window.__vmSt);}else if(tries++<40)setTimeout(go,150);})();}
  setTimeout(function(){var sk=streak(),el=document.getElementById('vm-sk');if(el&&sk!==null){el.textContent='🔥 '+sk+' '+(sk===1?'día':'días')+' · ';}},2500);
}
function card(cid,s,isCur,subs,md){
  var st=s.complete?'done':'pend',u=secUrl(cid,s.num?s.s.number:s.s.number);
  var tags=(s.testDone?'<span class="vm-sc">Test ✓</span>':'')+(s.complete?'<span class="vm-st ok">✓</span>':(s.locked?'<span class="vm-st">🔒</span>':'<span class="vm-st">'+s.done+' de '+s.trk.length+'</span>'));
  if(isCur){
    var on=md.next.step;
    return '<a class="vm-u vm-cur" data-b="pend" href="'+u+'"><img class="im" src="'+img(cid,s)+'" alt="" loading="lazy"><div class="b"><div class="n"><span class="vm-now">▶ AHORA · UNIT '+s.num+'</span><span>'+s.done+' de '+s.trk.length+'</span></div><div class="t">'+esc(s.name)+'</div><div class="vm-s4">'+
      ORDER.map(function(k,i){var x=s.steps[k],ok=x.n&&x.d===x.n;return '<div'+(k===on?' class="on"':'')+'><em style="background:'+(ok||k===on?STEP[k].c:'#c5ccd3')+'">'+(ok?'✓':(i+1))+'</em>'+STEP[k].n+'<span>'+(x.n?x.d+'/'+x.n:'–')+'</span></div>';}).join('')+
      '</div><span class="vm-btn dk sm" style="align-self:flex-start;margin-top:4px">Seguir con la unidad ▶</span></div></a>';
  }
  return '<a class="vm-u'+(s.locked?' lk':'')+'" data-b="'+st+'" href="'+u+'"><img class="im" src="'+img(cid,s)+'" alt="" loading="lazy"><div class="b"><div class="n"><span>UNIT '+s.num+'</span><span>≈ 4 h</span></div><div class="t">'+esc(s.name)+'</div>'+segHTML(s)+(s.locked&&document.querySelector('#section-0 a[href*="buy.stripe.com"]')?'<div class="ul">🔓 Desbloquear curso completo →</div>':'')+'</div><span class="tags">'+tags+'</span></a>';
}
function revCard(cid,s,wide){
  var st=s.complete?'ok':(s.locked?'lk':'pend');
  var sub=s.complete?'<span class="vm-ok">✓ Medalla conseguida</span>':(s.locked?'Bloqueado':(s.done?s.done+' de '+s.trk.length+' hechas':'Repasa las '+(function(r){var p=r.split('-');return p.length===2?(+p[1]-+p[0]+1):3;})(revRng(s))+' unidades'));
  return '<a class="vm-rev '+st+(wide?' w':'')+'" data-b="'+(s.complete?'done':'pend')+'" href="'+secUrl(cid,s.s.number)+'"><div class="vm-med">R'+s.num+'</div><div><b>Repaso '+s.num+'</b><br><small>Units '+revRng(s)+'</small><br>'+(s.complete?sub:'<small>'+sub+'</small>')+'</div></a>';
}
/* TU RUTA visual (modal) */
var RT_CSS='.rt2{font-family:"League Spartan",system-ui,sans-serif;color:#1b263b}.rt2 *{box-sizing:border-box}.rt2 a{text-decoration:none!important;color:inherit}\
.rt2-hd{background:linear-gradient(120deg,#1b263b,#2c3e5c);color:#fff;border-radius:16px;padding:18px 20px;margin:0 0 18px}\
.rt2-hd small{color:#b4d4b9;font-weight:700;letter-spacing:.08em;font-size:12px}.rt2-hd h3{color:#fff;margin:4px 0 2px;font-size:24px;font-weight:800}.rt2-hd p{margin:0;opacity:.85;font-size:14.5px}\
.rt2-bar{height:8px;border-radius:9px;background:rgba(255,255,255,.18);margin:12px 0 4px;overflow:hidden}.rt2-bar i{display:block;height:100%;background:#b4d4b9;border-radius:9px}\
.rt2-h4{font-size:15px;font-weight:800;margin:0 0 10px;color:#1b263b}\
.rt2-days{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 20px}\
.rt2-day{border-radius:14px;padding:12px;background:#f6f8f7}.rt2-day b{display:block;font-size:13px;color:#5b6678;font-weight:700;margin-bottom:6px}\
.rt2-ch{display:inline-flex;align-items:center;gap:5px;background:#fff;border-radius:9px;padding:4px 8px;margin:0 4px 4px 0;font-size:13px;font-weight:600}\
.rt2-mes{margin:0 0 14px}.rt2-mes>small{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;color:#5b6678;margin:0 0 6px}\
.rt2-wk{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}\
.rt2-w{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;border:1.5px solid #e2e9e4;border-radius:14px;padding:12px 8px;background:#fff;position:relative;transition:transform .15s}\
.rt2-w:hover{transform:translateY(-2px)}.rt2-w img,.rt2-w .md{width:58px;height:58px;border-radius:50%;object-fit:cover;flex:none}\
.rt2-w .md{display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#ffe9a8,#e0b23a);color:#6b4d00;font-weight:800;font-size:18px}\
.rt2-w em{font-style:normal;font-size:11.5px;font-weight:700;color:#5b6678}.rt2-w span{font-size:13px;font-weight:700;line-height:1.2}\
.rt2-w.dn{background:#f3f8f4;border-color:#cfe4d3}.rt2-w.dn:after{content:"✓";position:absolute;top:8px;right:8px;width:20px;height:20px;border-radius:50%;background:#2f8a5f;color:#fff;font-size:12px;display:grid;place-items:center}\
.rt2-w.now{border-color:#1b263b;box-shadow:0 0 0 3px #b4d4b9}.rt2-w.now em{color:#1b263b}\
.rt2-w.lk{opacity:.55}.vm-rt>div>.vm-btn{background:#b4d4b9!important;color:#1b263b!important;top:24px!important;right:24px!important;z-index:2;border:0!important}.rt2-tip{font-size:13px;color:#5b6678;background:#f6f8f7;border-radius:12px;padding:10px 12px;margin-top:6px}\
@media(max-width:640px){.rt2-days{grid-template-columns:1fr}.rt2-wk{grid-template-columns:repeat(2,1fr)}.rt2-hd h3{font-size:20px}}';
function rutaHtml(cid,md,el){
  var txt=(el.textContent||'').replace(/\s+/g,' ');
  var tm=txt.match(/TU RUTA\s*[·:-]\s*([^✅📅]+?semanas)/i);var ttl=tm?tm[1].trim():'';
  var rm=txt.match(/1 unidad por semana[^.·]*/i);
  var days=[];var re=/D[ií]a\s*(\d)\s*([^·.📅✅]+)/gi,m;
  while((m=re.exec(txt)))days.push({n:m[1],t:m[2]});
  var EM=[[/VOC/i,'🧩','Vocabulario'],[/GRAM/i,'📘','Gramática'],[/READ/i,'📖','Reading'],[/LISTEN/i,'🎧','Listening'],[/WRIT/i,'✍️','Writing'],[/SPEAK/i,'🎙️','Speaking'],[/TEST/i,'📝','Test']];
  var BG=['#e6f1e8','#e3ecf7','#fdeedd'];
  var dh=days.slice(0,3).map(function(d,i){var ch=EM.filter(function(e){return e[0].test(d.t);}).map(function(e){return '<span class="rt2-ch">'+e[1]+' '+e[2]+'</span>';}).join('');
    return '<div class="rt2-day" style="background:'+BG[i]+'"><b>Día '+esc(d.n)+'</b>'+(ch||esc(d.t))+'</div>';}).join('');
  var wk=md.secs.filter(function(s){return s.type!=='f';});
  var cur=md.next&&md.next.sec;if(!cur)wk.some(function(s){if(!s.complete){cur=s;return true;}});
  var img=window.VE_CAMINO_IMG;var nd=wk.filter(function(s){return s.complete;}).length;
  var cards=wk.map(function(s,i){
    var cl=s.complete?' dn':(s===cur?' now':(s.locked?' lk':''));
    var pic=s.type==='r'?'<div class="md">R'+s.num+'</div>':(img?'<img src="'+esc(img(+cid,s.num))+'" alt="">':'<div class="md">'+s.num+'</div>');
    var nm=s.type==='r'?'Repaso '+s.num+' · units '+revRng(s).replace('-','–'):'Unit '+s.num+' · '+s.name;
    return '<a class="rt2-w'+cl+'" href="'+M.cfg.wwwroot+'/course/view.php?id='+cid+'&section='+s.s.number+'">'+pic+'<em>'+(s===cur?'▶ Esta semana':'Semana '+(i+1))+'</em><span>'+esc(nm)+'</span></a>';
  });
  var ms='';for(var k=0;k<cards.length;k+=4)ms+='<div class="rt2-mes"><small>MES '+(k/4+1)+'</small><div class="rt2-wk">'+cards.slice(k,k+4).join('')+'</div></div>';
  return '<style>'+RT_CSS+'</style><div class="rt2"><div class="rt2-hd"><small>🗓️ TU RUTA</small><h3>'+esc(ttl||(wk.length+' semanas'))+'</h3><p>'+esc(rm?rm[0].trim():'1 unidad por semana, a tu ritmo')+'</p>'+
    '<div class="rt2-bar"><i style="width:'+(wk.length?Math.round(nd*100/wk.length):0)+'%"></i></div><p style="font-size:13px">'+nd+' de '+wk.length+' semanas completadas</p></div>'+
    (dh?'<div class="rt2-h4">Cada semana</div><div class="rt2-days">'+dh+'</div>':'')+
    '<div class="rt2-h4">Semana a semana</div>'+ms+
    '<div class="rt2-tip">✅ Al terminar cada actividad, pulsa «Marcar como hecha» y tu ruta se irá completando.</div></div>';
}
function bind(box,cid,md){
  box.addEventListener('click',function(e){
    var t=e.target.closest('[data-vm],[data-f]');if(!t)return;
    if(t.dataset.f){e.preventDefault();box.querySelectorAll('.vm-flt button').forEach(function(b){b.classList.toggle('on',b===t);});var f=t.dataset.f;
      box.querySelectorAll('.vm-map>*[data-b],.vm-blk').forEach(function(el){el.style.display=(f==='all'||el.dataset.b===f||el.classList.contains('vm-blk'))?'':'none';});
      box.querySelectorAll('.vm-blk').forEach(function(el){var m=el.nextElementSibling;var any=m&&[].some.call(m.children,function(c){return c.style.display!=='none';});el.style.display=any?'':'none';});return;}
    var a=t.dataset.vm;
    if(a==='donky'){e.preventDefault();var fab=document.getElementById('ve-dk-fab');if(fab)fab.click();else{var q=s0find(md,/PREGUNTA TU DUDA/);if(q&&q.url)location.href=q.url;}}
    if(a==='lista'){e.preventDefault();ls('vm_lista_'+cid,'1');location.reload();}
    if(a==='ruta'){e.preventDefault();var el=document.getElementById('module-'+t.dataset.id);if(!el)return;var w=document.createElement('div');w.className='vm-rt';w.innerHTML='<div><button class="vm-btn sm" style="position:absolute;top:12px;right:12px">Cerrar ✕</button></div>';var c=el.querySelector('.contentwithoutlink,.no-overflow,.activity-altcontent')||el;var bx=document.createElement('div');try{bx.innerHTML=rutaHtml(cid,md,c);}catch(er){bx.appendChild(c.cloneNode(true));}w.firstChild.appendChild(bx);w.addEventListener('click',function(ev){if(ev.target===w||ev.target.closest('.vm-btn'))w.remove();});document.body.appendChild(w);}
  });
}

/* ---------- UNIDAD ---------- */
function renderUnit(cid,n,md,subs){CURMD=md;
  var sec=md.secs.filter(function(s){return +s.s.number===n;})[0];if(!sec)return;
  var li=document.getElementById('section-'+n);if(!li)return;
  var ul=li.querySelector('ul.section');if(!ul)return;
  document.body.classList.add('vm-unit');var cl=li.querySelector(':scope>.collapse');if(cl)cl.classList.add('show');
  var lv=LV[cid]||'',nx=md.next&&md.next.sec===sec?md.next:null;
  var kicker=lv+' · '+(sec.type==='u'?'UNIT '+sec.num:(sec.type==='r'?'REPASO '+sec.num:'EXAMEN FINAL'));
  var title=sec.type==='f'?'Examen final '+lv:(sec.type==='r'?'Repaso de las units '+revRng(sec):sec.name);
  var visual=sec.type==='u'?'<img class="im" src="'+img(cid,sec)+'" alt="">':'<div class="im">'+(sec.type==='r'?'🏅':'🏆')+'</div>';
  var h='<div class="vm-ban">'+visual+'<div class="c"><a class="bk" href="'+M.cfg.wwwroot+'/course/view.php?id='+cid+'">← Volver al mapa del curso</a><div class="k">'+esc(kicker)+'</div><h3>'+esc(title)+'</h3><div class="vm-chips"><span class="vm-chip">✅ '+sec.done+' de '+sec.trk.length+' hechas</span><span class="vm-chip">⏱ ≈ '+(sec.type==='u'?'4 h':'2 h')+'</span>'+(sec.complete?'<span class="vm-chip">🏅 Completada</span>':'')+'</div>'+
    (nx?'<a class="vm-next" href="'+esc(nx.c.url)+'"><span class="vm-ic" style="background:'+STEP[nx.step].c+'">'+friendly(nx.c,subs).e+'</span><div><small>Te toca ahora</small><b>'+esc(friendly(nx.c,subs).t)+'</b></div><span class="vm-btn sm" style="margin-left:auto">Empezar ▶</span></a>':'')+'</div></div>';
  var present=ORDER.filter(function(k){return sec.items.some(function(i){return i.step===k;});});
  var openStep=nx?nx.step:(present.filter(function(k){var x=sec.steps[k];return x.n&&x.d<x.n;})[0]||null);
  h+='<div class="vm-tabs">'+present.map(function(k,i){var x=sec.steps[k],ok=x.n&&x.d===x.n;return '<button class="vm-tab'+(ok?' ok':'')+(k===openStep?' on':'')+'" data-step="'+k+'"><em>'+(ok?'✓':(i+1))+'</em>'+STEP[k].n+'<small>'+(x.n?x.d+'/'+x.n:'')+'</small></button>';}).join('')+'</div>';
  var top=document.createElement('div');top.className='vm';top.id='vm-root';top.innerHTML=h;
  li.insertBefore(top,li.firstChild);
  /* etiquetas (vídeo, duda) arriba */
  var intro=document.createElement('div');intro.className='vm-intro';
  [].slice.call(ul.querySelectorAll(':scope>li.activity.modtype_label')).forEach(function(l){intro.appendChild(l);});
  if(intro.children.length){var iu=document.createElement('ul');iu.className='section img-text';iu.style.cssText='list-style:none;padding:0;margin:0';while(intro.firstChild)iu.appendChild(intro.firstChild);intro.appendChild(iu);top.appendChild(intro);}
  /* grupos */
  var byId={};sec.items.forEach(function(i){byId[i.c.id]=i;});
  var groups={};
  present.forEach(function(k,i){
    var x=sec.steps[k],ok=x.n&&x.d===x.n;
    var d=document.createElement('details');d.className='vm-grp '+k+(ok?' done':'');d.dataset.step=k;if(k===openStep||(!openStep&&!ok))d.open=true;
    var ico=k==='k'?'<img src="'+BASE+'img/donky.png" alt="">':(ok?'✓':STEP[k].e);
    d.innerHTML='<summary>'+ico+' '+(i+1)+' · '+STEP[k].n+' <span class="d">· '+((STEPDX[cid]&&STEPDX[cid][k])||STEP[k].d)+'</span><span class="r">'+(x.n?x.d+' de '+x.n:'')+'</span></summary>';
    var gu=document.createElement('ul');gu.className='section img-text';d.appendChild(gu);groups[k]=gu;
    ul.parentNode.insertBefore(d,ul);
  });
  [].slice.call(ul.querySelectorAll(':scope>li.activity')).forEach(function(el){
    var id=(el.id||'').replace('module-','');var it=byId[id];if(!it)return;
    el.classList.add('vm-'+it.step);
    var f=friendly(it.c,subs),a=el.querySelector('.activityname a, a.aalink');
    if(a&&!el.querySelector('.vm-fn')&&f.t!==it.c.name){var fn=document.createElement('span');fn.className='vm-fn';fn.innerHTML='<b>'+esc(f.t)+'</b><small>'+esc([f.s,f.m?f.m+' min':''].filter(Boolean).join(' · '))+'</small>';a.appendChild(fn);el.classList.add('vm-has-fn');}
    var N=(it.c.name||'').toUpperCase();veIcon(el,/ - VOC/.test(N)?'🧩':(/ - GRAM/.test(N)?'📘':(/READING/.test(N)?'📖':(/LISTENING/.test(N)?'🎧':(/TEST|EXAM/.test(N)?'📝':(f.e||'📄'))))),it.c.name);
    if(nx&&nx.c.id===id)el.classList.add('vm-nx');
    if(groups[it.step])groups[it.step].appendChild(el);
  });
  ul.style.display='none';
  top.addEventListener('click',function(e){var t=e.target.closest('.vm-tab');if(!t)return;var d=li.querySelector('.vm-grp[data-step="'+t.dataset.step+'"]');if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'});}});
}

/* ---------- CELEBRACIÓN ---------- */
function celebrate(cid,md){
  var key='vm_cel_'+cid,seen={};try{seen=JSON.parse(ls(key)||'{}')||{};}catch(e){}
  var first=!ls(key),hit=null;
  md.secs.forEach(function(s){var k=s.s.id;var ok=s.type==='f'?s.testDone:(s.testDone||s.complete);if(ok&&!seen[k]){seen[k]=1;if(!first)hit=s;}});
  ls(key,JSON.stringify(seen));
  if(!hit)return;
  var lv=LV[cid]||'',isF=hit.type==='f',sk=streak();
  var nxt=md.secs[md.secs.indexOf(hit)+1];
  var t=isF?'¡Curso '+lv+' completado!':(hit.type==='r'?'¡Repaso '+hit.num+' superado!':'¡Unit '+hit.num+' completada!');
  var p=isF?'Has terminado el examen final. ¡Eres un crack!':(hit.type==='r'?'Medalla del bloque '+hit.num+' conseguida.':'«'+hit.name+'» terminada. ¡Lo has clavado!');
  var bank=s0find(md,/BANCO DE ERRORES/);
  var cert=null;md.secs.forEach(function(s){s.items.forEach(function(i){if(i.c.module==='customcert'&&!i.l&&i.c.url)cert=i;});});
  var w=document.createElement('div');w.className='vm-cel';
  w.innerHTML='<div class="vm-mod" role="dialog" aria-label="'+esc(t)+'"><button class="x" aria-label="Cerrar">✕</button><img class="dk" src="'+BASE+'img/donky.png" alt="Donky"><h3>'+esc(t)+'</h3><p>'+esc(p)+'</p>'+
    '<span class="vm-bdg">✅ '+hit.done+' de '+hit.trk.length+' actividades</span>'+(sk!==null?'<span class="vm-bdg">🔥 Racha de '+sk+' '+(sk===1?'día':'días')+'</span>':'')+(hit.type==='r'?'<span class="vm-bdg">🏅 Medalla R'+hit.num+'</span>':'')+
    '<div class="bt">'+(isF&&cert?'<a class="vm-btn dk" href="'+esc(cert.c.url)+'">🎓 Descargar certificado</a>':(nxt&&!nxt.locked?'<a class="vm-btn dk" href="'+secUrl(cid,nxt.s.number)+'">Seguir: '+esc(nxt.type==='u'?'Unit '+nxt.num:(nxt.type==='r'?'Repaso '+nxt.num:'Examen final'))+' ▶</a>':''))+(bank&&bank.url?'<a class="vm-btn" href="'+esc(bank.url)+'">Ver mis errores</a>':'')+'</div></div>';
  function close(){w.remove();try{au.pause();}catch(e){}}
  w.addEventListener('click',function(e){if(e.target===w||e.target.closest('.x'))close();});
  document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k);}});
  document.body.appendChild(w);
  if(!window.matchMedia||!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var cols=['#b4d4b9','#ffc928','#e8833a','#ffffff','#2f8a5f'];
    for(var i=0;i<40;i++){var c=document.createElement('i');c.className='vm-cf';c.style.left=(Math.random()*100)+'vw';c.style.background=cols[i%5];c.style.animationDuration=(2.2+Math.random()*2)+'s';c.style.animationDelay=(Math.random()*.8)+'s';document.body.appendChild(c);(function(x){setTimeout(function(){x.remove();},5200);})(c);}
  }
  var au=new Audio(BASE+'audio/'+(isF?'curso':'unidad')+'.mp3');au.play().catch(function(){});
}

/* ---------- arranque ---------- */
function run(){
  if(window.__vmRan)return;var cid=enabled();if(!cid)return;window.__vmRan=1;
  var n=+(new URLSearchParams(location.search).get('section')||0);
  if(!n&&ls('vm_lista_'+cid)==='1'){
    var a=anchor();if(a){var b=document.createElement('div');b.style.cssText='text-align:right;margin:0 0 10px';b.innerHTML='<button style="border:0;background:#1b263b;color:#fff;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer;font-family:League Spartan,system-ui,sans-serif">🗺️ Ver el curso como mapa</button>';b.firstChild.onclick=function(){ls('vm_lista_'+cid,'0');location.reload();};a.parentNode.insertBefore(b,a);}
    return;
  }
  injectCSS();
  if(!n)document.body.classList.add('vm-on');
  Promise.all([getState(cid),getSubs()]).then(function(r){
    var md=model(r[0]),subs=r[1];window.__vmSt=r[0];
    if(n)renderUnit(cid,n,md,subs);else renderMap(cid,md,subs);
    celebrate(cid,md);
  }).catch(function(e){document.body.classList.remove('vm-on');if(window.console)console.warn('VE MAPA',e);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
