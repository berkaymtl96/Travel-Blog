const group=document.querySelector('[data-filters]');
if(group){
 group.hidden=false;
 group.addEventListener('click',e=>{
  if(e.target.tagName!=='BUTTON')return;
  for(const b of group.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===e.target));
  for(const a of document.querySelectorAll('[data-side]'))a.hidden=!!e.target.value&&a.dataset.side!==e.target.value;
 });
}
const panel=document.querySelector('#tasks');
if(panel){
 const key='tc-departure-v1',boxes=Array.from(panel.querySelectorAll('input'));
 const msg=panel.querySelector('output');
 const status=panel.querySelector('#storage');
 function unavailable(){status.textContent='Saving is unavailable. Your ticks will last only on this page.'}
 try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))boxes.forEach(b=>b.checked=saved.includes(b.value))}catch{unavailable()}
 function draw(write){
  const done=boxes.filter(b=>b.checked).map(b=>b.value);
  msg.textContent=done.length+' of '+boxes.length+' tasks ticked';
  panel.querySelector('progress').value=done.length;
  if(write)try{localStorage.setItem(key,JSON.stringify(done))}catch{unavailable()}
 }
 panel.addEventListener('change',()=>draw(true));
 panel.querySelector('button').hidden=false;
 panel.querySelector('button').onclick=()=>{boxes.forEach(b=>b.checked=false);draw(true)};
 draw(false);
}
