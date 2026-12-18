(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=document.documentElement.dataset.root||'./';
const eur=n=>n.toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const WA='https://wa.me/34650356286?text=';

/* menu */
const bg=$('#burger'),mn=$('#menu');
if(bg)bg.onclick=()=>{const o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o);};

/* 60-second diagnostic */
const box=$('#quiz');
if(box){
const Q=[{q:'She ___ in a bank.',o:['work','works','working'],a:1},{q:'I ___ to Paris last year.',o:['have gone','went','go'],a:1},{q:'If it rains, we ___ at home.',o:['would stay','stayed','will stay'],a:2},{q:"I'm not used to ___ up so early.",o:['get','getting','got'],a:1},{q:'Never ___ such a beautiful view.',o:['I have seen','I saw','have I seen'],a:2}];
const L=['A1','A2','B1','B2','C1','C1'];const TEST=box.dataset.test;let qi=0,sc=0;
const ask=()=>{const x=Q[qi];box.innerHTML=`<div class="qtop"><span>Diagnóstico rápido · 60 segundos</span><span>${qi+1} / ${Q.length}</span></div><div class="bar"><i style="width:${qi/Q.length*100}%"></i></div><div class="q">${esc(x.q).replace('___','<u>&nbsp;?&nbsp;</u>')}</div><div class="opts">${x.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;};
const res=()=>{const lv=L[sc];box.innerHTML=`<div class="qtop"><span>Tu resultado</span><span>${sc} / ${Q.length} aciertos</span></div><div class="bar"><i style="width:100%"></i></div><div class="small">Nivel aproximado</div><div class="lvl">${lv}</div><p style="margin:0 0 14px">Para saber tu nivel exacto, haz el <b>test completo gratis</b>: 40 preguntas y listening, con resultado al instante en tu email.</p><div class="row"><a class="btn n" href="${TEST}">Hacer el test completo</a><a class="btn o" href="${R}cursos-online/">Curso ${lv} · 89 €</a></div><p class="small" style="margin:14px 0 0;color:#5A6577"><button class="vlink" id="again" style="padding:0;min-height:0">Repetir el diagnóstico</button></p>`;$('#again').onclick=()=>{qi=0;sc=0;ask();};};
box.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const x=Q[qi],k=+b.dataset.k;box.querySelectorAll('.opt').forEach(o=>o.disabled=true);b.classList.add(k===x.a?'ok':'ko');box.querySelectorAll('.opt')[x.a].classList.add('ok');if(k===x.a)sc++;setTimeout(()=>{qi++;qi<Q.length?ask():res();},650);});
ask();}

/* level climb */
const climb=$('#climb');
if(climb){
const LV=[['A1','Presentarte, pedir en un bar, hablar de tu rutina.','Empiezas desde cero con frases útiles desde el primer día.'],['A2','Contar qué hiciste, hacer planes y comparar cosas.','Pasado, futuro, comparativos y present perfect.'],['B1','Viajar sin apuros, dar tu opinión y entender lo esencial.','Tiempos narrativos, pasiva, condicionales, estilo indirecto.'],['B2','Trabajar o estudiar en inglés y discutir con soltura.','Condicionales mixtos, modales perfectos, inversión, writing tipo First.'],['C1','Usar el inglés en entornos académicos y profesionales exigentes.','Estructuras avanzadas, registro formal, writing de 220–260 palabras.'],['C2','Dominar matices, ironía y registro como un nativo culto.','Estilo, lenguaje figurado, idioms y recursos retóricos.']];
climb.innerHTML=LV.map((l,i)=>`<button class="step" data-i="${i}" style="height:${30+i*14}%" aria-label="Nivel ${l[0]}">${l[0]}</button>`).join('')+'<svg class="flag" id="flag" viewBox="0 0 34 40" aria-hidden="true"><path d="M4 2v38" stroke="#B5D4BA" stroke-width="3"/><path d="M5 3h24l-6 7 6 7H5z" fill="#E8836F"/></svg>';
let cur=3;
const lv=i=>{cur=i;climb.querySelectorAll('.step').forEach((s,k)=>s.classList.toggle('on',k===i));const s=climb.children[i],f=$('#flag');f.style.left=(s.offsetLeft+s.offsetWidth/2-6)+'px';f.style.bottom=(s.offsetHeight+4)+'px';
$('#lvbox').innerHTML=`<div><div class="muted small">Con el ${LV[i][0]} sabrás</div><h3 style="margin-top:6px">${LV[i][1]}</h3></div><div><div class="muted small">Lo que estudias</div><p style="margin:6px 0 14px">${LV[i][2]}</p><a class="btn m" href="${R}cursos-online/#${LV[i][0].toLowerCase()}">Curso ${LV[i][0]} · ${(()=>{const P=+(document.documentElement.dataset.promo||0);return P?`<s>89 €</s> ${89-P} €`:"89 €"})()}</a></div>`;};
climb.addEventListener('click',e=>{const b=e.target.closest('.step');if(b)lv(+b.dataset.i);});
new ResizeObserver(()=>lv(cur)).observe(climb);}

/* phrase of the day */
if($('#pen')){
const PH=[["Break a leg!","¡Mucha suerte! (antes de un examen o una actuación)"],["It's not my cup of tea.","No es lo mío."],["I'm on it.","Me pongo con ello."],["Let's call it a day.","Lo dejamos por hoy."],["It's a piece of cake.","Está chupado."],["I'll keep you posted.","Te mantengo informado."],["Better late than never.","Más vale tarde que nunca."],["Fingers crossed!","¡Crucemos los dedos!"],["I'm all ears.","Soy todo oídos."],["Take it easy.","Tómatelo con calma."]];
const now=new Date(),day=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5),ph=PH[day%PH.length];
$('#pen').textContent=ph[0];$('#pes').textContent=ph[1];
$('#speak').onclick=()=>{try{const u=new SpeechSynthesisUtterance(ph[0]);u.lang='en-GB';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}};}

/* reviews filter */
const rf=$('#rfilter');
if(rf){rf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rf.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const k=b.dataset.k;$$('#revs .rev').forEach(r=>r.hidden=!(k==='all'||r.dataset.k===k));});}

/* tricks filter */
const tf=$('#tfilter');
if(tf){let fl='all',fc='all';tf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l){fl=b.dataset.l;tf.querySelectorAll('[data-l]').forEach(x=>x.classList.toggle('on',x===b));}else{fc=b.dataset.c;tf.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x===b));}
let n=0;$$('#tgrid .tc').forEach(t=>{const v=(fl==='all'||t.dataset.l===fl)&&(fc==='all'||t.dataset.c===fc);t.hidden=!v;if(v)n++;});$('#tnone').hidden=n>0;});}

/* trick exercise */
const ex=$('#ex');
if(ex){const E=JSON.parse(ex.dataset.q);let ok=0,n=0;
ex.insertAdjacentHTML('beforeend',E.map((x,i)=>`<div class="exq" data-n="${i}"><p>${i+1}. ${esc(x.p)}</p><div class="opts">${x.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div class="small why" hidden style="margin-top:6px"></div></div>`).join('')+'<p id="exsc" style="font-weight:700" hidden></p>');
ex.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const w=b.closest('.exq'),x=E[+w.dataset.n];w.querySelectorAll('.opt').forEach(o=>o.disabled=true);const good=+b.dataset.k===x.a;b.classList.add(good?'ok':'ko');w.querySelectorAll('.opt')[x.a].classList.add('ok');const y=w.querySelector('.why');y.hidden=false;y.textContent=(good?'¡Bien! ':'Casi. ')+x.w;n++;if(good)ok++;if(n===E.length){const s=$('#exsc');s.hidden=false;s.textContent=`Resultado: ${ok} de ${E.length}. ${ok===E.length?'¡Dominado!':'Vuelve a ver el vídeo y repite.'}`;}});}

/* price calculator */
const ses=$('#ses');
if(ses){const P=[['Light',1,69.95,49.95],['Standard',2,139.95,89.95],['Plus',3,199.95,129.95],['Intensive',4,249.95,169.95]];let ct='g';
const calc=()=>{const s=+ses.value,p=P[s-1],v=ct==='g'?p[3]:p[2];$('#sesv').textContent=s;$('#cprice').textContent=eur(v);$('#cper').textContent=`Pack ${p[0]} · unos ${eur(v/(s*4.33))} por clase`;$('#pack').textContent=ct==='g'?'Grupos reducidos. Precio por alumno.':'Clases solo para ti, con plan personalizado.';
$('#cbook').href=WA+encodeURIComponent(`Hola, quiero el pack ${p[0]} de clases ${ct==='g'?'en grupo':'individuales'} (${s} ${s>1?'sesiones':'sesión'} por semana, ${eur(v)}/mes).`);};
$('#ctype').onclick=e=>{const b=e.target.closest('button');if(!b)return;ct=b.dataset.v;$('#ctype').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));calc();};ses.oninput=calc;calc();}

/* gift card */
const gc=$('#gcourse');
if(gc){const gift=()=>{const n=$('#gname').value.trim()||'ti',o=gc.selectedOptions[0];$('#gto').textContent='Para '+n+': 12 meses de inglés';$('#gm').textContent=$('#gmsg').value;$('#gc').textContent=o.dataset.n+' · campus online';$('#gprice').textContent=o.dataset.p+' €';$('#gbuy').href=o.value;};
['gname','gcourse','gmsg'].forEach(id=>$('#'+id).addEventListener('input',gift));gift();}

/* course video dialog */
const dlg=$('#vdlg');
if(dlg){const v=dlg.querySelector('video');
document.addEventListener('click',e=>{const b=e.target.closest('[data-video]');if(!b)return;v.src=b.dataset.video;dlg.showModal();v.play().catch(()=>{});});
const close=()=>{v.pause();v.removeAttribute('src');v.load();dlg.close();};
dlg.querySelector('button').onclick=close;dlg.addEventListener('click',e=>{if(e.target===dlg)close();});dlg.addEventListener('cancel',()=>{v.pause();});}
})();
/* Opinión del hero que va cambiando */
(function(){const q=document.getElementById('q2');if(!q)return;const s=q.querySelectorAll('.qs');if(s.length<2||matchMedia('(prefers-reduced-motion: reduce)').matches)return;let i=0,p=false;
q.addEventListener('mouseenter',()=>p=true);q.addEventListener('mouseleave',()=>p=false);
setInterval(()=>{if(p||document.hidden)return;const a=s[i];i=(i+1)%s.length;const b=s[i];a.classList.remove('on');a.classList.add('out');setTimeout(()=>{a.classList.remove('out');b.classList.add('on')},430)},5000)})();

/* Donky: chat de prueba (10 preguntas por visitante; el límite lo controla el servidor) */
(function(){
  var fab=document.getElementById('dkfab'),pn=document.getElementById('dkpanel');
  var EXEC=document.documentElement.getAttribute('data-donky');
  if(!fab||!pn||!EXEC)return;
  var fr=pn.querySelector('iframe');
  function uid(){var k='ve_donky_uid',u='';try{u=localStorage.getItem(k)||''}catch(e){}
    if(!/^web[0-9a-z]{6,}$/.test(u)){u='web'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);try{localStorage.setItem(k,u)}catch(e){}}return u}
  function open(){if(!fr.src)fr.src=EXEC+'&uid='+encodeURIComponent(uid());pn.hidden=false;if(window.__veDkCam)window.__veDkCam('listen');fab.style.display='none';fab.setAttribute('aria-expanded','true');try{localStorage.setItem('ve_donky_seen','1')}catch(e){}}
  function close(){pn.hidden=true;if(window.__veDkCam)window.__veDkCam('off');fab.style.display='';fab.setAttribute('aria-expanded','false')}
  fab.addEventListener('click',open);
  pn.querySelector('.dkx').addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pn.hidden)close()});
  [].forEach.call(document.querySelectorAll('[data-donky]'),function(b){if(b!==document.documentElement)b.addEventListener('click',function(e){e.preventDefault();open()})});
  var seen='';try{seen=localStorage.getItem('ve_donky_seen')||''}catch(e){}
  if(!seen){setTimeout(function(){fab.classList.add('tip');setTimeout(function(){fab.classList.remove('tip')},7000)},2500)}
})();

/* Donky: micrófono. Google no deja usar el micro dentro de su marco: grabamos aquí y se lo pasamos al chat (igual que en el aula virtual) */
(function(){
  if(!document.getElementById('dkpanel')||window.__veDkMic)return;window.__veDkMic=1;
  var mr=null,ch=[],tmo=null,vt=null,ac=null;
  /* VAD: corta solo al callarse (1,2 s de silencio tras hablar; 12 s si no se dice nada) y manda el nivel del micro al chat */
  function vad(st,reply){try{ac=new (window.AudioContext||window.webkitAudioContext)();var an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(st).connect(an);var buf=new Float32Array(an.fftSize),t0=Date.now(),spoke=false,last=Date.now(),floor=0.008;
    vt=setInterval(function(){an.getFloatTimeDomainData(buf);var s=0;for(var i=0;i<buf.length;i++)s+=buf[i]*buf[i];var r=Math.sqrt(s/buf.length);reply({dkm:'lvl',v:Math.min(1,r*10)});
      var el=Date.now()-t0;if(el<350){floor=Math.min(0.04,Math.max(floor,r));return}
      if(r>Math.max(0.018,floor*2.2)){spoke=true;last=Date.now()}
      if(mr&&mr.state==='recording'&&((spoke&&Date.now()-last>1200)||(!spoke&&el>12000)))mr.stop();
    },100)}catch(e){}}
  window.addEventListener('message',function(e){
    var d=e.data;if(d&&d.dk&&d.dkst){var hh='';try{hh=new URL(e.origin).hostname}catch(x){}if(/\.googleusercontent\.com$/.test(hh)&&window.__veDkCam)window.__veDkCam(String(d.dkst));return}
    if(!d||!d.dk||!d.dkq)return;
    var h='';try{h=new URL(e.origin).hostname}catch(x){}
    if(!/\.googleusercontent\.com$/.test(h))return;
    var src=e.source,org=e.origin;function reply(m){try{src.postMessage(m,org)}catch(x){}}
    if(window.__veDkCam){if(d.dkq==='start')window.__veDkCam('listen');}
    if(d.dkq==='hello'){if(navigator.mediaDevices&&window.MediaRecorder)reply({dkm:'ok'});return}
    if(d.dkq==='start'){
      if(mr&&mr.state==='recording')return;
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
        var mt=MediaRecorder.isTypeSupported('audio/webm')?'audio/webm':(MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'');
        ch=[];mr=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st);
        mr.ondataavailable=function(ev){if(ev.data&&ev.data.size)ch.push(ev.data)};
        mr.onstop=function(){clearTimeout(tmo);clearInterval(vt);try{if(ac)ac.close()}catch(x){}ac=null;st.getTracks().forEach(function(t){t.stop()});
          var b=new Blob(ch,{type:mr.mimeType||mt||'audio/webm'});var fr=new FileReader();
          fr.onload=function(){reply({dkm:'audio',b64:String(fr.result).split(',')[1]||'',mime:b.type})};fr.readAsDataURL(b)};
        mr.start();reply({dkm:'rec'});if(d.vad)vad(st,reply);tmo=setTimeout(function(){if(mr&&mr.state==='recording')mr.stop()},60000);
      }).catch(function(){reply({dkm:'err',msg:'No puedo usar tu micrófono 🎙️. Dale permiso en el candado de la barra de direcciones y vuelve a probar.'})});
      return;
    }
    if(d.dkq==='stop'&&mr&&mr.state==='recording')mr.stop();
  });
})();

/* Donky entra andando la primera vez y se mete en la burbuja */
(function(){
  var fab=document.getElementById('dkfab');if(!fab||!window.requestAnimationFrame)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var k='ve_dk_walk';try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1')}catch(e){return}
  var base=document.documentElement.getAttribute('data-root')+'assets/video/donky/';
  function mk(n,loop){var x=document.createElement('video');x.src=base+n+'.mp4';x.muted=true;x.playsInline=true;x.setAttribute('playsinline','');x.loop=loop;x.preload='auto';return x}
  var vw=mk('walk',true),vh=mk('hello',false),src=vw,stop=false,raf=0;
  var W=document.createElement('div');W.className='dkwalk';W.setAttribute('aria-hidden','true');
  var say=document.createElement('div');say.className='dksay';say.textContent='¡Hola! ¿Practicamos inglés?';
  var cv=document.createElement('canvas');cv.width=440;cv.height=360;W.appendChild(say);W.appendChild(cv);
  var cx=cv.getContext('2d',{willReadFrequently:true});
  function draw(){if(stop)return;if(src.readyState>=2){cx.drawImage(src,0,0,440,360);var im=cx.getImageData(0,0,440,360),d=im.data;
    for(var i=0;i<d.length;i+=4){var m=d[i]>d[i+2]?d[i]:d[i+2],g=d[i+1]-m;if(g>18){d[i+3]=Math.max(0,1-(g-18)/55)*255;d[i+1]=m+(d[i+1]-m)*.15}}cx.putImageData(im,0,0)}
    requestAnimationFrame(draw)}
  function anim(ms,fn){return new Promise(function(res){var s=performance.now();(function f(n){if(stop)return res();var p=Math.min(1,(n-s)/ms);fn(p);if(p<1)raf=requestAnimationFrame(f);else res()})(s)})}
  function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function ready(x){return new Promise(function(r){if(x.readyState>=3)return r();x.addEventListener('canplaythrough',r,{once:true});setTimeout(r,8000)})}
  function land(){stop=true;cancelAnimationFrame(raf);vw.pause();vh.pause();if(W.parentNode)W.parentNode.removeChild(W);fab.classList.remove('open')}
  W.addEventListener('click',land);
  function play(x){var p=x.play();if(p&&p.catch)p.catch(function(){land()})}
  setTimeout(async function(){
    await Promise.all([ready(vw),ready(vh)]);if(stop||document.hidden)return;
    if(getComputedStyle(fab).display==='none')return;
    document.body.appendChild(W);draw();play(vw);
    var ww=W.offsetWidth,VW=innerWidth,x=-ww,mid=Math.max(6,VW*.3-ww/2);
    await anim(Math.max(2400,(mid+ww)*7),function(p){x=-ww+(mid+ww)*p;W.style.transform='translate('+x+'px,0)'});if(stop)return;
    vw.pause();src=vh;vh.currentTime=0;play(vh);setTimeout(function(){say.classList.add('on')},700);
    await new Promise(function(r){vh.onended=r;setTimeout(r,(vh.duration||4)*1000+300)});if(stop)return;
    say.classList.remove('on');src=vw;vw.playbackRate=1.5;play(vw);
    var fr=fab.getBoundingClientRect(),fcx=fr.left+fr.width/2,fcy=fr.top+fr.height/2,tx=Math.max(x,fr.left-ww-6),sx=x;
    await anim(Math.max(1200,(tx-sx)*3.6),function(p){var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;x=sx+(tx-sx)*e;W.style.transform='translate('+x+'px,0)'});if(stop)return;
    fab.classList.add('open');await wait(500);if(stop)return;
    var wr=W.getBoundingClientRect(),dx=fcx-(x+ww/2),dy=fcy-(wr.top+wr.height/2);
    await anim(780,function(p){var e=p*p*(3-2*p);W.style.transform='translate('+(x+dx*e)+'px,'+(dy*e-Math.sin(p*Math.PI)*140)+'px) scale('+(1-.86*e)+') rotate('+(e*15)+'deg)';W.style.opacity=p>.85?1-(p-.85)/.15:1});
    land();fab.classList.add('squash');
    for(var i=0;i<12;i++){var s=document.createElement('i');s.className='dkspk';var a=i/12*Math.PI*2,dd=60+Math.random()*30;s.style.left=(fcx-5)+'px';s.style.top=(fcy-5)+'px';s.style.setProperty('--dx',Math.cos(a)*dd+'px');s.style.setProperty('--dy',Math.sin(a)*dd+'px');document.body.appendChild(s);(function(z){setTimeout(function(){z.remove()},900)})(s)}
    [0,250].forEach(function(dl){setTimeout(function(){var r=document.createElement('i');r.className='dkring';r.style.left=fr.left+'px';r.style.top=fr.top+'px';r.style.width=fr.width+'px';r.style.height=fr.height+'px';document.body.appendChild(r);setTimeout(function(){r.remove()},1200)},dl)});
    setTimeout(function(){fab.classList.remove('squash');fab.classList.add('tip');setTimeout(function(){fab.classList.remove('tip')},6000)},650);
  },1200);
})();

/* Donky real en la portada: quieto si el usuario prefiere menos movimiento */
(function(){var v=document.querySelector('.dkhome .dkvid');if(!v)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();return}
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){v.preload='auto';var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{rootMargin:'200px'}).observe(v)}})();

/* 17/12: precio con código, submenú Gratis, franja de Navidad rotando en móvil, botones flotantes en móvil */
(function(){
  document.querySelectorAll('.dd').forEach(function(d){var b=d.querySelector('.ddb');
    b.addEventListener('click',function(ev){ev.stopPropagation();var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o);});});
  document.addEventListener('click',function(){document.querySelectorAll('.dd.open').forEach(function(d){d.classList.remove('open');d.querySelector('.ddb').setAttribute('aria-expanded','false');});});
  var x=document.getElementById('xmas');
  if(x){var ls=x.querySelectorAll('a'),k=0;if(ls.length>1)setInterval(function(){if(innerWidth>700)return;ls[k].classList.remove('on');k=(k+1)%ls.length;ls[k].classList.add('on');},4500);}
  var mq=matchMedia('(max-width:860px)'),b=document.body;
  var upd=function(){var short=document.documentElement.scrollHeight<innerHeight*1.6;b.classList.toggle('fab-on',!mq.matches||short||scrollY>420||!!document.querySelector('.dkpanel:not([hidden])'));};
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();
/* mensaje de voz de Donky */
(function(){document.querySelectorAll('.dkvoice').forEach(function(w){var a=new Audio(w.dataset.src);a.preload='none';var b=w.querySelector('.dkvp'),f=w.querySelector('.dkvb i'),t=w.querySelector('.dkvt'),P='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',S='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
var fm=function(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)};
b.onclick=function(){a.paused?a.play():a.pause()};
a.onplay=function(){w.classList.add('on');b.innerHTML=S;b.setAttribute('aria-label','Pausar');w.dispatchEvent(new CustomEvent('dkplay',{detail:a}))};
a.onpause=function(){w.classList.remove('on');b.innerHTML=P;b.setAttribute('aria-label','Escuchar a Donky en inglés')};
a.ontimeupdate=function(){if(a.duration){f.style.width=(a.currentTime/a.duration*100)+'%';t.textContent=fm(a.duration-a.currentTime)}};
a.onended=function(){a.currentTime=0;f.style.width='0';t.textContent=fm(a.duration);w.dispatchEvent(new CustomEvent('dkend'))};});})();
/* subtítulos del mensaje de Donky */
(function(){document.querySelectorAll('.dkvoice[data-cues]').forEach(function(w){var C=JSON.parse(w.dataset.cues),sub=w.nextElementSibling;if(!sub||!sub.classList.contains('dksub'))return;
var en=sub.querySelector('b'),es=sub.querySelector('span'),cur=-1,au=null;
var show=function(t){var k=-1;for(var i=0;i<C.length;i++)if(t>=C[i][0])k=i;if(k!==cur&&k>=0){cur=k;en.textContent=C[k][1];es.textContent=C[k][2];sub.classList.remove('chg');void sub.offsetWidth;sub.classList.add('chg');}};
var tick=function(){if(au&&!au.paused){show(au.currentTime);requestAnimationFrame(tick)}};
w.addEventListener('dkplay',function(e){au=e.detail;sub.hidden=false;tick()});
w.addEventListener('dkend',function(){cur=-1;setTimeout(function(){if(au&&au.paused&&au.currentTime===0)sub.hidden=true},2500)});});})();
