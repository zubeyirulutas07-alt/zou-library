// motion10.js — datamosh glitch transition (14.12.2026)
(function(){const {ctr,TX,C}=window.__M2;const {Y}=C;
let sd=5;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;
const A=`radial-gradient(circle at 30% 40%,${Y} 0 9%,transparent 10%),linear-gradient(135deg,#185FA5,#5b9ad6 55%,#0d3c6e)`;
const Bbg=`radial-gradient(circle at 70% 60%,#fff1b0 0 8%,transparent 9%),linear-gradient(200deg,#993C1D,#e0763f 60%,#3b1f4a)`;
const cols=6,rows=4,T=[];
for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)T.push({x,y,dx:Math.round(20+rnd()*60),dy:Math.round(-10+rnd()*30),s:(1+rnd()*.8).toFixed(2),d:(rnd()*8).toFixed(1)});
const css='@keyframes §h{0%,30%{filter:none}45%{filter:hue-rotate(40deg) saturate(1.6)}70%{filter:hue-rotate(160deg) saturate(2)}100%{filter:none}}'+
 T.map((t,i)=>`@keyframes §t${i}{0%,${30+ +t.d}%{transform:none;opacity:1}${60+ +t.d}%{transform:translate(${t.dx}px,${t.dy}px) scale(${t.s},1);opacity:.85}${80+ +t.d/2}%,100%{transform:translate(${t.dx*1.8}px,${t.dy*1.5}px) scale(${t.s*1.4},1.1);opacity:0}}`).join('')+
 '@keyframes §b{0%,28%{opacity:0;filter:blur(3px)}40%{opacity:.6}75%,100%{opacity:1;filter:none}}';
const demo=`<div style="position:absolute;inset:0;background:#000"></div><div style="position:absolute;inset:0;background:${Bbg};animation:§b 3.4s ease-in-out infinite"></div><div style="position:absolute;inset:0;animation:§h 3.4s steps(8) infinite">`+
 T.map((t,i)=>`<div style="position:absolute;left:${(t.x*100/cols).toFixed(3)}%;top:${(t.y*100/rows).toFixed(3)}%;width:${(100/cols+.6).toFixed(3)}%;height:${(100/rows+.6).toFixed(3)}%;background:${A};background-size:${cols*100}% ${rows*100}%;background-position:${(t.x*100/(cols-1)).toFixed(2)}% ${(t.y*100/(rows-1)).toFixed(2)}%;mix-blend-mode:hard-light;transform-origin:0 50%;animation:§t${i} 3.4s steps(10,end) infinite"></div>`).join('')+'</div>';
window.__MREG([{g:'Flash and glitch',a:'datamosh-bleed',en:'the pixels of scene A smear and bleed into the motion of scene B (datamosh)',tr:'A sahnesinin pikselleri silinmeden B sahnesinin hareketine akar ve erir (datamosh)',
 ex:'Datamosh transition: drop the keyframe at the cut so scene A\'s pixel blocks keep smearing along scene B\'s motion for half a second, with blocky color shifts, until B resolves cleanly.',
 k:'datamosh bleed pixel smear glitch transition i-frame motion vectors',ae:'Datamosh 2 (aescripts) or Pixel Motion displacement; free: Displacement Map with block noise + Time Displacement',css,demo}],[],'d');
})();
