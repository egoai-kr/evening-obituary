(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const header=$('header'),hamb=$('#hamb'),navs=all('nav a'),slides=all('.slide'),thumbs=all('.stills button'),movie=$('video'),chapters=all('[data-time]'),tabs=all('[role=tab]');
let current=0;
slides.forEach(slide=>slide.style.setProperty('--art','url("'+slide.firstElementChild.src+'")'));
function show(i){
 current=(i+slides.length)%slides.length;
 slides.forEach((s,j)=>{s.classList.toggle('live',j===current);thumbs[j].setAttribute('aria-pressed',j===current)});
 $('#num').textContent=String(current+1).padStart(2,'0');$('#stillname').textContent=thumbs[current].getAttribute('aria-label')
}
thumbs.forEach((b,i)=>b.onclick=()=>show(i));
$('#prev').onclick=()=>show(current-1);$('#next').onclick=()=>show(current+1);
function menu(on){hamb.setAttribute('aria-expanded',on);hamb.setAttribute('aria-label',on?'메뉴 닫기':'메뉴 열기');header.classList.toggle('open',on);paint()}
function paint(){header.classList.toggle('solid',scrollY>38||header.classList.contains('open'));let sel=navs.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.35).pop();navs.forEach(a=>a.setAttribute('aria-current',sel===a))}
hamb.onclick=()=>menu(!header.classList.contains('open'));
header.querySelectorAll('a').forEach(a=>a.onclick=()=>menu(false));
document.addEventListener('click',e=>{if(!header.contains(e.target)&&header.classList.contains('open'))menu(false)});
addEventListener('scroll',paint,{passive:true});paint();
function select(i,focus=false){tabs.forEach((tab,j)=>{tab.setAttribute('aria-selected',j===i);tab.tabIndex=i===j?0:-1;document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==j});if(focus)tabs[i].focus({preventScroll:true})}
tabs.forEach((b,i)=>b.onclick=()=>select(i));select(0);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 let dir=e.key==='ArrowLeft'?-1:1;
 if(tabs.includes(e.target)){e.preventDefault();select((tabs.indexOf(e.target)+dir+tabs.length)%tabs.length,true)}
 else if(thumbs.includes(e.target)||e.target.closest('.counter')||(e.target===document.body&&scrollY<innerHeight*.6)){show(current+dir);if(thumbs.includes(e.target))thumbs[current].focus({preventScroll:true})}
});
let initial=0;
$('.hero').addEventListener('touchstart',e=>{initial=e.touches[0].clientX},{passive:true});
$('.hero').addEventListener('touchend',e=>{let x=e.changedTouches[0].clientX-initial;if(Math.abs(x)>90)show(current+(x>0?-1:1))},{passive:true});
function mark(){
 let active=chapters.filter(b=>+b.dataset.time<=movie.currentTime).pop();
 chapters.forEach(b=>b.setAttribute('aria-current',b===active))
}
// Join the original MP4 segments before native playback and seeking.
let loadJob=null, playID=0;
const indicator=$('#loading');
function prepare(){
 if(loadJob) return loadJob;
 const task=async()=>{
   const parts=Array(10);let i=0;
   async function fetchPart(){
     while(i<parts.length){
       const n=i++;
       const res=await fetch('media/film-'+String(n).padStart(2,'0')+'.bin');
       if(!res.ok)throw Error('Film part unavailable');
       const b=await res.arrayBuffer();
       if(b.byteLength!==(n===9?1963102:2000000))throw Error('Incomplete media');
       parts[n]=b;
     }
   }
   await Promise.all(Array.from({length:4},fetchPart));
   const blob=new Blob(parts,{type:'video/mp4'});
   movie.src=URL.createObjectURL(blob);
   await new Promise((resolve,reject)=>{
     movie.addEventListener('loadedmetadata',resolve,{once:true});
     movie.addEventListener('error',reject,{once:true});
     movie.load();
   });
 };
 loadJob=task().catch(e=>{loadJob=null;throw e});
 return loadJob;
}
async function play(t,jump){
 const id=++playID;
 if(jump)$('#film').scrollIntoView({block:'start'});
 indicator.hidden=false;$('#fallback').hidden=true;
 try{
   await prepare();
   if(id!==playID)return;
   movie.currentTime=t;mark();
   await movie.play();
 }catch(e){
   if(e.name==='NotAllowedError'){$('.bigplay').hidden=true;movie.controls=true;}
   else if(e.name!=='AbortError')$('#fallback').hidden=false;
 }finally{if(id===playID)indicator.hidden=true}
}
if(!navigator.connection?.saveData)prepare().catch(()=>{});
$('.start').onclick=()=>play(0,true);$('.bigplay').onclick=()=>play(0,false);
chapters.forEach(b=>b.onclick=()=>play(+b.dataset.time,innerWidth<741));
all('[data-seek]').forEach(b=>b.onclick=()=>play(+b.dataset.seek,true));
movie.addEventListener('play',()=>{$('.bigplay').hidden=true;$('#fallback').hidden=true});
movie.addEventListener('ended',()=>$('.bigplay').hidden=false);
movie.addEventListener('error',()=>$('#fallback').hidden=false);
movie.addEventListener('timeupdate',mark);
$('.split input').oninput=e=>$('.split').style.setProperty('--x',e.target.value+'%');
})();
