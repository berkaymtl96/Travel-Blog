(()=>{
 const id=document.body.dataset.place,key='twoconts-saved-places-v1';
 const save=document.querySelector('#save'),notice=document.querySelector('#notice');
 const read=()=>new Set(JSON.parse(localStorage.getItem(key)||'[]'));
 function paint(){
  try{const on=read().has(id);save.textContent=on?'♥ Guardado':'♡ Guardar';save.setAttribute('aria-pressed',String(on))}
  catch{notice.textContent='Activa el almacenamiento del navegador.'}
 }
 paint();
 window.addEventListener('pageshow',paint);
 window.addEventListener('storage',paint);
 save.onclick=()=>{
  try{const items=read();if(items.has(id))items.delete(id);else items.add(id);
   localStorage.setItem(key,JSON.stringify([...items]));paint();
   notice.textContent=items.has(id)?'Consulta tus lugares guardados en la página de inicio.':'Eliminado de guardados.'
  }catch{notice.textContent='No se pudo guardar.'}
 };
 document.querySelector('#share').onclick=async()=>{
  const url=document.querySelector('link[rel=canonical]').href;
  try{if(navigator.share)return await navigator.share({title:document.title,url});
   await navigator.clipboard.writeText(url);notice.textContent='Enlace copiado.'
  }catch(err){if(err.name!=='AbortError')notice.textContent=url}
 };
})();

;(()=>{if(!document.querySelector('script[src="/analytics.js"]')){const s=document.createElement("script");s.src="/analytics.js";document.head.append(s)}})();
