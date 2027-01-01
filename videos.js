// videos.js - card previews are videos exported from After Effects (29.12.2026).
// Every motion, transition and caption card shows videos/<call name>.jpg and plays
// videos/<call name>.mp4 on a loop while the cursor is on the card.
// The principle cards still use their code demos; those loop the same way.
(function(){
for(const L of [window.MOTION,window.STYLES,window.TRANSITIONS,window.CAPTIONS])(L||[]).forEach(r=>{
 r.demo=`<video class="aev" data-v="${r.a}" muted playsinline preload="none" tabindex="-1"></video>`});
const st=document.createElement('style');st.textContent='.mv video.aev{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#0b0d14}';document.head.appendChild(st);
// stills load only near the screen
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on){v.poster='videos/'+v.dataset.v+'.jpg';io.unobserve(v)}}),{rootMargin:'500px 0px'});

// ---- code demos: hold a still pose, loop on demand
const anims=el=>el.getAnimations({subtree:true}).filter(a=>a.effect&&a.effect.getTiming().iterations===Infinity);
const cycle=as=>Math.max(...as.map(a=>+a.effect.getTiming().duration||0));
function pose(el){const as=anims(el);if(!as.length)return;const t=cycle(as)*.5;as.forEach(a=>{a.pause();a.currentTime=t})}
// principle-value-change counts with script instead of CSS
function count(el){const t0=performance.now();(function f(now){if(el._stop)return;const p=Math.min(1,Math.max(0,(now-t0)%2400/1100)),e=1-Math.pow(1-p,3);el.textContent=Math.round(120+780*e);requestAnimationFrame(f)})(t0)}

const prev=window.motionAfter;
window.motionAfter=function(root){
 root.querySelectorAll('[data-z="pv-value"]').forEach(e=>{e.dataset.done=1;e.textContent='900'});
 if(prev)prev(root);
 io.disconnect();root.querySelectorAll('video.aev').forEach(v=>io.observe(v));
 root.querySelectorAll('.dm').forEach(pose)};

let hot=null;
function stop(c){if(!c)return;
 const v=c.querySelector('video.aev');
 if(v){if(v.getAttribute('src')){v.pause();v.removeAttribute('src');v.load()}return}   // back to the still
 const n=c.querySelector('[data-z="pv-value"]');if(n){n._stop=true;n.textContent='900';return}
 const d=c.querySelector('.dm');if(d)pose(d)}
function start(c){
 const v=c.querySelector('video.aev');
 if(v){v.muted=true;v.loop=true;v.src='videos/'+v.dataset.v+'.mp4';v.play().catch(()=>{});return}
 const n=c.querySelector('[data-z="pv-value"]');if(n){n._stop=false;count(n);return}
 const d=c.querySelector('.dm'),as=d?anims(d):[];if(!as.length)return;
 as.forEach(a=>{a.currentTime=0;a.play()})}
const set=c=>{if(c===hot)return;stop(hot);hot=c;if(c)start(c)};
const cardOf=t=>{const x=t.closest&&t.closest('.c');return x};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')set(cardOf(e.target))});
document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')set(null)});
// touch screens have no cursor: a tap on the preview plays it, a second tap stops it
document.addEventListener('click',e=>{if(e.pointerType!=='touch'||!e.target.closest('.mv'))return;const c=cardOf(e.target);set(c===hot?null:c)});
})();
