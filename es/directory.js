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
const localIds=["blue-mosque","hagia-sophia","basilica-cistern","galata-tower","camondo-stairs","karakoy-gulluoglu","ciya-sofrasi","moda-pier-library","moda-seaside-walk","uskudar-sunset-shore","kuzguncuk-tea-streets","ismet-baba","ortakoy-mosque","maidens-tower","topkapi-palace","galata-bridge","fener-red-school-walk","karakoy-lokantasi","flower-passage","beylerbeyi-port"],localNames={"blue-mosque":"Mezquita Azul","hagia-sophia":"Santa Sofía","basilica-cistern":"Cisterna Basílica","galata-tower":"Torre de Gálata","camondo-stairs":"Escaleras de Camondo","karakoy-gulluoglu":"Karaköy Güllüoğlu","ciya-sofrasi":"Çiya Sofrası","moda-pier-library":"Biblioteca del muelle de Moda","moda-seaside-walk":"Paseo marítimo de Moda","uskudar-sunset-shore":"Atardecer en Üsküdar","kuzguncuk-tea-streets":"Calles de Kuzguncuk","ismet-baba":"İsmet Baba","ortakoy-mosque":"Mezquita de Ortaköy","maidens-tower":"Torre de la Doncella","topkapi-palace":"Palacio de Topkapı","galata-bridge":"Puente de Gálata","fener-red-school-walk":"Escuela Roja de Fener","karakoy-lokantasi":"Karaköy Lokantası","flower-passage":"Pasaje de las Flores","beylerbeyi-port":"Puerto de Beylerbeyi","karakoy-after-rain":"Karaköy después de la lluvia","bankalar-caddesi":"Calle de los Bancos","istanbul-modern":"Museo de Arte Moderno de Estambul","fransiz-gecidi":"Pasaje Francés","yeralti-camii":"Mezquita Subterránea","kilic-ali-pasa-hamami":"Baño turco de Kılıç Ali Paşa","yildiz-palace":"Palacio de Yıldız","seker-ahmet-pasa":"Salón de té Şeker Ahmet Paşa","belgrad-forest":"Bosque de Belgrado","duatepe-park":"Parque de Duatepe","pierre-loti-hill":"Colina de Pierre Loti","beylerbeyi-palace":"Palacio de Beylerbeyi","sukunet-library":"Biblioteca Sükûnet","anadolu-hisari":"Calles de Anadolu Hisarı","zeyrek-cistern":"Cisterna de Zeyrek","ataturk-arboretum":"Arboreto Atatürk","caferaga-medresesi":"Patio y talleres de Caferağa","serefiye-cistern":"Cisterna de Teodosio","ural-ataman-museum":"Museo de coches clásicos Ural Ataman","asiyan-museum":"Museo Aşiyan","binbirdirek-cistern":"Cisterna de Filoxeno","great-palace-mosaics":"Museo de los Mosaicos del Gran Palacio","beykoz-glass-museum":"Museo del Vidrio y el Cristal de Beykoz","hidiv-pavilion":"Pabellón del Jedive y bosque de Çubuklu","otagtepe-fatih-grove":"Bosque de Otağtepe Fatih","muze-gazhane":"Museo Gazhane","nezahat-gokyigit-garden":"Jardín Botánico Nezahat Gökyiğit","kucuksu-pavilion":"Pabellón de Küçüksu","mihrabat-grove":"Bosque de Mihrabat","aydos-castle-museum":"Castillo y museo de Aydos","kuzguncuk-bostan-walk":"Huerto comunitario y calles de Kuzguncuk","anadolu-kavagi-akbaba":"Anadolu Kavağı y Akbaba","dolmabahce-palace":"Palacio de Dolmabahçe","ihlamur-pavilions":"Pabellones de Ihlamur","emirgan-park":"Parque de Emirgan","eyup-sultan-mosque":"Mezquita de Eyüp Sultan","istiklal-avenue":"Avenida İstiklal","pera-museum":"Museo Pera","gulhane-park":"Parque Gülhane","ortakoy-waterfront":"Paseo marítimo de Ortaköy","st-stephen-church":"Iglesia Búlgara de San Esteban","balat-colourful-houses":"Casas de colores de Balat","fener-cafe-streets":"Calles de los cafés de Fener","arasta-bazaar":"Bazar Arasta","serdar-ekrem-street":"Calle Serdar-ı Ekrem","zeyrek-tiled-hammam":"Baño turco de Zeyrek","yeldegirmeni-murals":"Arte urbano de Yeldeğirmeni","recaizade-street":"Calle Recaizade","yeldegirmeni-cafes":"Cafés de Yeldeğirmeni","moda-cafe-streets":"Cafés de Moda","mihrimah-sultan-mosque":"Mezquita de Mihrimah Sultan","uskudar-fish-market":"Mercado de pescado de Üsküdar","kuzguncuk-antiques":"Anticuarios de Kuzguncuk","camlica-hill-park":"Parque de la colina de Çamlıca","camlica-tower":"Torre de Çamlıca","grand-camlica-mosque":"Gran Mezquita de Çamlıca","babylon-bomontiada":"Babylon · Bomontiada","grand-bazaar-rooftops-tour":"Gran Bazar · Azoteas y pasajes secretos","sultanahmet-three-landmarks-tour":"Visita a la Mezquita Azul, Santa Sofía y Cisterna Basílica","uskudar-bosphorus-zipline":"Tirolina con vistas al Bósforo","sultanahmet-sand-coffee-workshop":"Taller de café turco en arena","fener-balat-walking-tour":"Visita guiada por Fener y Balat","laleli-private-turkish-bath":"Baño turco privado y masaje","two-continents-food":"Comida callejera en dos continentes","museum-of-innocence":"Museo de la Inocencia","spice-bazaar":"Bazar de las Especias","crr-harbiye":"Sala de conciertos Cemal Reşit Rey","besiktas-books":"Librería del muelle de Beşiktaş","yildiz-park":"Parque Yıldız","baris-manco":"Casa de Barış Manço","istanbul-toy-museum":"Museo del Juguete de Estambul","kandilli-pier":"Muelle de Kandilli","adile-sultan-palace":"Palacio Adile Sultan","laleli-mosque":"Mezquita de Laleli","mustafa-iii-tomb":"Tumba de Mustafa III","cengelkoy-pier":"Muelle de Çengelköy","sahaflar-carsisi":"Mercado de libros Sahaflar","beyazit-mosque":"Mezquita de Beyazıt","bebek-park":"Parque de Bebek","bebek-pier":"Muelle de Bebek","bebek-mosque":"Mezquita de Bebek","suleymaniye-mosque":"Mezquita de Süleymaniye","hurrem-sultan-tomb":"Tumba de Hürrem Sultan","arnavutkoy-houses":"Casas junto al mar de Arnavutköy","arnavutkoy-pier":"Muelle de Arnavutköy","kanlica-pier":"Muelle de Kanlıca","kanlica-yoghurt":"Yogur en el muelle de Kanlıca","kanlica-iskender":"Mezquita de İskender Paşa","uncular-gastronomi-sokagi":"Calle gastronómica Uncular"};Object.keys(categories).forEach((key,i)=>categories[key]=["Todo","Gastronomía","Cafés","Cultura","Vida nocturna","Lugares ocultos","Bósforo","Compras"][i]);for(const p of spots){p.originalName=p.name;p.name=localNames[p.id]||p.name;if(p.image?.startsWith("assets/"))p.image="/"+p.image}spots.sort((a,b)=>a.name.localeCompare(b.name,'tr'));
function hasPhoto(p){return p.image&&p.photoCredit?.license&&!p.imageCaption&&(!p.affiliateLabel||p.context||p.id==="dolmabahce-palace")}
const credits=document.getElementById('photoSources');
if(credits)credits.closest('details').addEventListener('toggle',()=>{if(!credits.parentElement.open||credits.childElementCount)return;credits.innerHTML=spots.filter(hasPhoto).sort((a,b)=>a.name.localeCompare(b.name,'en')).map(p=>{
 const c=p.photoCredit;
 return '<p><strong>'+esc(p.name)+'</strong><br>'+(p.context?'<b>'+esc(p.context)+'</b><br>':'')+'<a href="'+esc(c.url)+'">'+esc(c.label)+'</a> '+(c.licenseUrl?'<a href="'+esc(c.licenseUrl)+'">'+esc(c.license)+'</a> ':esc(c.license))+esc(c.changes)+'</p>';
}).join('');});
function card(p){
const image=!compact&&hasPhoto(p), src=p.source||p.sourceUrl, keep=saved.has(p.id), maps=p.mapUrl||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((p.id==='karakoy-after-rain'?'Tophane':p.originalName)+', '+labels[p.area]+', İstanbul');
return '<article id="'+p.id+'">'+(image?'<a class="photo" href="'+(localIds.includes(p.id)?"/es":"")+'/places/'+esc(p.id)+'"><img loading="lazy" src="'+esc(p.image)+'" alt="'+esc(p.name)+'"></a>':'')+'<button class="heart" data-id="'+p.id+'" aria-label="Guardar '+esc(p.name)+'" aria-pressed="'+keep+'">'+(keep?'♥':'♡')+'</button><div class="copy"><small>'+(p.side==='asia'?'Asia':'Europa')+' · '+esc(labels[p.area])+' · '+esc(categories[p.category])+'</small><h3><a href="'+(localIds.includes(p.id)?"/es":"")+'/places/'+esc(p.id)+'">'+esc(p.name)+(localIds.includes(p.id)?'':' · EN')+'</a></h3><details><summary>Detalles y rutas</summary><p>'+esc(p.name+" · "+labels[p.area]+" · "+categories[p.category])+'</p><div class="actions">'+(!p.affiliateUrl||p.sourceUrl?'<a class="btn" href="'+esc(maps)+'">Abrir mapa ↗</a>':'')+(src&&!src.includes('commons.wikimedia')?'<a href="'+esc(src)+'">Información ↗</a>':'')+'</div>'+(p.affiliateUrl?'<p class="ad"><b>Anuncio · Enlace de afiliado</b> — TwoConts puede recibir una comisión por tu reserva sin coste adicional.<a rel="sponsored noopener" href="'+esc(p.affiliateUrl+'&cmp=tc_directory_'+p.id.replaceAll('-','_'))+'">'+esc('Ver en GetYourGuide')+' ↗</a></p>':'')+'</details></div></article>'}
$('share').onclick=async()=>{const text='Mi selección de Estambul\n'+visible.map(p=>p.name+' · '+labels[p.area]+' '+new URL('/es/explore?q='+encodeURIComponent(p.name)+'#discover',location.href)).join('\n');try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);$('shared').textContent='Copiado.'}}catch(e){if(e.name!=='AbortError')$('shared').textContent=text}};
function render(preserve=false){
const east=side==='asia',hero=$('hero'),image=east?'uskudar-sunset-shore':'ortakoy-mosque';
if(hero.dataset.place!==image){hero.dataset.place=image;hero.src='/assets/img/places/'+image+'.webp';hero.alt=east?'Paseo marítimo de Üsküdar':'Mezquita de Ortaköy';hero.getAnimations?.().forEach(a=>{a.cancel();a.play()})}
$('ferry').classList.toggle('east',east);$('locationText').textContent=east?'Paseo marítimo de Üsküdar · Orilla asiática':'Mezquita de Ortaköy · Orilla europea';
$('cards').classList.toggle('compact',compact);
$('compact').setAttribute('aria-pressed',String(compact));
if(preserve!==true)shown=12;
$('shared').textContent='';$('areaPage').hidden=area==='all';$('areaPage').href=area==='all'?'/plan' :'/area-'+area;
const q=norm($('query').value.trim()).split(/\s+/);
const areas=Object.keys(labels).filter(a=>side==='all'||sides[a]===side).sort((a,b)=>labels[a].localeCompare(labels[b]));
$('area').innerHTML='<option value="all">Todos los barrios</option>'+areas.map(a=>'<option value="'+a+'">'+labels[a]+'</option>').join('');
$('area').value=area;
document.querySelectorAll('[data-side]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.side===side));
const pool=spots.filter(p=>(!only||saved.has(p.id))&&(side==='all'||p.side===side)&&(area==='all'||p.area===area||area==='galata'&&p.id==='galata-tower'));
const has=(p,k)=>p.category===k||p.secondaryCategories?.includes(k);
const cats=Object.keys(categories).filter(k=>k==='all'||pool.some(p=>has(p,k)));
if(!cats.includes(cat))cat='all';
$('cats').innerHTML=cats.map(k=>'<button data-cat="'+k+'" aria-pressed="'+(cat===k)+'">'+categories[k]+'</button>').join('');
visible=pool.filter(p=>(cat==='all'||has(p,cat))&&q.every(word=>norm([p.name,p.originalName,p.description,labels[p.area],categories[p.category],p.kicker].join(' ')).includes(word))).sort((a,b)=>q[0]?Number(!!hasPhoto(b))-Number(!!hasPhoto(a)):priority(a)-priority(b));
$('title').textContent=only?'Lugares guardados':labels[area]||({all:'Explora Estambul',europe:'Lado europeo',asia:'Lado asiático'})[side];
$('intro').textContent='';
$('count').textContent=visible.length+' resultado'+(visible.length===1?'':'s')+(showMap?' · Centros aproximados. Toca un círculo para filtrar.':'');
$('share').hidden=!only||!visible.length;
const term=q.join(' '),travel=/^(airport(s)?|ist|saw|transfer(s)?|istanbul aeroporto|aeropuerto|airport|sabiha|istanbulkart|bus|metro|ferry|transport|taksim|top up|ticket machine)$/.test(term);
const crossing=/\b(ferry|ferries|vapur|karakoy to kadikoy|kadikoy to karakoy)\b/.test(term);
const trips={"assos":"Assos","foca":"Foça","alacati":"Alaçatı","pamukkale":"Pamukkale","marmaris":"Marmaris"};
const match=Object.keys(trips).find(k=>term===k);
const beyond=match||['beyond','beyond istanbul','aegean'].includes(term);
const booking=/\b(hotels?|stays?|accommodation|tursab|booking|agency|operator|certificate|registration|local guides?|private transfers?)\b/.test(term);
const departure=/\b(passports?|visa|irish|ireland|british|uk|insurance|checklist|entry requirements|before you fly)\b/.test(term);
const extra=/\b(museum pass|museumpass|ticket prices|pass calculator)\b/.test(term)?'<a href="/museum-pass">Comparar entradas →</a>':/\b(taxi|taxis|meter|taksimetre|tolls|uber)\b/.test(term)?'<a href="/taxis">Taxis y tarifas →</a>':/\b(transport map|rail map|tram map|metro map|marmaray|t1|m2|m4)\b/.test(term)?'<a href="/transport-map">Ver mapa de transporte →</a>':/\b(weather|season|seasons|climate|rain|temperature|packing)\b/.test(term)?'<a href="/seasons">Clima por mes →</a>':/\b(itinerary|itineraries|days|day trip)\b/.test(term)?'<a href="/itineraries">Itinerarios →</a>':/\b(food|menu|iskender|cag|kebab|kebap|manti|menemen|baklava|sulu|fasulye|sutlac|cay|simit|lahmacun|pide|gozleme|borek|dolma|ayran|kahvesi|lokum|kunefe|kokorec|kumpir|sis|cacik|durum|ezme)\b/.test(term)?'<a href="/food">Comida turca →</a>':'';
const tip=/\b(scam|scams|theft|taxi|mistakes|emergency|safety)\b/.test(term);
const tool=/\b(phrase|phrases|turkish words|pronunciation|language|translator)\b/.test(term)?'phrases':/\b(budget|costs|expenses|daily cost)\b/.test(term)?'budget':/\b(money|converter|lira|euro|pound|currency|gbp|try|eur|exchange)\b/.test(term)?'currency':'';
$('shortcut').hidden=!extra&&!tip&&!tool&&!travel&&!crossing&&!beyond&&!booking&&!departure;
$('shortcut').innerHTML=extra?extra:tip?'<a href="/travel-tips">Estafas y errores frecuentes →</a>':tool?'<a href="/travel-tools#'+tool+'">Cambio, presupuesto y frases →</a>':departure?'<a href="/before-you-fly">Antes de viajar →</a>':booking?'<a href="/booking">Verificar reservas →</a>':beyond?'<a href="/beyond'+(match?'#'+match:'')+'">Más allá de Estambul · '+(match?trips[match]:'Cinco viajes')+' →</a>':crossing?'<a href="/transit#ferry">Karaköy ↔ Kadıköy guía de ferris →</a>':travel?'<a href="/airports?port='+(term==='saw'||term==='sabiha'?'saw':'ist')+'">IST &amp; SAW rutas del aeropuerto →</a> &nbsp; <a href="/transit">Istanbulkart, autobuses y ferris →</a>':'';
$('more').hidden=visible.length<=shown;
$('more').textContent='Ver '+Math.min(12,Math.max(0,visible.length-shown))+' lugares más';
$('cards').innerHTML=visible.slice(0,shown).map(card).join('')||(tip||tool||travel||crossing||beyond||booking||departure?'':'<p>'+(only?'Sin resultados. Toca el corazón para guardar un lugar.':'Prueba otra búsqueda o restablece los filtros.')+'</p>');
for(const b of [$('saved'),$('mobileSaved')]){b.textContent=only?'Ver todo':'♡ Guardados '+saved.size;b.setAttribute('aria-pressed',only)}
$('map').hidden=!showMap;$('mapToggle').setAttribute('aria-pressed',showMap);$('mapToggle').textContent=showMap?'Ocultar mapa':'⌖ Mapa';
if(showMap)draw();
const url=new URL(location.href);for(const [k,v] of Object.entries({side,area,category:cat,q:$('query').value.trim()}))if(v&&v!=='all')url.searchParams.set(k,v);else url.searchParams.delete(k);if(shore&&side!=='all'&&area==='all'&&cat==='all'&&!$('query').value.trim()){url.searchParams.delete('side');url.hash=side}
else if(shore)url.hash='discover';
history.replaceState(null,'',url);
}
function draw(){
if(!visible.length&&map){markers.clearLayers();map.setView([41.025,29],11);return}if(!visible.length&&!map){$('map').textContent='No se encontraron barrios.';return}if(!window.L){if($('leaf'))return;
$('map').textContent='Cargando mapa…';
const style=document.createElement('link');style.rel='stylesheet';style.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.append(style);
const lib=document.createElement('script');lib.id='leaf';lib.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';lib.onload=()=>{if(showMap)draw()};lib.onerror=()=>{$('map').textContent='Mapa no disponible. Usa los enlaces de abajo.';lib.remove()};document.head.append(lib);return}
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
$('cards').onclick=e=>{const id=e.target.dataset.id;if(!id)return;saved.has(id)?saved.delete(id):saved.add(id);let ok=true;try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{ok=false}if(ok&&saved.has(id))window.tcAction?.("save_place","directory");render(true);if(!ok)$('count').textContent+=' · Los favoritos se borrarán al recargar.';document.getElementById(id)?.querySelector('button').focus({preventScroll:true})};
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
