(() => {
 'use strict';
 const root=document.documentElement, reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduce.matches;
 root.classList.add('js');
 // A deterministic, tiny print-grain tile and a sparse distressed-ink mask.
 // Generated once; no external images or animated noise.
 try {
   const n=document.createElement('canvas'); n.width=n.height=184;
   const g=n.getContext('2d'), pixels=g.createImageData(184,184);
   let seed=581;
   const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
   for(let i=0;i<pixels.data.length;i+=4){
     const light=rnd()>.54?220:0;
     pixels.data[i]=light; pixels.data[i+1]=light; pixels.data[i+2]=light;
     pixels.data[i+3]=Math.floor(rnd()*31);
   }
   g.putImageData(pixels,0,0);
   for(let i=0;i<90;i++){
     g.fillStyle=i%2?'#e8ebc820':'#00000028';
     g.fillRect(rnd()*184,rnd()*184,1+rnd()*2,1+rnd()*4);
   }
   root.style.setProperty('--grain','url("'+n.toDataURL('image/png')+'")');
   const m=document.createElement('canvas');m.width=m.height=240;
   const k=m.getContext('2d');k.fillStyle='#000';k.fillRect(0,0,240,240);
   k.globalCompositeOperation='destination-out';
   for(let i=0;i<1800;i++){k.globalAlpha=.15+rnd()*.85;k.fillRect(rnd()*240,rnd()*240,.4+rnd()*1.8,.4+rnd()*2)}
   for(let i=0;i<20;i++){k.globalAlpha=.45+rnd()*.38;k.fillRect(rnd()*240,rnd()*240,2+rnd()*9,.5+rnd()*1.6)}
   root.style.setProperty('--inkmask','url("'+m.toDataURL('image/png')+'")');
 } catch (_) { /* the artwork and type remain readable with the default CSS */ }
 const setMotion=(v)=>{paused=v;root.classList.toggle('motion-paused',v)};
 setMotion(paused);reduce.addEventListener?.('change',e=>setMotion(e.matches));
 const reveals=document.querySelectorAll('.reveal');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.06,rootMargin:'0px 0px 30px 0px'});reveals.forEach(e=>io.observe(e));}
 else reveals.forEach(e=>e.classList.add('visible'));
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const id=a.getAttribute('href').slice(1),el=document.getElementById(id);if(el)el.querySelectorAll('.reveal').forEach(x=>x.classList.add('visible'))}));
 const progress=document.querySelector('.progress');const scroll=()=>{let h=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform='scaleX('+Math.max(0,Math.min(1,window.scrollY/(h||1)))+')';const link=[...document.querySelectorAll('.nav nav a')];let at=window.scrollY+Math.min(window.innerHeight*.35,260),active='';for(const id of ['about','work','disclosure']){if(at>=document.getElementById(id).offsetTop)active='#'+id;}link.forEach(a=>{const on=a.getAttribute('href')===active;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})};addEventListener('scroll',scroll,{passive:true});scroll();
 if(matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('.project-card').forEach(a=>{const card=a.querySelector('.cover');a.addEventListener('pointermove',e=>{if(paused)return;let r=card.getBoundingClientRect(),x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));card.style.setProperty('--rx',((.5-y)*4)+'deg');card.style.setProperty('--ry',((x-.5)*5)+'deg');a.style.setProperty('--x',(x*100)+'%');a.style.setProperty('--y',(y*100)+'%')});a.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')})});
 }

 // Preserve only the original thin orbital traces, without the wireframe.
 const hero=document.querySelector('.hero'), traces=document.querySelector('.hero-traces');
 function drawTraces(){
   const ctx=traces.getContext('2d');
   if(!ctx)return;
   const {width:w,height:h}=hero.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
   traces.width=w*dpr;traces.height=h*dpr;
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const mobile=w<650,R=Math.min(w*(mobile?.56:.38),h*.59);
   const cx=w*.76,cy=h*(mobile?.35:.46);
   ctx.lineWidth=1;
   for(let i=0;i<3;i++){
     ctx.strokeStyle='rgba(205,255,110,'+(.28-i*.055)+')';
     ctx.beginPath();
     ctx.ellipse(cx,cy,R*(1.13+i*.08),R*(.55+i*.09),-.5+i*.13,0,Math.PI*2);
     ctx.stroke();
   }
 }
 addEventListener('resize',drawTraces,{passive:true});drawTraces();
})();
