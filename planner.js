(()=>{
const $=id=>document.getElementById(id);
function choose(group,list,key,initial,after){
 const buttons=[...$(group).querySelectorAll('button[value]')];
 function show(value){
   buttons.forEach(b=>b.setAttribute('aria-pressed',b.value===value));
   [...$(list).children].forEach((a,i)=>a.hidden=key==='days'?i>=Number(value):i+1!==Number(value));
   after();
 }
 const url=new URL(location.href),param=url.searchParams.get(key);
 show(buttons.some(b=>b.value===param)?param:String(initial));
 buttons.forEach(b=>b.onclick=()=>{
   show(b.value);url.searchParams.set(key,b.value);history.replaceState(null,'',url);
 });
}
if($('months'))choose('months','climate','month',new Date().getMonth()+1,()=>{});
if($('days')){
 const items=[...$('days').querySelectorAll('input')],bar=document.querySelector('progress');
 function update(){
   let active=items.filter(i=>!i.closest('article').hidden);
   bar.max=active.length;bar.value=active.filter(i=>i.checked).length;
   $('progress').textContent=bar.value+' of '+bar.max+' stops visited';
 }
 const warn=()=>$('storage').textContent='Storage unavailable. Ticks may disappear when you leave this page.';
 for(const i of items){
   const key='tc-visited-'+i.value;
   try{i.checked=localStorage.getItem(key)==='yes'}catch{warn()}
   i.onchange=()=>{update();try{if(i.checked)localStorage.setItem(key,'yes');else localStorage.removeItem(key)}catch{warn()}};
 }
 choose('length','days','days',location.hash==='#instagram'?1:3,update);
 $('print').onclick=()=>window.print();
}
if($('dish')){
 const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i').trim();
 let type='All';
 const filters=[...document.querySelectorAll('#types button')];
 filters.forEach(btn=>btn.onclick=()=>{
  type=btn.textContent;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  $('dish').oninput();
 });
 $('dish').value=new URLSearchParams(location.search).get('q')||'';
 $('dish').oninput=()=>{
   let n=0;
   for(const a of $('menu').children){
    a.hidden=(type!=="All"&&a.querySelector("small").textContent!==type)||!normal([...a.querySelectorAll('small,h3,p')].map(e=>e.textContent).join(' ')).includes(normal($('dish').value));
    if(!a.hidden)n++;
   }
   $('matches').textContent=n?n+' menu '+(n===1?'entry':'entries'):'No match. Clear the search or choose All.';
 };
 $('dish').oninput();
}
})();
