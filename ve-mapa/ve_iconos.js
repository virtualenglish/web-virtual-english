/* VE ICONOS · iconos pastel con emoji en todas las actividades de los cursos (menos Donky y la clase en directo) */
(function(){
'use strict';
function pick(mod,n){
  n=(n||'').toUpperCase();
  if(/LISTEN/.test(n))return ['🎧','#efe7f7'];
  if(/READING/.test(n))return ['📖','#e6f1e8'];
  if(/WRIT/.test(n))return ['✍️','#fdeedd'];
  if(/SPEAK/.test(n))return ['🎙️','#fdeedd'];
  if(/VOC|PHRASAL|WORD FORMATION|COLLOCATION/.test(n))return ['🧩','#fdeedd'];
  if(/GRAM|TENSE|PRESENT|PAST|FUTURE|PERFECT|CONDITIONAL|PASSIVE|IRREGULAR|VERB|MODAL|REPORTED/.test(n))return ['📘','#e3ecf7'];
  if(/TEST|EXAM|SIMULACRO|QUIZ/.test(n)||mod==='quiz')return ['📝','#fbf1d6'];
  var M={customcert:['🎓','#fbf1d6'],folder:['📁','#e6f1e8'],resource:['📄','#e3ecf7'],url:['🔗','#e3ecf7'],page:['📄','#e6f1e8'],book:['📚','#e3ecf7'],forum:['💬','#efe7f7'],assign:['📤','#fdeedd'],hvp:['✏️','#e6f1e8'],h5pactivity:['✏️','#e6f1e8'],lesson:['📘','#e3ecf7'],glossary:['📒','#fdeedd'],feedback:['📋','#efe7f7'],choice:['📋','#efe7f7'],scorm:['🎬','#e3ecf7']};
  return M[mod]||['📄','#e6f1e8'];
}
function apply(){
  if(document.body.classList.contains('editing'))return;
  [].forEach.call(document.querySelectorAll('li.activity:not(.modtype_label):not(.modtype_googlemeet)'),function(el){
    var c=el.querySelector('.activityiconcontainer');if(!c||c.dataset.veic)return;
    var nm=el.querySelector('.instancename');var name=nm?nm.textContent:'';
    if(/DONKY|CONVERSA/i.test(name))return;
    var mod=((el.className.match(/modtype_(\w+)/)||[])[1])||'';
    var p=pick(mod,name);
    c.dataset.veic=1;c.innerHTML='<span aria-hidden="true" style="font-size:22px;line-height:1">'+p[0]+'</span>';
    c.style.setProperty('background',p[1],'important');c.style.setProperty('border-radius','12px','important');c.classList.add('ve-ic');
  });
}
function run(){if(!/^page-(course-view-|mod-)/.test(document.body.id||''))return;apply();
  var t=null,root=document.getElementById('region-main')||document.body;
  if(window.MutationObserver)new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;apply();},150);}).observe(root,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
