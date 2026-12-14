(()=>{
const buttons=[...document.querySelectorAll('main button')];
const url=new URL(location.href);
function show(id){
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.value===id));
 for(const el of document.querySelectorAll('[data-line]')){
  const active=id==='All'||id===el.dataset.line;
  if(el.tagName==='ARTICLE')el.hidden=!active;
  else el.style.opacity=active?1:.13;
 }
}
const line=url.searchParams.get('line');
show(buttons.some(b=>b.value===line)?line:'All');
for(const b of buttons)b.onclick=()=>{
 show(b.value);url.searchParams.set('line',b.value);history.replaceState(null,'',url)
};
})();
