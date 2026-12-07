(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const fill = $('#progress-fill');
  function progress(){const max=document.documentElement.scrollHeight-innerHeight;fill.style.width=(max>0?scrollY/max*100:0)+'%';}
  addEventListener('scroll',progress,{passive:true});progress();
  const menu=$('#menu-toggle'), mobile=$('#mobile-nav');
  menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));mobile.style.display=open?'block':'none';});
  $$('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{mobile.style.display='none';menu.setAttribute('aria-expanded','false');}));
  // Small cinematic wipe on explicit anchor navigation only.
  const wipe=$('#wipe');
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(!id||id==='#')return;const target=$(id);if(!target)return;e.preventDefault();wipe.classList.remove('go');void wipe.offsetWidth;wipe.classList.add('go');setTimeout(()=>{target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'',id);},170);setTimeout(()=>wipe.classList.remove('go'),700);}));
  // Expand/collapse the complete source document.
  $('#open-all')?.addEventListener('click',()=>$$('.source-panel').forEach(d=>d.open=true));
  $('#close-all')?.addEventListener('click',()=>$$('.source-panel').forEach(d=>d.open=false));
  // Impact calculator: values are deliberately marked as illustrative in the UI.
  const controls={n:$('#n'),f:$('#f'),before:$('#before'),after:$('#after')};
  const fmt=(n)=>new Intl.NumberFormat('vi-VN').format(n);
  function calculate(){const N=+controls.n.value,f=+controls.f.value,b=+controls.before.value,a=+controls.after.value;const mins=N*f*Math.max(0,b-a);$('#out-n').value=N;$('#out-f').value=f;$('#out-before').value=b;$('#out-after').value=a;$('#delta-minutes').textContent=fmt(mins)+'′';$('#delta-hours').textContent=(mins/60).toLocaleString('vi-VN',{maximumFractionDigits:1})+' GIỜ';}
  Object.values(controls).forEach(el=>el?.addEventListener('input',calculate));calculate();
  // Feedback grid notes are local-only; they are not transmitted or treated as collected research.
  const noteKey='luotgiat-feedback-notes-v1';
  try{const saved=JSON.parse(localStorage.getItem(noteKey)||'{}');$$('[data-note]').forEach(el=>{if(saved[el.dataset.note])el.value=saved[el.dataset.note];});}catch{}
  $('#save-feedback')?.addEventListener('click',()=>{const values={};$$('[data-note]').forEach(el=>values[el.dataset.note]=el.value);try{localStorage.setItem(noteKey,JSON.stringify(values));$('#feedback-status').textContent='ĐÃ LƯU TRÊN THIẾT BỊ NÀY';}catch{$('#feedback-status').textContent='KHÔNG LƯU ĐƯỢC TRÊN TRÌNH DUYỆT';}});
  // Reveal items without adding an animation dependency.
  const reveal=$$('.process-item,.tool-card,.layer-card,.hypothesis-grid article,.resource-grid a');
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){reveal.forEach(el=>el.classList.add('reveal'));const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('shown');io.unobserve(entry.target);}}),{threshold:.12});reveal.forEach(el=>io.observe(el));}
})();