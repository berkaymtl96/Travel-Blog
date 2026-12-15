// Keep failed thumbnails within a mobile-sized download budget.
document.addEventListener('error',event=>{
  const img=event.target;
  if(img.tagName!=='IMG'||!img.closest('article'))return;
  const src=img.getAttribute('src')||'';
  if(src.startsWith('https://upload.wikimedia.org/wikipedia/commons/thumb/')&&src.includes('/960px-')){
    img.src=src.replace('/960px-','/500px-');
    return;
  }
  img.hidden=true;
  img.closest('article').querySelector('.photo')?.setAttribute('hidden','');
},true);
;(()=>{if(!document.querySelector('script[src="/analytics.js"]')){const s=document.createElement("script");s.src="/analytics.js";document.head.append(s)}})();
