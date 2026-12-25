(()=>{
const D=window.CATALOG;if(!D)return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],qp=new URLSearchParams(location.search);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>'\u20b9'+n.toLocaleString('en-IN'),DN=Object.fromEntries(D.genders),CN=Object.fromEntries(D.cats.map(c=>[c[0],c[1]])),CC=Object.fromEntries(D.cats.map(c=>[c[0],c[3]]));
const P={tee:'M20 10l-12 8 6 10 6-4v30h24V24l6 4 6-10-12-8c-2 4-6 6-12 6s-10-2-12-6z',hoodie:'M20 12l-12 8 6 10 6-4v28h24V26l6 4 6-10-12-8M24 12c2 6 6 8 8 8s6-2 8-8',jacket:'M20 10l-12 8 6 10 6-4v30h24V24l6 4 6-10-12-8M32 14v46M24 10l8 10 8-10',shirt:'M20 10l-12 8 6 10 6-4v30h24V24l6 4 6-10-12-8M26 10l6 8 6-8',pants:'M20 8h24l4 48H36l-4-30-4 30H16z',dress:'M26 8h12l-2 14 12 34H16l12-34z',shoe:'M6 40c8 0 10-12 14-16l8 8c4 4 10 4 14 6 6 2 14 2 14 8v4H6z',slide:'M8 42c0-10 8-14 20-14s24 2 28 8v6H8zM22 30c0-6 4-10 10-10',sandal:'M8 44h48M14 44c0-14 8-16 14-16s12 2 20 16M28 28v16',bag:'M14 22h36l4 34H10zM24 22c0-8 4-12 8-12s8 4 8 12',tote:'M12 24h40l-4 32H16zM22 24c0-14 20-14 20 0',sling:'M16 26h32v26H16zM22 26l20-18M30 38h12',duffel:'M8 28h48v22H8zM20 28c0-8 24-8 24 0M8 38h48',sleeve:'M10 16h44v34H10zM10 26h44M44 38h6',cap:'M10 38c0-14 10-22 22-22s22 8 22 22zM10 38c-4 0-6 2-6 4 8 4 28 4 50 0',wallet:'M8 18h48v34H8zM8 28h48M44 38h8',belt:'M6 26h52v12H6zM42 26v12M36 32h12',pendant:'M32 6v12M32 18l12 8v16l-12 8-12-8V26zM32 28a6 6 0 100 12 6 6 0 000-12z',bracelet:'M12 32a20 14 0 1040 0 20 14 0 10-40 0M26 42h12v8H26z',key:'M20 24a10 10 0 100 20 10 10 0 000-20zM28 34h28M46 34v8M54 34v6',tag:'M32 6v10M22 16h20l6 10v32H16V26zM32 30a5 5 0 100 10 5 5 0 000-10z',charm:'M32 6v10M32 16c-14 0-18 22-6 28l6 6 6-6c12-6 8-28-6-28z',mug:'M12 18h30v30c0 6-4 8-8 8H20c-4 0-8-2-8-8zM42 24h6a6 6 0 010 14h-6',notebook:'M14 8h34v48H14zM22 8v48M30 20h12M30 28h12',phone:'M20 6h24v52H20zM28 52h8',poster:'M14 8h36v48H14zM22 20h20M22 28h20M22 44h12',set:'M8 20h22v26H8zM34 20h22v26H34zM19 30a4 4 0 100 8M45 30a4 4 0 100 8',box:'M8 24h48v32H8zM6 14h52v10H6zM32 14v42',bottle:'M26 6h12v10c6 4 8 8 8 14v26H18V30c0-6 2-10 8-14z'};
const svg=k=>`<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path d="${P[k]||P.box}"/></svg>`;
const CR=['owl','fox','lion'],hash=s=>[...s].reduce((a,c)=>a+c.charCodeAt(0),0),SL={live:'Live',pre:'Pre-order',soon:'Coming soon'};
const art=it=>`<div class="pi art" style="--a:${CC[it.c]}">${it.img?`<img src="${esc(it.img)}" alt="${esc(it.n)}" loading="lazy">`:`<img class="cb" src="assets/${CR[hash(it.id)%3]}.webp" alt="" loading="lazy">${svg(it.ic)}`}<em class="${it.st}">${SL[it.st]}</em></div>`;
const price=it=>it.pr?money(it.pr):it.st==='soon'?'Coming soon':'Price on WhatsApp';
const card=(it,i=0)=>`<a class="pc" style="--d:${(i%6)*.06}s" href="product.html?id=${it.id}">${art(it)}<div class="pb"><span class="dp">${DN[it.g]} \u00b7 ${CN[it.c]}</span><h3>${esc(it.n)}</h3><div class="pf"><b>${price(it)}</b><span class="go2">View \u2192</span></div></div></a>`;
const rank={live:0,pre:1,soon:2};
const page=document.body.dataset.p;
if(page==='home'){
 const cnt=f=>D.items.filter(f).length,im={men:'owl',women:'fox',kids:'lion',everyone:''};
 $('#dept').innerHTML=D.genders.map(([g,n],i)=>`<a class="dt rv${im[g]?'':' g'}" style="--d:${i*.1}s" href="shop.html?g=${g}">${im[g]?`<img src="assets/${im[g]}.webp" alt="" loading="lazy">`:''}<b>${n}</b><span>${cnt(x=>x.g===g)} items</span></a>`).join('');
 $('#cats').innerHTML=D.cats.map(([c,n,ic],i)=>`<a class="ct rv" style="--d:${i*.05}s;--a:${CC[c]}" href="shop.html?c=${c}">${svg(ic)}<b>${n}</b><span>${cnt(x=>x.c===c)} items</span></a>`).join('');
 const top=D.items.filter(x=>x.st!=='soon').slice(0,4),seen=new Set(top.map(x=>x.c)),more=[];D.cats.forEach(([c])=>{if(more.length<4&&!seen.has(c)){const f=D.items.find(x=>x.c===c&&x.st==='soon');if(f)more.push(f)}});
 $('#feat').innerHTML=[...top,...more].map(card).join('');
}
if(page==='shop'){
 const st={g:qp.get('g')||'',c:qp.get('c')||'',q:qp.get('q')||'',d:qp.get('d')==='1',s:qp.get('s')||'f'},qs=$('#qs'),tq=$('#sf input');qs.value=st.q;if(tq)tq.value=st.q;
 const chip=(grp,v,l)=>`<button type="button" data-${grp}="${v}" aria-pressed="false">${l}</button>`;
 $('#fg').innerHTML=chip('g','','All')+D.genders.map(([g,n])=>chip('g',g,n)).join('');
 $('#fc').innerHTML=chip('c','','All categories')+D.cats.map(([c,n])=>chip('c',c,n)).join('')+chip('d','1','Designable');
 const draw=()=>{const w=st.q.toLowerCase().split(/\s+/).filter(Boolean);
  let L=D.items.filter(it=>(!st.g||it.g===st.g)&&(!st.c||it.c===st.c)&&(!st.d||it.des)&&w.every(x=>(it.n+' '+it.d+' '+CN[it.c]+' '+DN[it.g]).toLowerCase().includes(x)));
  if(st.s==='n')L.sort((a,b)=>a.n.localeCompare(b.n));else if(st.s==='p')L.sort((a,b)=>(a.pr||9e9)-(b.pr||9e9));else L.sort((a,b)=>rank[a.st]-rank[b.st]);
  $('#ttl').textContent=(st.g?DN[st.g]:'Shop all')+(st.c?' \u00b7 '+CN[st.c]:'')+(st.d?' \u00b7 Designable':'');
  $('#cnt').textContent=L.length+(L.length===1?' item':' items')+(st.q?` for "${st.q}"`:'');
  $('#grid').innerHTML=L.length?L.map(card).join(''):'<div class="none"><p>Nothing matches that yet.</p><button type="button" class="btn" id="clr">Clear filters</button></div>';
  $$('#fg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===st.g));$$('#fc button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c!==undefined?b.dataset.c===st.c:st.d));$('#so').value=st.s;
  const u=new URLSearchParams();st.g&&u.set('g',st.g);st.c&&u.set('c',st.c);st.q&&u.set('q',st.q);st.d&&u.set('d','1');st.s!=='f'&&u.set('s',st.s);history.replaceState(null,'',u.toString()?'?'+u:location.pathname);
  const k=$('#clr');if(k)k.onclick=()=>{st.g=st.c=st.q='';st.d=false;qs.value='';if(tq)tq.value='';draw()}};
 $('#fg').onclick=e=>{const b=e.target.closest('button');if(b){st.g=b.dataset.g;draw()}};
 $('#fc').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d!==undefined)st.d=!st.d;else st.c=b.dataset.c;draw()};
 qs.oninput=()=>{st.q=qs.value.trim();if(tq)tq.value=qs.value;draw()};$('#so').onchange=e=>{st.s=e.target.value;draw()};draw();if(qp.get('focus'))qs.focus();
}
if(page==='product'){
 const it=D.items.find(x=>x.id===qp.get('id')),el=$('#prod');
 if(!it){el.innerHTML='<div class="hd"><h1>We could not find that product</h1><p class="l">It may have moved. Browse the shop to find it.</p><a class="btn" href="shop.html">Back to the shop</a></div>';}
 else{document.title=it.n+' \u00b7 AURA by VYNC';
  const rd=(name,vals,req)=>`<fieldset class="opt"><legend>${name}</legend><div class="rd">${vals.map((v,i)=>`<label><input type="radio" name="${name}" value="${esc(v)}"${req?' required':''}><span>${esc(v)}</span></label>`).join('')}</div></fieldset>`;
  const hasCol=D.colourCats.includes(it.c);
  const info=it.st==='live'?'Delivery is free across India in 7 to 10 days. Pay by cash on delivery or UPI.':it.st==='pre'?'Pre-order: we confirm the price, timing and delivery with you on WhatsApp.':'Not available yet. Tap Notify me and we will message you when it launches.';
  const act=it.link?(it.st==='live'?`<a class="btn" href="${it.link}">Design yours</a>`:`<a class="btn" href="${it.link}">Bulk order form</a>`):it.st==='soon'?'<button type="button" class="btn o" id="nt">Notify me on WhatsApp</button>':'<button type="button" class="btn" id="ab">Add to bag</button>';
  el.innerHTML=`<nav class="crumb" aria-label="Breadcrumb"><a href="shop.html">Shop</a> / <a href="shop.html?g=${it.g}">${DN[it.g]}</a> / <a href="shop.html?c=${it.c}">${CN[it.c]}</a></nav><div class="pd"><div class="pdi">${art(it)}</div><div class="pdt"><span class="pst">${SL[it.st]}</span><h1>${esc(it.n)}</h1><p class="pp gt">${price(it)}</p><p class="lead2">${esc(it.d)}</p>
  <form id="of" novalidate>${it.sizes?rd('Size',it.sizes,1):''}${hasCol?rd('Colour',D.colours):''}${it.des?rd('Crest',[...D.crests,'No crest']):''}${it.des?'<label class="tx">Text to print (optional)<input id="tt" maxlength="30" placeholder="Name or short text"></label>':''}
  ${!it.link&&it.st!=='soon'?'<label class="tx qty">Quantity<input id="qt" type="number" min="1" max="20" value="1"></label>':''}<p class="err" id="er" role="alert"></p><div class="cta">${act}<a class="btn o" href="shop.html?c=${it.c}">More ${CN[it.c].toLowerCase()}</a></div></form>
  <p class="inf">${info}</p>${it.des?'<p class="inf">Designable: choose a crest, add text, or send us your own artwork on WhatsApp after you order.</p>':''}</div></div>`;
  const get=()=>{const v=n=>{const x=$(`input[name="${n}"]:checked`);return x?x.value:''};const o=[];if(it.sizes)o.push('Size '+v('Size'));if(hasCol&&v('Colour'))o.push('Colour '+v('Colour'));if(it.des&&v('Crest'))o.push('Crest '+v('Crest'));const t=$('#tt');if(t&&t.value.trim())o.push('Text "'+t.value.trim()+'"');return o.join(', ')};
  const ok=()=>{if(it.sizes&&!$('input[name="Size"]:checked')){$('#er').textContent='Please choose a size.';return false}$('#er').textContent='';return true};
  const ab=$('#ab');if(ab)ab.onclick=()=>{if(ok())AURA.add({n:it.n,o:get(),q:Math.max(1,Math.min(20,+$('#qt').value||1)),p:it.pr})};
  const nt=$('#nt');if(nt)nt.onclick=()=>{if(!ok())return;window.open('https://wa.me/917540008916?text='+encodeURIComponent('Hi VYNC, please notify me when '+it.n+' launches.'+(get()?' ('+get()+')':'')),'_blank','noopener')};
  const rel=D.items.filter(x=>x.c===it.c&&x.id!==it.id).sort((a,b)=>(b.g===it.g)-(a.g===it.g)).slice(0,4);if(rel.length)$('#rel').innerHTML='<h2>You might also like</h2><div class="pg">'+rel.map(card).join('')+'</div>';}
}
})();
