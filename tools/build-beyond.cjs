const fs=require('fs'),rows=require('./beyond.json'),esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
let jumps='',cards='',tags=new Set(['All']);
for(const [i,row] of rows.entries()){
 const {id,name,region,heading,styles,time,story,tip,stops,source,url,image,imageAlt,photoCredit:c}=row;
 styles.forEach(x=>tags.add(x));
 jumps+='<a href="#'+id+'">'+esc(name)+'</a>';
 const links=stops.map(([label,query])=>'<a href="https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(query)+'">'+esc(label)+' ↗</a>').join('');
 cards+='<article id="'+id+'" data-tags="'+styles.join('|')+'"><figure><img '+(i?'loading="lazy"':'fetchpriority="high"')+' decoding="async" src="/'+image+'" alt="'+esc(imageAlt)+'"></figure><div class="copy"><small>0'+(i+1)+' &nbsp; / &nbsp; '+esc(region)+'</small><h2>'+esc(name)+'</h2><h3>'+esc(heading)+'</h3><p>'+esc(story)+'</p><div class="tip"><strong>'+esc(time)+'</strong><br>'+esc(tip)+'</div><div class="links" aria-label="Open in Google Maps">'+links+'</div><details><summary>Travel information &amp; photo credit</summary><a href="'+esc(url)+'">'+esc(source)+' ↗</a>'+(id==='pamukkale'?'<br><a href="https://whc.unesco.org/en/list/485">UNESCO · Hierapolis-Pamukkale ↗</a>':'')+'<br>Photo by <a href="'+esc(c.url)+'">'+esc(c.label)+'</a> · <a href="'+esc(c.licenseUrl)+'">'+esc(c.license)+'</a><br>'+esc(c.changes)+'</details></div></article>\n';
}
let filters=[...tags].map(t=>'<button type="button">'+esc(t)+'</button>').join('');
fs.writeFileSync('beyond.html',fs.readFileSync(__dirname+'/beyond.tpl','utf8').replace('JUMPS',jumps).replace('FILTERS',filters).replace('CARDS',cards));
