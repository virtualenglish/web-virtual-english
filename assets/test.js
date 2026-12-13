/* Test de nivel de Virtual English (A1–C2), dentro de la web.
   Misma lógica que la versión de Google Apps Script: 40 casillas con 10 variantes,
   4 partes, 20 minutos, puntuación sobre 40. Los datos se envían al script de Google
   (doPost), que guarda la fila en la hoja y envía los emails. */
(()=>{
const root=document.getElementById('vt');if(!root)return;
const R=document.documentElement.dataset.root||'./';
const ENDPOINT=root.dataset.endpoint, SHOP=R+'cursos-online/', TEST_URL='https://virtual-english.com/test-de-nivel/', WA='34650356286';
const STRIPE={A1:'https://buy.stripe.com/00w8wP0XKfemeMz2TI1VK2m',A2:'https://buy.stripe.com/4gMbJ1bCo2rAgUH2TI1VK2n',B1:'https://buy.stripe.com/fZu28r6i43vE9sfeCq1VK2o',B2:'https://buy.stripe.com/6oUaEX49W6HQ1ZNeCq1VK2p',C1:'https://buy.stripe.com/28EaEX0XK2rAeMz1PE1VK2q',C2:'https://buy.stripe.com/cNiaEX5e05DMbAn51Q1VK2r'};
const PARTS=[{t:'Part 1 – Grammar and Vocabulary',i:'Choose the correct answer.'},{t:'Part 2 – Open Cloze',i:'Write ONE word in each gap.'},{t:'Part 3 – Reading',i:'Read the text and choose the correct answer.'},{t:'Part 4 – Listening',i:'Listen to each recording and choose the correct answer. You can listen twice.'}];
const BANDS=[
 {min:36,lv:'C2',name:'Proficiency',txt:'¡Excelente! Tu inglés está al nivel más alto del Marco Común Europeo. Entiendes prácticamente todo lo que lees y escuchas, captas matices, ironía e implicaciones, y te expresas con precisión.',next:'Preparar el examen C2 Proficiency para certificarlo.'},
 {min:30,lv:'C1',name:'Advanced',txt:'¡Muy buen nivel! Entiendes textos largos y complejos, captas significados implícitos y usas estructuras avanzadas con bastante soltura.',next:'Preparar el C1 Advanced o pulir los matices para llegar al C2.'},
 {min:23,lv:'B2',name:'First',txt:'Tienes un nivel intermedio-alto. Entiendes las ideas principales de textos y conversaciones sobre temas variados, distingues opiniones y dominas la gramática intermedia.',next:'Preparar el B2 First o trabajar estructuras avanzadas para el C1.'},
 {min:15,lv:'B1',name:'Preliminary',txt:'Tienes un nivel intermedio. Te defiendes en situaciones cotidianas, entiendes mensajes claros sobre temas conocidos y usas los tiempos verbales principales, aunque con algunos errores.',next:'Consolidar el B1 (o preparar el B1 Preliminary) y empezar con el B2.'},
 {min:8,lv:'A2',name:'Key',txt:'Tienes un nivel básico. Entiendes frases de uso frecuente (compras, transporte, planes, familia) y hablas del pasado y de tus rutinas con frases sencillas.',next:'Nuestro curso de General English A2 y después dar el salto al B1.'},
 {min:0,lv:'A1',name:'Principiante',txt:'Estás empezando con el inglés. Ya reconoces palabras y frases muy básicas. ¡Es el mejor momento para construir una buena base!',next:'Nuestro curso de General English A1, paso a paso desde cero.'}];
const OFFER={A1:'Quiero empezar desde cero',A2:'Quiero mejorar mi A2',B1:'Quiero llegar al B2',B2:'Quiero consolidar mi B2',C1:'Quiero perfeccionar mi C1',C2:'Quiero dominar el inglés'};
const EXR={B1:[['Cambridge B2 First','cambridge-b2'],['Aptis General','aptis-general']],C1:[['Cambridge C1 Advanced','cambridge-c1'],['Aptis Advanced','aptis-advanced']],C2:[['Cambridge C2 Proficiency','cambridge-c2'],['Aptis Advanced','aptis-advanced']]};EXR.B2=EXR.B1;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const norm=s=>String(s||'').toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g,' ').trim();
const top=()=>root.scrollIntoView({block:'start'});
const params=new URLSearchParams(location.search);const SRC=params.get('src')||params.get('utm_source')||'';
let Q=null,ans={},part=0,user={},t0=0,timer=null,done=false;

const bank=fetch(R+'assets/test/banco.json').then(r=>r.json()).then(B=>{
 Q=B.map(s=>JSON.parse(JSON.stringify(s[Math.floor(Math.random()*s.length)])));
 Q.forEach((q,i)=>{q.n=i+1;if(q.t==='mc')q.ord=shuffle(q.o.map((_,k)=>k));});
});

$('vt-go').onclick=async()=>{
 const n=$('vt-nombre').value.trim(),a=$('vt-apellidos').value.trim(),e=$('vt-email').value.trim(),w=$('vt-wa').value.trim();
 let err='';
 if(!n||!a)err='Escribe tu nombre y apellidos.';
 else if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))err='Revisa tu email.';
 else if(!$('vt-src').value)err='Dinos cómo nos has conocido.';
 else if(!$('vt-ok').checked)err='Necesitamos tu permiso para enviarte el resultado.';
 $('vt-starterr').textContent=err;if(err)return;
 try{await bank;}catch(x){$('vt-starterr').textContent='No se ha podido cargar el test. Revisa tu conexión y vuelve a intentarlo.';return;}
 user={nombre:n,apellidos:a,email:e,whatsapp:w,como:$('vt-src').value,hp:$('vt-hp').value};
 $('vt-start').hidden=true;$('vt-test').hidden=false;
 t0=Date.now();timer=setInterval(tick,1000);render();top();
};
function tick(){const left=Math.max(0,1200-Math.floor((Date.now()-t0)/1000)),m=Math.floor(left/60),s=left%60,el=$('vt-timer');el.textContent=m+':'+(s<10?'0':'')+s;el.classList.toggle('low',left<120);if(left<=0)finish();}
function render(){
 const p=PARTS[part],qs=Q.filter(q=>q.p===part+1);let h=`<h2>${p.t}</h2><p class="muted">${p.i}</p>`;
 qs.forEach(q=>{
  const stem=q.q.replace(/___/g,'<span class="vt-gap">&nbsp;</span>');
  h+='<div class="vt-q">';
  if(q.t==='mc'){
   if(q.au)h+=`<audio controls preload="auto" src="${R}assets/test/audio/${esc(q.au)}"></audio>`;
   h+=`<div class="vt-stem"><span class="vt-qn">${q.n}.</span>`+(q.p===3||q.p===4?'</div>'+stem:stem+'</div>');
   h+='<div class="opts">'+q.ord.map(k=>`<label class="vt-opt${ans[q.n]===k?' sel':''}"><input type="radio" name="vtq${q.n}" value="${k}"${ans[q.n]===k?' checked':''}><span>${esc(q.o[k])}</span></label>`).join('')+'</div>';
  }else{
   h+=`<div class="vt-stem"><span class="vt-qn">${q.n}.</span>${stem}</div><input type="text" class="vt-sa" data-n="${q.n}" aria-label="Respuesta ${q.n}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(ans[q.n]||'')}">`;
  }
  h+='</div>';
 });
 const box=$('vt-part');box.innerHTML=h;
 box.querySelectorAll('input[type=radio]').forEach(r=>r.onchange=()=>{ans[+r.name.slice(3)]=+r.value;r.closest('.vt-q').querySelectorAll('.vt-opt').forEach(o=>o.classList.toggle('sel',o.contains(r)));});
 box.querySelectorAll('input.vt-sa').forEach(i=>i.oninput=()=>{ans[+i.dataset.n]=i.value;});
 box.querySelectorAll('audio').forEach(a=>{let plays=0;a.addEventListener('play',()=>{plays++;box.querySelectorAll('audio').forEach(o=>{if(o!==a)o.pause();});});a.addEventListener('ended',()=>{if(plays>=2){a.controls=false;a.insertAdjacentHTML('afterend','<div class="small muted">Ya has escuchado este audio dos veces.</div>');}});});
 $('vt-partlbl').textContent='Parte '+(part+1)+' de 4';
 $('vt-barfill').style.width=(part*25)+'%';
 const nx=$('vt-next');nx.textContent=part<3?'Siguiente parte':'Terminar y ver mi nivel';delete nx.dataset.warned;
 const w=$('vt-warn');if(w)w.remove();
}
$('vt-next').onclick=function(){
 if(part<3){part++;render();top();return;}
 const blank=Q.filter(q=>ans[q.n]==null||ans[q.n]==='').length;
 if(blank&&!this.dataset.warned){this.dataset.warned='1';this.textContent='Terminar igualmente';this.insertAdjacentHTML('beforebegin',`<p class="vt-err" id="vt-warn">Tienes ${blank} pregunta(s) sin responder. Puedes revisarlas o pulsar «Terminar igualmente».</p>`);return;}
 finish();
};
function exHtml(lv){const l=EXR[lv];if(!l)return '';return `<h3 style="margin-top:22px">¿Necesitas certificar tu nivel?</h3><p>Con tu resultado te recomendamos preparar <b>${l[0][0]}</b> (${l[0][0].includes('C2')?159:149} €) o <b>${l[1][0]}</b> (${l[1][0].includes('C2')?159:149} €): pago único · 12 meses · 20 € menos con <b class="promo">PROPOSITO2027</b>.</p><div class="row">`+l.map(x=>`<a class="btn o sm" href="${SHOP}#${x[1]}">${x[0]} →</a>`).join('')+'</div>';}
function finish(){
 if(done)return;done=true;clearInterval(timer);
 let score=0;const byLv={},resp=[];
 Q.forEach(q=>{const ok=q.t==='mc'?ans[q.n]===q.k:q.a.indexOf(norm(ans[q.n]))>=0;if(ok)score++;
  byLv[q.lv]=byLv[q.lv]||[0,0];byLv[q.lv][1]++;if(ok)byLv[q.lv][0]++;
  resp.push(q.id+':'+(q.t==='mc'?(ans[q.n]==null?'-':q.o[ans[q.n]]):(ans[q.n]||'-')));});
 const b=BANDS.find(x=>score>=x.min),secs=Math.round((Date.now()-t0)/1000),lv=b.lv;
 const wa='https://wa.me/'+WA+'?text='+encodeURIComponent(`Hola, soy ${user.nombre}. He hecho el test de nivel y me ha salido ${lv}. Me interesa el curso General English ${lv}. ¿Me dais información?`);
 const sh=`He sacado un ${lv} en el test de nivel de inglés gratis de Virtual English. ¿Y tú? ${TEST_URL}`;
 $('vt-test').hidden=true;
 $('vt-result').innerHTML=`<div class="card vt-res">
<p class="muted" style="margin:0">${esc(user.nombre)}, tu nivel orientativo es</p><div class="lvl">${lv}</div><h2>${lv} – ${b.name}</h2>
<div class="vt-scale">${['A1','A2','B1','B2','C1','C2'].map(l=>`<span class="${l===lv?'on':''}">${l}</span>`).join('')}</div>
<p><b>Puntuación:</b> ${score} / 40</p><p>${b.txt}</p><p><b>Tu siguiente paso:</b> ${b.next}</p>
<p class="small muted">Te hemos enviado tu resultado a <b>${esc(user.email)}</b>. Si no lo ves, mira en la carpeta de spam o promociones.</p>
<div class="card" style="border:2px dashed #7AA884;background:#EAF4EC;margin-top:14px"><h3 style="margin-top:0">🎁 Prueba gratis 7 días la Unit 1 de General English ${lv}</h3><p style="margin-bottom:0">En el email de tu resultado tienes el botón <b>«Activar mi semana gratis»</b>. Al pulsarlo te creamos una cuenta en nuestro campus y te llegan tus claves en unos minutos. Sin tarjeta y sin compromiso.</p></div>
<div class="card mintbg" style="border:0;margin-top:18px"><h3>Tu curso recomendado: General English ${lv}</h3><p>89 € · pago único · 12 meses de acceso + el curso de Tiempos verbales de regalo. <b>Propósito 2027: 69 €</b> con el código <b class="promo">PROPOSITO2027</b>.</p>
<div class="row"><a class="btn n" href="${STRIPE[lv]}?prefilled_promo_code=PROPOSITO2027">Comprar mi curso ${lv} por 69 €</a><a class="btn o" href="${SHOP}#${lv.toLowerCase()}">Ver el curso</a></div></div>
<div class="row" style="margin-top:14px"><a class="btn sm" style="background:#1b7f4b;color:#fff" href="${wa}" target="_blank" rel="noopener">${OFFER[lv]} (WhatsApp)</a><a class="btn o sm" href="${R}clases/">Prefiero clases con profesor</a></div>
${exHtml(lv)}
<div class="vt-share"><b>¿Retas a alguien?</b> Comparte el test con tus amigos y compara tu nivel.<div class="row" style="margin-top:8px"><a class="btn o sm" href="https://wa.me/?text=${encodeURIComponent(sh)}" target="_blank" rel="noopener">Compartir por WhatsApp</a><button class="btn o sm" type="button" id="vt-copy">Copiar enlace</button></div></div>
<p class="small muted" style="margin-top:16px">Resultado orientativo. No es un certificado oficial de Cambridge English.</p></div>`;
 $('vt-result').hidden=false;top();
 $('vt-copy').onclick=e=>{const ok=()=>{e.target.textContent='¡Copiado!';};if(navigator.clipboard)navigator.clipboard.writeText(sh).then(ok,()=>{});};
 const payload={nombre:user.nombre,apellidos:user.apellidos,email:user.email,whatsapp:user.whatsapp,nivel:lv,puntuacion:score,
  detalle:Object.keys(byLv).sort().map(k=>k+': '+byLv[k][0]+'/'+byLv[k][1]).join(' · '),tiempo:Math.floor(secs/60)+' min '+(secs%60)+' s',
  respuestas:resp.join(' | '),pagina:location.href,origen:SRC,como:user.como,consentimiento:true,web:'virtual-english.com',hp:user.hp};
 send(payload,0);
}
function send(p,tries){
 // text/plain evita la comprobación previa del navegador; Apps Script lo recibe en doPost
 fetch(ENDPOINT,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(p)})
  .catch(()=>{if(tries<2)setTimeout(()=>send(p,tries+1),2000*(tries+1));});
}
})();
