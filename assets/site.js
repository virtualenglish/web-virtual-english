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
$('#lvbox').innerHTML=`<div><div class="muted small">Con el ${LV[i][0]} sabrás</div><h3 style="margin-top:6px">${LV[i][1]}</h3></div><div><div class="muted small">Lo que estudias</div><p style="margin:6px 0 14px">${LV[i][2]}</p><a class="btn m" href="${R}cursos-online/#${LV[i][0].toLowerCase()}">Curso ${LV[i][0]} · 89 €</a></div>`;};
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
  function open(){if(!fr.src)fr.src=EXEC+'&uid='+encodeURIComponent(uid());pn.hidden=false;fab.style.display='none';fab.setAttribute('aria-expanded','true');try{localStorage.setItem('ve_donky_seen','1')}catch(e){}}
  function close(){pn.hidden=true;fab.style.display='';fab.setAttribute('aria-expanded','false')}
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
  var mr=null,ch=[],tmo=null;
  window.addEventListener('message',function(e){
    var d=e.data;if(!d||!d.dk||!d.dkq)return;
    var h='';try{h=new URL(e.origin).hostname}catch(x){}
    if(!/\.googleusercontent\.com$/.test(h))return;
    var src=e.source,org=e.origin;function reply(m){try{src.postMessage(m,org)}catch(x){}}
    if(d.dkq==='hello'){if(navigator.mediaDevices&&window.MediaRecorder)reply({dkm:'ok'});return}
    if(d.dkq==='start'){
      if(mr&&mr.state==='recording')return;
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
        var mt=MediaRecorder.isTypeSupported('audio/webm')?'audio/webm':(MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'');
        ch=[];mr=mt?new MediaRecorder(st,{mimeType:mt}):new MediaRecorder(st);
        mr.ondataavailable=function(ev){if(ev.data&&ev.data.size)ch.push(ev.data)};
        mr.onstop=function(){clearTimeout(tmo);st.getTracks().forEach(function(t){t.stop()});
          var b=new Blob(ch,{type:mr.mimeType||mt||'audio/webm'});var fr=new FileReader();
          fr.onload=function(){reply({dkm:'audio',b64:String(fr.result).split(',')[1]||'',mime:b.type})};fr.readAsDataURL(b)};
        mr.start();reply({dkm:'rec'});tmo=setTimeout(function(){if(mr&&mr.state==='recording')mr.stop()},60000);
      }).catch(function(){reply({dkm:'err',msg:'No puedo usar tu micrófono 🎙️. Dale permiso en el candado de la barra de direcciones y vuelve a probar.'})});
      return;
    }
    if(d.dkq==='stop'&&mr&&mr.state==='recording')mr.stop();
  });
})();
