export async function onRequestGet({request,waitUntil}){
 const key=new Request(new URL('/api/weather',request.url)), cache=caches.default
 const hit=await cache.match(key)
 if(hit)return hit
 try{
  const r=await fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=41.01&lon=28.97',{headers:{'User-Agent':'TwoConts/1.0 https://twoconts.com/contact'}})
  if(!r.ok)throw Error()
  const {properties:p}=await r.json()
  const hours=p.timeseries.slice(0,24).map(({time,data})=>({time,temp:data.instant.details.air_temperature,wind:Math.round(data.instant.details.wind_speed*3.6),code:data.next_1_hours?.summary.symbol_code}))
  const ttl=Math.max(300,Math.ceil((Date.parse(r.headers.get('expires'))-Date.now())/1000)||900)
  const res=Response.json({hours,updated:p.meta.updated_at},{headers:{'Cache-Control':'public, max-age='+ttl}})
  waitUntil(cache.put(key,res.clone()))
  return res
 }catch{return Response.json({error:'Weather unavailable'},{status:503})}
}