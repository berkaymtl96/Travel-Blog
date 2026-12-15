(()=>{
 const $=id=>document.getElementById(id);
 const money=c=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'}).format(c/100);
 const cents=input=>Math.round(input.valueAsNumber*100);
 const group=$('people'),pass=$('pass'),tickets=$('tickets');
 pass.max=100000;
 function calculate(){
  const n=group.valueAsNumber,cost=cents(pass)*n;
  const fail=msg=>{
   $('verdict').textContent=msg;
   for(const id of ['combined','separate','explain'])$(id).textContent='';
  };
  if(!group.value||!group.validity.valid||!pass.value||!pass.validity.valid)return fail('Enter 1–99 people and a positive pass price up to €100,000.');
  let total=0,extras=0,unknown=0,used=0;
  for(const row of tickets.children){
   const [name,price,coverage]=row.querySelectorAll('input,select');
   if(!price.validity.valid)return fail('Enter a non-negative ticket price up to €100,000 with at most two decimals.');
   if(!price.value){
    if(name.value.trim()||coverage.value!=='unknown')return fail('Fill in the missing price or remove that ticket.');
    continue;
   }
   const amount=n*cents(price);
   used++;total+=amount;
   if(coverage.value==='no')extras+=amount;
   if(coverage.value==='unknown')unknown+=amount;
  }
  if(!used)return fail('Enter your ticket prices');
  const low=cost+extras,high=low+unknown;
  $('separate').textContent='Separate tickets · '+money(total);
  $('combined').textContent='Pass plus extras · '+money(low)+(unknown?' to '+money(high):'');
  $('verdict').textContent=total>high?'Pass saves '+(unknown?'at least ':'')+money(total-high):
   total<low?'Separate tickets save '+(unknown?'at least ':'')+money(low-total):
   unknown?'Check coverage before choosing':'Both cost the same';
  $('explain').textContent=unknown?'The lower total assumes all uncertain tickets are covered. The higher total assumes none are covered.':'Confirmed as covered in your entries · '+money(total-extras);
 }
 function add(focus){
  const row=$('row').content.firstElementChild.cloneNode(true);
  tickets.append(row);
  row.querySelector('button').onclick=()=>{row.remove();calculate();$('add').focus()};
  if(focus)row.querySelector('input').focus();
 }
 $('add').onclick=()=>add(true);
 $('reset').onclick=()=>{tickets.replaceChildren();group.value=1;pass.value=pass.defaultValue;add(false);calculate()};
 document.addEventListener('input',calculate);document.addEventListener('change',calculate);
 add(false);calculate();
})();
