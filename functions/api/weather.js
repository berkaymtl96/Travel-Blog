export async function onRequestGet({request,waitUntil}){
 const key=new Request(new URL('/api/weather?forecast=2',request.url)), cache=caches.default
 const hit=await cache.match(key)
 if(hit)return hit
 try{
  const r=await fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=41.01&lon=28.97',{headers:{'User-Agent':'TwoConts/1.0 https://twoconts.com/contact'}})
  if(!r.ok)throw Error()
  const {properties:p}=await r.json()
  const hours=p.timeseries.map(({time,data})=>({time,temp:data.instant.details.air_temperature,wind:Number.isFinite(data.instant.details.wind_speed)?Math.round(data.instant.details.wind_speed*3.6):null,code:(data.next_1_hours??data.next_6_hours)?.summary?.symbol_code,span:data.next_1_hours?1:6}))
  const ttl=Math.max(300,Math.ceil((Date.parse(r.headers.get('expires'))-Date.now())/1000)||900)
  const res=Response.json({hours:hours.slice(0,24),periods:hours.filter(h=>h.code),updated:p.meta.updated_at},{headers:{'Cache-Control':'public, max-age='+ttl}})
  waitUntil(cache.put(key,res.clone()))
  return res
 }catch{return Response.json({error:'Weather unavailable'},{status:503})}
}