(()=>{
 const el=id=>document.getElementById(id);
 el('save').hidden=false;
 el('save').onclick=()=>{
  const copy=el('walk').cloneNode(true);
  copy.querySelectorAll('.online').forEach(n=>n.remove());
  const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Galata to Karaköy | TwoConts</title><style>body{margin:2em auto;max-width:42em;padding:0 6%;background:#faf9f5;color:#103c43;font:17px/1.55 system-ui}h1,h2,h3{font-family:Georgia,serif}article{border-top:1px solid #aac2bf;break-inside:avoid}small{color:#943b23}</style><body><h1>Galata to Karaköy</h1><p>Allow about three hours without entering the tower. Check opening hours before leaving.</p>'+copy.outerHTML+'<p>TwoConts · twoconts.com/insider</p></body></html>';
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
  link.download='TwoConts-Galata-Walk.html';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),60000);
  el('saved').textContent='Open TwoConts-Galata-Walk.html from Downloads in your browser. If downloads are blocked, try the PDF link.';
  window.tcSample?.('offline');
 };
 el('bundle').onclick=()=>{window.tcSample?.('bundle')};
 el('pdf').onclick=()=>{window.tcSample?.('pdf')};
 el('poll').hidden=false;
 el('poll').onclick=e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  if(!window.tcSample?.(b.value)){
   el('reply').textContent='Your response wasn’t sent. The free guide works without analytics.';
   return;
  }
  for(const item of el('poll').querySelectorAll('button')){
   item.disabled=true;item.setAttribute('aria-pressed',String(item===b));
  }
  el('reply').textContent='Thank you for the feedback. No order has been placed.';
 };
})();