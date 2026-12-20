(()=>{
 const out=document.querySelector('[data-weather]'), detail=document.querySelector('[data-wind]')
 const lang=document.documentElement.lang.slice(0,2), i=({en:0,pt:1,es:2})[lang]||0
 const t=s=>s.split('|')[i], initial=out.textContent
 const conditions={clearsky:'Clear|Céu limpo|Despejado',fair:'Mostly clear|Poucas nuvens|Poco nuboso',partlycloudy:'Partly cloudy|Parcialmente nublado|Parcialmente nublado',cloudy:'Cloudy|Nublado|Nublado',fog:'Fog|Nevoeiro|Niebla',rain:'Rain|Chuva|Lluvia',snow:'Snow|Neve|Nieve',sleet:'Sleet|Chuva e neve|Aguanieve',thunder:'Thunderstorms|Trovoadas|Tormentas'}
 let last=0
 async function render(){
 if(document.hidden||Date.now()-last<60000)return
 last=Date.now()
 try{
 const r=await fetch('/api/weather',{signal:AbortSignal.timeout(9000)})
 const {hours,updated}=await r.json(), now=Date.now()
 const h=hours.find(x=>Date.parse(x.time)<=now&&now-Date.parse(x.time)<3600000)
 if(!h||!Number.isFinite(h.temp)||!(Math.abs(now-Date.parse(updated))<12*3600000))throw Error()
 const code=h.code||'', key=['thunder','snow','sleet','rain'].find(k=>code.includes(k))||code.split('_')[0]
 const time=new Date(h.time).toLocaleTimeString('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit'})
 out.textContent=[t('Istanbul|Istambul|Estambul'),Math.round(h.temp)+'°C',conditions[key]&&t(conditions[key]),time].filter(Boolean).join(' · ')
 if(detail)detail.textContent=t('Wind|Vento|Viento')+' '+h.wind+' km/h'
 }catch{out.textContent=initial;if(detail)detail.textContent=''}
 }
 render();setInterval(render,300000);document.addEventListener('visibilitychange',render)
 document.querySelectorAll('[hreflang][data-set]').forEach(a=>{const m=new URLSearchParams(location.search).get('month');if(m)a.search='?month='+encodeURIComponent(m);a.onclick=()=>{try{localStorage.setItem('tc-lang',a.hreflang)}catch{}a.search=location.search}})
})()