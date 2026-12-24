(()=>{
'use strict';
if(location.hostname!=='twoconts.com'||window.tcMeasurement)return;
window.tcMeasurement=true;
const id='G-ZR118HGHLY',key='tc-analytics-v1',duration=180*86400000;
const placementPath=location.pathname.replace(/^\/(pt|es)(?=\/|$)/,'')||'/';
const socialGuide=location.hash==='#instagram'?({'/airports':'airports','/museum-pass':'pass','/transit':'transit','/travel-tools':'budget','/booking':'booking','/istanbul-europe-or-asia':'shores','/area-galata':'galata','/karakoy-lunch':'karakoy_lunch','/area-uskudar':'uskudar_walk','/area-balat':'balat_walk','/area-suleymaniye':'suleymaniye_walk','/area-kadikoy':'kadikoy_walk','/area-moda':'moda_walk','/area-kuzguncuk':'kuzguncuk_walk','/area-bebek':'bebek_walk','/itineraries':'firstday'}[location.pathname]||''):'';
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
 tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:duration/1000,cookie_update:false,page_location:location.origin+location.pathname,page_referrer:ref,send_page_view:false});
 tag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:ref,send_to:id});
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
}
window.tcAction=(name,value)=>{
 if(!active||choice!=='yes'||read()!=='yes'||window['ga-disable-'+id])return;
 const choices={side_select:['asia','europe'],save_place:['planner','directory','place','trip'],trip_build:['planner'],trip_share:['planner'],pass_result:['uncertain','pass','separate','equal'],guide_open:['pass_itinerary']};
 if(!Object.hasOwn(choices,name)||!choices[name].includes(value))return;
 function emit(){window.dataLayer.push(arguments)}
 emit('event',name,{send_to:id,action_category:value,page_location:location.origin+location.pathname});
};
document.addEventListener('click',event=>{
 const side=event.target.closest?.('button[data-shore],button[data-side]');
 if(side&&side.getAttribute('aria-expanded')!=='true'&&side.getAttribute('aria-pressed')!=='true')window.tcAction('side_select',side.dataset.shore||side.dataset.side);
 if(event.target.closest?.('#passNext a'))window.tcAction('guide_open','pass_itinerary');
 if(!active||choice!=='yes'||read()!=='yes'||window['ga-disable-'+id])return;
 const a=event.target.closest?.('a[rel~="sponsored"]');
 if(!a)return;
 const url=new URL(a.href);
 if(url.hostname!=='www.getyourguide.com'||url.searchParams.get('partner_id')!=='GTFXDFQ')return;
 const tour=url.pathname.match(/-t(\d+)/)?.[1];
 if(!tour)return;
 function send(){window.dataLayer.push(arguments)}
 send('event','affiliate_click',{send_to:id,provider:'getyourguide',tour_id:tour,placement:placementPath.startsWith('/places/')?'place':({'/karakoy-lunch':'karakoy_lunch','/trip':'trip_planner','/itineraries':'itinerary','/food':'food_guide','/explore':'directory','/':'planner'}[placementPath]||'guide'),source_post:post?'instagram_'+(post==='karakoy'?'lunch':post):'untagged',campaign_label:url.searchParams.get('cmp')||'unlabelled',page_location:location.origin+location.pathname});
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
