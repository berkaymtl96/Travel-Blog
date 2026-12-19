// Usage after building the neighbourhood guides: node seo.cjs ./site
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || '.');
const origin = 'https://twoconts.com';
const file = name => path.join(root, name);
const read = name => fs.readFileSync(file(name), 'utf8');
const write = (name, body) => fs.writeFileSync(file(name), body, 'utf8');
const decode = s => s.replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&');
const plain = s => decode(s.replace(/<[^>]+>/g, ' ').replace(/\s+/g,' ').trim());
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pages = fs.readdirSync(root).filter(n => /^[a-z0-9-]+\.html$/.test(n) && !/^(?:404|500|berkay|articles|article-istanbul|destinations|template|preview|admin|test|draft|plan-template)\./.test(n)).sort();
const urls = [];
const home = read('index.html');
const hero = home.match(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]+)"/i);
const fallback = 'https://images.unsplash.com/photo-1766826236680-dc2f5529bac5?fit=crop&w=1200&h=630&q=85';
const heroUrl = hero ? new URL(decode(hero[1]),origin).href : fallback;
const heroAlt = hero ? plain(hero[2]) : 'Maiden’s Tower on the Bosphorus';
for (const name of pages) {
  const html = read(name);
  const isHome = name === 'index.html';
  const url = origin + '/' + (isHome ? '' : name.slice(0,-5));
  const split = html.search(/<\/head>/i);
  if (split < 0) throw Error('Missing head in '+name);
  let head = html.slice(0,split).replace(/<!-- tc-seo -->[\s\S]*?<!-- end-tc-seo -->\s*/g,'').trimEnd();
  const body = html.slice(split);
  const title = plain(head.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
  if (!title) throw Error('Missing title in '+name);
  const existing = head.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1];
  const description = existing ? decode(existing) : name === 'plan.html'
    ? 'Choose an Istanbul neighbourhood, build a two to four stop walk and plan a ferry day or a getaway to the Turkish coast with TwoConts.'
    : plain(body.match(/<p>([\s\S]*?)<\/p>/i)?.[1] || title).slice(0,160);
  head = head.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>|<meta\b[^>]*(?:property|name)=["'](?:og:|twitter:)[^>]*>/gi,'');
  const candidates=[...body.matchAll(/<img[^>]*src="(\/?assets\/img\/[^"]+)"[^>]*alt="([^"]+)"/gi)];
  const chosen=require('./local-routes.json')[name.slice(5,-5)]?.photo;
  const localPhoto=candidates.find(m=>chosen&&m[1].includes('/'+chosen+'.'))||candidates[0];
  const imageURL=localPhoto?new URL(localPhoto[1],origin).href:heroUrl;
  const imageCaption=localPhoto?plain(localPhoto[2]):heroAlt;
  const website = {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'TwoConts',inLanguage:'en-GB'};
  const page = {'@type':name.startsWith('area-') || name === 'plan.html' ? 'CollectionPage':'WebPage','@id':url+'#page',url,name:title,description,inLanguage:'en-GB',isPartOf:{'@id':website['@id']}};
  if (name.startsWith('area-')) {
    page.about = {'@type':'Place',name:plain(body.match(/<h1[^>]*>(.*?)<\/h1>/i)?.[1] || title),containedInPlace:{'@type':'City',name:'Istanbul'}};
    const items = [...body.matchAll(/<article\b[^>]*>[\s\S]*?<h3[^>]*>(.*?)<\/h3>[\s\S]*?href="(\/places\/[^"]+)"/gi)];
    if(items.length) page.mainEntity = {'@type':'ItemList',itemListElement:items.map((m,i)=>({'@type':'ListItem',position:i+1,name:plain(m[1]),url:origin+m[2]}))};
  }
  const schema = JSON.stringify({'@context':'https://schema.org','@graph':[website,page]}).replaceAll('<','\\u003c');
  const tags = ['<!-- tc-seo -->','<link rel="canonical" href="'+url+'">'];
  if(!existing) tags.push('<meta name="description" content="'+esc(description)+'">');
  for(const [key,value] of Object.entries({'og:type':'website','og:site_name':'TwoConts','og:url':url,'og:title':title,'og:description':description,'og:image':imageURL,'og:image:alt':imageCaption,'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':imageURL,'twitter:image:alt':imageCaption})) {
    tags.push('<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+esc(value)+'">');
  }
  tags.push('<script type="application/ld+json">'+schema+'</script>','<!-- end-tc-seo -->');
  write(name,head.trimEnd()+'\n'+tags.join('\n')+'\n'+body);
  urls.push(url);
}
require('./build-places.cjs').forEach(path=>urls.push(origin+'/'+path.slice(0,-5)));
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.sort().map(u=>'  <url><loc>'+esc(u)+'</loc>'+(['/','/about','/area-sultanahmet','/places/hagia-sophia'].includes(u.slice(origin.length))?'<lastmod>2026-12-19</lastmod>':'')+'</url>').join('\n')+'\n</urlset>\n');
write('robots.txt','User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: '+origin+'/sitemap.xml\n');
console.log('Prepared metadata and sitemap for',urls.length,'pages.');
