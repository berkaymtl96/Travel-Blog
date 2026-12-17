// Run from repository root with node tools/import-venue-photos.cjs <photo-directory>
// Watermarked tea room photo is reference only.
const fs=require('node:fs'),path=require('node:path');
const rows=[
 [
  "pardon-boulangerie",
  "pardon(1).jpg",
  44905,
  "Pardon bakery sign and waterside tables"
 ],
 [
  "seker-ahmet-pasa",
  "sekerahmey(1).jpg",
  49117,
  "Tea tables beside tall windows"
 ],
 [
  "loi-bosphorus",
  "loi(1).jpg",
  49672,
  "Loi dining room overlooking the Bosphorus"
 ],
 [
  "fransiz-gecidi",
  "francs(1).jpg",
  52684,
  "Ornate green entrance to Fransız Geçidi"
 ],
 [
  "roastory-coffee",
  "roastory(1).jpg",
  45893,
  "Roastory storefront and pavement seating"
 ],
 [
  "sirkeci-lokantasi",
  "sirkeci 1912(1).jpg",
  59931,
  "Sirkeci Lokantası tables along the façade"
 ],
 [
  "olden-1772",
  "olden(1).jpg",
  46946,
  "Chandelier and fountain at Olden 1772"
 ],
 [
  "karakoy-gulluoglu",
  "gulluoglu(1).webp",
  471262,
  "Karaköy Güllüoğlu shop entrance"
 ],
 [
  "nardis-jazz",
  "jazz.webp",
  25534,
  "Live performance at Nardis Jazz Club"
 ],
 [
  "agora-balat",
  "agora(1).webp",
  126786,
  "Stone courtyard at Agora Meyhanesi"
 ],
 [
  "arnavutkoy-balikcisi",
  "arna.webp",
  45644,
  "Dining table overlooking the Bosphorus"
 ],
 [
  "pandeli",
  "pandeli(1).jpg",
  48930,
  "Pandeli dining room with turquoise tiles"
 ],
 [
  "karakoy-lokantasi",
  "karakoy lokanta.webp",
  29200,
  "Illuminated Karaköy restaurant storefront"
 ],
 [
  "mikla-pera",
  "mikla(1).jpg",
  35008,
  "Mikla rooftop tables at night"
 ],
 [
  "360-istanbul",
  "360 isyanbul.webp",
  34410,
  "360 Istanbul terrace in evening light"
 ],
 [
  "bova-jazz",
  "bova.webp",
  181330,
  "Amber-lit bar at Bova Jazz Club"
 ]
];
if(!process.argv[2])throw Error('Provide the folder containing the submitted photos');
const photos={},copies=[];
for(const [id,name,size,imageAlt] of rows){
 if(id==='seker-ahmet-pasa')continue;
 const src=path.join(process.argv[2],name);
 const data=fs.readFileSync(src);
 const ext=path.extname(name);
 if(data.length!==size || !(ext==='.jpg'?data.readUInt16BE()===0xffd8:data.toString('ascii',8,12)==='WEBP'))throw Error('Check '+name);
 const image='assets/img/venues/'+id+ext;
 if(fs.existsSync(image)&&!fs.readFileSync(image).equals(data))throw Error('Existing file differs: '+image);
 copies.push([image,data]);
 photos[id]={image,imageAlt,photoCredit:{label:'TwoConts submission',url:image,license:'Used with permission',changes:''}};
}
const source=fs.readFileSync('catalogue.js','utf8');
const marker='window.extraPlaces.push(...additions);';
const patch='Object.assign(photos,'+JSON.stringify(photos,null,2)+');\n';
if(!source.includes(marker))throw Error('Review catalogue structure');
for(const [file,data] of copies)fs.writeFileSync(file,data);
if(!source.includes(patch))fs.writeFileSync('catalogue.js',source.replace(marker,patch+marker));
for(const file of ['tools/build-guides.cjs','tools/seo.cjs'])require('node:child_process').execFileSync(process.execPath,[file,'.'],{stdio:'inherit'});
