// Run from the site root with node tools/sitemap.cjs. No HTML is rewritten.
const fs = require('node:fs');
const path = require('node:path');
function sitemap(root) {
  const file = path.join(root,'sitemap.xml');
  const previous = fs.existsSync(file) ? fs.readFileSync(file,'utf8') : '';
  const dates = new Map(Array.from(previous.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d\d-\d\d)<\/lastmod>/g), m=>[m[1],m[2]]));
  const redirects = new Set((fs.existsSync(path.join(root,'_redirects')) ? fs.readFileSync(path.join(root,'_redirects'),'utf8') : '').split(/\r?\n/).filter(l=>/\s30[1278]\s*$/.test(l)).map(l=>l.trim().split(/\s+/)[0]));
  const urls = new Set();
  const attr = (tag,name) => tag.match(new RegExp('\\b'+name+'\\s*=\\s*["\\x27]([^"\\x27]*)["\\x27]','i'))?.[1];
  for(const dir of ['','places','pt','es','pt/places','es/places']){
    const folder=path.join(root,dir);
    if(!fs.existsSync(folder))continue;
    for(const name of fs.readdirSync(folder)){
      if(!/^[a-z0-9-]+\.html$/.test(name)||/^(404|500|template|preview|admin|test|draft|plan-template)\./.test(name))continue;
      const route='/'+(dir?dir+'/':'')+(name==='index.html'?'':name.slice(0,-5));
      if(redirects.has(route))continue;
      const html=fs.readFileSync(path.join(folder,name),'utf8').split(/<\/head>|<body\b/i)[0];
      if((html.match(/<meta\b[^>]*>/gi)||[]).some(t=>/^(robots|googlebot)$/i.test(attr(t,'name'))&&/\b(noindex|none)\b/i.test(attr(t,'content'))))continue;
      const canon=(html.match(/<link\b[^>]*>/gi)||[]).filter(t=>attr(t,'rel')==='canonical');
      const url='https://twoconts.com'+route;
      if(canon.length===1&&attr(canon[0],'href')===url)urls.add(url);
    }
  }
  if(!urls.size)throw Error('No canonical pages found');
  const rows=[...urls].sort().map(u=>'  <url><loc>'+u+'</loc>'+(dates.has(u)?'<lastmod>'+dates.get(u)+'</lastmod>':'')+'</url>');
  fs.writeFileSync(file,'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+rows.join('\n')+'\n</urlset>\n');
  return urls.size;
}
if(require.main===module)console.log('Sitemap pages',sitemap(path.resolve(process.argv[2]||'.')));
module.exports=sitemap;
