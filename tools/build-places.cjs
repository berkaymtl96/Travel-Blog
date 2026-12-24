const {renderVisit,renderPhotoCredit}=require('./place-visit-layout.cjs');
const plans=require('./place-visit-plans.json');
function build(d,arrival,facts){
const labels={},cats=Object.fromEntries(d.categories.map(x=>[x.id,x.label])),all=d.places;
for(const s of Object.values(d.sides))for(const a of s.areas)labels[a.id]=a.label;
for(const p of all)if(p.areaLabel)labels[p.area]=p.areaLabel;
const e=v=>String(v||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),path=p=>'/places/'+p.id,link=(url,title)=>`<a href="${e(url)}">${e(title)} →</a>`;
return all.map(p=>{
const area=p.id==='galata-tower'?'galata':p.area,where=labels[area],cat=cats[p.category],fact=facts[p.id],side=p.side==='asia'?'Asia':'Europe';
if(!where||!cat||!arrival[area])throw Error(p.id);
const c=p.photoCredit,photo=p.image&&c?.license&&!p.imageCaption&&(!p.affiliateLabel||p.context||p.id==='dolmabahce-palace'),image=photo?(p.image.startsWith('http')?p.image:'/'+p.image.replace(/^\/+/,'')):'';
const src=p.source||p.sourceUrl,booked=p.affiliateUrl&&!['galata-tower','dolmabahce-palace'].includes(p.id);
const map=p.mapUrl||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((p.id==='karakoy-after-rain'?'Tophane':p.name)+', '+where+', Istanbul');
const nearby=all.filter(x=>x.area===area&&x.id!==p.id&&!x.affiliateUrl).slice(0,3);
const url='https://twoconts.com'+path(p),title=p.name+' · '+where+' | TwoConts';
const plan=plans[p.id];
const first=plan?.focus.split(/(?<=[.!?])\s+/)[0], second=plan?.practical.split(/(?<=[.!?])\s+/)[0];
const desc=p.description.length<80&&plan?([first,second].filter(Boolean).map(f=>p.description+' '+f).find(v=>v.length<=170&&v.length>=80)||p.description):p.description;
const schema={'@context':'https://schema.org','@type':'WebPage',name:title,url,description:desc,inLanguage:'en-GB',breadcrumb:{'@type':'BreadcrumbList',itemListElement:[['Istanbul','/'],[where,'/area-'+area],[p.name,path(p)]].map(([name,s],i)=>({'@type':'ListItem',position:i+1,name,item:'https://twoconts.com'+s}))}};
if(plan?.updatedOn)schema.dateModified=plan.updatedOn;
if(p.id==='hagia-sophia'){
 schema.mainEntity={'@type':'Mosque',name:'Hagia Sophia',alternateName:'Ayasofya',url};
 if(!schema.dateModified)schema.dateModified='2026-12-19';
}
return {path:'places/'+p.id+'.html',content:`<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${url}">
<meta property="og:url" content="${url}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}">
${photo?`<meta property="og:image" content="${e(new URL(image,'https://twoconts.com').href)}"><meta property="og:image:alt" content="${e(p.imageAlt||p.name)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${e(new URL(image,'https://twoconts.com').href)}">`:``}
<link rel="icon" href="/assets/img/twoconts-favicon.svg"><link rel="stylesheet" href="/visitor.css"><link rel="stylesheet" href="/place.css?v=visit-plans1"><script defer src="/place.js?v=trip3"></script>
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>
<body data-place="${p.id}"><nav><a class="brand" href="/">Two<span>Conts</span></a>${link('/area-'+area,where)}</nav>
<header><div class="wrap ${photo?'visual':''}"><div><small>${side} · ${e(where)} · ${booked?'Experience':e(cat)}</small><h1>${e(p.name)}</h1><p>${e(p.description)}</p>
<div class="controls"><button id="save">♡ Save</button><button id="share">Share</button></div><a id="plan-day" href="/trip#days=1&amp;must=${p.id}" style="display:inline-block;padding:12px 0;font-weight:700;text-underline-offset:4px">Plan a day here →</a><div role="status" id="notice"></div></div>
${photo?`<figure><img src="${e(image)}" alt="${e(p.imageAlt||p.name)}">${renderPhotoCredit(p,'en',p.context||'')}</figure>`:''}</div></header>
<main><section class="grid"><article><small>Before you go</small><h2>${booked?'Booking details':'Plan your visit'}</h2>
${fact?`<p>${e(fact.text)}</p>`:''}<p>${e(p.tip)}</p>
${p.verifiedOn&&src?`<p class="date">Listing checked ${e(p.verifiedOn)}</p>`:''}
<div class="links">${fact?link(fact.url,'Read the source'):''}${src&&src!==fact?.url&&/^https?:/.test(src)&&!src.includes('commons.wikimedia')?link(src,'Visitor information'):''}${booked?link('/booking','Booking checks'):''}</div></article>
<article class="box"><small>Getting around</small><h2>${e(where)}</h2><p>${e(arrival[area])}</p>
${booked?'<p>Use the meeting point on your booking confirmation. The area shown here is a general guide.</p>':''}
<div class="links">${booked?'':link(map,'Open Google Maps')}${link('/transit','Istanbulkart')}${link('/transport-map','Transport map')}</div></article></section>
${renderVisit(p,plan,all)}
${p.id==='hagia-sophia'?`<section style="max-width:68ch"><h2>Is the upper gallery worth it?</h2><p>Go up if you want to see the mosaics and look down into the prayer hall. If you only want the classic view of the dome and minarets, walk across the square towards the <a href="/places/blue-mosque">Blue Mosque</a> and turn around. You can get that view without buying a ticket.</p><h2>Which ticket should you look for?</h2><p>Look for the words <strong>Ayasofya</strong> and <strong>gallery</strong>. The Hagia Sophia History and Experience Museum is a separate attraction. Before buying a bundle, check that it includes the gallery itself. Confirm the day’s price, last admission and any access changes at the ticket office.</p><p><a href="https://www.muze.gov.tr/muze-detay?DistId=MRK&amp;SectionId=YSM01">Check the separate museum listing →</a></p><h2>A first morning in Sultanahmet</h2><p>Start outside the Blue Mosque, cross the gardens to Hagia Sophia and decide whether to join the gallery queue. If you have time for one more stop, choose the <a href="/places/basilica-cistern">Basilica Cistern</a> for a short underground visit. Keep <a href="/places/topkapi-palace">Topkapı Palace</a> for a longer stretch of the day.</p><p class="date">Visitor route sourced from the Turkish Ministry of Culture and Tourism. Its announcement describes the 2024 arrangements. Follow posted instructions during restoration.</p></section>`:''}
${p.affiliateUrl?`<p class="note"><strong>Ad · Affiliate link</strong> · TwoConts may earn a commission if you book, at no extra cost to you.<br><a rel="sponsored noopener noreferrer" href="${e(p.affiliateUrl+'&cmp=tc_place_'+(p.affiliateUrl.match(/-t(\d+)/)?.[1]||p.id))}">${e(p.affiliateLabel||'View on GetYourGuide')} ↗</a></p>`:''}
<section><small>Explore further</small><h2>More in ${e(where)}</h2><div class="links">${nearby.map(x=>link(path(x),x.name)).join('')}${link('/area-'+area,'Area guide')}</div></section>
</main>
<footer>${link('/#discover','All places')}${link('/itineraries','Itineraries')}${link('/contact','Corrections')}</footer></body></html>
`};
})}
const fs=require('fs'),path=require('path');
global.window={};
for(const name of ['assets/js/twoconts-data','experiences','extras','catalogue']){const k=require.resolve('../'+name+'.js');delete require.cache[k];require(k)}
const d=window.TwoContsData;
const list=build({...d,places:d.places.concat(window.extraPlaces)},require('./arrival.json'),require('./highlights.json'));
fs.mkdirSync(path.join(__dirname,'../places'),{recursive:true});
for(const p of list)fs.writeFileSync(path.join(__dirname,'..',p.path),p.content);
module.exports=list.map(p=>p.path);
