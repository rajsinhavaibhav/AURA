/* AURA motion: scroll reveal + card tilt */
(()=>{const els=document.querySelectorAll('.pc,.card,.sec h2');
if('IntersectionObserver'in window){const io=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>{e.classList.add('rv');io.observe(e)})}
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.pc,.card').forEach(c=>{c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});c.addEventListener('pointerleave',()=>c.style.transform='')})})();
