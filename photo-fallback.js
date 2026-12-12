// Use the original only if a Commons thumbnail is unavailable.
document.addEventListener('error',event=>{
  const img=event.target;
  if(img.tagName!=='IMG'||!img.closest('article'))return;
  const src=img.getAttribute('src')||'';
  if(src.startsWith('https://upload.wikimedia.org/wikipedia/commons/thumb/')){
    img.src=src.replace('/thumb/','/').split('/960px-')[0];
    return;
  }
  img.hidden=true;
  img.closest('article').querySelector('.photo')?.setAttribute('hidden','');
},true);
