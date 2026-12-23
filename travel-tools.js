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
function budget(){
 const values=fields.map((id,i)=>i>=3&&$(id).value===''&&!$(id).validity.badInput?0:$(id).valueAsNumber);
 const [p,d,n,h,m,r,v,e,air]=values;
 $('basis').textContent='';$('allTotals').replaceChildren();
 if(values.some((x,i)=>!Number.isFinite(x)||x>1e9||!$(fields[i]).validity.valid||x<0)){
 $('total').textContent='Use whole numbers for travellers, days and nights (up to 999). Enter at least one traveller and one day. Costs must be between 0 and 1 billion.';return}
 const home=$('roomCode').value,flight=$('flightCode').value;
 if(!rate&&((h*n&&home!=='TRY')||(air&&flight!=='TRY'))){
  $('total').textContent='Enter exchange rates above or use TRY for flights and rooms.';return
 }
 const lira=(value,c)=>rate?value*rate.TRY/rate[c]:value;
 const rooms=lira(h*n,home),fares=lira(p*air,flight),local=p*(d*(m+r+v)+e);
 const sum=rooms+fares+local,code=rate?$('display').value:'TRY',fx=rate?rate[code]/rate.TRY:1;
 result($('total'),[['Flights',money(fares*fx,code)],['Rooms',money(rooms*fx,code)],['Daily costs and extras',money(local*fx,code)],['Group total',money(sum*fx,code)],['Per person',money(sum*fx/p,code)],['Daily per person',money(sum*fx/p/d,code)]]);
 if(rate)result($('allTotals'),['EUR','GBP','TRY'].map(c=>['Trip total · '+c,money(sum*rate[c]/rate.TRY,c)]));
 $('basis').textContent=rate?source:'Lira only until rates are available.'
}
function update(){convert();budget()}
function set(data,label){rate=data;source=label;$('rateStatus').textContent=label+(data?' · €1 = '+data.TRY+' TRY / '+data.GBP+' GBP':'');update()}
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
 else{set(null,'Rates unavailable. Enter your own rates. Budget shown in TRY.');$('manual').open=true}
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
