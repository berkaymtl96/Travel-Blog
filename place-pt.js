(()=>{
 const id=document.body.dataset.place,key='twoconts-saved-places-v1';
 const save=document.querySelector('#save'),notice=document.querySelector('#notice');
 const read=()=>new Set(JSON.parse(localStorage.getItem(key)||'[]'));
 function paint(){
  try{const on=read().has(id);save.textContent=on?'♥ Salvo':'♡ Salvar';save.setAttribute('aria-pressed',String(on))}
  catch{notice.textContent='Ative o armazenamento do navegador.'}
 }
 paint();
 window.addEventListener('pageshow',paint);
 window.addEventListener('storage',paint);
 save.onclick=()=>{
  try{const items=read();if(items.has(id))items.delete(id);else items.add(id);
   localStorage.setItem(key,JSON.stringify([...items]));paint();
   notice.textContent=items.has(id)?'Veja seus lugares salvos na página inicial.':'Removido dos salvos.'
  }catch{notice.textContent='Não foi possível salvar.'}
 };
 document.querySelector('#share').onclick=async()=>{
  const url=document.querySelector('link[rel=canonical]').href;
  try{if(navigator.share)return await navigator.share({title:document.title,url});
   await navigator.clipboard.writeText(url);notice.textContent='Link copiado.'
  }catch(err){if(err.name!=='AbortError')notice.textContent=url}
 };
})();

;(()=>{if(!document.querySelector('script[src="/analytics.js"]')){const s=document.createElement("script");s.src="/analytics.js";document.head.append(s)}})();
