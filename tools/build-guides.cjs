const tips=require('./berkay-tips.json');
const tipFor=id=>tips[id]?'<div class="berkay"><b>Berkay’s tip</b><p>'+e(tips[id])+'</p><a href="/berkay">More of my Istanbul →</a></div>':'';
const fs=require('fs');global.window={};require('../assets/js/twoconts-data.js');require('../experiences.js');require('../extras.js');require('../catalogue.js');
let d=window.TwoContsData,spots=d.places.concat(window.extraPlaces),pages={},links='',e=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
if(new Set(spots.map(p=>p.id)).size!==spots.length)throw Error('duplicate');
function imageFor(p){
const c=p.photoCredit;
if(!p.image||p.imageCaption||p.affiliateLabel||!c?.license)return '';
return '<img loading="lazy" decoding="async" src="'+e(p.image)+'" alt="'+e(p.imageAlt||p.name)+'">';
}
function credit(p){
if(!imageFor(p))return '';
const c=p.photoCredit;
return '<span class="photo"><a href="'+e(c.url)+'">'+e(c.label)+'</a> · '+(c.licenseUrl?'<a href="'+e(c.licenseUrl)+'">'+e(c.license)+'</a>':e(c.license))+' · '+e(c.changes||'Cropped for display')+'</span>';
}
for(const [side,v] of Object.entries(d.sides)){
links+='<h3>'+v.label+'</h3>';
const areas=new Map(v.areas.map(a=>[a.id,a.label]));for(let p of window.extraPlaces)if(p.side===side)areas.set(p.area,p.areaLabel);
for(let [id,label] of areas){
const list=spots.filter(p=>p.area===id||p.id==='galata-tower'&&id==='galata'),url='index.html?side='+side+'&amp;area='+id+'#discover';
if(!/^[a-z0-9-]+$/.test(id))throw Error('Use an ASCII area slug');if(!list.length)throw Error(id);
links+='<a href="area-'+id+'.html">'+e(label)+'</a> · ';
const desc=d.editorial.intros[id]||'Plan a visit to '+label+' around '+list[0].name+'.';
pages['area-'+id+'.html']='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e(label)+' guide · Istanbul | TwoConts</title><meta name="description" content="'+e(desc)+'"><link rel="stylesheet" href="guide.css"><script src="photo-fallback.js"></script></head><body><nav><a class="brand" href="index.html">Two<span>Conts</span></a><a href="plan.html">All areas</a></nav><section class="reading"><a href="plan.html#directory">← All neighbourhoods</a><p><small>ISTANBUL / '+v.label.toUpperCase()+'</small></p><h1>'+e(label)+'</h1><p>'+e(desc)+'</p>'+tipFor(id)+'<p><a class="btn" href="'+url+'">Map, filters and saves →</a></p><div class="grid">'+list.map(p=>'<article class="spot">'+imageFor(p)+'<div class="detail"><small>'+e(d.categories.find(c=>c.id===p.category).label)+'</small><h3>'+e(p.name)+'</h3><p>'+e(p.description)+'</p><p><b>Tip</b> · '+e(p.tip)+'</p><a href="index.html?q='+encodeURIComponent(p.name)+'#discover">View place →</a>'+credit(p)+'</div></article>').join('')+'</div><a href="transit.html">Getting around Istanbul →</a></section></body></html>';
}}
pages['plan.html']=fs.readFileSync('tools/plan-template.html','utf8').replace('<div id="directory"></div>','<div id="directory">'+links+'</div>');
for(const [file,html] of Object.entries(pages))fs.writeFileSync(file,html);console.log(spots.length,spots.filter(p=>p.affiliateUrl).length,Object.keys(pages).length-1);
