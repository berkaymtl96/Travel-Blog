(()=>{
const $=id=>document.getElementById(id);
let rate=null,source='',request=0;
const fallback={EUR:1,TRY:55.4064,GBP:0.83505};
const money=(n,c)=>new Intl.NumberFormat('en-IE',{style:'currency',currency:c}).format(n);
function result(el,rows){
 el.replaceChildren(...rows.map(([label,value])=>{
 const row=document.createElement('div'),strong=document.createElement('strong');
 strong.textContent=value;row.append(label,strong);return row
 }))
}
function convert(){
 const amount=$('amount').valueAsNumber,from=$('from').value;
 if(!Number.isFinite(amount)||amount<0||amount>1e12){$('converted').textContent='Enter an amount from 0 to 1 trillion.';return}
 if(!rate){$('converted').textContent='Enter both rates below to convert.';return}
 result($('converted'),Object.keys(rate).filter(k=>k!==from).map(k=>[k,money(amount*rate[k]/rate[from],k)]))
}
const fields=['people','days','nights','hotel','meals','rides','visits','extras','flights'];
if($('shared'))fields.push('shared');
function balance(){
 const out=$('balanceRows'),start=$('tripStart'),period=$('period');
 out.replaceChildren();period.textContent='';
 const data=['people','days','meals','rides','visits','extras'].map(id=>$(id));
 if(data.some((x,i)=>!x.validity.valid||x.valueAsNumber>1e9||(i<2&&!x.value))){
  out.textContent='Check your traveller count, days and local costs in the budget.';return
 }
 const [people,days,meals,rides,visits,extras]=data.map(x=>Number(x.value));
 const plan=people*(days*(meals+rides+visits)+extras);
 if(!plan){out.textContent='Enter daily costs or restore your saved budget below.';return}
 if(!start.validity.valid||!start.value){out.textContent='Choose your first day to include only this trip.';return}
 const day=86400000,first=start.valueAsNumber,end=first+days*day;
 const format=n=>new Date(n).toLocaleDateString('en-IE',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
 let items;
 try{items=logs().filter(x=>{const t=Date.parse(x.date);return t>=first&&t<end&&!['Stay','Flights','Shared trip costs'].includes(x.kind)})}
 catch{out.textContent='Expenses unavailable. Check your browser storage.';return}
 period.textContent=format(first)+' – '+format(end-day)+' · '+items.length+' included '+(items.length===1?'expense':'expenses');
 if(!rate&&items.some(x=>x.code!=='TRY')){out.textContent='Enter exchange rates above to include your euro or pound expenses.';return}
 const spent=items.reduce((sum,x)=>sum+x.cents/100*(rate?rate.TRY/rate[x.code]:1),0);
 const code=rate?$('display').value:'TRY',fx=rate?rate[code]/rate.TRY:1;
 const planned=Math.round(plan*fx*100),used=Math.round(spent*fx*100),left=planned-used;
 const rows=[['Group spending plan',money(planned/100,code)],['Logged spending',money(used/100,code)],[left<0?'Over budget':'Remaining',money(Math.abs(left)/100,code)]];
 const today=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date()));
 const remaining=(end-Math.max(today,first))/day;
 if(remaining>0&&left>0)rows.push(['Per day for the group'+(today>=first?' including today':''),money(Math.floor(left/remaining)/100,code)]);
 result(out,rows)
}
$('tripStart').oninput=balance;
function budget(){
 balance();
 const values=fields.map((id,i)=>i>=3&&$(id).value===''&&!$(id).validity.badInput?0:$(id).valueAsNumber);
 const [p,d,n,h,m,r,v,e,air,shared=0]=values;
 $('basis').textContent='';$('allTotals').replaceChildren();
 if(values.some((x,i)=>!Number.isFinite(x)||x>1e9||!$(fields[i]).validity.valid||x<0)){
 $('total').textContent='Use whole numbers for travellers, days and nights (up to 999). Enter at least one traveller and one day. Costs must be between 0 and 1 billion.';return}
 const home=$('roomCode').value,flight=$('flightCode').value;
 const local=p*(d*(m+r+v)+e);
 const onlyCode=rate?'TRY':(air||shared)?flight:h*n?home:'TRY';
 if(!rate&&((h*n&&home!==onlyCode)||(local&&onlyCode!=='TRY'))){
  $('total').textContent='Mixed currencies need exchange rates. Enter your rates in the currency converter above.';return
 }
 const lira=(value,c)=>rate?value*rate.TRY/rate[c]:value;
 const rooms=lira(h*n,home),fares=lira(p*air,flight),group=lira(shared,flight);
 const sum=rooms+fares+local+group,code=rate?$('display').value:onlyCode,fx=rate?rate[code]/rate.TRY:1;
 result($('total'),[['Flights',money(fares*fx,code)],['Shared costs',money(group*fx,code)],['Rooms',money(rooms*fx,code)],['Daily costs and extras',money(local*fx,code)],['Group total',money(sum*fx,code)],['Per person',money(sum*fx/p,code)],['Daily per person',money(sum*fx/p/d,code)]]);
 if(rate)result($('allTotals'),['EUR','GBP','TRY'].map(c=>['Trip total · '+c,money(sum*rate[c]/rate.TRY,c)]));
 $('basis').textContent=rate?source:'Showing '+code+' until exchange rates are available.'
}
function update(){convert();budget();ledger()}
function quickRates(data){
 const panel=$('quickRates');
 if(!panel)return;
 panel.hidden=!data;
 $('quickRows').replaceChildren();
 if(!data)return;
 for(const n of [100,250,500,1000,2500,5000]){
  const row=document.createElement('tr'),head=document.createElement('th');
  head.scope='row';head.style.textAlign='left';head.textContent='₺'+n.toLocaleString('en-IE');row.append(head);
  for(const key of ['EUR','GBP']){
   const cell=document.createElement('td');
   cell.textContent=money(n*data[key]/data.TRY,key);
   row.append(cell)
  }
  $('quickRows').append(row)
 }
}
function set(data,label){rate=data;quickRates(data);source=label;$('rateStatus').textContent=label+(data?' · €1 = '+data.TRY+' TRY / '+data.GBP+' GBP':'');update()}
const valid=x=>Number.isFinite(x)&&x>=0.000001&&x<=1000000;
async function refresh(){
 const version=++request,ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),8000);
 $('refresh').disabled=true;$('rateStatus').textContent='Checking for updated rates…';$('manualError').textContent='';
 try{
 const res=await fetch('https://api.frankfurter.dev/v2/rates?base=EUR&quotes=GBP,TRY&providers=ECB',{signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
 if(!res.ok)throw Error();
 const rows=await res.json(),a=rows.find(x=>x.quote==='TRY'),b=rows.find(x=>x.quote==='GBP');
 if(version!==request)return;
 if(a.base!=='EUR'||b.base!=='EUR'||a.date!==b.date||!valid(a.rate)||!valid(b.rate)||!/^\d{4}-\d{2}-\d{2}$/.test(a.date))throw Error();
 const dt=Date.parse(a.date),age=Date.now()-dt;
 if(!Number.isFinite(dt)||age< -86400000||age>7*86400000)throw Error();
 set({EUR:1,TRY:a.rate,GBP:b.rate},'ECB · '+a.date)
 }catch{
 if(version!==request)return;
 if(rate){set(rate,source);$('rateStatus').textContent+=' · Refresh failed, rates unchanged.'}
 else if(Math.abs(Date.now()-Date.parse('2026-12-11'))<7*86400000)set(fallback,'Offline estimate · ECB · 2026-12-11');
 else{set(null,'Rates unavailable. Enter your own rates to combine currencies.');$('manual').open=true}
 }finally{clearTimeout(timer);if(version===request)$('refresh').disabled=false}
}
$('apply').onclick=()=>{
 const TRY=$('tryRate').valueAsNumber,GBP=$('gbpRate').valueAsNumber;
 if(!valid(TRY)||!valid(GBP)){$('manualError').textContent=' Enter two positive rates between 0.000001 and 1,000,000.';return}
 request++;$('refresh').disabled=false;$('manualError').textContent='';set({EUR:1,TRY,GBP},'Your rates')
};
$('refresh').onclick=refresh;
$('currency').oninput=convert;$('budget').oninput=budget;
function fill(costs){$('roomCode').value='TRY';$('flightCode').value='EUR';fields.forEach((f,i)=>$(f).value=costs[i]??'');budget()}
$('sample').onclick=()=>{if($('linkedBudget'))$('linkedBudget').hidden=true;fill([2,4,3,3000,900,150,300,500,220])};
$('clear').onclick=()=>{if($('linkedBudget'))$('linkedBudget').hidden=true;fill([2,4,3])};
const presets={simple:[1200,200,100],balanced:[1800,300,1000],experience:[3000,500,2000]};
function applyLinkedBudget(){
 const fare=location.hash.match(/^#fare-(IST|SAW)-(EUR|GBP)-([1-9]\d?)-(\d{1,9})-(\d{1,9})$/);
 if(fare&&$('shared')){
  const [,airport,unit,count,price,group]=fare;
  if(+price>100000000||+group>300000000)return false;
  $('people').value=count;
  $('flightCode').value=unit;
  $('display').value=unit;
  $('flights').value=+price/100;
  $('shared').value=+group/100;
  const notice=$('linkedBudget');
  notice.hidden=false;
  notice.textContent=airport+' quote loaded. The fare applies to each traveller. Bags, airport journeys and other group extras are included once under shared costs. Check your days and nights, then add rooms and daily spending.';
  try{history.replaceState(null,'','#budget')}catch{}
  budget();
  requestAnimationFrame(()=>$('budget').scrollIntoView({block:'start'}));
  return true
 }
 const match=location.hash.match(/^#budget-(simple|balanced|experience)$/);
 if(!match)return false;
 const [meals,rides,visits]=presets[match[1]];
 fill([2,4,3,null,meals,rides,visits]);
 const label={simple:'Simple local days',balanced:'Balanced city break',experience:'More paid experiences'}[match[1]];
 const notice=$('linkedBudget');
 if(notice){notice.hidden=false;notice.textContent=label+' · example daily allowances loaded for 2 travellers and 4 days. Add your flight, room and one-off costs before comparing the trip total.'}
 requestAnimationFrame(()=>$('budget').scrollIntoView({block:'start'}));
 return true
}

const logKey='tc-ledger-v1',codes=['TRY','EUR','GBP'];
function compare(){
 const n=$('heads').valueAsNumber;
 const total=k=>$('price'+k).valueAsNumber*($('per'+k).value==='one'?n:1)+$('fees'+k).valueAsNumber;
 const [a,b]=['A','B'].map(k=>Math.round(total(k)*100));
 $('compareResult').textContent=!Number.isFinite(a+b)||$('check').querySelector('input:invalid')||n<1?'Enter both prices, number of people and any fees.':('A '+money(a/100,'TRY')+' · B '+money(b/100,'TRY')+'. '+(a===b?'Same total.':(a<b?'A':'B')+' saves '+money(Math.abs(a-b)/100,'TRY')+' for your group.')+' Lower total per person '+money(Math.min(a,b)/(100*n),'TRY')+'.');
}
function logs(){
 const list=JSON.parse(localStorage.getItem(logKey)||'[]');
 if(!Array.isArray(list)||!list.every(x=>x&&codes.includes(x.code)&&Number.isSafeInteger(x.cents)&&x.cents>0&&typeof x.kind==='string'&&typeof x.date==='string'))throw Error();
 return list;
}
function ledger(){
 if(!$('spending'))return;
 balance();
 try{
 const list=logs(),totals=codes.map(c=>[c,list.reduce((s,x)=>x.code===c?s+x.cents:s,0)/100]);
 $('logStatus').textContent=list.length?list.length+(list.length===1?' expense · ':' expenses · ')+(rate?source:'Original amounts only'):'No expenses yet.';
 const eur=rate?totals.reduce((s,[c,v])=>s+v/rate[c],0):0;
 $('spentTotals').textContent=list.length?(rate?'Trip total ≈ '+codes.map(c=>money(eur*rate[c],c)).join(' / '):totals.filter(([,v])=>v).map(([c,v])=>money(v,c)).join(' + ')):'';
 $('logRows').replaceChildren(...list.map((x,i)=>{
 const row=document.createElement('div'),b=document.createElement('button');row.className='controls';
 row.append(x.date+' · '+x.kind+' · '+money(x.cents/100,x.code)+' ');
 b.textContent='Remove';b.setAttribute('aria-label','Remove '+row.textContent);
 b.onclick=()=>{try{const current=logs();if(JSON.stringify(current)===JSON.stringify(list)){current.splice(i,1);localStorage.setItem(logKey,JSON.stringify(current))}ledger()}catch{$('logStatus').textContent='Unable to update browser storage.'}};
 row.append(b);return row;
 }).reverse());
 }catch{$('logStatus').textContent='Browser storage unavailable. Expenses cannot be saved here.'}
}
if($('logSpend')){
 $('check').oninput=compare;compare();
 $('whenSpent').value=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul'}).format(new Date());
 $('logSpend').onsubmit=e=>{e.preventDefault();try{
 const list=logs();list.push({date:$('whenSpent').value,kind:$('kindSpent').value,cents:Math.round($('sumSpent').valueAsNumber*100),code:$('codeSpent').value});
 localStorage.setItem(logKey,JSON.stringify(list));$('sumSpent').value='';ledger()
 }catch{$('logStatus').textContent='Expense not saved. Check browser storage.'}};
 window.addEventListener('storage',e=>{if(e.key===logKey)ledger()});ledger();
}

if(!applyLinkedBudget())budget();
window.addEventListener('hashchange',applyLinkedBudget);
refresh();
const synth=window.speechSynthesis;
function voices(){
 const voice=synth?.getVoices().find(v=>/^tr([-_]|$)/i.test(v.lang));
 $('voice').textContent=voice?'Tap Listen to hear the Turkish voice on this device.':'Audio needs a Turkish voice in your browser. The pronunciation guides work without audio.';
 document.querySelectorAll('#phrases button').forEach(btn=>{
 btn.hidden=!voice;btn.onclick=()=>{synth.cancel();let line=new SpeechSynthesisUtterance(btn.parentElement.querySelector('h3').textContent);line.lang='tr-TR';line.voice=voice;line.rate=.85;line.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))$('voice').textContent='Audio unavailable. Use the pronunciation guide.'};synth.speak(line)}
 })
}
synth?.addEventListener('voiceschanged',voices);voices()
})();
