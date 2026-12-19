(()=>{
 const $=id=>document.getElementById(id);
 const money=c=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'}).format(c/100);
 const cents=input=>Math.round(input.valueAsNumber*100);
 const group=$('people'),pass=$('pass'),tickets=$('tickets');
 const options=[{"name":"Hagia Sophia Grand Mosque (visitor gallery)","price":25,"unit":"EUR","yes":false,"url":"https://okuldisiogrenme.eba.gov.tr/mekan-detay/ayasofya-cami-2034","note":"The mosque gallery and the history museum are different visits."},{"name":"Topkapı Palace Museum (combined: Palace + Harem + Hagia Irene)","price":2750,"unit":"TRY","yes":false,"url":"https://www.millisaraylar.gov.tr/Lokasyon/2/Topkapi-Sarayi","note":"Includes Hagia Irene and the Harem. Check which sections your pass covers."},{"name":"Hagia Irene (Topkapı outer courtyard)","price":1050,"unit":"TRY","yes":false,"url":"https://www.millisaraylar.gov.tr/Lokasyon/2/Topkapi-Sarayi","note":"Already included in the combined Topkapı ticket."},{"name":"Basilica Cistern (Yerebatan Sarnıcı)","price":null,"unit":"TRY","yes":false,"url":"https://yerebatansarnici.gov.tr/en/buy-ticket/","note":"Check the live ticket screen for the current price."},{"name":"Galata Tower","price":30,"unit":"EUR","yes":true,"url":"https://www.muze.gov.tr/muze-detay?DistId=MRK&SectionId=GLT04","note":"Last pass entry at 18:14."},{"name":"Dolmabahçe Palace","price":2000,"unit":"TRY","yes":false,"url":"https://www.millisaraylar.gov.tr/Lokasyon/3/Dolmabahce-Sarayi","note":""},{"name":"Istanbul Archaeological Museums","price":15,"unit":"EUR","yes":true,"url":"https://muze.gov.tr/muze-detay?DistId=IAR&SectionId=IAR01","note":"Last pass entry at 18:45."},{"name":"Museum of Turkish and Islamic Arts","price":17,"unit":"EUR","yes":true,"url":"https://muze.gov.tr/document/bakanlik_yonergesi_en.pdf#page=27","note":"Last pass entry at 18:45."},{"name":"Maiden's Tower","price":27,"unit":"EUR","yes":true,"url":"https://muze.gov.tr/muze-detay?DistId=MRK&SectionId=KZK02","note":"Allow separately for boat transport. Check the current fare at the pier."},{"name":"Kariye (Chora) Mosque","price":null,"unit":"EUR","yes":false,"url":"https://www.diyanethaber.com.tr/kariye-camiinde-yabanci-ziyaretciler-icin-yeni-duzenleme-basladi","note":"Check current tourist admission before entering a price."},{"name":"Beylerbeyi Palace","price":800,"unit":"TRY","yes":false,"url":"https://www.millisaraylar.gov.tr/Lokasyon/4/Beylerbeyi-Sarayi","note":""},{"name":"Museum for the History of Science and Technology in Islam","price":10,"unit":"EUR","yes":true,"url":"https://muze.gov.tr/muze-detay?SectionId=IBT01&DistId=MRK","note":""},{"name":"Rumeli Fortress (Rumeli Hisarı)","price":6,"unit":"EUR","yes":true,"url":"https://muze.gov.tr/muze-detay?SectionId=HIS01&DistId=MRK","note":""},{"name":"Galata Mevlevi Lodge Museum","price":7,"unit":"EUR","yes":true,"url":"https://muze.gov.tr/muze-detay?SectionId=GLT01&DistId=MRK","note":""},{"name":"Şerefiye (Theodosius) Cistern","price":null,"unit":"TRY","yes":false,"url":"","note":""},{"name":"Panorama 1453 History Museum","price":900,"unit":"TRY","yes":false,"url":"https://panoramikmuze.com/ziyaret-bilgileri","note":""},{"name":"Miniatürk","price":900,"unit":"TRY","yes":false,"url":"https://miniaturk.com.tr/en/tickets","note":""},{"name":"Istanbul Modern","price":1000,"unit":"TRY","yes":false,"url":"https://www.istanbulmodern.org/en/visit/museum","note":"Regular non-resident ticket."},{"name":"Pera Museum","price":450,"unit":"TRY","yes":false,"url":"https://www.peramuzesi.org.tr/ziyaret","note":""},{"name":"Rahmi M. Koç Museum","price":1000,"unit":"TRY","yes":false,"url":"https://www.rmk-museum.org.tr/istanbul/en/visit-us/hours-and-prices","note":"Adult rate shown on the English visitor page. Confirm your rate at the desk."},{"name":"Sakıp Sabancı Museum","price":450,"unit":"TRY","yes":false,"url":"https://www.sakipsabancimuzesi.org/en/visit","note":""},{"name":"Museum of Innocence","price":800,"unit":"TRY","yes":false,"url":"https://www.masumiyetmuzesi.org/zi-yaret-g%C3%BCn-ve-saatleri","note":""},{"name":"Çamlıca Tower (observation terrace)","price":null,"unit":"TRY","yes":false,"url":"https://camlicakule.istanbul/seyir-terasi-bileti","note":"The ticket page shows multiple full prices. Confirm the visitor rate."},{"name":"Istanbul Aquarium (Florya)","price":1500,"unit":"TRY","yes":false,"url":"https://www.istanbulakvaryum.com/buyticket","note":""},{"name":"Küçüksu Pavilion","price":300,"unit":"TRY","yes":false,"url":"https://www.millisaraylar.gov.tr/Lokasyon/6/Kucuksu-Kasri?search=2023","note":""},{"name":"Hagia Sophia History and Experience Museum","price":25,"unit":"EUR","yes":false,"url":"https://muze.gov.tr/muze-detay?DistId=MRK&SectionId=YSM01","note":"This is the separate history museum, not the mosque gallery."},{"name":"Yıldız Palace","price":900,"unit":"TRY","yes":false,"url":"https://www.millisaraylar.gov.tr/Lokasyon/5/Yildiz-Sarayi?culture=en","note":""},{"name":"Tekfur Palace Museum","price":null,"unit":"TRY","yes":false,"url":"","note":""},{"name":"Sadberk Hanım Museum","price":450,"unit":"TRY","yes":false,"url":"https://www.sadberkhanimmuzesi.org.tr/en/visit","note":"The museum lists a discounted 300 TL ticket for Museum Pass holders. Confirm eligibility and enter the reduced price below."},{"name":"Istanbul Toy Museum","price":350,"unit":"TRY","yes":false,"url":"https://istanbuloyuncakmuzesi.com/","note":""}];
 const pick=$('pick'),rate=$('rate');
 options.forEach((v,i)=>pick.add(new Option(v.name,i+1)));
 function describe(el,v){
  el.replaceChildren();
  if(!v)return;
  el.append(v.name+' · '+(v.price===null?'Enter price manually':v.price+' '+v.unit+(v.yes?' · Ministry estimate':''))+'. '+v.note+' ');
  if(v.url){const a=document.createElement('a');a.textContent='Check source ↗';a.href=v.url;a.target='_blank';a.rel='noopener';el.append(a)}
 }
 pick.onchange=()=>{describe($('preview'),options[+pick.value-1]);$('insert').disabled=!pick.value};
 $('insert').onclick=()=>{
  const v=options[+pick.value-1];if(!v)return;
  if(Array.from(tickets.children).some(r=>r.dataset.num===pick.value)){$('preview').textContent='Already added. Edit the existing row below.';return}
  let row=tickets.firstElementChild;
  if(!row||row.dataset.num||row.querySelector('input').value||row.querySelector('[type=number]').value)row=add(false);
  row.dataset.num=pick.value;
  const [name,price,unit,coverage]=row.querySelectorAll('input,select');
  name.value=v.name;name.readOnly=true;name.title=v.name;price.value=v.price??'';unit.value=v.unit;
  coverage.value=v.yes?'yes':'unknown';
  describe(row.querySelector('.info'),v);
  pick.value='';pick.onchange();calculate();if(!price.value)price.focus();
 };
 let requested=false;
 rate.oninput=()=>{$('rateText').textContent='Using your exchange rate.';requested=true};
 async function refresh(){
  requested=true;
  try{
   const r=await fetch('https://api.frankfurter.dev/v2/rates?base=EUR&quotes=GBP,TRY&providers=ECB',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)});
   const v=(await r.json()).find(x=>x.base==='EUR'&&x.quote==='TRY');
   if(rate.value||!v||!(v.rate>0)||!(Math.abs(Date.now()-Date.parse(v.date))<7*86400000))return;
   rate.value=v.rate;$('rateText').textContent='ECB reference rate via Frankfurter · '+v.date+' · Editable estimate';calculate()
  }catch{}
 }
 pass.max=100000;
 let pending,last='';
 function calculate(){
  clearTimeout(pending);
  const next=$('passNext');if(next)next.hidden=true;
  const n=group.valueAsNumber,cost=cents(pass)*n;
  const fail=msg=>{
   $('verdict').textContent=msg;
   for(const id of ['combined','separate','explain'])$(id).textContent='';
  };
  if(!group.value||!group.validity.valid||!pass.value||!pass.validity.valid)return fail('Enter 1–99 people and a positive pass price up to €100,000.');
  const rows=Array.from(tickets.children);
  for(const row of rows)row.querySelector('.balance').hidden=row.querySelectorAll('select')[1].value!=='partial';
  const lira=rows.some(r=>r.querySelector('.unit').value==='TRY');
  $('fx').hidden=!lira;
  if(lira&&!requested)refresh();
  if(rows.some(r=>r.dataset.num==='2')&&rows.some(r=>r.dataset.num==='3'))return fail('Hagia Irene is already in the Topkapı combination. Remove one of these tickets.');
  if(lira&&(!rate.value||!rate.validity.valid))return fail('Enter a positive lira exchange rate above.');
  let total=0,extras=0,unknown=0,used=0;
  for(const row of tickets.children){
   const [name,price,unit,coverage,discount]=row.querySelectorAll('input,select');
   if(!price.validity.valid)return fail('Enter a non-negative ticket price up to €100,000 with at most two decimals.');
   if(!price.value){
    if(name.value.trim()||coverage.value!=='unknown')return fail('Fill in the missing price or remove that ticket.');
    continue;
   }
   const convert=x=>Math.round(x.valueAsNumber*100*n/(unit.value==='TRY'?rate.valueAsNumber:1));
   const amount=convert(price);
   if(coverage.value==='partial'){
    if(!discount.value||!discount.validity.valid||discount.valueAsNumber>price.valueAsNumber)return fail('Enter the reduced ticket price, up to the full price.');
    extras+=convert(discount);
   }
   used++;total+=amount;
   if(coverage.value==='no')extras+=amount;
   if(coverage.value==='unknown')unknown+=amount;
  }
  if(!used)return fail('Enter your ticket prices');
  const low=cost+extras,high=low+unknown;
  if(next)next.hidden=false;
  const result=unknown?'uncertain':total>high?'pass':total<low?'separate':'equal';
  const signature=JSON.stringify([total,low,high,result]);
  pending=setTimeout(()=>{if(signature!==last){last=signature;window.tcAction?.('pass_result',result)}},1200);
  $('separate').textContent='Separate tickets · '+money(total);
  $('combined').textContent='Pass plus extras · '+money(low)+(unknown?' to '+money(high):'');
  $('verdict').textContent=total>high?'Pass saves '+(unknown?'at least ':'')+money(total-high):
   total<low?'Separate tickets save '+(unknown?'at least ':'')+money(low-total):
   unknown?'Check coverage before choosing':'Both cost the same';
  $('explain').textContent=unknown?'The lower total assumes all uncertain tickets are covered. The higher total assumes none are covered.':'Ticket costs offset by the pass · '+money(total-extras);
 }
 function add(focus){
  const row=$('row').content.firstElementChild.cloneNode(true);
  tickets.append(row);
  row.querySelector('button').onclick=()=>{row.remove();calculate();$('add').focus()};
  if(focus)row.querySelector('input').focus();return row;
 }
 $('add').onclick=()=>add(true);
 $('reset').onclick=()=>{last='';tickets.replaceChildren();pick.value="";pick.onchange();rate.value="";requested=false;$('rateText').textContent="Enter the rate you want to use.";group.value=1;pass.value=pass.defaultValue;add(false);calculate()};
 document.addEventListener('input',calculate);document.addEventListener('change',calculate);
 add(false);calculate();
})();
