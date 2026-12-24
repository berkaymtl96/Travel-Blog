// Shared renderers for the manually edited place guides and future generated pages.
const escape=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const labels={
 en:{heading:'Make the most of your visit',time:'Suggested time',focus:'What to do',practical:'Good to know',pair:'Combine with',credit:'Photo',en:'English guide'},
 pt:{heading:'Aproveite melhor a visita',time:'Tempo sugerido',focus:'O que fazer',practical:'Dica prática',pair:'Combine com',credit:'Foto',en:'Guia em inglês'},
 es:{heading:'Aprovecha mejor la visita',time:'Tiempo sugerido',focus:'Qué hacer',practical:'Consejo práctico',pair:'Combínalo con',credit:'Foto',en:'Guía en inglés'}
};
function renderVisit(p,plan,all,language='en',translatedIds=[]){
 if(!plan)return '';
 const l=labels[language], d=language==='en'?plan:plan[language]; if(!d)return '';
 const pairs=(plan.pair||[]).map(id=>all.find(x=>x.id===id)).filter(Boolean);
 const related=pairs.map(x=>{
  const translated=language!=='en'&&translatedIds.includes(x.id);
  const url=(translated?'/'+language:'')+'/places/'+x.id;
  return '<a href="'+escape(url)+'"'+(language!=='en'&&!translated?' lang="en"':'')+'>'+escape(x.name)+(language!=='en'&&!translated?' · EN':'')+' →</a>';
 }).join('');
 return '<section class="place-visit-plan" aria-labelledby="visit-plan-title"><h2 id="visit-plan-title">'+escape(l.heading)+'</h2><p class="place-visit-duration"><strong>'+escape(l.time)+':</strong> '+escape(d.duration)+'</p><div class="place-visit-grid"><div><h3>'+escape(l.focus)+'</h3><p>'+escape(d.focus)+'</p></div><div><h3>'+escape(l.practical)+'</h3><p>'+escape(d.practical)+'</p></div></div>'+(related?'<div class="place-visit-pair"><h3>'+escape(l.pair)+'</h3><div class="links">'+related+'</div></div>':'')+'</section>';
}
function renderPhotoCredit(p,language='en',context=''){
 const c=p.photoCredit;if(!c?.label||!c?.license)return '';
 const link=(u,t)=>u?'<a href="'+escape(u)+'">'+escape(t)+'</a>':escape(t);
 return '<figcaption class="place-photo-credit">'+(context?'<span class="place-photo-context">'+escape(context)+'</span>':'')+'<span>'+escape(labels[language].credit)+': '+link(c.url,c.label)+' · '+link(c.licenseUrl,c.license)+(c.changes?' · '+escape(c.changes):'')+'</span></figcaption>';
}
module.exports={renderVisit,renderPhotoCredit,escape};
