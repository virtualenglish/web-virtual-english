/* VE CAMINO: camino con paradas (Donky 3D) en la portada del curso Tiempos verbales */
(function(){
var IMGB='https://cdn.jsdelivr.net/gh/virtualenglish/web-virtual-english@87380bdb85971cb2cb72bc96856f5789a6faa0b1/ve-mapa/img/';
var IMGX=(window.VE_CAMINO&&window.VE_CAMINO.imgx)||'';
var CFG=window.VE_CAMINO||{courses:[101]},CUR=0;
var BASE=(function(){var s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^\/]*$/,''):'';})();
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function unesc(s){var t=document.createElement('textarea');t.innerHTML=s;return t.value;}
function cid(){var b=document.body;if(!b||!/\bpath-course-view\b/.test(b.className)||!/\/course\/view\.php$/.test(location.pathname))return 0;var m=b.className.match(/\bcourse-(\d+)\b/);return m?+m[1]:0;}
function enabled(){var c=cid();if(!c||CFG.courses.indexOf(c)<0)return 0;if(document.body.classList.contains('editing'))return 0;return c;}
function secNum(){var m=location.search.match(/[?&]section=(\d+)/);return m?+m[1]:0;}
function getState(c){return fetch(M.cfg.wwwroot+'/lib/ajax/service.php?sesskey='+M.cfg.sesskey+'&info=core_courseformat_get_state',{method:'POST',credentials:'same-origin',body:JSON.stringify([{index:0,methodname:'core_courseformat_get_state',args:{courseid:c}}])}).then(function(r){return r.json();}).then(function(r){if(!r[0]||r[0].error)throw new Error('state');return JSON.parse(r[0].data);});}
function secUrl(c,n){return M.cfg.wwwroot+'/course/view.php?id='+c+'&section='+n;}
function cap(s){s=s.toLowerCase();s=s.charAt(0).toUpperCase()+s.slice(1);s=s.replace(/([?!.]\s+)([a-z])/g,function(a,b,c){return b+c.toUpperCase();});return s.replace(/\bi('d)?\b/g,function(a){return a.toUpperCase().replace("'D","'d");}).replace(/\b(spain|espain|jess|english|l)\b/g,function(w){return w==='l'?'L':w.charAt(0).toUpperCase()+w.slice(1);});}
window.VE_CAMINO_IMG=function(c,n){return imgOf(c,n);};
function imgOf(c,num){var n=('0'+num).slice(-2);return c===101?IMGB+'tv_u'+n+'.jpg':(c===108||c===109?IMGB+'pr'+c+'_u'+n+'.jpg':IMGX+'ge'+c+'_u'+n+'.jpg');}
var IPA={108:[['/ɪ/ · /iː/','ship · sheep'],['/ə/','about'],['/eɪ/ /aʊ/','day · now'],['/θ/ · /ð/','think · this'],['/b/ /v/ /h/','berry · very'],['/s/ /z/ /ʃ/','Spain · zoo · she'],['-ed · -s','worked · dogs'],['o O o','phoTOgrapher'],['dum di DUM','a CUP of TEA'],['‿','turn‿it‿off'],['↗ ↘','Really?'],['✗ → ✓','Wednesday']],
109:[['/ɫ/','feel · milk'],['/ʌ/ · /ɒ/','cup · cop'],['/ɜː/ /ɑː/','bird · heart'],['/str/ /ksθ/','street · sixth'],['/j/ · /dʒ/','yes · Jess'],['/tʰ/ · /ʔ/','ten · football'],['PHO → TO','photography'],["'d · 'll","I'd · we'll"],['dʒ‿','did‿you'],['¡TEA!','not coffee'],['↗ 〰 ↘','Really?'],['⚠','colonel']]};
var HT={101:'Tu camino por los tiempos verbales',108:'Tu camino de pronunciación',109:'Tu camino de pronunciación avanzada'};
var CSS='\
.vt{font-family:"League Spartan",system-ui,sans-serif;color:#1b263b;margin:6px 0 24px}.vt *{box-sizing:border-box}.vt a{text-decoration:none!important}\
.vt-hero{display:flex;align-items:center;gap:18px;flex-wrap:wrap;background:linear-gradient(120deg,#1b263b,#2c3e5c);color:#fff;border-radius:18px;padding:18px 22px}\
.vt-hero .rg{width:78px;height:78px;border-radius:50%;display:grid;place-items:center;flex:none}.vt-hero .rg b{width:62px;height:62px;border-radius:50%;background:#1b263b;display:grid;place-items:center;font-size:19px;color:#fff;line-height:1;text-align:center}.vt-hero .rg small{display:block;font-size:10.5px;color:#b4d4b9;font-weight:600}\
.vt-hero h3{margin:0;font-size:22px;font-weight:800;color:#fff}.vt-hero p{margin:4px 0 0;color:#cfd9e6;font-size:15px}.vt-hero p b{color:#fff}\
.vt-hero .go{margin-left:auto;background:#b4d4b9;color:#1b263b!important;font-weight:800;border-radius:12px;padding:13px 22px;font-size:17px;white-space:nowrap}\
.vt-path{position:relative;margin-top:14px;padding:16px 0 10px;background:radial-gradient(ellipse at 50% 0,#eef5f0,transparent 70%)}\
.vt-path svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}\
.vt-row{position:relative;height:148px}.vt-row.big{height:176px}\
.vt-nd{position:absolute;top:50%;transform:translate(-50%,-50%);display:block}\
.vt-ring{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;box-shadow:0 4px 14px rgba(27,38,59,.13);transition:transform .15s}\
.vt-ring img{width:100px;height:100px;border-radius:50%;object-fit:cover;border:3px solid #fff;display:block;background:#cfe5d3}\
.vt-nd:hover .vt-ring{transform:scale(1.05)}\
.vt-row.big .vt-ring{width:142px;height:142px;box-shadow:0 0 0 7px rgba(27,38,59,.10),0 8px 20px rgba(27,38,59,.2)}.vt-row.big .vt-ring img{width:128px;height:128px}\
.vt-ok{position:absolute;right:2px;top:2px;width:30px;height:30px;border-radius:50%;background:#2f8a5f;color:#fff;display:grid;place-items:center;font-weight:800;font-size:16px;border:3px solid #fff}\
.vt-md{width:82px;height:82px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#f7e7b4,#e2c26c);box-shadow:0 4px 12px rgba(90,68,16,.18);font-size:15px;font-weight:800;color:#5a4410;flex-direction:column;line-height:1}.vt-md i{font-style:normal;font-size:26px}\
.vt-md.done{background:linear-gradient(135deg,#ffe58a,#e0a91f)}\
.vt-lb{position:absolute;top:50%;transform:translateY(-50%);width:min(250px,38vw);display:flex;flex-direction:column;gap:2px}\
.vt-lb.r{left:calc(100% + 16px)}.vt-lb.l{right:calc(100% + 16px);text-align:right;align-items:flex-end}\
.vt-lb small{font-size:12.5px;font-weight:800;color:#2f8a5f;letter-spacing:.6px}.vt-lb b{font-size:18.5px;line-height:1.15;color:#1b263b}.vt-lb span{font-size:14px;color:#5b6678}\
.vt-lb em{font-style:normal;background:#1b263b;color:#fff;border-radius:99px;padding:6px 15px;font-weight:800;font-size:14.5px;margin-top:6px;width:max-content}\
body.vt-on .course-content ul.topics>li.section:not(#section-0){display:none!important}\
body.vt-on .ve-pg{display:none!important}\
.vt-ipa.nm{font:800 15px/1.3 "League Spartan",system-ui,sans-serif;padding:2px 12px}.vt-path.ex .vt-row{height:132px}.vt-path.ex .vt-row.big{height:164px}\
.vt-ipa{position:absolute;left:50%;bottom:-12px;transform:translateX(-50%);background:#fff;color:#1b263b;border:2px solid #b4d4b9;border-radius:99px;padding:2px 11px;font:600 16px/1.3 "Noto Serif","Charis SIL","Doulos SIL",Georgia,"Times New Roman",serif;white-space:nowrap;box-shadow:0 2px 6px rgba(27,38,59,.12)}\
.vt-row.big .vt-ipa{font-size:19px;padding:3px 14px}.vt-lb .ex{font-size:13.5px;color:#2f8a5f;font-weight:700}\
body.vt-sec .ve-pg,body.vt-sec li#section-0,body.vt-sec #coursecontentcollapse0,body.vt-sec .course-content .collapsible-actions{display:none!important}\
body.vt-sec .course-content ul.topics>li.section>.course-section-header{display:none!important}body.vt-sec .course-content ul.topics>li.section .collapse{display:block!important}\
.vt-ban{display:flex;align-items:center;gap:18px;background:linear-gradient(120deg,#1b263b,#2c3e5c);color:#fff;border-radius:18px;padding:16px 20px;margin:0 0 14px;flex-wrap:wrap}\
.vt-ban .im{width:96px;height:96px;border-radius:50%;object-fit:cover;border:3px solid #b4d4b9;flex:none;background:#cfe5d3}.vt-ban .md2{width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#f7e7b4,#e2c26c);font-size:34px;flex:none}\
.vt-ban .c{flex:1;min-width:220px}.vt-ban .bk{color:#b4d4b9!important;font-size:14.5px;font-weight:600}.vt-ban small{display:block;margin-top:6px;font-size:12.5px;font-weight:800;color:#b4d4b9;letter-spacing:.6px}.vt-ban h3{margin:2px 0 6px;font-size:24px;font-weight:800;color:#fff}\
.vt-ban .pb{display:flex;align-items:center;gap:10px;font-size:14.5px;color:#cfd9e6}.vt-ban .pb i{display:block;width:160px;height:7px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.vt-ban .pb i b{display:block;height:100%;background:#b4d4b9}\
.vt-ban .nx{background:#b4d4b9;color:#1b263b!important;font-weight:800;border-radius:12px;padding:11px 18px;font-size:16px;white-space:nowrap}\
.vt-end{text-align:center;margin:22px 0 8px}.vt-end a{display:inline-block;background:#1b263b;color:#fff!important;font-weight:800;border-radius:14px;padding:14px 26px;font-size:18px;text-decoration:none!important}\
@media (max-width:640px){.vt-row{height:132px}.vt-row.big{height:156px}.vt-ring{width:92px;height:92px}.vt-ring img{width:82px;height:82px}.vt-row.big .vt-ring{width:116px;height:116px}.vt-row.big .vt-ring img{width:104px;height:104px}.vt-md{width:70px;height:70px}.vt-lb{width:44vw}.vt-lb b{font-size:16px}.vt-lb span{font-size:13px}.vt-hero .go{margin-left:0}}\
';
var XS=[50,70,50,30],XM=[27,73,27,73];

var EXV={u:['ex_uoe1','ex_uoe2','ex_uoe3'],r:['ex_rd1','ex_rd2','ex_rd3'],v:['ex_voc1','ex_voc2','ex_voc3']};
var EXN={u:'Use of English',r:'Reading',v:'Vocabulary'};
function parse(st,c){
  var cms={};st.cm.forEach(function(x){cms[x.id]=x;});var stops=[];
  st.section.forEach(function(s){
    var n=+s.number;if(s.visible===false)return;
    var t=unesc(s.title||'').trim(),m,kind,num,img,name,sub;
    if(!n&&!/INFORMACI/i.test(t))return;
    if((m=t.match(/^UNIT\s+(\d+)\s*[–-]\s*(.+)$/i))){kind='u';num=+m[1];name=cap(m[2]);img=imgOf(c,num);sub='Unit '+num;}
    else if((m=t.match(/^REVIEW\s+(\d+)\s*[–-]\s*(.+)$/i))){kind='r';num=+m[1];name=cap(m[2]);sub='Repaso '+num;}
    else if(/^FINAL/i.test(t)){kind='f';name='Examen final';img=IMGB+'tv_fin.jpg';sub='Final';}
    else if(/INFORMACI/i.test(t)){kind='x';name='Información del examen';img=IMGX+'ex_info.jpg';sub='Empieza aquí';}
    else if((m=t.match(/^(USE OF ENGLISH|READING|VOCABULARY) TEST\s+(\d+)/i))){var k=/USE/i.test(m[1])?'u':(/READ/i.test(m[1])?'r':'v');kind='x';num=+m[2];name='Test '+num;sub=EXN[k];img=IMGX+EXV[k][(num-1)%3]+'.jpg';}
    else if(/^GRAMMAR/i.test(t)){kind='x';name='Grammar test';sub='Grammar';img=IMGX+'ex_gram.jpg';}
    else if(/^LISTENING/i.test(t)){kind='x';name='Listening';sub='Práctica';img=IMGX+'ex_lis.jpg';}
    else if(/^WRITING/i.test(t)){kind='x';name='Writing';sub='Práctica con Donky';img=IMGX+'ex_wri.jpg';}
    else if(/^SPEAKING PRACTICE/i.test(t)){kind='x';name='Speaking';sub='Práctica con Donky';img=IMGX+'ex_spk.jpg';}
    else return;
    var list=s.cmlist.map(function(id){return cms[id];}).filter(function(x){return x&&x.uservisible!==false;});
    var info=null;if(/INFORMACI/i.test(t)){list=list.filter(function(x){return /GU[IÍ]A|V[IÍ]DEO/i.test(unesc(x.name||''))&&x.visible!==false;});info=list;}
    var trk=list.filter(function(x){return ('completionstate' in x)&&x.istrackeduser;});
    var dn=trk.filter(function(x){return +x.completionstate===1||+x.completionstate===2;}).length;
    var nx=trk.filter(function(x){return !(+x.completionstate===1||+x.completionstate===2)&&x.url&&x.accessvisible!==false;})[0];
    stops.push({n:n,kind:kind,num:num,name:name,img:img,sub:sub,tot:trk.length,dn:dn,nx:nx,acts:list.filter(function(x){return x.module!=='label';}).length,info:info});
  });return stops;}
function lbl(s){return s.kind==='u'?'Unit '+s.num:(s.kind==='r'?'Repaso '+s.num:(s.kind==='x'?(s.sub+(s.num?' '+s.num:'')):'Final'));}
function renderSec(c,st,n){
  var stops=parse(st,c),ix=-1;stops.forEach(function(s,i){if(s.n===n)ix=i;});if(ix<0)return;
  var s=stops[ix],nt=stops[ix+1],li=document.getElementById('section-'+n);if(!li)return;
  var p=s.tot?Math.round(s.dn*100/s.tot):0;
  var h=(s.img?'<img class="im" src="'+s.img+'" alt="">':'<span class="md2">🏅</span>')+'<div class="c"><a class="bk" href="'+M.cfg.wwwroot+'/course/view.php?id='+c+'">← Volver al camino</a><small>'+esc(lbl(s).toUpperCase())+'</small><h3>'+esc(s.name)+'</h3>'+(s.tot?'<div class="pb"><i><b style="width:'+p+'%"></b></i>'+s.dn+' de '+s.tot+' hechas</div>':'')+'</div>'+(nt?'<a class="nx" href="'+secUrl(c,nt.n)+'">Siguiente: '+esc(lbl(nt))+' ▶</a>':'');
  var b=document.createElement('div');b.className='vt vt-ban';b.innerHTML=h;li.insertBefore(b,li.firstChild);
  if(nt){var e=document.createElement('div');e.className='vt vt-end';e.innerHTML='<a href="'+secUrl(c,nt.n)+'">Siguiente: '+esc(lbl(nt)+(nt.kind==='u'?' · '+nt.name:''))+' ▶</a>';li.appendChild(e);}
  document.body.classList.add('vt-sec');
}
function curOf(stops){return stops.filter(function(s){return s.tot&&s.dn<s.tot;})[0]||null;}
function pathHtml(c,stops,cur){
  var h='<div class="vt-path'+(stops.some(function(s){return s.kind==='x';})?' ex':'')+'"><svg aria-hidden="true"></svg>';
  stops.forEach(function(s,i){
    var big=cur===s,done=s.tot&&s.dn===s.tot;
    var p=s.tot?Math.round(s.dn*100/s.tot):0;
    var ip=s.kind==='u'&&IPA[c]&&IPA[c][s.num-1];
    var node;
    if(s.kind==='r')node='<div class="vt-md'+(done?' done':'')+'"><i>🏅</i>R'+s.num+'</div>';
    else node='<div class="vt-ring" style="background:conic-gradient(#2f8a5f 0 '+p+'%,#e3e9e5 0)"><img src="'+s.img+'" alt=""></div>'+(done?'<span class="vt-ok">✓</span>':'')+(ip?'<span class="vt-ipa">'+esc(ip[0])+'</span>':(s.kind==='x'&&s.num?'<span class="vt-ipa nm">'+s.num+'</span>':''));
    var sub=s.kind==='x'?s.sub:(s.kind==='r'?'Repaso '+s.num:(s.kind==='f'?'Final':'Unit '+s.num));
    var info=s.tot?(done?'✓ Completado':s.dn+' de '+s.tot+' hechas'):s.acts+' actividades';
    h+='<div class="vt-row'+(big?' big':'')+'" data-i="'+i+'"><a class="vt-nd" href="'+(s.info?'#':secUrl(c,s.n))+'"'+(s.info?' data-vt-info="1"':'')+'>'+node+'<div class="vt-lb"><small>'+esc(sub.toUpperCase())+'</small><b>'+esc(s.name)+'</b>'+(ip?'<span class="ex">'+esc(ip[1])+'</span>':'')+'<span>'+esc(info)+'</span>'+(big?'<em>▶ Seguir aquí</em>':'')+'</div></a></div>';
  });
  return h+'</div>';
}
function css(){if(!document.getElementById('vt-css')){var s=document.createElement('style');s.id='vt-css';s.textContent=CSS;document.head.appendChild(s);}}
function mount(box){layout(box);var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){layout(box);},120);});
  [].forEach.call(box.querySelectorAll('img'),function(im){if(!im.complete)im.addEventListener('load',function(){layout(box);},{once:true});});}
/* usado por ve_mapa / ve_examen: solo el camino, dentro de su portada */
var NAMEX={89:'Cambridge B2 First',51:'Cambridge C1 Advanced',104:'Cambridge C2 Proficiency',37:'Aptis General',100:'Aptis Advanced'};
function isDone(x){return ('completionstate' in x)&&(+x.completionstate===1||+x.completionstate===2);}
var INF_CSS='.vt-inf{position:fixed;inset:0;z-index:10000;background:rgba(27,38,59,.6);display:grid;place-items:center;padding:20px}.vt-inf>div{background:#fff;border-radius:20px;max-width:760px;width:100%;max-height:88vh;overflow:auto;padding:22px;position:relative;font-family:"League Spartan",system-ui,sans-serif;color:#1b263b}.vt-inf a{text-decoration:none!important}.vt-inf .x{position:absolute;top:24px;right:24px;z-index:2;border:0;background:#b4d4b9;color:#1b263b;font-weight:800;border-radius:10px;padding:8px 12px;cursor:pointer;font-family:inherit}.vt-inf .hd{display:flex;gap:16px;align-items:center;background:linear-gradient(120deg,#1b263b,#2c3e5c);color:#fff;border-radius:16px;padding:18px 20px;margin:0 0 16px}.vt-inf .hd img{width:72px;height:72px;border-radius:50%;object-fit:cover;flex:none}.vt-inf .hd small{color:#b4d4b9;font-weight:700;letter-spacing:.08em;font-size:12px}.vt-inf .hd h3{color:#fff;margin:2px 0;font-size:22px;font-weight:800}.vt-inf .hd p{margin:0;opacity:.85;font-size:14px}.vt-inf .vd{border-radius:14px;overflow:hidden;margin:0 0 16px}.vt-inf .vd video,.vt-inf .vd iframe{width:100%!important;max-width:100%;border-radius:14px}.vt-inf .cs{display:grid;grid-template-columns:1fr 1fr;gap:12px}.vt-inf .cd{display:flex;gap:12px;align-items:center;border:1.5px solid #e2e9e4;border-radius:14px;padding:14px;color:#1b263b!important;background:#fff;transition:transform .15s}.vt-inf .cd:hover{transform:translateY(-2px)}.vt-inf .cd i{font-style:normal;font-size:26px;width:52px;height:52px;border-radius:14px;display:grid;place-items:center;flex:none}.vt-inf .cd b{display:block;font-size:16px}.vt-inf .cd span{font-size:13px;color:#5b6678}.vt-inf .cd.dn{background:#f3f8f4;border-color:#cfe4d3}.vt-inf .cd.dn b:after{content:" ✓";color:#2f8a5f}@media(max-width:600px){.vt-inf .cs{grid-template-columns:1fr}.vt-inf .hd img{display:none}}';
function openInfo(c,s){
  if(!document.getElementById('vt-inf-css')){var st=document.createElement('style');st.id='vt-inf-css';st.textContent=INF_CSS;document.head.appendChild(st);}
  var vid=s.info.filter(function(x){return x.module==='label';})[0],gd=s.info.filter(function(x){return x.module==='page';})[0],pdf=s.info.filter(function(x){return x.module==='url'||x.module==='resource';})[0];
  var w=document.createElement('div');w.className='vt-inf';
  var h='<div><button class="x">Cerrar ✕</button><div class="hd"><img src="'+IMGX+'ex_info.jpg" alt=""><div><small>EMPIEZA AQUÍ</small><h3>Información del examen</h3><p>'+esc(NAMEX[c]?NAMEX[c]+' · ':'')+'formato, partes, puntuación y consejos</p></div></div>';
  h+='<div class="cs">';
  if(gd)h+='<a class="cd'+(isDone(gd)?' dn':'')+'" href="'+esc(gd.url)+'"><i style="background:#e3ecf7">🧭</i><div><b>Guía del examen</b><span>Formato, partes, tiempos y consejos</span></div></a>';
  if(pdf)h+='<a class="cd'+(isDone(pdf)?' dn':'')+'" href="'+esc(pdf.url)+'" target="_blank" rel="noopener"><i style="background:#e6f1e8">📘</i><div><b>Guía en PDF</b><span>Descárgala y tenla siempre a mano</span></div></a>';
  h+='</div>'+(vid?'<div class="vd" id="vt-inf-vd" style="margin:16px 0 0"></div>':'')+'</div>';w.innerHTML=h;
  if(vid){var el=document.getElementById('module-'+vid.id),bx=w.querySelector('#vt-inf-vd');if(el){var cc=el.querySelector('.no-overflow,.contentwithoutlink,.activity-altcontent')||el;bx.appendChild(cc.cloneNode(true));}else bx.remove();}
  w.addEventListener('click',function(e){if(e.target===w||e.target.closest('.x')){[].forEach.call(w.querySelectorAll('video'),function(v){v.pause();});w.remove();}});
  document.body.appendChild(w);
}
window.VE_CAMINO_PATH=function(slot,c,st){try{css();var stops=parse(st,c);if(!stops.length)return false;slot.classList.add('vt');slot.innerHTML=pathHtml(c,stops,curOf(stops));mount(slot);var is=stops.filter(function(x){return x.info;})[0];if(is)slot.addEventListener('click',function(e){if(e.target.closest('[data-vt-info]')){e.preventDefault();openInfo(c,is);}});return true;}catch(e){if(window.console)console.warn('VE CAMINO',e);return false;}};
function render(c,st){
  var stops=parse(st,c);if(!stops.length)return;
  var cur=curOf(stops);
  var tot=0,dn=0;stops.forEach(function(s){tot+=s.tot;dn+=s.dn;});var pc=tot?Math.round(dn*100/tot):0;
  var h='<div class="vt-hero"><div class="rg" style="background:conic-gradient(#b4d4b9 0 '+pc+'%,rgba(255,255,255,.15) 0)"><b>'+pc+'%<small>del curso</small></b></div><div style="min-width:0;flex:1"><h3>'+esc(HT[c]||'Tu camino')+'</h3>'+
    (cur?'<p>Estás en: <b>'+esc(cur.kind==='u'?'Unit '+cur.num+' · '+cur.name:(cur.kind==='r'?'Repaso '+cur.num:'Examen final'))+'</b></p>':(tot&&dn===tot?'<p><b>¡Has terminado el curso! 🎉</b></p>':'<p>'+stops.filter(function(s){return s.kind==='u';}).length+' unidades, 4 repasos y un examen final</p>'))+
    '</div>'+(cur&&cur.nx?'<a class="go" href="'+esc(cur.nx.url)+'">Continuar ▶</a>':'')+'</div>'+pathHtml(c,stops,cur);
  var box=document.createElement('div');box.className='vt';box.id='vt-root';box.innerHTML=h;
  var s0=document.getElementById('section-0'),ul=s0&&s0.parentNode;
  if(ul&&ul.parentNode)ul.parentNode.insertBefore(box,ul.nextSibling);else{var cc=document.querySelector('.course-content');if(!cc)return;cc.appendChild(box);}
  document.body.classList.add('vt-on');
  mount(box);
}
function layout(box){
  var mob=window.matchMedia('(max-width:640px)').matches,X=mob?XM:XS;
  var rows=box.querySelectorAll('.vt-row'),path=box.querySelector('.vt-path'),svg=path.querySelector('svg');
  var pts=[];
  [].forEach.call(rows,function(r,i){var x=X[i%4],nd=r.querySelector('.vt-nd'),lb=r.querySelector('.vt-lb');nd.style.left=x+'%';lb.className='vt-lb '+(x>50?'l':'r');
    pts.push([path.clientWidth*x/100,r.offsetTop+r.offsetHeight/2]);});
  var d='';pts.forEach(function(p,i){if(!i){d='M'+p[0]+' '+p[1];return;}var q=pts[i-1],my=(q[1]+p[1])/2;d+=' C'+q[0]+' '+my+' '+p[0]+' '+my+' '+p[0]+' '+p[1];});
  svg.setAttribute('viewBox','0 0 '+path.clientWidth+' '+path.clientHeight);
  svg.innerHTML='<path d="'+d+'" fill="none" stroke="#c6d8cb" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>';
}
function run(){
  if(window.__vtRan)return;var c=enabled();if(c&&(CFG.courses||[]).indexOf(c)<0)return;if(!c)return;CUR=c;if(secNum()&&(CFG.home||[]).indexOf(c)>=0)return;window.__vtRan=1;
  css();
  var sn=secNum();if(sn)document.body.classList.add('vt-sec');getState(c).then(function(st){if(sn)renderSec(c,st,sn);else render(c,st);}).catch(function(e){if(window.console)console.warn('VE CAMINO',e);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
