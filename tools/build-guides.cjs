const routes=require('./local-routes.json');
function neighbourhood(id){
 const data=require('./neighbourhoods.json'),a=data[id];
 if(!a)return {intro:'',more:''};
 const [alt,author,url,licence,code]=a.photo||[];
 const image=alt?'<img style="display:block;width:100%;height:auto;max-height:400px;object-fit:cover;border-radius:16px" src="assets/img/guide/'+id+'.webp" alt="'+alt+'">':'';
 const credit=alt?'<details class="photo-credits" style="margin:18px 0;overflow-wrap:anywhere"><summary style="cursor:pointer;padding:12px 0">Neighbourhood photo credit</summary><a href="https://commons.wikimedia.org/wiki/File:'+url+'">'+alt+' · '+author+' / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/'+code+'/">'+licence+'</a> · Resized, converted to WebP and cropped for display under the same licence.</details>':'';
 return {intro:'<p style="max-width:65ch">'+a.intro+'</p>'+image,more:'<h2>Explore other neighbourhoods</h2><p>'+a.links.map(k=>'<a style="display:inline-block;padding:12px 18px 12px 0" href="/area-'+k+'">'+e(data[k].label)+' →</a>').join(' ')+'</p>'+credit}
}
const fs=require('fs');global.window={};require('../assets/js/twoconts-data.js');require('../experiences.js');require('../extras.js');require('../catalogue.js');
let d=window.TwoContsData,spots=d.places.concat(window.extraPlaces),pages={},links='',e=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
if(new Set(spots.map(p=>p.id)).size!==spots.length)throw Error('duplicate');
function imageFor(p){
if(['kuzguncuk-antiques','kuzguncuk-bostan-walk','fener-balat-walking-tour'].includes(p.id))return '';
if(p.image?.endsWith('/red-school.png'))return '<div style="overflow:hidden"><img loading="lazy" decoding="async" style="transform:scale(1.22);object-fit:cover;object-position:center 55%;width:100%;aspect-ratio:1.4" src="'+e(p.image)+'" alt="Fener’s red-brick school and dome"></div>';
const c=p.photoCredit;
if(!p.image||p.imageCaption||(p.affiliateLabel&&!p.context&&p.id!=="dolmabahce-palace")||!c?.license)return '';
return '<img loading="lazy" decoding="async" src="'+e(p.image)+'" alt="'+e(p.imageAlt||p.name)+'">';
}
function credit(p){
if(!imageFor(p))return '';
const c=p.photoCredit;
return '<p><strong>'+e(p.name)+'</strong><br>'+(p.context?'<b>'+e(p.context)+'</b><br>':'')+'<a href="'+e(c.url)+'">'+e(c.label)+'</a> · '+(c.licenseUrl?'<a href="'+e(c.licenseUrl)+'">'+e(c.license)+'</a>':e(c.license))+' · '+e(c.changes||'Cropped for display')+'</p>';
}
for(const [side,v] of Object.entries(d.sides)){
links+='<div class="shore"><h3>'+v.label+'</h3>';
const areas=new Map(v.areas.map(a=>[a.id,a.label]));for(let p of window.extraPlaces)if(p.side===side)areas.set(p.area,p.areaLabel);
for(let [id,label] of [...areas].sort((a,b)=>a[1].localeCompare(b[1],"tr"))){
const list=spots.filter(p=>p.area===id||p.id==='galata-tower'&&id==='galata'),url='index.html?side='+side+'&amp;area='+id+'#discover';
if(!/^[a-z0-9-]+$/.test(id))throw Error('Use an ASCII area slug');if(!list.length)throw Error(id);
links+='<a href="/area-'+id+'">'+e(label)+'</a>';
list.sort((a,b)=>a.name.localeCompare(b.name,'tr'));
const names=list.filter(p=>!p.affiliateUrl&&p.name.length<40).map(p=>p.name);
const examples=names.slice(0,2).join(' and ');
const route=routes[id]||{};
const desc=route.description||'Explore '+label+' on Istanbul’s '+v.label+'. '+(examples?'See '+examples+', with directions and visitor tips.':'Browse local places, maps and tips for getting around.');
pages['area-'+id+'.html']='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e(route.title||label+', Istanbul | Things to Do & Map')+' | TwoConts</title><meta name="description" content="'+e(desc)+'"><link rel="stylesheet" href="guide.css'+(route.before?.includes('neighbourhood-visit')?'?v=neighbourhood6':'')+'"><script defer src="/analytics.js"></script><script src="photo-fallback.js"></script></head><body><nav><a class="brand" href="index.html">Two<span>Conts</span></a><a href="plan.html">All areas</a></nav><section class="reading"><a href="plan.html#directory">← All neighbourhoods</a><p><small>ISTANBUL / '+v.label.toUpperCase()+'</small></p><h1>'+e(label)+'</h1>'+neighbourhood(id).intro+'<p><a class="btn" href="'+url+'">Map, filters and saves →</a>'+(route.link||'')+'</p>'+(route.before||'')+(route.before?.includes('neighbourhood-visit')?'<h2 class="visit-list-title">Places to explore</h2>':'')+'<div class="grid">'+list.map(p=>'<article class="spot">'+imageFor(p)+'<div class="detail"><small>'+e(d.categories.find(c=>c.id===p.category).label)+'</small><h3>'+e(p.name)+'</h3><p>'+e(p.description)+'</p><a href="/places/'+e(p.id)+'">View place →</a></div></article>').join('')+'</div>'+(route.after||'')+neighbourhood(id).more+'<a href="transit.html">Getting around Istanbul →</a>'+(list.some(imageFor)?'<details class="photo-credits" style="overflow-wrap:anywhere;margin:24px 0;font-size:14px"><summary style="cursor:pointer;padding:12px 0">Photo credits</summary>'+list.map(credit).join('')+'</details>':'')+'</section></body></html>';
}links+='</div>';}
pages['plan.html']=fs.readFileSync('tools/plan-template.html','utf8').replace('<div id="directory"></div>','<div id="directory">'+links+'</div>');
for(const [file,html] of Object.entries(pages))fs.writeFileSync(file,html);console.log(spots.length,spots.filter(p=>p.affiliateUrl).length,Object.keys(pages).length-1);
