(()=>{
 const id=document.body.dataset.place,key='twoconts-saved-places-v1';
 const save=document.querySelector('#save'),notice=document.querySelector('#notice');
 const read=()=>new Set(JSON.parse(localStorage.getItem(key)||'[]'));
 const savedLink=document.createElement('a');
 savedLink.href='/#saved';savedLink.textContent='View saved places →';savedLink.hidden=true;
 savedLink.style.cssText='padding:10px 0;text-underline-offset:4px';
 notice.after(savedLink);
 const plan=document.createElement('a');
 plan.textContent='Plan a day here →';
 plan.style.cssText='display:inline-block;padding:12px 0;font-weight:700;text-underline-offset:4px';
 function updatePlan(){
   let settings=new URLSearchParams();
   try{const previous=new URLSearchParams(localStorage.getItem('tc-trip-v1')||'');
     for(const key of ['days','base','interest','budget','pace'])if(previous.has(key))settings.set(key,previous.get(key));
   }catch{}
   if(!settings.has('days'))settings.set('days','1');
   settings.set('must',id);plan.href='/trip#'+settings.toString();
 }
 notice.before(plan);
 function paint(){
  updatePlan();
  try{const items=read(),on=items.has(id);savedLink.hidden=!items.size;save.textContent=on?'♥ Saved':'♡ Save';save.setAttribute('aria-pressed',String(on))}
  catch{notice.textContent='Saving needs browser storage.'}
 }
 paint();
 window.addEventListener('pageshow',paint);
 window.addEventListener('storage',paint);
 save.onclick=()=>{
  try{const items=read();if(items.has(id))items.delete(id);else items.add(id);
   localStorage.setItem(key,JSON.stringify([...items]));paint();
   if(items.has(id))window.tcAction?.('save_place','place');
   notice.textContent=items.has(id)?'Saved on this device.':'Removed from saved places.'
  }catch{notice.textContent='Unable to save. Check browser storage.'}
 };
 document.querySelector('#share').onclick=async()=>{
  const url=document.querySelector('link[rel=canonical]').href;
  try{if(navigator.share)return await navigator.share({title:document.title,url});
   await navigator.clipboard.writeText(url);notice.textContent='Link copied.'
  }catch(err){if(err.name!=='AbortError')notice.textContent=url}
 };
})();

;(()=>{if(!document.querySelector('script[src="/analytics.js"]')){const s=document.createElement("script");s.src="/analytics.js";document.head.append(s)}})();
