(function(){
const pad=n=>String(n).padStart(2,'0'), n=new Date(), today=n.getFullYear()+'-'+pad(n.getMonth()+1)+'-'+pad(n.getDate());
document.querySelectorAll('th[data-iso="'+today+'"]').forEach(t=>t.classList.add('today'));
document.querySelectorAll('[data-shop]').forEach(wrap=>{
  const key='shop-'+wrap.dataset.shop, boxes=[...wrap.querySelectorAll('.trip')];
  let saved={}; try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  wrap.querySelectorAll('input[data-k]').forEach(cb=>{cb.checked=!!saved[cb.dataset.k];
    cb.onchange=()=>{saved[cb.dataset.k]=cb.checked; try{localStorage.setItem(key,JSON.stringify(saved))}catch(e){}};});
  if(today<wrap.dataset.shop||today>wrap.dataset.end) return;
  const next=boxes.find(b=>b.dataset.day>=today), note=wrap.querySelector('.note');
  boxes.forEach(b=>{if(next) b.classList.add(b===next?'on':'off');});
  if(next) next.querySelector('em').textContent=next.dataset.day===today?'오늘':'다음';
  if(note) note.textContent=!next?'이번 주 장보기 끝':next.dataset.day===today?'오늘 사요':'다음 장보기 · '+next.dataset.md;
});
function go(a){const d=document.getElementById(a); if(!d||!d.matches('details.rc')) return;
  d.open=true; d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  d.classList.add('flash'); setTimeout(()=>d.classList.remove('flash'),1600);}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#r"]'); if(a){e.preventDefault(); go(a.getAttribute('href').slice(1));}});
if(location.hash) go(location.hash.slice(1));
})();
