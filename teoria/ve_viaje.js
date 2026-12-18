/* VE VIAJE · curso Inglés para viajar con Donky (Virtual English). Basado en VE PRON.
   Pinta en las páginas de Moodle los bloques div.ve-viaje con su JSON (script.ve-viaje-data):
   kind sound (el sonido explicado), game (pares mínimos / elige), repeat (Repite con Donky), map (mapa de sonidos). */
(function(){
'use strict';
if(window.__veViaje)return;window.__veViaje=1;
var BASE=(function(){var s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^\/]*$/,''):'';})();
var EXEC='https:'+'//script.google.com/macros/s/AKfycby02m4N5jJB_QEc3fAs4fCxLX4rJZVsmS-3-ocwys5iR7aSThcFFU106uHTytcuuRhIIg/exec';
var DK=BASE+'donky.png';
var CSS='.vp{font-family:"League Spartan",system-ui,sans-serif;color:#1b263b;max-width:820px;margin:8px auto 24px;font-size:16.5px;line-height:1.45}'+
'.vp *{box-sizing:border-box}.vp .cd{background:#fff;border-radius:18px;box-shadow:0 4px 18px rgba(27,38,59,.10);overflow:hidden;margin-bottom:14px}'+
'.vp .hd{display:flex;align-items:center;gap:12px;background:#1b263b;color:#fff;padding:12px 16px}.vp .hd img{width:46px;height:46px;border-radius:50%;background:#b4d4b9;flex:none}'+
'.vp .hd b{font-size:17px;display:block}.vp .hd small{display:block;color:#b4d4b9;font-size:13px}.vp .pg{margin-left:auto;font-size:14px;color:#b4d4b9;white-space:nowrap}'+
'.vp .bd{padding:18px}.vp .hero{display:grid;grid-template-columns:38% 1fr;border-radius:18px;overflow:hidden;margin-bottom:14px}'+
'.vp .art{background:#b4d4b9;display:grid;place-items:center;font-family:"Charis SIL","Gentium Plus","Noto Serif",Georgia,serif;font-size:42px;min-height:150px;padding:10px;text-align:center}'+
'.vp .tx{background:#1b263b;color:#fff;padding:18px 22px}.vp .tx small{color:#b4d4b9;font-weight:800;font-size:13.5px}.vp .tx h3{margin:2px 0 8px;font-size:28px;color:#fff}.vp .tx p{margin:0;color:#d9e2ec}'+
'.vp h4{margin:0 0 6px;font-size:19px}.vp .blk{border-left:4px solid #b4d4b9;padding:2px 0 2px 14px;margin:0 0 16px}.vp .blk p{margin:0}'+
'.vp .exs{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}'+
'.vp .ex{display:flex;align-items:center;gap:10px;border:1px solid #e2e9e4;border-radius:12px;padding:8px 10px;cursor:pointer;background:#fff;font:inherit;text-align:left;color:inherit}'+
'.vp .ex b{display:block;font-size:17px}.vp .ex small{color:#5b6678;font-family:"Charis SIL","Noto Serif",Georgia,serif;font-size:14.5px}'+
'.vp .pl{width:38px;height:38px;border-radius:50%;background:#1b263b;display:grid;place-items:center;flex:none}.vp .pl:after{content:"";border-left:12px solid #fff;border-top:7px solid transparent;border-bottom:7px solid transparent;margin-left:3px}'+
'.vp .ex.on .pl{background:#e8833a}'+
'.vp button.b{border:0;border-radius:24px;padding:11px 18px;font:600 15px "League Spartan",system-ui,sans-serif;cursor:pointer;line-height:1.1}.vp button.b[disabled]{opacity:.55;cursor:wait}'+
'.vp .nv{background:#1b263b;color:#fff}.vp .mt{background:#b4d4b9;color:#1b263b}.vp .ol{background:#fff;border:2px solid #1b263b!important;color:#1b263b}.vp .rc{background:#c0392b;color:#fff}'+
'.vp .bt{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}.vp .bb{background:#eef6ef;border-radius:14px;padding:12px 14px;margin:12px 0}.vp .bb.er{background:#fbe1dd;color:#7a2416}.vp .bb.dk{background:#fff7ef}'+
'.vp .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:14px 0}'+
'.vp .op{border:2px solid #e2e9e4;border-radius:14px;background:#fff;padding:14px 8px;text-align:center;font:800 22px "League Spartan",system-ui,sans-serif;color:#1b263b;cursor:pointer;min-height:64px}'+
'.vp .op small{display:block;font:500 15px "Charis SIL","Noto Serif",Georgia,serif;color:#5b6678;margin-top:2px}.vp .op:hover{border-color:#1b263b}'+
'.vp .op.ok{border-color:#2f8a5f;background:#e6f1e8}.vp .op.ko{border-color:#c0392b;background:#fbe1dd}.vp .op[disabled]{cursor:default}'+
'.vp .big{font-size:44px;font-weight:800;margin:4px 0 0}.vp .fn{text-align:center}.vp .fn img{width:90px;height:90px;border-radius:50%;background:#b4d4b9}'+
'.vp .st{font-size:22px;font-weight:700;margin:6px 0 10px;border-left:4px solid #b4d4b9;padding-left:12px}.vp .lb{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:#6b7a90;font-weight:700}'+
'.vp .w{display:inline-block;padding:2px 6px;border-radius:6px;margin:2px 1px;font-weight:700;font-size:19px}.vp .w.ok{background:#d9efdc;color:#1e6b34}.vp .w.ko{background:#fbe1dd;color:#a5321f;text-decoration:underline wavy}'+
'.vp .hr{font-size:15px;color:#5a6475;margin:4px 0 8px}.vp .wv{display:flex;gap:4px;align-items:center;height:40px;margin:10px 0}.vp .wv i{display:block;width:6px;border-radius:3px;background:#c0392b;height:8px}'+
'.vp .tm{font-weight:700;color:#c0392b;margin-left:10px}.vp .dt{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;padding:8px 0 2px}.vp .dt i{width:10px;height:10px;border-radius:50%;background:#d3d8df}'+
'.vp .dt i.c{outline:2px solid #1b263b;outline-offset:2px}.vp .dt i.g{background:#4caf6a}.vp .dt i.y{background:#e8a23a}.vp .ls{text-align:left;font-size:15px;margin:12px 0}.vp .ls div{padding:5px 0;border-bottom:1px solid #eee}'+
'.vp .sp{display:inline-block;width:16px;height:16px;border:3px solid #b4d4b9;border-top-color:#1b263b;border-radius:50%;animation:vpspin .8s linear infinite;vertical-align:-3px;margin-right:6px}@keyframes vpspin{to{transform:rotate(360deg)}}'+
'.vp .bar{height:10px;border-radius:6px;background:#e6e9ee;overflow:hidden;margin:6px 0}.vp .bar span{display:block;height:100%;background:#2f8a5f}'+
'.vp .ipa{display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:6px}.vp .ipa a{display:block;text-decoration:none;border-radius:10px;padding:8px 0 6px;text-align:center;background:#eef1f0;color:#8f99a5;font-family:"Charis SIL","Noto Serif",Georgia,serif;font-size:20px;line-height:1.1}'+
'.vp .ipa a small{display:block;font:600 11px "League Spartan",sans-serif;margin-top:3px}.vp .ipa a.g{background:#2f8a5f;color:#fff}.vp .ipa a.y{background:#f6e3a8;color:#1b263b}'+
'.vp .lg{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;color:#5b6678;margin-top:10px}.vp .lg i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}'+
'.vp .art.em{font-family:inherit;font-size:64px}.vp .ph{display:grid;gap:8px}.vp .pr{display:flex;align-items:center;gap:10px;border:1px solid #e2e9e4;border-radius:12px;padding:8px 10px;background:#fff}'+
'.vp .pr .tt{flex:1;cursor:pointer}.vp .pr b{display:block;font-size:17px}.vp .pr small{display:block;color:#5b6678;font-size:14.5px}.vp .pr .pl{cursor:pointer;border:0}.vp .star{border:0;background:none;font-size:22px;cursor:pointer;color:#c99a1e;padding:4px 6px;line-height:1}'+
'.vp .op.tx{font:600 17px "League Spartan",system-ui,sans-serif;text-align:left;padding:12px 14px}.vp .qq{font-size:20px;font-weight:800;margin:4px 0 2px}.vp .es{color:#5b6678;font-size:15.5px;margin:-4px 0 10px}'+
'.vp .ms{display:flex;gap:14px;align-items:flex-start;background:#1b263b;color:#fff;border-radius:18px;padding:16px 18px;margin-bottom:12px}.vp .ms img{width:58px;height:58px;border-radius:50%;background:#b4d4b9;flex:none}.vp .ms small{color:#b4d4b9;font-weight:800;font-size:13.5px}.vp .ms b{display:block;font-size:20px;margin:2px 0 4px}.vp .ms p{margin:0;color:#d9e2ec}'+
'.vp .tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.vp .tabs button.on{background:#1b263b;color:#fff}.vp h4.un{margin:16px 0 8px}'+
'@media print{body *{visibility:hidden}.vp.cheat,.vp.cheat *{visibility:visible}.vp.cheat{position:absolute;left:0;top:0;width:100%}.vp .noprint{display:none}.vp .pl,.vp .star{display:none}}'+
'.vp .vb{border:1px solid #e6ece8;border-radius:16px;padding:14px 16px 6px;margin:0 0 14px}.vp .vb>h4{display:flex;align-items:center;gap:10px;margin:0 0 8px}'+
'.vp .vb>h4 i{font-style:normal;flex:none;width:28px;height:28px;border-radius:50%;background:#1b263b;color:#b4d4b9;display:grid;place-items:center;font-size:14px}'+
'.vp .vi{color:#5b6678;font-size:15.5px;margin:0 0 10px}.vp .vk{margin:0 0 10px}'+
'.vp table.vt{width:100%;border-collapse:separate;border-spacing:0;border-radius:12px;overflow:hidden;font-size:15.5px}.vp .vt th{background:#1b263b;color:#b4d4b9;text-align:left;padding:8px 10px;font-weight:700}'+
'.vp .vt td{padding:8px 10px;border-top:1px solid #eef1f0;vertical-align:top}.vp .vt tr:nth-child(even) td{background:#f5f9f6}.vp .vt td:first-child{font-weight:700}'+
'.vp .vc{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}.vp .vc>div{background:#f5f9f6;border-radius:14px;padding:12px 12px 10px}'+
'.vp .vc .tg{display:inline-block;background:#b4d4b9;color:#1b263b;border-radius:10px;padding:3px 10px;font:600 21px "Charis SIL","Noto Serif",Georgia,serif;margin-bottom:6px}'+
'.vp .vc b{display:block;font-size:16.5px}.vp .vc p{margin:2px 0 8px;font-size:14.5px;color:#4a5568}'+
'.vp .ch{display:inline-block;background:#fff;border:1px solid #d6e3d9;border-radius:20px;padding:2px 10px;margin:0 4px 4px 0;font-size:14.5px;font-weight:600}'+
'.vp .vw{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}.vp .vw>div{border:1px solid #e2e9e4;border-radius:12px;padding:8px 10px;text-align:center}'+
'.vp .vw b{display:block;font-size:18px}.vp .vw s{color:#b8c0cc;text-decoration:line-through;text-decoration-color:#c0392b}.vp .vw small{display:block;color:#5b6678;font-family:"Charis SIL","Noto Serif",Georgia,serif;font-size:14px}.vp .vw em{display:block;font-style:normal;font-size:12.5px;color:#6b7a90}'+
'.vp .vr>div{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px}.vp .vr span{border-radius:10px;padding:7px 10px;font-size:15px}.vp .vr .n{background:#fbe1dd;color:#7a2416}.vp .vr .n:before{content:"✘ ";font-weight:800}.vp .vr .k{background:#e6f1e8;color:#1e5b33}.vp .vr .k:before{content:"✔ ";font-weight:800}'+
'.vp .vs{counter-reset:vs;margin:0;padding:0;list-style:none}.vp .vs li{counter-increment:vs;display:flex;gap:10px;align-items:flex-start;margin:0 0 8px}.vp .vs li:before{content:counter(vs);flex:none;width:24px;height:24px;border-radius:50%;background:#b4d4b9;color:#1b263b;font-weight:800;display:grid;place-items:center;font-size:13px}'+
'.vp .vtip{background:#fff7e6;border-radius:12px;padding:9px 12px;font-size:15px}.vp .vtip:before{content:"💡 "}'+
'@media(max-width:600px){.vp .vr>div{grid-template-columns:1fr}.vp .vt{font-size:14.5px}.vp .vt td,.vp .vt th{padding:7px 8px}}'+
'@media(max-width:600px){.vp .hero{grid-template-columns:1fr}.vp .art{min-height:100px;font-size:34px}.vp .tx h3{font-size:23px}.vp .bd{padding:14px}.vp .op{font-size:19px}.vp .st{font-size:19px}}';
function css(){if(document.getElementById('vv-css'))return;var s=document.createElement('style');s.id='vv-css';s.textContent=CSS;document.head.appendChild(s);}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(s){return String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var u=document.querySelector('[data-userid]');var UID=u?u.getAttribute('data-userid'):'';
var CM=(document.body.className.match(/cmid-(\d+)/)||[])[1]||'';var CID=(document.body.className.match(/course-(\d+)/)||[])[1]||'';
var NAME=((document.querySelector('.usermenu .usertext, .userbutton .usertext')||{}).textContent||'').trim();
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
var AU=new Audio();AU.preload='auto';
function play(url,btn,rate){try{AU.pause();AU.src=au(url);AU.playbackRate=rate||1;[].forEach.call(document.querySelectorAll('.vp .on'),function(x){x.classList.remove('on');});
 if(btn){btn.classList.add('on');AU.onended=function(){btn.classList.remove('on');};}AU.play().catch(function(){});}catch(e){}}
var AB='';function au(x){return /\//.test(x)?x:AB+x+'.mp3';}
function head(title,sub,pg){return '<div class="hd"><img src="'+DK+'" alt=""><div><b>'+esc(title)+'</b><small>'+esc(sub)+'</small></div>'+(pg?'<div class="pg">'+esc(pg)+'</div>':'')+'</div>';}
function api(o){o.uid=UID;o.name=NAME;o.course=CID;return fetch(EXEC,{method:'POST',body:JSON.stringify(o)}).then(function(r){return r.json();});}

/* teoría visual: {intro, blocks:[table|compare|words|wrongright|steps|tip]} */
function okh(t){return String(t==null?'':t).replace(/<(?!\/?(b|i)>)/g,'&lt;');}
function mute(w){return esc(w).replace(/\[([^\]]+)\]/g,'<s>$1</s>');}
function vblock(b){
 if(b.type==='table')return '<table class="vt"><tr>'+(b.cols||[]).map(function(c){return '<th>'+okh(c)+'</th>';}).join('')+'</tr>'+(b.rows||[]).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+okh(c)+'</td>';}).join('')+'</tr>';}).join('')+'</table>';
 if(b.type==='compare')return '<div class="vc">'+(b.cards||[]).map(function(c){return '<div>'+(c.tag?'<span class="tg">'+esc(c.tag)+'</span>':'')+'<b>'+okh(c.title)+'</b><p>'+okh(c.desc)+'</p>'+(c.ex||[]).map(function(e){return '<span class="ch">'+okh(e)+'</span>';}).join('')+'</div>';}).join('')+'</div>';
 if(b.type==='words')return '<div class="vw">'+(b.items||[]).map(function(w){return '<div><b>'+mute(w.w)+'</b>'+(w.ipa?'<small>/'+esc(w.ipa)+'/</small>':'')+(w.note?'<em>'+okh(w.note)+'</em>':'')+'</div>';}).join('')+'</div>';
 if(b.type==='wrongright')return '<div class="vr">'+(b.items||[]).map(function(x){return '<div><span class="n">'+okh(x.no)+'</span><span class="k">'+okh(x.ok)+'</span></div>';}).join('')+'</div>';
 if(b.type==='steps')return '<ol class="vs">'+(b.items||[]).map(function(x){return '<li><span>'+okh(x)+'</span></li>';}).join('')+'</ol>';
 if(b.type==='tip')return '<div class="vtip">'+okh(b.text)+'</div>';
 return '';
}
function learnBlk(b,i){
 if(typeof b[1]==='string')return '<div class="blk"><h4>'+esc(b[0])+'</h4><p>'+b[1]+'</p></div>';
 var v=b[1]||{};return '<div class="vb"><h4><i>'+(i+1)+'</i>'+esc(b[0])+'</h4>'+(v.intro?'<p class="vi">'+okh(v.intro)+'</p>':'')+(v.blocks||[]).map(function(x){return '<div class="vk">'+vblock(x)+'</div>';}).join('')+'</div>';
}
/* 1b · Frases clave del viaje (Aprende) */
function favs(){return ls('vv_fav_'+(UID||'x'))||{};}
function favSet(k,v){var f=favs();if(v)f[k]=v;else delete f[k];ls('vv_fav_'+(UID||'x'),f);}
function phRow(p,i){var on=!!favs()[p[2]];return '<div class="pr"><button class="pl" data-p="'+i+'" aria-label="Escuchar"></button><div class="tt" data-p="'+i+'"><b>'+esc(p[0])+'</b><small>'+esc(p[1])+'</small></div><button class="star" data-s="'+i+'" title="Guardar en mi chuleta de viaje" aria-label="Guardar en mi chuleta">'+(on?'★':'☆')+'</button></div>';}
function phBind(box,L,u){[].forEach.call(box.querySelectorAll('[data-p]'),function(b){b.onclick=function(){var row=b.closest('.pr');play(L[+b.getAttribute('data-p')][2],row.querySelector('.pl'));};});
 [].forEach.call(box.querySelectorAll('[data-s]'),function(b){b.onclick=function(){var p=L[+b.getAttribute('data-s')],on=!favs()[p[2]];favSet(p[2],on?{t:p[0],es:p[1],u:p[3]||u||''}:null);b.textContent=on?'★':'☆';};});}
function phrases(box,D){
 var h='<div class="hero"><div class="art em" style="background:'+esc(D.bg||'#b4d4b9')+'">'+esc(D.art)+'</div><div class="tx"><small>INGLÉS PARA VIAJAR · UNIT '+esc(D.u)+'</small><h3>'+esc(D.t)+'</h3><p>🎯 '+esc(D.goal)+'</p></div></div><div class="cd"><div class="bd">';
 (D.learn||[]).forEach(function(b,i){h+=learnBlk(b,i);});
 h+='<h4>🔊 Las 10 frases clave</h4><div class="ph">'+(D.ph||[]).map(phRow).join('')+'</div>';
 h+='<div class="bb dk">🐴 Escucha cada frase y repítela en voz alta. Marca con ☆ las que quieras llevar en tu <b>chuleta de viaje</b>.</div></div></div>';
 box.innerHTML=h;phBind(box,D.ph||[],D.u);
}

/* 1c · Mi chuleta de viaje */
function cheat(box,D){box.classList.add('cheat');var mode=Object.keys(favs()).length?'fav':'all';
 function draw(){var F=favs(),L=[],h='<div class="cd">'+head('Donky','Mi chuleta de viaje')+'<div class="bd"><div class="tabs noprint"><button class="b ol'+(mode==='fav'?' on':'')+'" data-m="fav">★ Mis frases ('+Object.keys(F).length+')</button><button class="b ol'+(mode==='all'?' on':'')+'" data-m="all">Todas las frases</button><button class="b mt" data-m="print">🖨️ Imprimir o guardar PDF</button></div>';
  if(mode==='fav'&&!Object.keys(F).length)h+='<div class="bb">Aún no has guardado frases. En cada unidad, en «Frases clave», toca la ☆ de las frases que quieras llevar en el viaje.</div>';
  (D.units||[]).forEach(function(g){var rows=g[1].filter(function(p){return mode==='all'||F[p[2]];});if(!rows.length)return;
   h+='<h4 class="un">'+esc(g[0])+'</h4><div class="ph">'+rows.map(function(p){L.push(p);return phRow(p,L.length-1);}).join('')+'</div>';});
  box.innerHTML=h+'</div></div>';phBind(box,L,'');
  [].forEach.call(box.querySelectorAll('[data-m]'),function(b){b.onclick=function(){var m=b.getAttribute('data-m');if(m==='print'){window.print();return;}mode=m;draw();};});
  [].forEach.call(box.querySelectorAll('[data-s]'),function(b){var o=b.onclick;b.onclick=function(){o();if(mode==='fav')setTimeout(draw,250);};});
 }
 draw();
}

/* 1d · Misión del role-play (encima de Conversa con Donky) */
function mission(box,D){box.innerHTML='<div class="ms"><img src="'+DK+'" alt=""><div><small>'+esc(D.tag||'ROLE-PLAY CON DONKY')+'</small><b>'+esc(D.name)+'</b><p>🎯 '+esc(D.mission)+'</p>'+(D.tips&&D.tips.length?'<p style="margin-top:8px;color:#b4d4b9">Frases útiles: '+D.tips.map(esc).join(' · ')+'</p>':'')+'</div></div>';}

/* 2 · Listening: elige lo que has oído */
function game(box,D){
 var KEY='vv_g_'+(UID||'x')+'_'+CM;
 var base=(D.items||[]).map(function(it){if(!D.tx)return it;var ix=shuffle(it.o.map(function(_,j){return j;}));return {a:it.a,q:it.q,t:it.t,o:ix.map(function(j){return it.o[j];}),k:ix.indexOf(it.k)};});
 if(D.pairs)base=D.pairs.map(function(p){var s=Math.random()<.5?0:1;return{a:s?p[5]:p[2],o:[p[0],p[3]],ip:[p[1],p[4]],au:[p[2],p[5]],k:s};});
 var S={q:shuffle(base),i:0,ok:0,first:[],wrong:[],ans:null,retry:false};
 function draw(){
  var h='<div class="cd">';
  if(S.i>=S.q.length){
   if(S.wrong.length&&!S.retry){S.retry=true;S.q=S.q.concat(S.wrong.map(function(x){var y=JSON.parse(JSON.stringify(x));if(y.au){y.k=Math.random()<.5?0:1;y.a=y.au[y.k];}return y;}));S.wrong=[];draw();return;}
   var n=S.first.length,ok=S.first.filter(Boolean).length,best=ls(KEY)||0;if(ok>best)ls(KEY,ok);
   h+=head('Donky','¡Terminado!')+'<div class="bd fn"><img src="'+DK+'" alt=""><div class="big">'+ok+' / '+n+'</div><div>a la primera</div><div class="bar"><span style="width:'+Math.round(100*ok/n)+'%"></span></div>'+
     '<div class="bb">'+(ok===n?'¡Lo has entendido todo! 🎉':ok>=n*.75?'¡Muy bien! Ya te enteras de casi todo.':'Buen entrenamiento. Repite la ronda: el oído se acostumbra rápido.')+'</div>'+
     '<div class="bt" style="justify-content:center"><button class="b nv" data-a="again">Otra ronda ↻</button></div></div>';
   box.innerHTML=h+'</div>';box.querySelector('[data-a=again]').onclick=function(){game(box,D);};return;
  }
  var it=S.q[S.i];
  h+=head('Donky',D.q,(Math.min(S.i+1,S.q.length))+' / '+S.q.length)+'<div class="bd">'+(it.q?'<div class="qq">'+esc(it.q)+'</div>':'')+
   '<div class="bt"><button class="b nv" data-a="play">🔊 Escuchar</button><button class="b ol" data-a="slow">🐢 Más despacio</button></div>'+
   '<div class="opts">'+it.o.map(function(o,j){var c=S.ans==null?'':(j===it.k?' ok':(j===S.ans?' ko':''));return '<button class="op'+(D.tx?' tx':'')+c+'" data-j="'+j+'"'+(S.ans!=null?' disabled':'')+'>'+esc(o)+(it.ip?'<small>/'+esc(it.ip[j])+'/</small>':'')+'</button>';}).join('')+'</div>';
  if(S.ans!=null){h+='<div class="bb'+(S.ans===it.k?'':' er')+'">'+(S.ans===it.k?'✅ ¡Correcto!':'Era <b>'+esc(it.o[it.k])+'</b>.')+(it.t?'<div style="margin-top:6px">🔊 <i>'+esc(it.t)+'</i></div>':'')+(it.au?' Escucha las dos:':'')+'</div>'+
   (it.au?'<div class="bt">'+it.o.map(function(o,j){return '<button class="b mt" data-p="'+j+'">🔊 '+esc(o)+'</button>';}).join('')+'</div>':'')+
   '<div class="bt"><button class="b nv" data-a="next">Siguiente ›</button></div>';}
  else h+='<div class="bb">'+(S.i===0?'Escucha a Donky y elige lo que has oído. Puedes escucharlo las veces que quieras.':'Escucha y elige.')+'</div>';
  box.innerHTML=h+'</div></div>';
  var pb=box.querySelector('[data-a=play]');pb.onclick=function(){play(it.a);};box.querySelector('[data-a=slow]').onclick=function(){play(it.a,null,.75);};
  [].forEach.call(box.querySelectorAll('.op'),function(b){b.onclick=function(){if(S.ans!=null)return;S.ans=+b.getAttribute('data-j');var good=S.ans===it.k;
   if(!S.retry){S.first.push(good);}if(!good&&!S.retry)S.wrong.push(it);draw();};});
  [].forEach.call(box.querySelectorAll('[data-p]'),function(b){b.onclick=function(){play(it.au[+b.getAttribute('data-p')]);};});
  var nx=box.querySelector('[data-a=next]');if(nx)nx.onclick=function(){S.i++;S.ans=null;draw();setTimeout(function(){if(S.i<S.q.length)play(S.q[S.i].a);},150);};
 }
 draw();
}

/* 3 · Repite con Donky (graba, Donky escucha y corrige) */
function lcs(a,b){var n=a.length,m=b.length,d=[],i,j;for(i=0;i<=n;i++){d.push(new Array(m+1).fill(0));}
 for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)d[i][j]=a[i]===b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
 var ok=new Array(n).fill(false);i=0;j=0;while(i<n&&j<m){if(a[i]===b[j]){ok[i]=true;i++;j++;}else if(d[i+1][j]>=d[i][j+1])i++;else j++;}return ok;}
function repeat(box,D){
 var items=D.items||[],KEY='vv_r_'+(UID||'x')+'_'+CM,R=ls(KEY)||{};
 var S={i:0,only:null,rec:null,busy:false,fb:null,fin:false};
 var first=-1;for(var q=0;q<items.length;q++){if(R[q]==null){first=q;break;}}if(first>0)S.i=first;
 function save(){ls(KEY,R);}
 function order(){return S.only||items.map(function(_,i){return i;});}
 function last(){var o=order();return o.indexOf(S.i)===o.length-1;}
 function dots(){return '<div class="dt">'+items.map(function(_,i){var r=R[i];return '<i class="'+(i===S.i?'c ':'')+(r===1?'g':r===0?'y':'')+'"></i>';}).join('')+'</div>';}
 function draw(){
  var it=items[S.i],h='<div class="cd">',T=D.title||'Repite con Donky';
  if(S.fin){var ok=items.filter(function(_,i){return R[i]===1;}).length;
   h+=head('Donky',T)+'<div class="bd fn"><img src="'+DK+'" alt=""><div class="big">'+ok+' / '+items.length+'</div><div>frases que Donky entendió perfectas</div>'+
   '<div class="bb">'+(ok===items.length?'¡Perfecto! Ya puedes hacer la maleta 🎉':ok>=items.length*.7?'¡Muy bien! Repasa las naranjas y lo bordas.':'Buen comienzo. Repite las naranjas: la práctica hace al maestro.')+'</div>'+
   '<div class="ls">'+items.map(function(x,i){return '<div>'+(R[i]===1?'✅ ':'🔁 ')+esc(x.t)+'</div>';}).join('')+'</div><div class="bt" style="justify-content:center">'+
   (ok<items.length?'<button class="b ol" data-a="redo">Repetir las naranjas</button>':'')+'<button class="b nv" data-a="restart">Empezar de nuevo</button></div>'+dots()+'</div></div>';
   box.innerHTML=h;bind();return;}
  var sub=S.rec?'Te estoy escuchando…':S.busy?'Escuchando tu grabación…':T;
  h+=head('Donky',sub,(S.i+1)+' / '+items.length)+'<div class="bd"><div class="lb">Say</div><div class="st">'+esc(it.t)+'</div>'+(it.es?'<div class="es">'+esc(it.es)+'</div>':'');
  if(S.rec)h+='<div class="wv">'+new Array(18).join('<i></i>')+'<span class="tm">0:00</span></div><div class="bt"><button class="b rc" data-a="stop">⏹ Parar y corregir</button></div><div class="bb">Habla con naturalidad. Se para sola a los '+(it.t.length>90?'30':'15')+' segundos.</div>';
  else if(S.busy)h+='<div class="bb"><span class="sp"></span>Donky está escuchando tu grabación…</div>';
  else if(S.fb&&S.fb.err)h+='<div class="bb er">'+esc(S.fb.err)+'</div><div class="bt"><button class="b nv" data-a="rec">🎙️ Grabar otra vez</button></div>';
  else if(S.fb){var f=S.fb,tw=it.t.split(/\s+/),tn=tw.map(norm),hn=norm(f.transcript).split(' '),okw=f.correct?tn.map(function(){return true;}):lcs(tn,hn);
   var foc=(f.focus||[]).map(norm);if(!f.correct)tn.forEach(function(w,i){if(foc.indexOf(w)>=0)okw[i]=false;});
   var good=okw.filter(Boolean).length;
   h+='<div class="lb">Donky ha entendido</div><div class="hr">"'+esc(f.transcript||'…')+'"</div><div>'+tw.map(function(w,i){return '<span class="w '+(okw[i]?'ok':'ko')+'">'+esc(w)+'</span>';}).join(' ')+'</div>'+
    '<div class="bar"><span style="width:'+Math.round(100*good/tw.length)+'%"></span></div><div class="bb dk">🐴 '+esc(f.tip||(f.correct?'¡Genial! Se te entiende perfectamente.':''))+'</div>'+
    '<div class="bt"><button class="b mt" data-a="listen">🔊 Donky</button><button class="b ol" data-a="rec">↻ Repetir</button><button class="b nv" data-a="next">'+(last()?'Ver resultado ›':'Siguiente ›')+'</button></div>';}
  else h+='<div class="bt"><button class="b mt" data-a="listen">🔊 Escuchar a Donky</button><button class="b ol" data-a="slow">🐢 Más despacio</button></div>'+
   '<div class="bt"><button class="b nv" data-a="rec">🎙️ Grabar mi voz</button>'+(R[S.i]!=null?'<button class="b ol" data-a="next">Saltar ›</button>':'')+'</div>'+
   '<div class="bb">'+(S.i===0&&R[0]==null?'Escucha a Donky, luego pulsa grabar y dilo tú. Donky te dice qué palabras han sonado bien.':'Escúchala primero y luego grábate.')+'</div>';
  box.innerHTML=h+dots()+'</div></div>';bind();
 }
 function bind(){[].forEach.call(box.querySelectorAll('[data-a]'),function(b){b.onclick=function(){act(b.getAttribute('data-a'));};});}
 function act(a){var it=items[S.i];
  if(a==='listen')play(it.a);else if(a==='slow')play(it.a,null,.75);else if(a==='rec')start();else if(a==='stop')stop();
  else if(a==='next'){S.fb=null;var o=order(),k=o.indexOf(S.i);if(k<o.length-1){S.i=o[k+1];draw();}else{S.fin=true;S.only=null;draw();}}
  else if(a==='redo'){S.fin=false;S.only=items.map(function(_,i){return i;}).filter(function(i){return R[i]!==1;});S.i=S.only[0];S.fb=null;draw();}
  else if(a==='restart'){S.fin=false;S.only=null;S.i=0;S.fb=null;draw();}
 }
 function start(){AU.pause();
  if(!navigator.mediaDevices||!window.MediaRecorder){S.fb={err:'Tu navegador no deja grabar aquí. Abre el curso en Chrome o Safari actualizados.'};draw();return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
   S.stream=st;var ty=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'],t='';
   for(var i=0;i<ty.length;i++)if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(ty[i])){t=ty[i];break;}
   S.ch=[];S.rec=new MediaRecorder(st,t?{mimeType:t,audioBitsPerSecond:32000}:{});S.mime=S.rec.mimeType||t||'audio/webm';
   S.rec.ondataavailable=function(e){if(e.data&&e.data.size)S.ch.push(e.data);};S.rec.onstop=send;S.rec.start();S.t0=Date.now();S.fb=null;draw();meter(st);
   var max=items[S.i].t.length>90?30:15;
   S.timer=setInterval(function(){var s=(Date.now()-S.t0)/1000,tm=box.querySelector('.tm');if(tm)tm.textContent='0:'+('0'+Math.floor(s)).slice(-2);if(s>=max)stop();},250);
  }).catch(function(){S.fb={err:'No puedo usar tu micrófono. Dale permiso en el candado de la barra de direcciones y vuelve a intentarlo.'};draw();});
 }
 function meter(st){try{var AC=window.AudioContext||window.webkitAudioContext;S.ac=new AC();var an=S.ac.createAnalyser();an.fftSize=64;S.ac.createMediaStreamSource(st).connect(an);var d=new Uint8Array(an.frequencyBinCount);
  (function lp(){if(!S.rec)return;an.getByteFrequencyData(d);var bs=box.querySelectorAll('.wv i');for(var i=0;i<bs.length;i++)bs[i].style.height=(6+Math.min(34,d[(i+2)%d.length]/6))+'px';requestAnimationFrame(lp);})();}catch(e){}}
 function stop(){if(!S.rec)return;clearInterval(S.timer);S.secs=(Date.now()-S.t0)/1000;var r=S.rec;S.rec=null;S.busy=true;draw();try{r.stop();}catch(e){}
  if(S.stream)S.stream.getTracks().forEach(function(t){t.stop();});if(S.ac)try{S.ac.close();}catch(e){}}
 function send(){var it=items[S.i],n=S.i;
  if(S.secs<0.6){S.busy=false;S.fb={err:'Ha sido muy cortito. Pulsa grabar, dilo entero y luego pulsa parar.'};draw();return;}
  var fr=new FileReader();
  fr.onload=function(){var b64=String(fr.result).split(',')[1]||'';
   api({mode:'repeat',target:it.t,accepted:[],mime:S.mime,audio:b64,secs:S.secs,cm:CM,n:n+1}).then(function(j){S.busy=false;if(!j.ok)throw new Error(j.error||'Error');S.fb=j.fb;
     if(j.fb.correct)R[n]=1;else{if(R[n]!==1)R[n]=0;
      if(j.fb.transcript&&norm(j.fb.transcript)!==norm(it.t))api({mode:'cards_add',items:[{t:(D.tag||'VIAJE')+' - Repite',s:'s',w:j.fb.transcript,r:it.t,y:j.fb.tip||''}]}).catch(function(){});}
     save();draw();})
   .catch(function(e){S.busy=false;S.fb={err:(e&&e.message&&!/fetch|JSON|network/i.test(e.message))?e.message:'No he podido conectar con Donky. Revisa tu conexión y vuelve a grabar.'};draw();});
  };fr.readAsDataURL(new Blob(S.ch,{type:S.mime}));
 }
 draw();
}

function go(){
 var boxes=document.querySelectorAll('div.ve-viaje');if(!boxes.length)return;css();
 [].forEach.call(boxes,function(b){if(b.dataset.vpOn)return;b.dataset.vpOn=1;var s=b.querySelector('script.ve-viaje-data'),D;try{D=JSON.parse(s.textContent);}catch(e){return;}
  if(D.ab)AB=D.ab;var w=document.createElement('div');w.className='vp';b.parentNode.insertBefore(w,b);b.style.display='none';
  if(D.kind==='phrases')phrases(w,D);else if(D.kind==='game')game(w,D);else if(D.kind==='repeat')repeat(w,D);else if(D.kind==='cheat')cheat(w,D);else if(D.kind==='mission')mission(w,D);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
