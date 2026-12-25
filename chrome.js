(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,H=matchMedia('(hover:hover)').matches,PG=document.body.dataset.p||'';
const qp=new URLSearchParams(location.search),KEY=PG==='shop'?(qp.get('g')||'shop'):PG==='product'?'shop':PG;
const IC={home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',crests:'M12 2l3 7 7 .8-5.3 4.7 1.6 7.5L12 18.2 5.7 22l1.6-7.5L2 9.8 9 9z',shop:'M5 8h14l-1 13H6zM9 10V7a3 3 0 016 0v3',how:'M12 3a9 9 0 100 18 9 9 0 000-18zM10 8l6 4-6 4z',track:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',man:'M12 11a4 4 0 100-8 4 4 0 000 8zM5 21v-3a5 5 0 015-5h4a5 5 0 015 5v3',woman:'M12 10a4 4 0 100-8 4 4 0 000 8zM8 22l2-9h4l2 9zM9 13h6',kids:'M12 3a9 9 0 100 18 9 9 0 000-18zM8.5 10h.01M15.5 10h.01M8 14c1 2 2.5 3 4 3s3-1 4-3',all:'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 21v-2a5 5 0 015-5h4a5 5 0 015 5v2M16 4a3.5 3.5 0 010 7M22 21v-2a5 5 0 00-3-4.6',design:'M4 20l4-1 11-11-3-3L5 16zM14 7l3 3',theme:'M20 14A8 8 0 1110 4a7 7 0 0010 10z',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',bag:'M5 8h14l-1 13H6zM9 10V7a3 3 0 016 0v3',menu:'M4 7h16M4 12h16M4 17h16'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const NAV=[['index.html','Home','home','home'],['shop.html','Shop all','shop','shop'],['shop.html?g=men','Men','man','men'],['shop.html?g=women','Women','woman','women'],['shop.html?g=kids','Kids','kids','kids'],['shop.html?g=everyone','Everyone','all','everyone'],['studio.html#create','Design yours','design','design'],['characters.html','The crests','crests','crests'],['how.html','How it works','how','how'],['track.html','Track order','track','track']];
const mark='<svg class="sbmk" viewBox="0 0 120 146" aria-hidden="true"><g fill="none" stroke="url(#g)" stroke-linecap="round"><circle cx="60" cy="73" r="52" stroke-width="7" stroke-dasharray="270 56.7" transform="rotate(-50 60 73)"/><circle cx="60" cy="73" r="30" stroke-width="4" opacity=".7"/></g><circle cx="60" cy="73" r="9" fill="#d2587a"/><circle cx="67.7" cy="21.6" r="6.5" fill="url(#g)"/></svg>';
const word='<svg class="sbwm" viewBox="-6 -6 278 72" aria-hidden="true"><g fill="none" stroke="url(#g)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"><path d="M0,60 L25,0 L50,60 M9.5,38 L40.5,38"/><path d="M74,0 V38 Q74,60 99,60 Q124,60 124,38 V0"/><path d="M148,60 V0 H168 Q190,0 190,17 Q190,34 168,34 H148 M168,34 L192,60"/><path d="M216,60 L241,0 L266,60 M225.5,38 L256.5,38"/></g></svg>';
const bagBtn=id=>`<button type="button" class="bbn" aria-label="Open bag" data-bag>${ic('bag')}<i data-n="0">0</i></button>`;
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dfa8"/><stop offset="1" stop-color="#b98a3e"/></linearGradient></defs></svg><a class="skip" href="#main">Skip to content</a><div id="bar"></div><div id="glow"></div>
<div id="mb"><a class="lg" href="index.html" aria-label="AURA by VYNC home">${mark}${word}</a><div class="mr"><a href="shop.html?focus=1" aria-label="Search">${ic('search')}</a>${bagBtn()}<button type="button" id="mbt" aria-label="Menu">${ic('menu')}</button></div></div>
<div id="tb"><form id="sf" action="shop.html" method="get" role="search"><input name="q" type="search" placeholder="Search clothes, shoes, bags..." aria-label="Search products" autocomplete="off"><button type="submit" aria-label="Search">${ic('search')}</button></form>${bagBtn()}</div><div id="ov"></div>
<div id="sb"><a class="sbi sblogo" href="index.html" style="--i:0" aria-label="AURA by VYNC home">${mark}<span>${word}<small>by VYNC</small></span></a><div id="sn"><i class="sbind"></i>${NAV.map((n,i)=>`<a class="sbi${n[3]==KEY?' sbon':''}" href="${n[0]}" style="--i:${i+1}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</div>
<button type="button" class="sbi" id="tg" style="--i:11" aria-label="Switch theme">${ic('theme')}<span>Switch theme</span></button><a class="sbi sbcta" href="shop.html" style="--i:12">${ic('shop')}<span>Shop now</span></a></div>
<div id="bgo"></div><div id="bg" role="dialog" aria-modal="true" aria-label="Your bag"><div class="bgh"><h3>Your bag</h3><button type="button" id="bgx" aria-label="Close bag">&times;</button></div><div id="bgl"></div><div class="bgf" id="bgf"></div></div>`);
if(PG==='design'){$$('.sbcta')[0]?.setAttribute('href','shop.html')}
// sidebar indicator + mobile toggle
const sn=$('#sn'),ind=$('.sbind'),links=$$('.sbi',sn),act=$('.sbon',sn);
const mv=el=>{if(!el){ind.style.opacity=0;return}ind.style.opacity=1;ind.style.height=el.offsetHeight+'px';ind.style.transform=`translateY(${el.offsetTop}px)`};mv(act);
links.forEach(l=>l.addEventListener('mouseenter',()=>mv(l)));sn.addEventListener('mouseleave',()=>mv(act));
const sb=$('#sb'),ov=$('#ov'),tgl=o=>{sb.classList.toggle('open',o);ov.classList.toggle('on',o)};$('#mbt').onclick=()=>tgl(!sb.classList.contains('open'));ov.onclick=()=>tgl(0);
// page leave transition (works for links added later too)
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;const u=a.getAttribute('href');if(u[0]=='#'||/^(mailto|tel|https?:|javascript)/.test(u))return;e.preventDefault();document.body.classList.add('lv');setTimeout(()=>location.href=u,280)});
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('lv')});
// bag
const money=n=>'\u20b9'+n.toLocaleString('en-IN'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ld=()=>{try{return JSON.parse(localStorage.getItem('aura-bag')||'[]')}catch(e){return[]}},sv=b=>{try{localStorage.setItem('aura-bag',JSON.stringify(b))}catch(e){}};
const bg=$('#bg'),bgo=$('#bgo');let last=null;
function paint(){const b=ld(),n=b.reduce((s,x)=>s+x.q,0);$$('.bbn i').forEach(i=>{i.textContent=n;i.dataset.n=n});
 $('#bgl').innerHTML=b.length?b.map((x,i)=>`<div class="bl"><b>${esc(x.n)}</b><span>${x.p?money(x.p*x.q):''}</span>${x.o?`<small>${esc(x.o)}</small>`:''}<div class="bq"><button type="button" data-a="dec" data-i="${i}" aria-label="Fewer">&minus;</button><span>${x.q}</span><button type="button" data-a="inc" data-i="${i}" aria-label="More">+</button><button type="button" class="rm" data-a="del" data-i="${i}">Remove</button></div></div>`).join(''):'<p class="be">Your bag is empty.<br>Find something you like and add it here.</p>';
 const tot=b.every(x=>x.p)?b.reduce((s,x)=>s+x.p*x.q,0):0,msg='Hi VYNC, I would like to order from AURA:\n'+b.map((x,i)=>`${i+1}. ${x.n}${x.o?' ('+x.o+')':''} x${x.q}`).join('\n')+(tot?'\nTotal: '+money(tot):'')+'\nPlease confirm the price, delivery and payment.';
 $('#bgf').innerHTML=b.length?`${tot?`<b style="font:600 22px var(--hf)">Total ${money(tot)}</b>`:''}<p>Prices, delivery and payment are confirmed with you on WhatsApp.</p><a class="bgb" href="https://wa.me/917540008916?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Order on WhatsApp</a>`:'<a class="bgb" href="shop.html">Start shopping</a>'}
const open=()=>{last=document.activeElement;paint();bg.classList.add('on');bgo.classList.add('on');$('#bgx').focus()},close=()=>{bg.classList.remove('on');bgo.classList.remove('on');last&&last.focus&&last.focus()};
$$('[data-bag]').forEach(b=>b.onclick=open);$('#bgx').onclick=close;bgo.onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape'&&bg.classList.contains('on'))close()});
$('#bgl').addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const b=ld(),i=+t.dataset.i;if(t.dataset.a==='inc')b[i].q=Math.min(99,b[i].q+1);if(t.dataset.a==='dec')b[i].q--;if(t.dataset.a==='del'||b[i].q<1)b.splice(i,1);sv(b);paint()});
window.AURA={add(it){const b=ld(),k=it.n+'|'+(it.o||''),f=b.find(x=>x.n+'|'+(x.o||'')===k);f?f.q=Math.min(99,f.q+it.q):b.push(it);sv(b);open()},open,close};paint();
// theme shatter
let busy=0;const cur=()=>document.documentElement.dataset.theme||'dark';
$('#tg').onclick=e=>{if(busy)return;busy=1;const to=cur()=='dark'?'light':'dark',x=e.clientX||innerWidth/2,y=e.clientY||innerHeight/2,W=innerWidth,Hh=innerHeight;
if(RM){document.documentElement.dataset.theme=to;try{localStorage.setItem('aura-theme',to)}catch(_){}busy=0;return}
const S=Math.max(70,Math.min(110,W/12|0)),cols=Math.ceil(W/S),rows=Math.ceil(Hh/S),o=document.createElement('div');o.id='sh';o.setAttribute('aria-hidden','true');o.style.gridTemplate=`repeat(${rows},1fr)/repeat(${cols},1fr)`;
const mx=Math.hypot(W,Hh),nc=to=='light'?['#f6eee4','#efe0cc','#e6d2b4']:['#0a0709','#150d10','#1f1217'];
for(let i=0;i<cols*rows;i++){const c=i%cols,r=i/cols|0,d=Math.hypot((c+.5)*W/cols-x,(r+.5)*Hh/rows-y)/mx,t=document.createElement('i');t.style.cssText=`--c:${nc[Math.random()*3|0]};--d:${(d*.75+Math.random()*.08).toFixed(3)}s;--r:${Math.random()*140-70|0}deg`;o.append(t)}
document.body.append(o);
const cv=document.createElement('canvas');cv.id='bt';cv.width=W;cv.height=Hh;document.body.append(cv);const g=cv.getContext('2d'),old=to=='light'?['#f3d79f','#b98a3e','#7a1028','#0a0709']:['#b3791f','#7a4a0c','#d2587a','#f6eee4'];
const P=Array.from({length:170},()=>{const a=Math.random()*6.283,s=Math.random()*14+4;return{x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,r:Math.random()*5+2,a:Math.random()*6,va:Math.random()*.4-.2,c:old[Math.random()*4|0],l:1}});
(function f(){g.clearRect(0,0,W,Hh);let al=0;P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.a+=p.va;p.l-=.011;if(p.l>0){al=1;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=p.l;g.fillStyle=p.c;g.fillRect(-p.r,-p.r/1.6,p.r*2,p.r*1.2);g.restore()}});if(al)requestAnimationFrame(f);else cv.remove()})();
requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('in')));
setTimeout(()=>{document.documentElement.dataset.theme=to;try{localStorage.setItem('aura-theme',to)}catch(_){}o.classList.add('out')},1350);setTimeout(()=>{o.remove();busy=0},2700)};
// progress bar + glow
const bar=$('#bar');addEventListener('scroll',()=>{bar.style.width=scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
if(H&&!RM){const gl=$('#glow');addEventListener('pointermove',e=>{gl.style.opacity=1;gl.style.transform=`translate(${e.clientX}px,${e.clientY}px)`})}
})();
