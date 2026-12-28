(()=>{
'use strict';
if(location.hostname!=='twoconts.com'||window.tcMeasurement)return;
window.tcMeasurement=true;
const id='G-ZR118HGHLY',key='tc-analytics-v1',duration=180*86400000;
const placementPath=location.pathname.replace(/^\/(pt|es)(?=\/|$)/,'')||'/';
const socialGuide=location.pathname==='/travel-tools'&&location.hash==='#ig-compare'?'compare':location.pathname==='/itineraries'&&location.hash==='#ig-three'?'three':location.pathname==='/trip'&&location.hash==='#ig-budget'?'budget_pair':location.hash==='#instagram'?({'/airports':'airports','/museum-pass':'pass','/transit':'transit','/travel-tools':'budget','/booking':'booking','/istanbul-europe-or-asia':'shores','/area-galata':'galata','/karakoy-lunch':'karakoy_lunch','/area-uskudar':'uskudar_walk','/area-balat':'balat_walk','/area-suleymaniye':'suleymaniye_walk','/area-kadikoy':'kadikoy_walk','/area-moda':'moda_walk','/area-kuzguncuk':'kuzguncuk_walk','/area-bebek':'bebek_walk','/itineraries':'firstday'}[location.pathname]||''):'';
const tripVia=['/airports','/itineraries'].includes(location.pathname)&&location.hash.match(/^#ig-(airports|firstday)$/);
const via=tripVia||(location.pathname.startsWith('/places/')&&location.hash.match(/^#ig-(airports|pass|transit|budget|booking|shores|galata|balat|kadikoy|uskudar|moda|suleymaniye|kuzguncuk|karakoy|bebek|firstday)$/))||(['/food','/istanbul-europe-or-asia'].includes(location.pathname)&&location.hash.match(/^#ig-(bebek)$/));
const post=via?via[1]:socialGuide.split('_')[0];
const enteredWithQuery=Boolean(location.search);
let active=false,timer,choice='';
function read(){
 try{
  const c=JSON.parse(localStorage.getItem(key));
  if(c&&c.until>Date.now()&&['yes','no'].includes(c.value)){
   clearTimeout(timer);
   timer=setTimeout(sync,Math.min(c.until-Date.now()+1,2000000000));
   return c.value;
  }
 }catch{}
 return '';
}
function clear(){
 window['ga-disable-'+id]=true;
 for(const name of document.cookie.split(';').map(c=>c.trim().split('=')[0])){
  if(name==='_ga'||name==='_ga_'+id.slice(2)){
   for(const domain of ['','; Domain=twoconts.com'])document.cookie=name+'=; Max-Age=0; Path=/; Secure'+domain;
  }
 }
}

// Use only published place identifiers and the currently rendered plan.
const catalogue=new Set('karabatak karakoy-after-rain galata-tower galata-bridge camondo-stairs bankalar-caddesi loi-bosphorus istanbul-modern fransiz-gecidi yeralti-camii kilic-ali-pasa-hamami galataport yildiz-palace seker-ahmet-pasa belgrad-forest pardon-boulangerie duatepe-park pierre-loti-hill roastory-coffee sirkeci-lokantasi olden-1772 visorante the-roof moda-pier-library bomonti-moda beylerbeyi-palace kandilli-pastanesi sukunet-library anadolu-hisari zeyrek-cistern ataturk-arboretum fener-red-school-walk caferaga-medresesi serefiye-cistern ural-ataman-museum asiyan-museum binbirdirek-cistern great-palace-mosaics garipce-village beykoz-glass-museum hidiv-pavilion otagtepe-fatih-grove muze-gazhane nezahat-gokyigit-garden kucuksu-pavilion mihrabat-grove aydos-castle-museum kuzguncuk-bostan-walk anadolu-kavagi-akbaba dolmabahce-palace ihlamur-pavilions emirgan-park eyup-sultan-mosque istiklal-avenue pera-museum flower-passage gulhane-park ortakoy-mosque ortakoy-waterfront st-stephen-church balat-colourful-houses fener-cafe-streets hagia-sophia blue-mosque basilica-cistern arasta-bazaar serdar-ekrem-street zeyrek-tiled-hammam yeldegirmeni-murals recaizade-street yeldegirmeni-cafes moda-seaside-walk moda-cafe-streets uskudar-sunset-shore mihrimah-sultan-mosque uskudar-fish-market kuzguncuk-tea-streets kuzguncuk-antiques beylerbeyi-port camlica-hill-park camlica-tower grand-camlica-mosque watergarden babylon-bomontiada grand-bazaar-rooftops-tour sultanahmet-three-landmarks-tour uskudar-bosphorus-zipline sultanahmet-sand-coffee-workshop fener-balat-walking-tour laleli-private-turkish-bath two-continents-food karakoy-gulluoglu nardis-jazz agora-balat salt-galata museum-of-innocence spice-bazaar topkapi-palace crr-harbiye besiktas-books yildiz-park ciya-sofrasi karga-kadikoy baris-manco maidens-tower ismet-baba cengelkoy-cinaralti istanbul-toy-museum kandilli-pier adile-sultan-palace laleli-mosque mustafa-iii-tomb cengelkoy-pier goztepe-60-yil goztepe-ozgurluk sahaflar-carsisi beyazit-mosque cukurcuma-hamami bebek-park bebek-pier bebek-mosque suleymaniye-mosque hurrem-sultan-tomb arnavutkoy-houses arnavutkoy-pier arnavutkoy-balikcisi kanlica-pier kanlica-yoghurt kanlica-iskender uncular-gastronomi-sokagi pandeli karakoy-lokantasi sultanahmet-koftesi hafiz-sirkeci mikla-pera 360-istanbul bova-jazz kubbeli-pera mandabatmaz zorlu-psm moc-nisantasi baylan-kadikoy fazil-bey basta-kadikoy viktor-levi kanaat-uskudar old-java-galata'.split(' '));
const tours={"454792":["airport-transfer","IST or SAW private transfer"],"438955":["uskudar-bosphorus-zipline","Zipline Adventure with Bosphorus Views"],"446343":["galata-tower","Galata Tower"],"454786":["fener-balat-walking-tour","Fener & Balat Guided Walking Tour"],"593344":["laleli-private-turkish-bath","Private Turkish Bath, Massage & Spa in the Old City"],"643510":["grand-bazaar-rooftops-tour","Grand Bazaar: From Rooftops to the Secret Passages"],"697865":["dolmabahce-palace","Dolmabahçe Palace"],"980464":["sultanahmet-sand-coffee-workshop","Sand-Brewed Turkish Coffee Workshop"],"1051517":["sultanahmet-three-landmarks-tour","Blue Mosque, Hagia Sophia & Basilica Cistern Tour"],"1361409":["two-continents-food","Street food across two continents"]};
const planner=placementPath==='/trip';
const guideId=placementPath.split('/')[2];
const isGuide=placementPath.startsWith('/places/')&&catalogue.has(guideId);
const fromPlanner=isGuide&&(()=>{try{const u=new URL(document.referrer);return u.origin===location.origin&&u.pathname==='/trip'}catch{return false}})();
const permitted=()=>active&&choice==='yes'&&read()==='yes'&&!window['ga-disable-'+id];
function record(name,params){
 if(!permitted())return;
 function emit(){window.dataLayer.push(arguments)}
 emit('event',name,{...params,send_to:id,page_location:location.origin+location.pathname});
}
if(placementPath==='/insider'){
 const sent=new Set();
 window.tcSample=value=>{
  if(!permitted()||!['bundle','offline','pdf','share','copy'].includes(value))return false;
  const event=({bundle:'sample_bundle_click',offline:'sample_download_click',pdf:'sample_pdf_click',share:'guide_share_action',copy:'guide_link_copy'})[value];
  const key=event;
  if(sent.has(key))return false;
  sent.add(key);record(event,{item_list_id:'insider_sample'});return true;
 };
}
function planFields(){
 if(!planner)return {};
 const d=document.getElementById('days')?.dataset||{},fields={};
 fields.planner_entry=d.entry==='match'?'trip_match':'planner';fields.planner_language=['pt','es'].includes(d.language)?d.language:'en';
 const allowed={trip_days:['1','2','3','4','5','6','7'],trip_interest:['mix','history','food','coast','streets'],trip_pace:['easy','regular'],trip_budget:['flex','light']};
 for(const [k,values] of Object.entries(allowed))if(values.includes(d[k]))fields[k]=d[k];
 if(catalogue.has(d.first))fields.first_stop=d.first;
 return fields;
}
function itemFor(a){
 const u=new URL(a.href),tour=u.pathname.match(/-t(\d+)/)?.[1];
 if(u.origin!=='https://www.getyourguide.com'||u.searchParams.get('partner_id')!=='GTFXDFQ'||!Object.hasOwn(tours,tour))return;
 const [slug,name]=tours[tour];
 const list=placementPath==='/insider'?'insider_sample':a.closest('.quote')?'booking_compare':planner?(planFields().planner_entry==='trip_match'?'trip_match':'trip_planner'):fromPlanner?'trip_to_guide':isGuide?'place_guide':placementPath==='/itineraries'?'itinerary':'guide';
 const campaign=u.searchParams.get('cmp');
 return {tour_id:tour,campaign_label:/^tc_[a-z0-9_]{1,85}$/.test(campaign||'')?campaign:'unlabelled',item_list_id:list,item_list_name:list,items:[{item_id:tour,item_name:name,item_category:slug,item_list_id:list,item_list_name:list}]};
}
let observer,observedPlan='',seen=new Set();
const quizOpen=()=>planner&&document.getElementById('matchBox')?.open;
const quizEvents=['match_start','match_step_2','match_step_3','match_step_4','match_step_5','match_preview'];
function watchOffers(){
 if(quizOpen()){observer?.disconnect();return}
 if(!permitted())return;
 const identity=JSON.stringify(planFields())+Array.from(document.querySelectorAll('#days article h2'),e=>e.textContent).join('|');
 if(identity!==observedPlan){seen.clear();observedPlan=identity}
 observer?.disconnect();
 if('IntersectionObserver' in window){
  const current=new IntersectionObserver(entries=>{
   if(current!==observer||!permitted()||document.hidden||quizOpen())return;
   for(const e of entries){
    if(!e.target.isConnected||!e.isIntersecting||e.intersectionRatio<0.5)continue;
    const offer=itemFor(e.target);
    if(!offer||seen.has(offer.tour_id))continue;
    seen.add(offer.tour_id);
    record('view_item_list',{...planFields(),...offer});
   }
  },{threshold:0.5});
  observer=current;
 }
 for(const a of document.querySelectorAll('a[rel~="sponsored"]')){
  const offer=itemFor(a);if(!offer)continue;
  if(fromPlanner&&!post&&(offer.campaign_label==='tc_place_'+offer.tour_id||offer.campaign_label==='tc_place_'+offer.tour_id+'_checks')){
   const u=new URL(a.href);u.searchParams.set('cmp','tc_tripguide_'+offer.tour_id);a.href=u.href;
  }
  observer?.observe(a);
 }
}
document.addEventListener('tc-plan-ready',watchOffers);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)watchOffers()});
document.addEventListener('click',e=>{
 if(!permitted())return;
 const a=e.target.closest?.('a[href]');if(!a)return;
 if(a.origin===location.origin&&a.pathname==='/trip'&&/^#match(?:-pt|-es)?$/.test(a.hash)){
  record('match_link_click',{planner_language:a.hash.slice(7)||'en'});
 }
 if(!planner&&a.origin==='https://www.google.com'&&a.pathname==='/maps/dir/'&&new URL(a.href).searchParams.get('travelmode')==='walking')record('walk_map_click',{travel_mode:'walking'});
 if(isGuide&&a.origin===location.origin&&a.pathname==='/trip')record('guide_plan_click',{place_id:guideId});
 if(!planner)return;
 const place=a.pathname.match(/^\/(?:pt\/|es\/)?places\/([a-z0-9-]+)$/)?.[1];
 const where=a.closest('#journeyMap')?'map':a.closest('.wxDay')?'weather':a.closest('.extra')?'optional':'route';
 if(a.origin===location.origin&&catalogue.has(place))record('trip_place_click',{...planFields(),place_id:place,placement:where});
 if(a.origin==='https://www.google.com'&&a.pathname==='/maps/dir/'){
  const mode=new URL(a.href).searchParams.get('travelmode');
  if(['walking','transit'].includes(mode))record('trip_directions',{...planFields(),placement:where,travel_mode:mode});
 }
},true);

function start(){
 if(active||enteredWithQuery)return;
 active=true;
 window['ga-disable-'+id]=false;
 window.dataLayer=window.dataLayer||[];
 function tag(){window.dataLayer.push(arguments)}
 tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 tag('js',new Date());
 let ref='';
 try{ref=new URL(document.referrer).origin+'/'}catch{}
 const janPhoto=/^\/area-[a-z-]+$/.test(location.pathname)&&/^#jan27-(instagram|facebook)-photo(0[1-9]|[1-5][0-9]|60)$/.exec(location.hash);
 const janSource=janPhoto?{campaign_source:janPhoto[1],campaign_medium:'organic_social',campaign_name:'istanbul_jan27',campaign_content:'photo'+janPhoto[2]}:{};
 tag('config',id,{...janSource,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:duration/1000,cookie_update:false,page_location:location.origin+location.pathname,page_referrer:ref,send_page_view:false});
 tag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:ref,send_to:id});
 if(janPhoto)record('january_landing',{network:janPhoto[1],photo_id:'photo'+janPhoto[2],campaign:'istanbul_jan27'});
 if(placementPath==='/insider'){
  const source=({'#shared-guide':'shared','#from-home':'home','#from-instagram':'instagram_page'})[location.hash];
  if(source)record('guide_landing',{guide_source:source});
 }
 if(socialGuide)tag('event','instagram_landing',{send_to:id,guide:socialGuide,page_location:location.origin+location.pathname});
 if(post){
  for(const a of document.querySelectorAll('a[href^="/places/"]')){
   if(!a.hash&&!a.search)a.hash='ig-'+post;
  }
  if(['airports','firstday'].includes(post))for(const a of document.querySelectorAll('a[data-trip-next]')){if(!a.hash&&!a.search&&['/airports','/itineraries'].includes(a.pathname)&&a.origin===location.origin)a.hash='ig-'+post;}
  if(post==='bebek')for(const a of document.querySelectorAll('a[href="/food"],a[href="/istanbul-europe-or-asia"]')){if(!a.hash&&!a.search)a.hash='ig-bebek';}
  for(const a of document.querySelectorAll('a[rel~="sponsored"]')){
   const url=new URL(a.href),tour=url.pathname.match(/-t(\d+)/)?.[1];
   if(tour&&url.origin==='https://www.getyourguide.com'&&url.searchParams.get('partner_id')==='GTFXDFQ'){
    url.searchParams.set('cmp','tc_ig_'+post+'_'+tour);
    a.href=url.href;
   }
  }
 }
 const script=document.createElement('script');
 script.async=true;
 script.referrerPolicy='no-referrer';
 script.src='https://www.googletagmanager.com/gtag/js?id='+id;
 document.head.append(script);
 watchOffers();
 if(quizOpen())document.dispatchEvent(new Event('tc-quiz-visible'));
}
window.tcAction=(name,value)=>{
 if(!active||choice!=='yes'||read()!=='yes'||window['ga-disable-'+id])return;
 if(quizEvents.includes(name)){
  const box=document.getElementById('matchBox');
  if(value!=='planner'||!quizOpen()||!['en','pt','es'].includes(box.lang))return;
  record(name,{action_category:'planner',planner_entry:'trip_match',planner_language:box.lang});
  return true;
 }
 const choices={match_complete:['planner'],today_plan:['planner'],side_select:['asia','europe'],save_place:['planner','directory','place','trip'],trip_map_open:['planner'],trip_install:['planner'],trip_build:['planner'],trip_share:['planner'],pass_result:['uncertain','pass','separate','equal'],guide_open:['pass_itinerary']};
 if(!Object.hasOwn(choices,name)||!choices[name].includes(value))return;
 function emit(){window.dataLayer.push(arguments)}
 emit('event',name,{send_to:id,action_category:value,...planFields(),page_location:location.origin+location.pathname});
};
document.addEventListener('click',event=>{
 const side=event.target.closest?.('button[data-shore],button[data-side]');
 if(side&&side.getAttribute('aria-expanded')!=='true'&&side.getAttribute('aria-pressed')!=='true')window.tcAction('side_select',side.dataset.shore||side.dataset.side);
 if(event.target.closest?.('#passNext a'))window.tcAction('guide_open','pass_itinerary');
 if(!active||choice!=='yes'||read()!=='yes'||window['ga-disable-'+id])return;
 const a=event.target.closest?.('a[rel~="sponsored"]');
 if(!a)return;
 const url=new URL(a.href);
 if(url.origin!=='https://www.getyourguide.com'||url.searchParams.get('partner_id')!=='GTFXDFQ')return;
 const tour=url.pathname.match(/-t(\d+)/)?.[1];
 if(!tour)return;
 const item=itemFor(a);
 if(item)record('select_item',{...planFields(),...item});
 function send(){window.dataLayer.push(arguments)}
 send('event','affiliate_click',{send_to:id,provider:'getyourguide',link_position:a.dataset.position||'standard',...planFields(),tour_id:tour,placement:placementPath==='/insider'?'insider_sample':a.closest('.quote')?'booking_compare':fromPlanner?'trip_to_guide':placementPath.startsWith('/places/')?'place':({'/karakoy-lunch':'karakoy_lunch','/trip':'trip_planner','/itineraries':'itinerary','/food':'food_guide','/explore':'directory','/':'planner'}[placementPath]||'guide'),source_post:post?'instagram_'+(post==='karakoy'?'lunch':post):'untagged',campaign_label:item?.campaign_label||(/^tc_[a-z0-9_]{1,85}$/.test(url.searchParams.get('cmp')||'')?url.searchParams.get('cmp'):'unlabelled'),page_location:location.origin+location.pathname});
},true);
function init(){
 const host=document.createElement('div');
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{all:initial;display:block;font:15px/1.45 system-ui,sans-serif;color:#12383e}
 *{box-sizing:border-box}
 section{position:fixed;z-index:2147483640;bottom:16px;left:4%;width:min(440px,92%);background:#fffdf7;border:1px solid #afc8c4;border-radius:16px;padding:17px;box-shadow:0 6px 36px #062a3633;max-height:62vh;overflow:auto}
 h2{font:600 19px/1.3 system-ui;margin:0}p{margin:8px 0 14px}
 a,button{color:#075466}button{cursor:pointer;font:600 15px system-ui;min-height:44px}
 div{display:flex;gap:8px;flex-wrap:wrap}
 div button{flex:1;background:#075466;color:white;border:0;border-radius:25px;padding:9px}
 button:focus-visible,a:focus-visible{outline:3px solid #c65a20;outline-offset:2px}
 #settings{display:block;background:none;border:0;text-decoration:underline;margin:0 auto;padding:10px 12px}
 #settings[hidden],section[hidden]{display:none}
 @media(max-width:810px){section{position:static;width:92%;margin:12px auto;max-height:none;padding:12px;box-shadow:none}h2{font-size:16px}p{font-size:14px;margin:5px 0 9px}#settings{margin-bottom:calc(65px + env(safe-area-inset-bottom))}}
 @media print{:host{display:none}}
 </style><section role="region" aria-labelledby="question" hidden><h2 id="question">Allow analytics cookies?</h2>
 <p>Google Analytics counts visits, planning actions and booking clicks. All guides work either way. <a href="/privacy#analytics">Privacy details</a></p>
 <div><button id="no">Decline</button><button id="yes">Allow</button></div></section>
 <button id="settings">Cookie settings</button>`;
 const lang=document.documentElement.lang;
 if(lang==='pt'||lang==='es'){
  const pt=lang==='pt';
  root.querySelector('#question').textContent=pt?'Permitir cookies de análise?':'¿Permitir cookies de análisis?';
  root.querySelector('p').innerHTML=(pt?'O Google Analytics registra visitas, ações de planejamento e cliques em reservas. Os guias funcionam mesmo se você recusar.':'Google Analytics registra visitas, acciones de planificación y clics en reservas. Las guías funcionan aunque rechaces las cookies.')+' <a href="/privacy#analytics">'+(pt?'Privacidade':'Privacidad')+' (EN)</a>';
  root.querySelector('#no').textContent=pt?'Recusar':'Rechazar';
  root.querySelector('#yes').textContent='Permitir';
  root.querySelector('#settings').textContent=pt?'Preferências de cookies':'Ajustes de cookies';
 }
 document.body.append(host);
 const box=root.querySelector('section'),settings=root.querySelector('#settings');
 function display(open){
 const main=document.querySelector('main');
 if(open&&main&&matchMedia('(max-width:810px)').matches){main.before(host)}
 else if(host!==document.body.lastElementChild)document.body.append(host);
 box.hidden=!open;settings.hidden=open
}
 settings.onclick=()=>{display(true);if(matchMedia("(max-width:810px)").matches)host.scrollIntoView({block:"nearest"});root.querySelector('#no').focus({preventScroll:true})};
 root.addEventListener('keydown',e=>{if(e.key==='Escape'){display(false);settings.focus()}});
 for(const value of ['no','yes'])root.getElementById(value).onclick=()=>{
  try{localStorage.setItem(key,JSON.stringify({value,until:Date.now()+duration}));read()}catch{}
  choice=value;display(false);
  if(value==='yes')start();else{clear();if(active)location.reload()}
 };
 window.tcSyncConsent=()=>{
  choice=read();
  if(choice==='yes')start();else{clear();if(active){location.reload();return}}
  display(!choice&&location.pathname!=='/privacy');
 };
 sync();
}
function sync(){window.tcSyncConsent?.()}
window.addEventListener('storage',e=>{if(!e.key||e.key===key)sync()});
window.addEventListener('pageshow',e=>{if(e.persisted)sync()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
