(()=>{
 const id=document.body.dataset.place,key='twoconts-saved-places-v1';
 const save=document.querySelector('#save'),notice=document.querySelector('#notice');
 const read=()=>new Set(JSON.parse(localStorage.getItem(key)||'[]'));
 const savedLink=document.createElement('a');
 savedLink.href='/es/#saved';savedLink.textContent='Ver lugares guardados →';savedLink.hidden=true;
 savedLink.style.cssText='padding:10px 0;text-underline-offset:4px';
 notice.after(savedLink);
 function paint(){
  try{const items=read(),on=items.has(id);savedLink.hidden=!items.size;save.textContent=on?'♥ Guardado':'♡ Guardar';save.setAttribute('aria-pressed',String(on))}
  catch{notice.textContent='Activa el almacenamiento del navegador.'}
 }
 paint();
 window.addEventListener('pageshow',paint);
 window.addEventListener('storage',paint);
 save.onclick=()=>{
  try{const items=read();if(items.has(id))items.delete(id);else items.add(id);
   localStorage.setItem(key,JSON.stringify([...items]));paint();
   if(items.has(id))window.tcAction?.('save_place','place');
   notice.textContent=items.has(id)?'Guardado en este dispositivo.':'Eliminado de guardados.'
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
