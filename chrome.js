(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,PG=document.body.dataset.p,H=matchMedia('(hover:hover)').matches;
const IC={home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',crests:'M12 2l3 7 7 .8-5.3 4.7 1.6 7.5L12 18.2 5.7 22l1.6-7.5L2 9.8 9 9z',shop:'M5 8h14l-1 13H6zM9 8a3 3 0 016 0',how:'M12 3a9 9 0 100 18 9 9 0 000-18zM10 8l6 4-6 4z',track:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',me:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',dot:'M12 9a3 3 0 100 6 3 3 0 000-6z',theme:'M20 14A8 8 0 1110 4a7 7 0 0010 10z'};
const ic=k=>`<svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg>`;
const NAV=[['index.html','Home','home','home'],['characters.html','The crests','crests','crests'],['shop.html','Shop','shop','shop'],['chains.html','Chains','dot','chains',1],['wearables.html','Wearables','dot','wearables',1],['gifts.html','Gifts','dot','gifts',1],['drinks.html','Drinks','dot','drinks',1],['how.html','How it works','how','how'],['track.html','Track order','track','track'],['studio.html#create','Your profile','me','me']];
const mark='<svg class="mk" viewBox="0 0 120 146"><g fill="none" stroke="url(#g)" stroke-linecap="round"><circle cx="60" cy="73" r="52" stroke-width="7" stroke-dasharray="270 56.7" transform="rotate(-50 60 73)"/><circle cx="60" cy="73" r="30" stroke-width="4" opacity=".7"/></g><circle cx="60" cy="73" r="9" fill="#d2587a"/><circle cx="67.7" cy="21.6" r="6.5" fill="url(#g)"/></svg>';
const word='<svg class="wm" viewBox="-6 -6 278 72"><g fill="none" stroke="url(#g)" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"><path d="M0,60 L25,0 L50,60 M9.5,38 L40.5,38"/><path d="M74,0 V38 Q74,60 99,60 Q124,60 124,38 V0"/><path d="M148,60 V0 H168 Q190,0 190,17 Q190,34 168,34 H148 M168,34 L192,60"/><path d="M216,60 L241,0 L266,60 M225.5,38 L256.5,38"/></g></svg>';
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dfa8"/><stop offset="1" stop-color="#b98a3e"/></linearGradient></defs></svg><div id="bar"></div><div id="glow"></div>
<div id="mb"><a class="lg" href="index.html">${mark}${word}</a><button id="mbt" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div><div id="ov"></div>
<aside id="sb"><a class="sl lgo" href="index.html" style="--i:0">${mark}<span>${word}<small>by VYNC</small></span></a><nav id="sn"><i class="ind"></i>${NAV.map((n,i)=>`<a class="sl${n[4]?' c':''}${n[3]==PG?' on':''}" href="${n[0]}" style="--i:${i+1}">${ic(n[2])}<span>${n[1]}</span></a>`).join('')}</nav>
<button class="sl" id="tg" style="--i:11" aria-label="Switch theme">${ic('theme')}<span>Switch theme</span></button><a class="sl cta" href="studio.html#create" style="--i:12">${ic('crests')}<span>Design yours</span></a></aside>`);
// sidebar indicator
const sn=$('#sn'),ind=$('.ind'),links=$$('.sl:not(#tg):not(.cta):not(.lgo)',sn),act=$('.sl.on',sn);
const mv=el=>{if(!el){ind.style.opacity=0;return}ind.style.opacity=1;ind.style.height=el.offsetHeight+'px';ind.style.transform=`translateY(${el.offsetTop}px)`};mv(act);
links.forEach(l=>l.addEventListener('mouseenter',()=>mv(l)));sn.addEventListener('mouseleave',()=>mv(act));
const sb=$('#sb'),ov=$('#ov'),tgl=o=>{sb.classList.toggle('open',o);ov.classList.toggle('on',o)};$('#mbt').onclick=()=>tgl(!sb.classList.contains('open'));ov.onclick=()=>tgl(0);
// page leave transition
$$('a[href]').forEach(a=>a.addEventListener('click',e=>{const u=a.getAttribute('href');if(e.metaKey||e.ctrlKey||a.target||u[0]=='#'||/^(mailto|tel|https?:)/.test(u))return;e.preventDefault();document.body.classList.add('lv');setTimeout(()=>location.href=u,300)}));
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('lv')});
// theme shatter
let busy=0;const cur=()=>document.documentElement.dataset.theme||'dark';
$('#tg').onclick=e=>{if(busy)return;busy=1;const to=cur()=='dark'?'light':'dark',x=e.clientX,y=e.clientY,W=innerWidth,Hh=innerHeight;
if(RM){document.documentElement.dataset.theme=to;try{localStorage.setItem('aura-theme',to)}catch(_){}busy=0;return}
const S=Math.max(70,Math.min(110,W/12|0)),cols=Math.ceil(W/S),rows=Math.ceil(Hh/S),o=document.createElement('div');o.id='sh';o.style.gridTemplate=`repeat(${rows},1fr)/repeat(${cols},1fr)`;
const mx=Math.hypot(W,Hh),nc=to=='light'?['#f6eee4','#efe0cc','#e6d2b4']:['#0a0709','#150d10','#1f1217'];
for(let i=0;i<cols*rows;i++){const c=i%cols,r=i/cols|0,d=Math.hypot((c+.5)*W/cols-x,(r+.5)*Hh/rows-y)/mx,t=document.createElement('i');t.style.cssText=`--c:${nc[Math.random()*3|0]};--d:${(d*.75+Math.random()*.08).toFixed(3)}s;--r:${Math.random()*140-70|0}deg`;o.append(t)}
document.body.append(o);
// burst of shards from the click (colours of the theme being left)
const cv=document.createElement('canvas');cv.id='bt';cv.width=W;cv.height=Hh;document.body.append(cv);const g=cv.getContext('2d'),old=to=='light'?['#f3d79f','#b98a3e','#7a1028','#0a0709']:['#b3791f','#7a4a0c','#d2587a','#f6eee4'];
const P=Array.from({length:170},()=>{const a=Math.random()*6.283,s=Math.random()*14+4;return{x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,r:Math.random()*5+2,a:Math.random()*6,va:Math.random()*.4-.2,c:old[Math.random()*4|0],l:1}});
(function f(){g.clearRect(0,0,W,Hh);let al=0;P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.99;p.a+=p.va;p.l-=.011;if(p.l>0){al=1;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.globalAlpha=p.l;g.fillStyle=p.c;g.fillRect(-p.r,-p.r/1.6,p.r*2,p.r*1.2);g.restore()}});if(al)requestAnimationFrame(f);else cv.remove()})();
requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('in')));
setTimeout(()=>{document.documentElement.dataset.theme=to;try{localStorage.setItem('aura-theme',to)}catch(_){}o.classList.add('out')},1350);setTimeout(()=>{o.remove();busy=0},2700)};
const bar=$('#bar');addEventListener('scroll',()=>{bar.style.width=scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100+'%'},{passive:true});
if(H&&!RM){const gl=$('#glow');addEventListener('pointermove',e=>{gl.style.opacity=1;gl.style.transform=`translate(${e.clientX}px,${e.clientY}px)`})}
})();
