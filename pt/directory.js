(()=>{
let shown=12,compact=false;
try{compact=localStorage.getItem("tc-compact")==="yes"}catch{}
const $=id=>document.getElementById(id), d=window.TwoContsData, spots=d.places.concat(window.extraPlaces), labels={}, sides={}, categories=Object.fromEntries(d.categories.map(x=>[x.id,x.label])),key='twoconts-saved-places-v1';
for(const [side,v] of Object.entries(d.sides))for(const a of v.areas){labels[a.id]=a.label;sides[a.id]=side}
for(const p of window.extraPlaces){labels[p.area]=p.areaLabel;sides[p.area]=p.side}
const centres={kanlica:[41.1008,29.0647],arnavutkoy:[41.0674,29.0435],suleymaniye:[41.0162,28.9638],bebek:[41.076,29.044],karakoy:[41.024,28.976],galata:[41.026,28.974],besiktas:[41.043,29.006],sariyer:[41.167,29.057],eyupsultan:[41.048,28.934],beyoglu:[41.033,28.977],sirkeci:[41.015,28.976],ortakoy:[41.048,29.027],balat:[41.032,28.948],sultanahmet:[41.006,28.977],sisli:[41.06,28.987],zeyrek:[41.02,28.957],beyazit:[41.01,28.965],laleli:[41.01,28.955],moda:[40.981,29.025],kadikoy:[40.99,29.026],uskudar:[41.026,29.016],kuzguncuk:[41.037,29.03],beylerbeyi:[41.045,29.046],kandilli:[41.075,29.058],beykoz:[41.132,29.09],camlica:[41.027,29.068],atasehir:[40.99,29.123],sultanbeyli:[40.96,29.269],cukurcuma:[41.03,28.98],eminonu:[41.017,28.971],cengelkoy:[41.051,29.052],goztepe:[40.973,29.067]};
const param=new URLSearchParams(location.search),norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i'), esc=t=>String(t||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
const shore=!location.search&&/^#(asia|europe)$/.test(location.hash)?location.hash.slice(1):'';
if(shore)param.set('side',shore);
let side=['europe','asia'].includes(param.get('side'))?param.get('side'):'all',area=Object.hasOwn(labels,param.get('area'))?param.get('area'):'all',cat=Object.hasOwn(categories,param.get('category'))?param.get('category'):'all',only=false,showMap=false,map,markers,visible=[];
if(area!='all')side=sides[area];else if(!location.search&&!location.hash)side='europe';
$('query').value=param.get('q')||'';
const highlights=['blue-mosque','hagia-sophia','topkapi-palace','suleymaniye-mosque','galata-tower','fener-red-school-walk','ortakoy-mosque','basilica-cistern','maidens-tower','moda-seaside-walk','kuzguncuk-tea-streets','moda-pier-library','recaizade-street','muze-gazhane'];
const priority=p=>{const rank=highlights.indexOf(p.id);return rank<0?100+Number(!hasPhoto(p)):rank};
const localIds=["blue-mosque","hagia-sophia","basilica-cistern","galata-tower","camondo-stairs","karakoy-gulluoglu","ciya-sofrasi","moda-pier-library","moda-seaside-walk","uskudar-sunset-shore","kuzguncuk-tea-streets","ismet-baba","ortakoy-mosque","maidens-tower","topkapi-palace","galata-bridge","fener-red-school-walk","karakoy-lokantasi","flower-passage","beylerbeyi-port"],localNames={"blue-mosque":"Mesquita Azul","hagia-sophia":"Santa Sofia","basilica-cistern":"Cisterna da Basílica","galata-tower":"Torre de Gálata","camondo-stairs":"Escadaria Camondo","karakoy-gulluoglu":"Karaköy Güllüoğlu","ciya-sofrasi":"Çiya Sofrası","moda-pier-library":"Biblioteca do píer de Moda","moda-seaside-walk":"Orla de Moda","uskudar-sunset-shore":"Pôr do sol em Üsküdar","kuzguncuk-tea-streets":"Ruas de Kuzguncuk","ismet-baba":"İsmet Baba","ortakoy-mosque":"Mesquita de Ortaköy","maidens-tower":"Torre da Donzela","topkapi-palace":"Palácio de Topkapı","galata-bridge":"Ponte de Gálata","fener-red-school-walk":"Escola Vermelha de Fener","karakoy-lokantasi":"Karaköy Lokantası","flower-passage":"Passagem das Flores","beylerbeyi-port":"Porto de Beylerbeyi","karakoy-after-rain":"Karaköy depois da chuva","bankalar-caddesi":"Rua dos Bancos","istanbul-modern":"Museu de Arte Moderna de Istambul","fransiz-gecidi":"Passagem Francesa","yeralti-camii":"Mesquita Subterrânea","kilic-ali-pasa-hamami":"Banho turco de Kılıç Ali Paşa","yildiz-palace":"Palácio de Yıldız","seker-ahmet-pasa":"Salão de chá Şeker Ahmet Paşa","belgrad-forest":"Floresta de Belgrado","duatepe-park":"Parque de Duatepe","pierre-loti-hill":"Colina de Pierre Loti","beylerbeyi-palace":"Palácio de Beylerbeyi","sukunet-library":"Biblioteca Sükûnet","anadolu-hisari":"Ruas de Anadolu Hisarı","zeyrek-cistern":"Cisterna de Zeyrek","ataturk-arboretum":"Arboreto Atatürk","caferaga-medresesi":"Pátio e oficinas de Caferağa","serefiye-cistern":"Cisterna de Teodósio","ural-ataman-museum":"Museu de carros clássicos Ural Ataman","asiyan-museum":"Museu Aşiyan","binbirdirek-cistern":"Cisterna de Filoxeno","great-palace-mosaics":"Museu dos Mosaicos do Grande Palácio","beykoz-glass-museum":"Museu do Vidro e do Cristal de Beykoz","hidiv-pavilion":"Pavilhão do Quediva e bosque de Çubuklu","otagtepe-fatih-grove":"Bosque de Otağtepe Fatih","muze-gazhane":"Museu Gazhane","nezahat-gokyigit-garden":"Jardim Botânico Nezahat Gökyiğit","kucuksu-pavilion":"Pavilhão de Küçüksu","mihrabat-grove":"Bosque de Mihrabat","aydos-castle-museum":"Castelo e museu de Aydos","kuzguncuk-bostan-walk":"Horta comunitária e ruas de Kuzguncuk","anadolu-kavagi-akbaba":"Anadolu Kavağı e Akbaba","dolmabahce-palace":"Palácio de Dolmabahçe","ihlamur-pavilions":"Pavilhões de Ihlamur","emirgan-park":"Parque de Emirgan","eyup-sultan-mosque":"Mesquita de Eyüp Sultan","istiklal-avenue":"Avenida İstiklal","pera-museum":"Museu Pera","gulhane-park":"Parque Gülhane","ortakoy-waterfront":"Orla de Ortaköy","st-stephen-church":"Igreja Búlgara de Santo Estêvão","balat-colourful-houses":"Casas coloridas de Balat","fener-cafe-streets":"Ruas dos cafés de Fener","arasta-bazaar":"Bazar Arasta","serdar-ekrem-street":"Rua Serdar-ı Ekrem","zeyrek-tiled-hammam":"Banho turco de Zeyrek","yeldegirmeni-murals":"Arte urbana de Yeldeğirmeni","recaizade-street":"Rua Recaizade","yeldegirmeni-cafes":"Cafés de Yeldeğirmeni","moda-cafe-streets":"Cafés de Moda","mihrimah-sultan-mosque":"Mesquita de Mihrimah Sultan","uskudar-fish-market":"Mercado de peixes de Üsküdar","kuzguncuk-antiques":"Antiquários de Kuzguncuk","camlica-hill-park":"Parque da colina de Çamlıca","camlica-tower":"Torre de Çamlıca","grand-camlica-mosque":"Grande Mesquita de Çamlıca","babylon-bomontiada":"Babylon · Bomontiada","grand-bazaar-rooftops-tour":"Grande Bazar · Telhados e passagens secretas","sultanahmet-three-landmarks-tour":"Visita à Mesquita Azul, Santa Sofia e Cisterna da Basílica","uskudar-bosphorus-zipline":"Tirolesa com vista para o Bósforo","sultanahmet-sand-coffee-workshop":"Oficina de café turco na areia","fener-balat-walking-tour":"Passeio guiado por Fener e Balat","laleli-private-turkish-bath":"Banho turco privativo e massagem","two-continents-food":"Comida de rua em dois continentes","museum-of-innocence":"Museu da Inocência","spice-bazaar":"Bazar das Especiarias","crr-harbiye":"Sala de concertos Cemal Reşit Rey","besiktas-books":"Livraria no píer de Beşiktaş","yildiz-park":"Parque Yıldız","baris-manco":"Casa de Barış Manço","istanbul-toy-museum":"Museu do Brinquedo de Istambul","kandilli-pier":"Píer de Kandilli","adile-sultan-palace":"Palácio Adile Sultan","laleli-mosque":"Mesquita de Laleli","mustafa-iii-tomb":"Túmulo de Mustafa III","cengelkoy-pier":"Píer de Çengelköy","sahaflar-carsisi":"Mercado de livros Sahaflar","beyazit-mosque":"Mesquita de Beyazıt","bebek-park":"Parque de Bebek","bebek-pier":"Píer de Bebek","bebek-mosque":"Mesquita de Bebek","suleymaniye-mosque":"Mesquita de Süleymaniye","hurrem-sultan-tomb":"Túmulo de Hürrem Sultan","arnavutkoy-houses":"Casas à beira-mar de Arnavutköy","arnavutkoy-pier":"Píer de Arnavutköy","kanlica-pier":"Píer de Kanlıca","kanlica-yoghurt":"Iogurte no píer de Kanlıca","kanlica-iskender":"Mesquita de İskender Paşa","uncular-gastronomi-sokagi":"Rua gastronômica Uncular"};Object.keys(categories).forEach((key,i)=>categories[key]=["Tudo","Gastronomia","Cafés","Cultura","Vida noturna","Lugares escondidos","Bósforo","Compras"][i]);for(const p of spots){p.originalName=p.name;p.name=localNames[p.id]||p.name;if(p.image?.startsWith("assets/"))p.image="/"+p.image}spots.sort((a,b)=>a.name.localeCompare(b.name,'tr'));
function hasPhoto(p){return p.image&&p.photoCredit?.license&&!p.imageCaption&&(!p.affiliateLabel||p.context||p.id==="dolmabahce-palace")}
const credits=document.getElementById('photoSources');
if(credits)credits.closest('details').addEventListener('toggle',()=>{if(!credits.parentElement.open||credits.childElementCount)return;credits.innerHTML=spots.filter(hasPhoto).sort((a,b)=>a.name.localeCompare(b.name,'en')).map(p=>{
 const c=p.photoCredit;
 return '<p><strong>'+esc(p.name)+'</strong><br>'+(p.context?'<b>'+esc(p.context)+'</b><br>':'')+'<a href="'+esc(c.url)+'">'+esc(c.label)+'</a> '+(c.licenseUrl?'<a href="'+esc(c.licenseUrl)+'">'+esc(c.license)+'</a> ':esc(c.license))+esc(c.changes)+'</p>';
}).join('');});
function card(p){
const image=!compact&&hasPhoto(p), src=p.source||p.sourceUrl, keep=saved.has(p.id), maps=p.mapUrl||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((p.id==='karakoy-after-rain'?'Tophane':p.originalName)+', '+labels[p.area]+', İstanbul');
return '<article id="'+p.id+'">'+(image?'<a class="photo" href="'+(localIds.includes(p.id)?"/pt":"")+'/places/'+esc(p.id)+'"><img loading="lazy" src="'+esc(p.image)+'" alt="'+esc(p.name)+'"></a>':'')+'<button class="heart" data-id="'+p.id+'" aria-label="Salvar '+esc(p.name)+'" aria-pressed="'+keep+'">'+(keep?'♥':'♡')+'</button><div class="copy"><small>'+(p.side==='asia'?'Ásia':'Europa')+' · '+esc(labels[p.area])+' · '+esc(categories[p.category])+'</small><h3><a href="'+(localIds.includes(p.id)?"/pt":"")+'/places/'+esc(p.id)+'">'+esc(p.name)+(localIds.includes(p.id)?'':' · EN')+'</a></h3><details><summary>Detalhes e rotas</summary><p>'+esc(p.name+" · "+labels[p.area]+" · "+categories[p.category])+'</p><div class="actions">'+(!p.affiliateUrl||p.sourceUrl?'<a class="btn" href="'+esc(maps)+'">Abrir mapa ↗</a>':'')+(src&&!src.includes('commons.wikimedia')?'<a href="'+esc(src)+'">Informações ↗</a>':'')+'</div>'+(p.affiliateUrl?'<p class="ad"><b>Anúncio · Link de afiliado</b> — A TwoConts pode receber uma comissão pela reserva, sem custo extra para você.<a rel="sponsored noopener" href="'+esc(p.affiliateUrl+'&cmp=tc_directory_'+p.id.replaceAll('-','_'))+'">'+esc('Ver no GetYourGuide')+' ↗</a></p>':'')+'</details></div></article>'}
$('share').onclick=async()=>{const text='Minha seleção de Istambul\n'+visible.map(p=>p.name+' · '+labels[p.area]+' '+new URL('/pt/explore?q='+encodeURIComponent(p.name)+'#discover',location.href)).join('\n');try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);$('shared').textContent='Copiado.'}}catch(e){if(e.name!=='AbortError')$('shared').textContent=text}};
function render(preserve=false){
const east=side==='asia',hero=$('hero'),image=east?'uskudar-sunset-shore':'ortakoy-mosque';
if(hero.dataset.place!==image){hero.dataset.place=image;hero.src='/assets/img/places/'+image+'.webp';hero.alt=east?'Orla de Üsküdar':'Mesquita de Ortaköy';hero.getAnimations?.().forEach(a=>{a.cancel();a.play()})}
$('ferry').classList.toggle('east',east);$('locationText').textContent=east?'Orla de Üsküdar · Margem asiática':'Mesquita de Ortaköy · Margem europeia';
$('cards').classList.toggle('compact',compact);
$('compact').setAttribute('aria-pressed',String(compact));
if(preserve!==true)shown=12;
$('shared').textContent='';$('areaPage').hidden=area==='all';$('areaPage').href=area==='all'?'/plan' :'/area-'+area;
const q=norm($('query').value.trim()).split(/\s+/);
const areas=Object.keys(labels).filter(a=>side==='all'||sides[a]===side).sort((a,b)=>labels[a].localeCompare(labels[b]));
$('area').innerHTML='<option value="all">Todos os bairros</option>'+areas.map(a=>'<option value="'+a+'">'+labels[a]+'</option>').join('');
$('area').value=area;
document.querySelectorAll('[data-side]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.side===side));
const pool=spots.filter(p=>(!only||saved.has(p.id))&&(side==='all'||p.side===side)&&(area==='all'||p.area===area||area==='galata'&&p.id==='galata-tower'));
const has=(p,k)=>p.category===k||p.secondaryCategories?.includes(k);
const cats=Object.keys(categories).filter(k=>k==='all'||pool.some(p=>has(p,k)));
if(!cats.includes(cat))cat='all';
$('cats').innerHTML=cats.map(k=>'<button data-cat="'+k+'" aria-pressed="'+(cat===k)+'">'+categories[k]+'</button>').join('');
visible=pool.filter(p=>(cat==='all'||has(p,cat))&&q.every(word=>norm([p.name,p.originalName,p.description,labels[p.area],categories[p.category],p.kicker].join(' ')).includes(word))).sort((a,b)=>q[0]?Number(!!hasPhoto(b))-Number(!!hasPhoto(a)):priority(a)-priority(b));
$('title').textContent=only?'Lugares salvos':labels[area]||({all:'Explore Istambul',europe:'Lado europeu',asia:'Lado asiático'})[side];
$('intro').textContent='';
$('count').textContent=visible.length+' resultado'+(visible.length===1?'':'s')+(showMap?' · Centros aproximados. Toque em um círculo para filtrar.':'');
$('share').hidden=!only||!visible.length;
const term=q.join(' '),travel=/^(airport(s)?|ist|saw|transfer(s)?|istanbul aeroporto|aeropuerto|airport|sabiha|istanbulkart|bus|metro|ferry|transport|taksim|top up|ticket machine)$/.test(term);
const crossing=/\b(ferry|ferries|vapur|karakoy to kadikoy|kadikoy to karakoy)\b/.test(term);
const trips={"assos":"Assos","foca":"Foça","alacati":"Alaçatı","pamukkale":"Pamukkale","marmaris":"Marmaris"};
const match=Object.keys(trips).find(k=>term===k);
const beyond=match||['beyond','beyond istanbul','aegean'].includes(term);
const booking=/\b(hotels?|stays?|accommodation|tursab|booking|agency|operator|certificate|registration|local guides?|private transfers?)\b/.test(term);
const departure=/\b(passports?|visa|irish|ireland|british|uk|insurance|checklist|entry requirements|before you fly)\b/.test(term);
const extra=/\b(museum pass|museumpass|ticket prices|pass calculator)\b/.test(term)?'<a href="/museum-pass">Comparar ingressos →</a>':/\b(taxi|taxis|meter|taksimetre|tolls|uber)\b/.test(term)?'<a href="/taxis">Táxis e tarifas →</a>':/\b(transport map|rail map|tram map|metro map|marmaray|t1|m2|m4)\b/.test(term)?'<a href="/transport-map">Ver mapa de transporte →</a>':/\b(weather|season|seasons|climate|rain|temperature|packing)\b/.test(term)?'<a href="/seasons">Clima por mês →</a>':/\b(itinerary|itineraries|days|day trip)\b/.test(term)?'<a href="/itineraries">Roteiros →</a>':/\b(food|menu|iskender|cag|kebab|kebap|manti|menemen|baklava|sulu|fasulye|sutlac|cay|simit|lahmacun|pide|gozleme|borek|dolma|ayran|kahvesi|lokum|kunefe|kokorec|kumpir|sis|cacik|durum|ezme)\b/.test(term)?'<a href="/food">Comida turca →</a>':'';
const tip=/\b(scam|scams|theft|taxi|mistakes|emergency|safety)\b/.test(term);
const tool=/\b(phrase|phrases|turkish words|pronunciation|language|translator)\b/.test(term)?'phrases':/\b(budget|costs|expenses|daily cost)\b/.test(term)?'budget':/\b(money|converter|lira|euro|pound|currency|gbp|try|eur|exchange)\b/.test(term)?'currency':'';
$('shortcut').hidden=!extra&&!tip&&!tool&&!travel&&!crossing&&!beyond&&!booking&&!departure;
$('shortcut').innerHTML=extra?extra:tip?'<a href="/travel-tips">Golpes e erros comuns →</a>':tool?'<a href="/travel-tools#'+tool+'">Câmbio, orçamento e frases →</a>':departure?'<a href="/before-you-fly">Antes de viajar →</a>':booking?'<a href="/booking">Verificar reservas →</a>':beyond?'<a href="/beyond'+(match?'#'+match:'')+'">Além de Istambul · '+(match?trips[match]:'Cinco viagens')+' →</a>':crossing?'<a href="/transit#ferry">Karaköy ↔ Kadıköy guia de balsas →</a>':travel?'<a href="/airports?port='+(term==='saw'||term==='sabiha'?'saw':'ist')+'">IST &amp; SAW rotas do aeroporto →</a> &nbsp; <a href="/transit">Istanbulkart, ônibus e balsas →</a>':'';
$('more').hidden=visible.length<=shown;
$('more').textContent='Ver '+Math.min(12,Math.max(0,visible.length-shown))+' lugares a mais';
$('cards').innerHTML=visible.slice(0,shown).map(card).join('')||(tip||tool||travel||crossing||beyond||booking||departure?'':'<p>'+(only?'Nenhum resultado. Toque no coração para salvar um lugar.':'Tente outra busca ou limpe os filtros.')+'</p>');
for(const b of [$('saved'),$('mobileSaved')]){b.textContent=only?'Ver tudo':'♡ Salvos '+saved.size;b.setAttribute('aria-pressed',only)}
$('map').hidden=!showMap;$('mapToggle').setAttribute('aria-pressed',showMap);$('mapToggle').textContent=showMap?'Ocultar mapa':'⌖ Mapa';
if(showMap)draw();
const url=new URL(location.href);for(const [k,v] of Object.entries({side,area,category:cat,q:$('query').value.trim()}))if(v&&v!=='all')url.searchParams.set(k,v);else url.searchParams.delete(k);if(shore&&side!=='all'&&area==='all'&&cat==='all'&&!$('query').value.trim()){url.searchParams.delete('side');url.hash=side}
else if(shore)url.hash='discover';
history.replaceState(null,'',url);
}
function draw(){
if(!visible.length&&map){markers.clearLayers();map.setView([41.025,29],11);return}if(!visible.length&&!map){$('map').textContent='Nenhum bairro encontrado.';return}if(!window.L){if($('leaf'))return;
$('map').textContent='Carregando mapa…';
const style=document.createElement('link');style.rel='stylesheet';style.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.append(style);
const lib=document.createElement('script');lib.id='leaf';lib.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';lib.onload=()=>{if(showMap)draw()};lib.onerror=()=>{$('map').textContent='Mapa indisponível. Use os links abaixo.';lib.remove()};document.head.append(lib);return}
if(!map){$('map').textContent='';map=L.map('map',{scrollWheelZoom:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(map);markers=L.layerGroup().addTo(map)}
map.invalidateSize();markers.clearLayers();const points=[];
for(const a of new Set(visible.map(p=>p.area))){if(!centres[a])continue;points.push(centres[a]);L.circleMarker(centres[a],{radius:10,color:'white',fillColor:sides[a]==='asia'?'#ad4624':'#075466',fillOpacity:1,weight:2}).bindTooltip(labels[a]).on('click',()=>{area=a;side=sides[a];render()}).addTo(markers)}
if(points.length)map.fitBounds(points,{padding:[22,22],maxZoom:14});else map.setView([41.025,29],11)
}
function clear(){side=area=cat='all';$('query').value='';only=false}
function focusList(){render();$('discover').scrollIntoView()}
$('sides').onclick=e=>{if(e.target.dataset.side){clear();side=e.target.dataset.side;render()}};
$('area').onchange=e=>{area=e.target.value;cat='all';render()};
$('query').oninput=render;
$('cats').onclick=e=>{if(e.target.dataset.cat){cat=e.target.dataset.cat;render();$('cats').querySelector('[aria-pressed=true]').focus({preventScroll:true})}};
$('saved').onclick=$('mobileSaved').onclick=()=>{const v=!only;clear();only=v;focusList()};
$('reset').onclick=()=>{clear();showMap=false;render()};
$('cards').onclick=e=>{const id=e.target.dataset.id;if(!id)return;saved.has(id)?saved.delete(id):saved.add(id);let ok=true;try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{ok=false}if(ok&&saved.has(id))window.tcAction?.("save_place","directory");render(true);if(!ok)$('count').textContent+=' · Os favoritos serão apagados ao recarregar.';document.getElementById(id)?.querySelector('button').focus({preventScroll:true})};
$('compact').onclick=()=>{compact=!compact;try{localStorage.setItem('tc-compact',compact?'yes':'no')}catch{}render(true)};
$('mapToggle').onclick=()=>{showMap=!showMap;render(true)};
$('more').onclick=()=>{let index=shown;shown+=12;render(true);$('cards').children[index]?.querySelector('button')?.focus({preventScroll:true});$('cards').children[index]?.scrollIntoView({block:'start'})};

render();
if(shore)$('discover').scrollIntoView({block:'start'});
})();

;(()=>{
 const menu=document.querySelector('nav .quick');
 if(!menu)return;
 document.addEventListener('click',event=>{if(!menu.contains(event.target)||event.target.closest('a'))menu.open=false});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
 document.addEventListener('focusin',event=>{if(!menu.contains(event.target))menu.open=false});
})();
