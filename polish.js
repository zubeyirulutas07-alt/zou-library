// polish.js — better versions of weak cards, plus After Effects notes for every card that had none (28.12.2026).
// Load after every motion*.js, captions.js and plugins.js, before sections.js. Call names never change here.
(function(){
const ALL=()=>[...(window.MOTION||[]),...(window.PRINCIPLES||[]),...(window.CAPTIONS||[])];
const by={};ALL().forEach(r=>by[r.a]=r);

// 1) Hold before the fade. 28 demos wrote opacity only on their last keyframe, so the browser faded them
//    through the whole loop. Give the stop before it the full value: move, hold, then fade.
for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}
 for(const k of rs){if(k.type!==7)continue;
  const st=[...k.cssRules].flatMap(f=>f.keyText.split(',').map(x=>({p:parseFloat(x),f}))).sort((a,b)=>a.p-b.p);
  const L=st[st.length-1],V=st[st.length-2];
  if(!L||!V||L.p!==100||L.f.style.opacity===''||+L.f.style.opacity>.1||V.f.style.opacity!==''||V.p<55)continue;
  const had=st.filter(s=>s.f.style.opacity!==''&&s!==L);
  V.f.style.opacity=had.length?had[had.length-1].f.style.opacity:'1';
 }}

// 2) Rebuilt demos
const Y='#ffd200',P2='#7F77DD',P3='#AFA9EC',G1='#5f5a63',A='#185FA5',Bc='#993C1D',MUT='#a59fa9';
let css='';
const set=(a,c,demo)=>{const r=by[a];if(!r)return;const id='pl_'+a.replace(/\W/g,'_');css+=c.replace(/§/g,id);r.demo=demo.replace(/§/g,id)};
const sub=(a,c,f)=>{const r=by[a];if(!r)return;const id='pl_'+a.replace(/\W/g,'_');css+=c.replace(/§/g,id);r.demo=f(r.demo).replace(/§/g,id)};
const abs='position:absolute;inset:0;',mid=abs+'display:flex;align-items:center;justify-content:center;',T='font:700 22px Inter Tight,Inter,sans-serif;letter-spacing:-.01em;';
const scene=(bg,l,an)=>`<div style="${mid}background:${bg};${an?'animation:'+an:''}"><span style="${T}">${l}</span></div>`;
const lab=(t,top,c)=>`<span style="position:absolute;left:8px;top:${top};font:600 11px Inter,sans-serif;color:${c||MUT}">${t}</span>`;
const cur=x=>`<svg viewBox="0 0 20 20" style="position:absolute;width:16px;height:16px;${x}"><path d="M2 1 L2 16 L6 12 L9 18 L11.5 17 L8.6 11 L14 11 Z" fill="#fff" stroke="#17141a"/></svg>`;

set('motion-text-mask-transition','@keyframes §z{0%,18%{transform:scale(1)}62%,96%{transform:scale(34)}100%{transform:scale(1)}}@keyframes §l{0%,60%{opacity:0}70%,94%{opacity:1}100%{opacity:0}}@keyframes §a{0%,20%{opacity:1}32%,100%{opacity:0}}',
 `<div style="${abs}background:${A}"></div><span style="position:absolute;left:10px;top:8px;${T}font-size:15px;animation:§a 3.4s linear infinite">A</span><div style="position:absolute;left:50%;top:50%;width:0;height:0;animation:§z 3.4s cubic-bezier(.7,0,.6,1) infinite"><div style="position:absolute;left:-7px;top:-20px;width:14px;height:40px;background:${Bc}"></div><b style="position:absolute;right:12px;top:-32px;font:900 55px/64px Inter,sans-serif;color:${Bc}">W</b><b style="position:absolute;left:12px;top:-32px;font:900 55px/64px Inter,sans-serif;color:${Bc}">N</b></div><div style="${mid}animation:§l 3.4s linear infinite"><span style="${T}">B</span></div>`);

set('motion-paper-fold','@keyframes §f{0%,15%{transform:rotateX(0)}50%,100%{transform:rotateX(180deg)}}@keyframes §u{0%,56%{transform:none}80%,100%{transform:translateY(-62%)}}',
 scene(Bc,'B')+`<div style="${abs}perspective:500px;animation:§u 3.4s cubic-bezier(.6,0,.3,1) infinite"><div style="position:absolute;left:0;right:0;top:0;height:50%;overflow:hidden"><div style="position:absolute;left:0;right:0;top:0;height:200%;display:flex;align-items:center;justify-content:center;background:${A}"><span style="${T}">A</span></div></div><div style="position:absolute;left:0;right:0;top:50%;height:50%;transform-origin:50% 0;transform-style:preserve-3d;animation:§f 3.4s cubic-bezier(.6,0,.3,1) infinite"><div style="${abs}overflow:hidden;backface-visibility:hidden"><div style="position:absolute;left:0;right:0;top:-100%;height:200%;display:flex;align-items:center;justify-content:center;background:${A}"><span style="${T}">A</span></div></div><div style="${abs}backface-visibility:hidden;transform:rotateX(180deg);background:linear-gradient(#dfe7f1,#b9c7d8);box-shadow:0 0 14px rgba(0,0,0,.4)"></div></div></div>`);

{const hx=[];for(let r=0;r<6;r++)for(let c=0;c<9;c++){const x=c*34.64-18+(r%2?17.32:0),y=r*30-6;const d=Math.hypot(x-120,(y-67))/150;const pts=[0,1,2,3,4,5].map(i=>{const a=(60*i-90)*Math.PI/180;return (x+20.6*Math.cos(a)).toFixed(1)+','+(y+20.6*Math.sin(a)).toFixed(1)}).join(' ');hx.push(`<polygon points="${pts}" fill="${Bc}" style="transform-box:fill-box;transform-origin:center;animation:§h 3.6s cubic-bezier(.3,1.3,.5,1) ${(d*.7).toFixed(2)}s infinite backwards"/>`)}
set('motion-hex-reveal','@keyframes §h{0%,10%{transform:scale(0)}30%,76%{transform:scale(1)}80%,100%{transform:scale(0)}}@keyframes §l{0%,44%{opacity:0}52%,74%{opacity:1}78%,100%{opacity:0}}',
 scene(A,'A')+`<svg viewBox="0 0 240 135" preserveAspectRatio="xMidYMid slice" style="${abs}width:100%;height:100%">${hx.join('')}</svg><div style="${mid}animation:§l 3.6s linear infinite"><span style="${T}">B</span></div>`);}

{const man=(h,b)=>`<div style="position:absolute;left:50%;top:20%;width:32px;height:36px;margin-left:-16px;border-radius:50%;background:${h}"></div><div style="position:absolute;left:50%;top:52%;width:88px;height:60%;margin-left:-44px;border-radius:42px 42px 0 0;background:${b}"></div>`,g='linear-gradient(#D4537E,#f0a060)';
set('principle-silhouette-cue','@keyframes §k{0%,45%{opacity:0;transform:scale(.94)}47%,56%{opacity:1;transform:none}57%,100%{opacity:0}}@keyframes §b{0%,56.9%{opacity:0}57%,97%{opacity:1}100%{opacity:0}}',
 `<div style="${abs}background:${P2}"><div style="position:absolute;left:22%;right:22%;top:26%;bottom:26%;border-radius:8px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;font:700 13px Inter,sans-serif">graphic</div></div><div style="${abs}animation:§k 3s linear infinite">${man(g,g)}</div><div style="${abs}background:${A};animation:§b 3s linear infinite">${man('#e3b592','#17243a')}</div>`);}

set('motion-spotlight-sweep','@keyframes §s{0%,100%{clip-path:circle(30px at 16% 50%)}50%{clip-path:circle(30px at 84% 50%)}}@keyframes §g{0%,100%{left:16%}50%{left:84%}}',
 `<div style="position:absolute;top:50%;width:110px;height:110px;margin:-55px;border-radius:50%;background:radial-gradient(circle,rgba(255,243,160,.32),transparent 68%);animation:§g 3.6s ease-in-out infinite"></div><div style="${mid}${T}font-size:32px;color:#37323c">REVEAL</div><div style="${mid}${T}font-size:32px;color:#fff3a0;animation:§s 3.6s ease-in-out infinite">REVEAL</div>`);

{const ui=(l,b)=>`<div style="position:absolute;inset:14% 10%;border:1px solid ${l};border-radius:8px;background-image:linear-gradient(${l} 1px,transparent 1px),linear-gradient(90deg,${l} 1px,transparent 1px);background-size:16px 16px"></div><div style="position:absolute;left:18%;top:28%;width:26%;height:18%;border-radius:4px;background:${b}"></div><div style="position:absolute;left:54%;top:52%;width:28%;height:20%;border-radius:4px;background:${b}"></div>`;
set('motion-cursor-spotlight','@keyframes §c{0%,100%{clip-path:circle(38px at 28% 38%)}50%{clip-path:circle(38px at 70% 62%)}}@keyframes §p{0%,100%{left:28%;top:38%}50%{left:70%;top:62%}}',
 ui('#26222b','#2b2630')+`<div style="${abs}animation:§c 4s ease-in-out infinite">${ui('#6d6677',P2)}</div><div style="position:absolute;width:96px;height:96px;margin:-48px;border-radius:50%;background:radial-gradient(circle,rgba(175,169,236,.28),transparent 70%);animation:§p 4s ease-in-out infinite"></div>`+cur('animation:§p 4s ease-in-out infinite'));}

set('motion-light-sweep','@keyframes §s{0%,20%{background-position:130% 0}65%,100%{background-position:-60% 0}}',
 `<div style="${mid}"><span style="${T}font-size:34px;font-weight:800;color:transparent;background:linear-gradient(105deg,#c99a00 42%,#fffbe0 50%,#c99a00 58%) 130% 0/260% 100%;-webkit-background-clip:text;background-clip:text;animation:§s 2.8s cubic-bezier(.5,0,.3,1) infinite">GOLD</span></div>`);

set('motion-dot-grid-bg','@keyframes §d{to{background-position:28px 14px}}@keyframes §g{0%,100%{opacity:.25}50%{opacity:.7}}',
 `<div style="${abs}background:#0d0c10 radial-gradient(#3a3540 1.2px,transparent 1.4px) 0 0/14px 14px;animation:§d 6s linear infinite"></div><div style="${abs}background:radial-gradient(circle at 50% 50%,rgba(255,210,0,.2),transparent 55%);animation:§g 4s ease-in-out infinite"></div><div style="${mid}gap:6px">${['#f3f0ea',Y,'#f3f0ea'].map(c=>`<div style="width:34px;height:34px;border-radius:6px;background:${c}"></div>`).join('')}</div>`);

set('motion-gradient-bg','@keyframes §g{0%,100%{background-position:0% 30%}50%{background-position:100% 70%}}',
 `<div style="${abs}background:linear-gradient(125deg,#AFA9EC,#85B7EB,#c9b8f5,#9fd0f5);background-size:260% 260%;animation:§g 7s ease-in-out infinite"></div>`);

set('principle-smear-frames','@keyframes §n{0%,30%{transform:translateX(0)}30.1%,37%{transform:translateX(56px)}37.1%,80%{transform:translateX(112px)}80.1%,87%{transform:translateX(56px)}87.1%,100%{transform:translateX(0)}}@keyframes §s{0%,30%{transform:translateX(0)}30.1%,37%{transform:translateX(56px) scale(5,.72)}37.1%,80%{transform:translateX(112px)}80.1%,87%{transform:translateX(56px) scale(5,.72)}87.1%,100%{transform:translateX(0)}}',
 lab('no smear','14%')+lab('smear','56%',Y)+`<div style="position:absolute;left:18%;top:28%;width:22px;height:22px;border-radius:50%;background:${MUT};animation:§n 2.6s steps(1) infinite"></div><div style="position:absolute;left:18%;top:70%;width:22px;height:22px;border-radius:50%;background:${Y};animation:§s 2.6s steps(1) infinite"></div>`);

set('principle-rhythm','@keyframes §a{0%,8%{transform:scale(0)}13%,92%{transform:scale(1)}100%{transform:scale(0)}}@keyframes §b{0%,18%{transform:scale(0)}23%,92%{transform:scale(1)}100%{transform:scale(0)}}@keyframes §c{0%,42%{transform:scaleX(0)}80%,92%{transform:scaleX(1)}100%{transform:scaleX(0)}}',
 `<div style="position:absolute;left:14%;top:38%;width:26px;height:26px;border-radius:6px;background:${Y};animation:§a 3.4s ease-out infinite"></div><div style="position:absolute;left:29%;top:38%;width:26px;height:26px;border-radius:6px;background:${Y};animation:§b 3.4s ease-out infinite"></div><div style="position:absolute;left:46%;right:12%;top:38%;height:26px;border-radius:6px;background:${P2};transform-origin:0 50%;animation:§c 3.4s ease-in-out infinite"></div><div style="position:absolute;left:14%;top:66%;font:600 11px Inter,sans-serif;color:${MUT};word-spacing:3px">hit hit · wait · slow</div>`);

set('principle-contrast-of-speed','@keyframes §k{0%{left:34%}90%,100%{left:86%}}@keyframes §h{0%,62%{left:34%;transform:none}66%{left:62%;transform:scale(2.2,.7)}70%,100%{left:86%;transform:none}}',
 lab('constant','27%')+lab('hold → hit','65%',Y)+`<div style="position:absolute;top:24%;width:22px;height:22px;border-radius:6px;background:${MUT};animation:§k 3s linear infinite"></div><div style="position:absolute;top:62%;width:22px;height:22px;border-radius:6px;background:${Y};animation:§h 3s linear infinite"></div>`);

{const n=11,e=t=>t*t*(3-2*t);set('principle-spacing','@keyframes §m{from{left:8%}to{left:84%}}',
 Array.from({length:n},(_,i)=>`<div style="position:absolute;left:${(8+76*e(i/(n-1))).toFixed(1)}%;top:42%;width:16px;height:16px;border-radius:50%;background:rgba(255,210,0,.2)"></div>`).join('')+`<div style="position:absolute;top:42%;width:16px;height:16px;border-radius:50%;background:${Y};animation:§m 1.6s cubic-bezier(.37,0,.63,1) infinite alternate"></div><div style="position:absolute;left:8%;right:9%;top:66%;display:flex;justify-content:space-between;font:600 11px Inter,sans-serif;color:${MUT}"><span>slow</span><span style="color:${Y}">fast</span><span>slow</span></div>`);}

const head='@keyframes §h{0%{left:12%}100%{left:88%}}@keyframes §b{0%,50%{opacity:0}50.1%,100%{opacity:1}}',line=(t,b)=>`<div style="position:absolute;top:${t};bottom:${b};width:2px;background:#fff;animation:§h 2.6s linear infinite"></div>`,sw=`<div style="position:absolute;left:50%;top:8%;width:36px;height:20px;margin-left:-18px;border-radius:4px;background:${A}"></div><div style="position:absolute;left:50%;top:8%;width:36px;height:20px;margin-left:-18px;border-radius:4px;background:${Bc};animation:§b 2.6s steps(1) infinite"></div>`;
sub('principle-sound-the-transition',head,d=>d+sw+line('30%','30%'));
sub('principle-hide-the-cut',head,d=>d+sw+line('34%','40%'));

{const gear=(cx,cy,N,m,col,rot,dur,dir)=>{const r=N*m/2,ro=r+m*.8,ri=r-m*.95,p=[];for(let k=0;k<N;k++){const c=k*360/N,s=360/N;[[-.36,ri],[-.17,ro],[.17,ro],[.36,ri]].forEach(([f,R])=>{const a=(c+f*s)*Math.PI/180;p.push((R*Math.cos(a)).toFixed(2)+','+(R*Math.sin(a)).toFixed(2))})}
 return `<g transform="translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${rot.toFixed(2)})"><g style="animation:§${dir} ${dur.toFixed(3)}s linear infinite"><polygon points="${p.join(' ')}" fill="${col}"/><circle r="${(r*.32).toFixed(1)}" fill="#0c0b0e"/></g></g>`};
const R=d=>d*Math.PI/180,m=4.6,N1=14,N2=10,N3=8,al=-28,be=42,T1=9,x1=76,y1=78,d12=(N1+N2)*m/2,d23=(N2+N3)*m/2,x2=x1+d12*Math.cos(R(al)),y2=y1+d12*Math.sin(R(al)),x3=x2+d23*Math.cos(R(be)),y3=y2+d23*Math.sin(R(be));
const r2=al+180+180/N2,dd=be-r2,r3=be+180+dd*N2/N3+180/N3;
set('motion-gear-train','@keyframes §r{to{transform:rotate(360deg)}}@keyframes §l{to{transform:rotate(-360deg)}}',
 `<svg viewBox="0 0 240 135" style="${abs}width:100%;height:100%">${gear(x1,y1,N1,m,Y,al,T1,'r')}${gear(x2,y2,N2,m,P2,r2,T1*N2/N1,'l')}${gear(x3,y3,N3,m,'#5DCAA5',r3,T1*N3/N1,'r')}</svg>`);}

set('motion-sticker-peel','@keyframes §c{0%,18%{clip-path:polygon(0 0,150px 0,126px 100%,0 100%)}66%,86%{clip-path:polygon(0 0,-10px 0,-34px 100%,0 100%)}100%{clip-path:polygon(0 0,150px 0,126px 100%,0 100%)}}@keyframes §f{0%,18%{transform:translateX(140px) skewX(-27deg);opacity:0}24%{opacity:1}62%{opacity:1}66%,100%{transform:translateX(-22px) skewX(-27deg);opacity:0}}',
 `<div style="${mid}"><div style="position:relative;width:120px;height:48px;display:flex;align-items:center;justify-content:center;font:800 24px Inter,sans-serif;color:#f3f0ea">SALE<div style="${abs}border-radius:8px;background:${Y};color:#17141a;display:flex;align-items:center;justify-content:center;font:700 13px Inter,sans-serif;animation:§c 3.6s cubic-bezier(.6,0,.3,1) infinite">peel me</div><div style="position:absolute;left:-12px;top:-1px;width:24px;height:50px;border-radius:3px;background:linear-gradient(90deg,#b98f00,#fff6c4 45%,#e8dca0);box-shadow:-5px 3px 8px rgba(0,0,0,.45);animation:§f 3.6s cubic-bezier(.6,0,.3,1) infinite"></div></div></div>`);

{const wing=s=>`<g style="transform-origin:0 0;animation:§${s} .42s ease-in-out infinite alternate"><path d="M0 0 C${s=='l'?'-6 -20 -26 -20 -24 -6 C-23 2 -10 4 0 3':'6 -20 26 -20 24 -6 C23 2 10 4 0 3'}Z" fill="#D4537E"/><path d="M0 2 C${s=='l'?'-12 3 -20 10 -14 17 C-9 21 -2 12 0 6':'12 3 20 10 14 17 C9 21 2 12 0 6'}Z" fill="#f0a060"/></g>`;
set('motion-butterfly','@keyframes §f{0%{transform:translate(-30px,30px) rotate(24deg)}22%{transform:translate(48px,-16px) rotate(8deg)}46%{transform:translate(104px,18px) rotate(30deg)}72%{transform:translate(168px,-18px) rotate(10deg)}100%{transform:translate(290px,14px) rotate(26deg)}}@keyframes §l{to{transform:scaleX(.22)}}@keyframes §r{to{transform:scaleX(.22)}}',
 `<div style="position:absolute;left:0;top:50%;animation:§f 5s ease-in-out infinite"><svg viewBox="-30 -24 60 48" width="60" height="48" style="display:block;margin-top:-24px;overflow:visible">${wing('l')}${wing('r')}<rect x="-1.5" y="-8" width="3" height="20" rx="1.5" fill="#f3f0ea"/></svg></div>`);}

set('motion-file-upload','@keyframes §f{0%,8%{transform:translateY(34px);opacity:1}34%{transform:translateY(-4px) scale(.6);opacity:1}38%,100%{transform:translateY(-4px) scale(.4);opacity:0}}@keyframes §p{0%,36%{transform:scaleX(0)}74%,94%{transform:scaleX(1)}100%{transform:scaleX(0)}}@keyframes §k{0%,74%{transform:scale(0)}80%{transform:scale(1.2)}84%,94%{transform:scale(1)}100%{transform:scale(0)}}',
 `<div style="position:absolute;left:50%;top:44%;width:20px;height:25px;margin:-12px 0 0 -10px;border-radius:3px;background:${Y};animation:§f 3.6s cubic-bezier(.5,0,.3,1) infinite"></div><svg viewBox="0 0 80 50" style="position:absolute;left:50%;top:18%;width:80px;margin-left:-40px"><path d="M22 44 a15 15 0 0 1-2-30 a21 21 0 0 1 40-2 a16 16 0 0 1 0 32Z" fill="rgba(216,219,226,.94)"/></svg><div style="position:absolute;left:50%;top:74%;width:84px;height:5px;margin-left:-42px;border-radius:3px;background:#2c2830;overflow:hidden"><div style="height:100%;background:#5DCAA5;transform-origin:0 50%;animation:§p 3.6s ease-out infinite"></div></div><div style="position:absolute;left:50%;top:32%;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:#1D9E75;color:#fff;font:800 14px/26px Inter,sans-serif;text-align:center;animation:§k 3.6s ease-out infinite">✓</div>`);

sub('motion-frame-draw-in','@keyframes §s{0%{stroke-dashoffset:372;opacity:1}30%,88%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}',d=>d.replace('stroke-dasharray="340"','stroke-dasharray="372"').replace('fm19_s','§s'));
sub('motion-on-twos','@keyframes §m{0%,100%{transform:translateX(0)}50%{transform:translateX(104px)}}',d=>d.replace(/zm12_m/g,'§m').replace(/left:12%/g,'left:7%'));
sub('motion-direction-cut','',d=>d.replace('>A</span>','></span>').replace('>B</span>','></span>'));
// the reel landed on QQQQ: put the real letter where each reel stops
sub('motion-slot-text','',d=>d.replace(/>Q(<\/span>.*?>7<\/span>.*?>X<\/span><span[^>]*>)(\w)(?=<\/span>)/g,(m,a,l)=>'>'+l+a+'Q'));
sub('motion-delay','',d=>d.replace('top:22%','top:16%').replace('top:56%','top:44%').replace('top:90%','top:72%'));
sub('motion-melt-text','',d=>d.replace('stdDeviation="2.5"','stdDeviation="1.1"').replace('18 -7','9 -3'));
sub('principle-same-door-every-chapter','',d=>d.replace('display:inline-block;width:10px','display:inline-block;width:10px;height:13px;vertical-align:-3px'));
{const st=document.createElement('style');st.textContent=css;document.head.appendChild(st)}

// 3) After Effects notes (only filled in where a card had none)
const AE=`
infinity-trail|Draw the ∞ as a mask path, copy it to Position, tick Rove Across Time for even speed. Trail: duplicate the dot 8-10 times, each 2 frames later and 85% of the size
delay|Key the first layer, then on the others: thisComp.layer(index-1).transform.position.valueAtTime(time-3*thisComp.frameDuration)
track-tag|Track the subject with Mocha or Track Motion onto a null, parent the tag to the null. Offset the tag about 80 px up so it never covers the face
slide-in|Position from off-frame to rest in 14-18 frames, landing influence 80-90%. Motion Blur on. Hold at least 1 s before the exit
pop-up|Scale 0 → 110 → 100 over 8 + 5 frames, opacity 0 → 100 in the first 3
type-out|Text animator Opacity 0 with a Range Selector, Smoothness 0, Start 0 → 100. 12-16 characters per second. Cursor: a solid blinking every 15 frames
sequence|Animate one piece, copy its keys to the rest, then Animation > Keyframe Assistant > Sequence Layers, or slide each layer 3-5 frames
number-roll|Slider Control 0 → value, 25-40 frames, strong ease out. Source Text: "$"+Math.round(effect("Slider Control")("Slider")). Use tabular figures so it does not jitter
on-beat|Drop markers on the beats (numpad *), put the impact frame, not the first keyframe, on the marker
glass|Blurred copy of the background with a track matte of the panel, Gaussian Blur 30-50, 10-15% white fill, 1 px light stroke on the top edge. Add slight Displacement for refraction
gradient-bg|4-Color Gradient on a solid, drift the four points 100-200 px over 6-10 s with wiggle(.1,120)
glow|Glow effect, Threshold 40-60%, Radius 40-80, A & B Colors. Stack two: one tight, one wide at low intensity
pixelate|Mosaic, Horizontal/Vertical Blocks 400 → 20 on hold keyframes, 2 frames each
camera-push|Parent the UI to a null, scale 100 → 220 over 18-24 frames with ease 76/76, anchor on the detail you push into
slam-down|Position from above in 5-6 frames, ease-in only (fast hit), then squash 112/88 for 2 frames and back. 4 frames of camera shake on contact
spin-rotation|Rotation 0 → 360 in 18-24 frames, ease 70/80, Motion Blur on. Centre the anchor point first
overshoot-settle|Three keys: rest + 6-8% past at frame 10, 2% back at 15, rest at 20
lead-in|Move 5-8% the opposite way for 5 frames before the main move
line-lead|Shape path with Trim Paths End 0 → 100. The dot follows the same path: copy the path to its Position, same frames and ease
slot-text|One precomp column of letters per slot, slide it in Y behind a matte, each slot stopping 3 frames after the last
dot-grid-bg|Small ellipse in a shape layer, Repeater X and Repeater Y, opacity 20-30%. Drift the grid one cell per loop so it repeats seamlessly
impact-ripple|Ellipse stroke 0 → 900 px in 20 frames, stroke 20 → 0, opacity 60 → 0. Grid glow: use the same ring as a luma matte over a bright grid
impact-marks|8 short lines in a shape layer, Repeater rotation 45°, Trim Paths Start and End offset 3 frames so they shoot out and vanish in 10
isometric|3D layer, Orientation 35.3, 0, 45 under an orthographic look (long lens camera), or build the faces with 120° shape skews
screen-glare|White gradient solid, 25% opacity, Skew 20°, matted to the screen, crosses in 20-30 frames
blur-background|Adjustment layer with Camera Lens Blur or Fast Box Blur 0 → 30 in 12 frames. Logo starts at frame 6
one-move-camera|One null, one pair of position keys, ease 76/76. Do not stop on in-between keys: set them to Rove Across Time
orbit-3d|Camera parented to a 3D null at the scene centre, key the null's Y Rotation only
stack-up|Each new line scales 130 → 100 on the beat; all older lines share a null that moves up one line height and scales to 60%, colour to grey
highlight-sweep|Rectangle behind the word, anchor left, Scale X 0 → 100 in 10-12 frames, landing 90%. Multiply over light footage
karaoke-word|Word timings from the transcript, one layer or animator per word. Colour changes on the first frame of the word, scale 100 → 108 → 100 in 6 frames
strike-through|Line with Trim Paths End 0 → 100 in 8 frames, text opacity to 50% two frames later. The check draws first
bar-grow|Anchor at the baseline, Scale Y 0 → 100 in 16 frames, stagger 3. Overshoot 4% at most so the data stays honest
donut-sweep|Ellipse stroke, Trim Paths End 0 → value, rotate the layer -90° so it starts at 12 o'clock. One layer per segment
cursor-click|Cursor travel 16-20 frames on a curved path, scale 100 → 80 → 100 over 3 + 3 on the click, and the result starts on the click frame
button-press|Scale 100 → 94 → 100 over 3 + 5 frames, swap colour and label on the lowest frame
callout-lines|Trim Paths on the leader line, 8 frames, label fades up as the line arrives. One callout per spoken phrase
stripe-wipe|Three rotated solids, 3 frame stagger, crossing in 16-18 frames. Swap the scene while all three cover the frame
toggle-switch|Knob position 8 frames with 6% overshoot, track colour changes over the same frames
progress-bar|Trim Paths or Scale X tied to one slider, and the % label reads the same slider so they always agree
notification-stack|Parent older cards to a null, move it one card height when the new one lands. New card scale 90 → 100, 12 frames
search-type|Type at 12-15 characters per second, results enter 4 frames after the last letter, 2-3 frame stagger
modal-pop|Black solid opacity 0 → 50% in 8 frames, modal scale 92 → 100 with opacity 0 → 100 in 10
tab-slide|One pill moves under the labels, 10-12 frames ease 70/80; label colours cross at the midpoint
chat-bubbles|Scale from the bubble's tail corner (move the anchor there), 0 → 104 → 100. 15-25 frames between messages so each can be read
like-burst|Heart scale 0 → 125 → 100, small dots via a Repeater ring with Trim Paths, 10-12 frames
swipe-cards|Position plus Rotation 12-18° in the same direction, pivot below the card. The next card scales 94 → 100 as it is uncovered
skeleton-shimmer|Grey shapes with a soft white gradient moving through as a matte, 1.2 s per pass, then crossfade to the content in 8 frames
dropdown-open|Panel mask or Scale Y from the top edge, 8-10 frames, items stagger 2 frames with 8 px of rise
drag-drop|Card and cursor share the same keys. Lift: scale 104 and a softer, longer Shadow Studio 3 shadow; drop: 100 with a small overshoot
phone-scroll|Matte the feed to the screen, move it with fast start and long landing (ease 20/90), 2-3 flicks rather than one constant scroll
count-badge|Badge scale 100 → 125 → 100 in 8 frames, number changes on the largest frame
rating-stars|Star scale 0 → 120 → 100, 3-4 frame stagger, one soft tick each
success-check|Circle Trim Paths 12 frames, then the check Trim Paths 8 frames, then a 5% scale pop
confetti|CC Particle World or 30 small shapes: burst 6-8 frames, then slow fall with random rotation. Seed each piece differently
gauge-needle|Anchor at the pivot, rotation with 5% overshoot and one settle, 24-30 frames. The arc uses Trim Paths on the same slider
bar-race|Drive bar width from sliders, animate the Y swap over 10-12 frames when the ranks cross
map-route|Trim Paths on the route, 1-2 s, small push-in on the map, pin drops when the line arrives
pie-explode|Slice as its own shape, Position 12-20 px along its own mid-angle, 12 frames with a small overshoot
timeline-milestones|Line Trim Paths with linear speed, each dot pops the frame the line reaches it
stat-cards|3D layers, X Rotation 90 → 0 with 4 frame stagger, numbers count with an eased slider and finish with the card
avatar-stack|Scale 0 → 110 → 100, 3 frame stagger, each overlaps the last by 25-30% with a background-coloured stroke
atom-orbits|Dots on a null rotating in a precomp, flatten the precomp with Scale Y 35% and rotate it 0, 60, 120°; counter-scale the dots to Scale Y 286% so they stay round
spiral-in|Per dot: radius = linear(time,inPoint,outPoint,400,0), angle = time*200, position from cos and sin
fireworks|Line Trim Paths Repeater, 12-16 copies, Start chases End by 4 frames. Rocket trail first for 8 frames
sparkles|4-point stars, scale 0 → 100 → 0 over 14 frames with random offsets, placed off the edges, never on the text
mesh-gradient|4-6 large radial gradients (or ellipses with very soft feathered masks) drifting on slow wiggles, with 3-4% Noise to stop banding
holo-foil|Animated gradient over the card in Overlay or Color Dodge, gradient offset linked to the card's Y Rotation
clay-3d|Element 3D or C4D with a rough material; in 2D: soft gradient, inner highlight, squash 110/90 for 3 frames
wireframe|Two versions of the same render (wire, shaded) with the same camera, wipe the shaded one on with a matte
shadow-lift|Object Position Y -30 px while the Shadow Studio 3 shadow gets longer, softer and lighter on the same keys
eyes-character|Eyes as shapes parented to the body, pupils on one null for the gaze, blink Scale Y 100 → 10 → 100 in 5 frames
stitch-line|Path stroke with dashes, used under a second solid stroke as a matte with Trim Paths End 0 → 100
shape-character|Animate the shape only with squash, tilt and jumps; keep the volume (120 × 83, 110 × 91)
slide-push|Both scenes on one null, move one frame width in 14-16 frames, ease 76/76, Motion Blur on
aperture-iris|6 triangles rotated around the centre with a Repeater, rotate each 35-40° to close, swap the shot on the closed frame
match-cut|Align the two shapes in size and position on the cut frame, difference mode at 50% to check. Keep the motion going through it
cube-rotate|Two 3D layers at 90° parented to a null pushed back by half the width, Y Rotation 0 → -90 in 18-24 frames
split-screen|Each panel is a precomp behind a matte, slides in 12-14 frames with 3 frame stagger from alternating sides
flash-cut|White solid, 2-3 frames, opacity 80 → 0 after the cut. Max 60% on dark footage, 30% on light
ink-transition|Stock ink-bleed clip as a Luma Matte for scene B. High contrast with Levels so the edges stay clean
paper-cutout-layers|Layers at different Z depths, a Shadow Studio 3 shadow per layer, Roughen Edges 1-2 px, slide in back to front
crash-zoom|Scale 100 → 180 in 4-6 frames, Directional or CC Radial Fast Blur on the move, then hold still
dutch-roll|Camera Z Rotation or null rotation 0 → 8-12°, 30+ frames, scale to 115% so the corners stay covered
pan-reveal|Null Position X across a wide precomp, ease 60/80, end on the most important item
pull-back-reveal|Start on the detail at 300-400%, ease out to 100% over 30-45 frames. Use vector or high-resolution art
card-stack-fan|Anchor at the bottom centre, rotation -20, -10, 0, 10, 20, 2 frame stagger with a small overshoot
exploded-view|3D layers, spread Z or Y by 80-120 px each with stagger, hold for labels, then reverse
turntable|C4D or Element 3D object, Y Rotation 360° in 6-10 s linear so it loops, fixed light
jiggle|Scale expression with decaying sine: amp .08, freq 3, decay 5, X and Y in opposite phase
idle-float|Position + [0, Math.sin(time*1.6+index)*8], Rotation sin 1.5°. Give every layer its own phase and speed
magnetic-snap|Last 20% of the distance in 2-3 frames (ease-in), 3% squash on contact, small click sound
orbit-follow|Expression: angle = time*60 + index*120; [cos*rx, sin*ry]. Move the layer behind the hero when sin < 0
letter-scatter|Text animator with Position, Rotation, Wiggly Selector, animate Amount 100 → 0 to reassemble
letter-gravity|Layers per letter, Newton, or keyed: fall with ease-in, one bounce at 15% height, random end rotation
letter-domino|Anchor each letter at its bottom right, Rotation 0 → 75°, 2-3 frame stagger, ease-in
mirror-flip-word|Two 3D words, Y Rotation 0 → 90, swap, -90 → 0, 7 + 7 frames
retro-stack|Text duplicated 4-6 times, each offset 3-4 px down-right and recoloured, slide out with 1 frame stagger
rainbow-cycle|Text animator Fill Hue with a Wiggly or offset Range Selector, Offset 0 → 100 loop
pixel-build-text|CC Pixel Polly in reverse, or Card Dance; by hand: grid of squares falling with random offsets
ransom-note|One layer per letter, different font, colour and paper patch, rotation ±8°, Posterize Time 12 on the pops
word-tunnel|Same word at 8-10 Z depths, camera flies through, opacity falls with distance
led-matrix|Text precomp + Mosaic or a dot-grid multiply matte, scroll in steps of one dot
cube-wave|Shape cubes with position expression Math.sin(time*3 - (col+row)*.5)*20
pendulum-wave|Anchor at the top, rotation = Math.sin(time*(2.4+index*.08))*25
newtons-cradle|First and last balls share a rotation loop, half a cycle apart. Middle balls never move
gear-train|Rotation of gear 2 = -gear1.rotation * teeth1/teeth2, plus half a tooth of offset. Same tooth size on all gears
lissajous|Position = centre + [Math.sin(time*3)*300, Math.sin(time*2)*180], Echo for the trail
dna-helix|Two rows of dots, Y = sin(time*2 + index*.5) and the same + π, scale and opacity from cos for depth
block-stack|Fall in 8-10 frames ease-in, 2 frames of squash, next block starts as this one lands
balloon-rise|Position Y linear, X = sin(time+index)*15, string rotation lags with valueAtTime(time-.15)
bubbles-rise|CC Bubbles or Particle World, slow rise, wiggle X, scale up 10-20% near the surface
flame-flicker|Shape layers with Wiggle Paths, or Turbulent Displace with Offset moving upward, Evolution on time*300
lightning-strike|Advanced Lightning effect, visible 3-4 frames, blue-white flash on an adjustment layer at 30%
radar-sweep|Angular gradient wedge rotating linear, targets set opacity 100 → 0 as the beam crosses their angle
spinner-arc|Trim Paths End leads Start by 8-10 frames, plus constant rotation, loopOut()
clock-timelapse|Minute hand on time*360, hour hand = minute/12, ease the start and stop of the slider
hourglass-flip|Two sand masks on one slider, then rotate the precomp 180° in 14 frames and restart
tunnel-rings|Rings on 3D layers, constant Z speed, loop when a ring passes the camera, stroke grows with nearness
infinite-zoom|Nest the comp inside itself, scale with an exponential curve so the loop point is invisible
constellation|Plexus or shape lines whose path points read the dots' positions with createPath()
checker-flip|Card Wipe, or tiles with X Rotation and diagonal delay (col+row)*2 frames
brush-reveal|Brush stroke clip, or a thick path with Trim Paths, as an Alpha Matte for the image. Roughen Edges on the stroke
paper-tear|Two halves matted with a torn edge, 2-3 px white paper lip, separate 14 frames with 2-3° rotation, Shadow Studio 3 under the edge
domino-chain|Anchor at the bottom corner, rotation 0 → 72° ease-in, 3 frame stagger, the last one falls further
plant-grow|Stem Trim Paths, leaves scale 0 → 105 → 100 from the stem joint when the stem passes them
skyline-rise|Anchor at the ground, position from below with 2-3 frame stagger, tall ones last
road-loop|Road, trees and hills at different speeds, each looped with Motion Tile or Offset. Car bounces 2 px
rocket-launch|2-3 px shake for 10 frames, then ease-in upward, smoke with CC Particle World spreading at the ground
weather-morph|Crossfade shapes on shared anchor: sun moves behind the cloud, rain lines Trim Paths in a loop
glass-fill|Liquid shape matted to the glass, Position Y up, Wave Warp on the top edge fading to 0 as it settles
battery-charge|Bars pop 4-6 frames apart, colour goes red → yellow → green with the level
signal-bars|Scale Y from the base, 3 frame stagger, bars overshoot 6%
thermometer-rise|Trim Paths or Scale Y on a slider, fill colour from linear(slider, 0, 100, blue, red)
envelope-open|Flap: 3D X Rotation -180° around its top edge, then the letter rises behind the front panel
gift-open|2-3 anticipation shakes, lid flies on an arc with rotation, sparkles on the frame it leaves
coin-flip|3D X Rotation 720-1080°, Position Y up and down as a parabola, both land on the same frame
accordion|Mask or matte grows downward in 10-12 frames, items below are parented to a null moving the same distance
card-carousel|Drive all from one slider: X = (index-slider)*spacing, scale and opacity from the distance to centre
pull-refresh|List stretches with resistance (moves half the finger distance), spinner, then snaps back with 5% overshoot
code-input|Digit scale 60 → 100 in 5 frames, 4-5 frame rhythm, boxes turn green together at the end
strength-meter|Bar on a slider, colour from the same slider, label swaps at 33 and 66%
file-upload|File moves up with ease-in and shrinks to 60% as it enters, then progress fills, then the check pops
add-to-cart|Product on an arc (curved motion path), scale 100 → 20, cart bumps 110% on arrival, badge pops 2 frames later
menu-to-x|Top and bottom bars move to the centre in 5 frames, then rotate ±45° in 7; middle bar fades
tap-ripple|Circle from the tap point scaled to cover the button, opacity 30 → 0, 14 frames, matted to the button
range-slider|One slider drives the knob, the fill and the number. Ease 60/80, small pause before it moves
date-pick|Start and end dates pop, the range bar grows between them with Scale X
text-select|Blue rectangle behind the text, Scale X in steps of a word, cursor leads the edge
keyboard-press|Key moves 3 px down and its shadow shrinks, 2 + 3 frames, same frame as the letter appears
app-launch|Rounded rectangle Size and Position from icon to screen, 14-18 frames, icon crossfades to the UI in the first third
dark-mode-toggle|Moon: a second circle slides over the sun as an inverted matte. Background colour follows the same keys
send-plane|Fold with 3D rotations or a 3-step swap, then an arc path with Auto-Orient, small overshoot back first
diagonal-slice|Two copies with opposite diagonal masks, slide apart along the cut line, 12-14 frames
pixel-dissolve|Block Dissolve on scene A, Transition Completion 0 → 100% in 14-18 frames, Block Width and Height 40-80, Soft Edges off
color-burst|3-4 circles from the same point, 2-3 frame stagger, the last one carries scene B as a matte
film-strip|Scenes stacked in a strip precomp, move Y with ease 70/90, Directional Blur on the fast part, small gate jitter
stretch-smear|Scale X 100 → 300 with Directional Blur 0 → 120 into the cut, the mirror of it after, 5 + 7 frames
door-open|Two 3D halves with anchors on the outer edges, Y Rotation 0 → ±95°, scene B pushes in 110 → 100 behind
crane-up|Camera Y up while the point of interest stays on the subject, 60-90 frames ease 60/90
pixel-sort|Pixel Sorter plugin, or fake it: vertical slices with Directional Blur and random Y offset for 4-6 frames
ascii-art|Mosaic the footage to the character size, then use it as a Luma Matte over 4-5 stacked text grids, from sparse (. :) to dense (# @), one per brightness step
xray-lens|X-ray version above, matted with a circle that follows the lens, both on one null
bokeh-lights|CC Particle World or 15 circles, Camera Lens Blur, Screen mode, opacity wiggle, very slow drift
countdown|Scale 160 → 100 in 6 frames per number, 1 s apart, a low hit on each
word-stomp|Scale 130 → 100 in 4 frames, background colour changes on the same frame, hold until the next word
star-crawl|3D text layer, X Rotation -65 to -75°, slow linear Y move, gradient matte fades the far end
strip-reveal|Text matted by 6-8 strips, each rises at a different speed, all land within 6 frames
zoom-blur-words|Scale 60 → 100, hold, 100 → 300 with CC Radial Fast Blur 0 → 80, next word overlaps by 3 frames
caption-box-pop|One rounded box resized to the active word with sourceRectAtTime(), 3-4 frame move between words
emoji-pop|Scale 0 → 125 → 100, rotation -15 → 0, 2 frames after the word is spoken
quote-card|Marks scale and rotate in 10 frames, then lines of text rise with 5 frame stagger, name last
strike-replace|Line draws in 7 frames, the old word drops to 40% opacity, new word enters 5 frames later in the accent colour
fold-letters|Per-character 3D, X Rotation -90 → 0, anchor grouping at the top, Range Selector stagger
melt-text|Liquify or Mesh Warp for the drips, or Turbulent Displace with vertical stretch, 30-40 frames ease-in
inflate-text|CC Blobbylize or Bevel Alpha for volume, scale 60 → 108 → 100 with a decaying wobble
credits-roll|One text layer, linear Y, whole pixels per frame (2, 3 or 4) to avoid judder
stripe-fill-text|Stripe precomp with an Alpha Matte of the text, move by exactly one stripe period for the loop
spring-chain|Each dot: previous dot's position.valueAtTime(time - .05), add a decaying sine for the spring
flock|One path for the group on a null, each bird adds wiggle(.6,40) with its own seed and flaps out of phase
falling-leaves|Particle World with a leaf texture, or 10 layers: slow fall, X sine, 3D rotation at different speeds
cloud-drift|3 layers at speeds 1, 1.6 and 2.5, far ones smaller and paler, Motion Tile to loop
sunrise|Sun Position Y slow ease-out, sky gradient colours on the same 60-90 frames; the halo is a blurred copy of the sun (Glow leaves a green ring) and grows as it clears the horizon
day-night|Sun and moon on opposite ends of a rotating null, sky colour linked to the null's rotation
ocean-waves|3 wave shapes, each loops one wavelength in X at its own speed, plus a 4-6 px Y sine
wind-gust|Stroke with Taper on, Trim Paths Start chases End by 8 frames, 14-18 frames total
lava-lamp|Blurred blobs + Simple Choker or Levels on alpha to melt their edges together, 6-10 s loops
solar-system|Planets on nulls, rotation = time*speed, inner ones faster. Squash the precomp for perspective
heartbeat|Scale 100 → 112 → 100 → 108 → 100 in 16 frames, rest 20 frames, low double thump
breath-guide|Scale over 4 s in, 4 s hold, 6 s out, sine easing, label changes at each turn
butterfly|Wings Scale X 100 → 20 loop of 8-10 frames, body on a curved path with Auto-Orient, bob against the flap
spinning-top|Stripes scroll inside the shape for the spin, Rotation wobble grows from 3° to 15° as it slows
dvd-bounce|Triangle-wave expression on X and Y with different periods, colour changes on each wall hit
marble-run|Path position with ease-in on every slope, short stop at each turn, Auto-Orient off, texture rotates
footsteps|One pair duplicated along a path, opacity 0 → 100 in 3 frames, 8 frame rhythm, left and right offset
walk-cycle|Four key poses (contact, down, passing, up), 24 frames per cycle, Duik or Limber, loopOut()
lip-sync|6-8 mouth shapes in a precomp with Time Remap on hold keys, or drive it from Audio Amplitude for simple shapes
hand-wave|Anchor at the wrist, Rotation ±18°, 3 waves of 8 frames, fingers lag 2 frames
bird-flap|Wing rotation loop 10-14 frames, body moves up on the down stroke, glide for a second between flaps
hover-tilt|3D layer, X and Y Rotation from the cursor's distance to centre, linear() to ±10°, glare layer moves the other way
magnetic-button|Button moves 25-35% of the cursor offset when it is within 120 px, springs back when it leaves
scroll-reveal|Section Y +40 → 0 and opacity 0 → 100 in 12 frames, triggered as the scroll null reaches it
header-shrink|Rounded rectangle Size Y and logo scale on the same keys as the scroll, 12-14 frames
lightbox-expand|Animate the rectangle's Size and Position from the thumbnail to full, dim the grid to 30%
play-pause|Two paths per icon with matching point counts, path keyframes 7-8 frames
knob-turn|Knob rotation and ring Trim Paths from one slider: rotation = slider*2.7-135
typing-dots|Position Y sine per dot with .15 s phase offset, or 6 px bounce, 3-4 frame stagger
live-reactions|Position up 300-400 px, X sine with a different seed each, opacity fades in the last third
qr-scan|Line moves in 24 frames with a soft gradient behind it, code brightens as it passes, check pops
face-scan|Ring of ticks with Trim Paths, turns green and closes, face squeezes 96 → 100
fingerprint-scan|Colour version matted by a rising rectangle with a feathered top, scan line glows on the edge
price-toggle|Pill slides 10 frames, old price exits up, new price rises from below, matted, on the same frames
featured-card|Scale 100 → 106 and Y -12 px, longer Shadow Studio 3 shadow, neighbours to 60% opacity
stepper|Line fills with Trim Paths, dot turns on when the line arrives, 10-12 frames per step
checklist|Check Trim Paths 6 frames, row brightens on the same frame, one per spoken item
cursor-spotlight|Bright version of the UI matted by a feathered circle (200-300 px) whose position reads the cursor with .08 s delay
swatch-change|Tint or Fill colour keys 8 frames, ring moves to the chosen swatch first, product bumps 2%
dashboard-assemble|Widgets come from their nearest edge, 14 frames, 3 frame stagger, largest first
area-chart|Line Trim Paths, area revealed by a rectangle matte on the same keys and ease
sparkline|Path scrolls left linear, dot pinned to the right edge reading the path's Y, pulse ring every second
heatmap|Cells opacity by diagonal delay (col+row)*1.5 frames, 4-5 fixed colour steps
funnel-chart|Each stage drops 20 px and fades in, 8 frames, narrower than the last in proportion to the real number
scatter-plot|Dots scale 0 → 100 with random 0-15 frame delay, trend line Trim Paths after the last dot
location-pulses|Ellipse stroke scale 0 → 300%, opacity 80 → 0 over 40 frames, loop with a random offset per point
before-after|Rectangle matte edge and handle on the same slider, stop briefly at 30, 70 and 50%
countdown-ring|Trim Paths End 100 → 0 linear, number from Math.ceil(remaining seconds), last 3 seconds turn red
autocomplete-type|Suggestions appear after the 2nd letter, the chosen row highlights, text fills in at once on the click
logo-portal|Logo shape as a matte for scene B, scale up with ease-in until its solid area fills the frame
card-stack-transition|Scene B rises from below in 16 frames with rounded corners, scene A scales to 94% and darkens
curtain-open|Curtain halves with vertical fold gradients, Scale X toward the edges, folds bunch up, slow ease-in-out
smoke-transition|Smoke stock in Screen mode with a matte, cut on the thickest frame, slow it to 80%
slow-creep|Scale 100 → 108-112% over the whole shot, linear, nothing else moving
pov-walk|Camera Y = abs(sin(time*5))*8, X = sin(time*2.5)*6, tiny Z roll, steady push forward
old-film|Posterize Time 16-18, sepia Tint, scratches and dust in Screen, position wiggle(8,1.5), exposure wiggle, vignette
moving-light|A moving light over 3D layers that accept lights, or a radial gradient whose centre reads a null
rotating-shadow|Shadow Studio 3 with the light angle keyed 0 → 120° linear, longest at both ends
split-circle-reveal|Two circles leave the centre in opposite directions, the gap is the matte for scene B
device-rise|Phone rises 16 frames, then scales until its screen fills the frame, swap to the full scene on that frame
connector-fly|Object crosses in 12-14 frames with Motion Blur, scene B's matte edge is parented to it
direction-cut|Same Position speed on both sides of the cut: continue the X value and velocity exactly, no easing on the cut
word-reform|Per-letter layers move from old to new positions on arcs, unused letters fade, 16-20 frames
anchor-swap|Pin one layer in both scenes, move everything else out and in around it, 10 + 12 frames
stretch-cut|Last 3 frames stretch 160/70 in the move direction, first 4 after the cut settle from 70/140
device-pullout|UI precomp inside the device screen, one null scales from 100% UI to the full device, UI motion never stops
paper-fold|Two halves, bottom half 3D X Rotation 0 → 180 around the middle (toward camera), light underside, then the folded sheet lifts away
scroll-roll|CC Cylinder strip or a gradient bar as the roll, moving with the matte edge that uncovers scene B
melt-away|Vertical slices with random offsets falling in ease-in, or Liquify plus a drip matte
tv-off|Scale Y 100 → 1 in 5 frames, Scale X 100 → 0 in 4, Glow up, dot fades over 10
freeze-frame-photo|Freeze Frame, white flash 2 frames, white border and scale to 70%, then toss with rotation. Shutter sound
shrink-to-card|Scene A in a precomp with a rounded matte, scale and position into its slot, 16-20 frames ease 76/90
zoom-into-screen|Scene B corner-pinned to the screen, scale from the screen's centre, swap to full B when it fills the frame
frame-flip|Two 3D layers back to back on a null, Y Rotation 0 → 180 in 16 frames, scale dips to 90% mid-way
line-sweep|4 px line with Glow, scene B's matte edge parented to it, 14-18 frames
iris-out|Ellipse mask closes to 90 px on the subject, holds 10 frames, then closes to 0
foreground-wipe|Dark blurred object crosses in 8-12 frames, scene B's mask follows its trailing edge
sliding-puzzle|Card Dance or 9 matted tiles, each moves one cell on hold-eased keys, 4 frames per move
hex-reveal|Hexagon with Repeaters offset by half a cell on odd rows, scale 0 → 102 from the centre outwards, used as an Alpha Matte
halftone-dissolve|CC Ball Action, or a dot grid whose scale reads a gradient, dots grow past 142% of the cell to close the gaps
flipbook|Pages with CC Page Turn or Y Rotation, 3-4 frames each, getting slower toward the last one
corner-swing|Anchor at the corner, Rotation 0 → 95° ease-in, Shadow Studio 3 under the leaving frame
blackout-pop|6-8 black frames with one white frame in the middle, then the new scene. One flash only
squash-stretch|Scale X and Y opposite: 120 × 83 on contact, 92 × 109 in the air. Keep X × Y near 10,000
anticipation|4-8 frames of movement the other way, about 10% of the main distance
staging|One bright, sharp, moving subject; others at 40-60% opacity, blurred or still
pose-to-pose|Block with Hold keyframes first, check the poses, then switch to Bezier and add breakdowns
follow-through|Child layer rotation reads the parent's position a few frames late, then settles with a decaying sine
slow-in-out|F9 is only 33%: in the Graph Editor use 70-90% influence on the landing key
arcs|Pull the handles on the motion path into a curve, or separate X and Y and offset their easing
secondary-action|Smaller, later and slower than the main action: start 3-6 frames after it
timing|At 24 fps: 4-6 frames snappy, 10-14 normal, 20+ heavy or calm
exaggeration|Push the pose 20-30% past natural, then check at full speed; pull back only if it reads as a mistake
solid-drawing|Keep one light direction for every face, shade the sides 15-30% darker
appeal|Simple silhouettes, clear eyes, asymmetry in the timing of the two sides
easing-direction|Enter: default start, 80-90% landing. Exit: the reverse, and 30% shorter than the entrance
offset-delay|2-4 frames for UI items, 4-8 for large blocks. Total stagger under 15-20 frames
parenting|Parent and Link to a null for groups; animate the null, keep local motion on the children
transformation|Same layer, animate path, size and roundness. Swap content while the shape is at its simplest
value-change|Slider with ease-out over 20-30 frames, Math.round, tabular figures, finish on the spoken number
masking|Track matte with a separate shape, so the window and the content can move at different speeds
overlay|New layer slides over with a Shadow Studio 3 shadow, the one below dims 20-30% and moves back 3-5%
cloning|New layers start at the parent's position and scale 0, move out in 12 frames with 2-3 frame stagger
obscuration|Fast Box Blur 20-40 and -20% brightness on the back layers, 10-12 frames
dimensionality|3D switch on, camera 35-50 mm, hinges at the real edge (move the anchor point)
dolly-and-zoom|Null scale for flat UI, a real camera when layers have depth. Ease 76/76
smear-frames|One or two frames only: scale 300-500% along the path and 70% across it, or a drawn smear shape
moving-hold|After landing, keep 1-3% of scale or a few px of drift until the exit, linear
line-of-action|Draw one guide curve through the pose, line up body, arms and gaze to it, then hide it
weight|Heavy: slow start, 1 small bounce, shake on contact. Light: long hang time, no shake
spacing|Turn on the motion path and look at the dots: close = slow, far = fast. Fix it in the Speed Graph
breakdown|Add one key halfway that favours one side or dips on an arc instead of a straight in-between
drag|Offset the child's rotation 2-4 frames behind the parent, tips later than roots
rhythm|Mark the beats first. Example at 24 fps: hits on 0 and 6, pause to 20, slow move 20 → 44
hierarchy|Main item first and largest; support 6-10 frames later at half the distance
continuity|Match position, direction and speed on both sides of the cut
contrast-of-speed|Hold 20+ frames almost still, then move in 3-5
silhouette|Fill effect in black on the character precomp to check the pose
eye-trace|End one move where the next begins, within about 10% of the frame
breathing-room|Leave 8-10% margins and at least one line height around text; nothing else moves near it
color-60-30-10|Keep the three colours on one Controls layer with Color Control effects and link everything to it
rule-of-thirds|Turn on the Proportional Grid (3 × 3) in the Composition panel
one-idea-per-shot|One comp per idea, 2-4 s each. If it needs two sentences, split it
directional-flow|Enter left, exit right for progress; reverse only for going back or undoing
motion-language|Save the entrance, exit and hover as Animation Presets and reuse them, do not re-key by hand
duration-rules|Small UI 6-10 frames, cards 12-16, full-screen moves 18-30 (24 fps)
snap-and-settle|80% of the distance in the first 30% of the time, the landing at 90%+ influence
common-fate|One null for the group, identical keys. Break the sync only for background crowds
figure-ground|Blur or darken the background by 20-30%, or add a soft edge shadow with Shadow Studio 3
closure|Leave gaps of up to 20-25% with Trim Paths or dashes; the eye finishes the rest
proximity|Space inside a group at most half the space between groups
contrast-attention|Change one property only (colour, size or motion) on one item
leading-lines|Trim Paths on the lines toward the subject, subject lands as they arrive
balance|One large element against 2-3 small ones on the other side, check with the frame flipped
depth-cues|Per step back: scale -30%, blur +8, contrast -20%, slower parallax
repetition|Reuse the same precomp move three times, change something on the third
reading-time|Hold time in seconds: words ÷ 3, plus 1. Minimum 1.5 s
safe-motion|No more than 3 flashes a second; avoid large fast zooms and full-frame strobes
purposeful-motion|Name what each move explains. If you cannot, delete the keyframes
sound-sync|Show the waveform (LL), put the impact frame on the transient, or 1 frame before it
cut-on-action|Cut at the fastest point of the move, overlap 2-3 frames of the action
motivated-transition|Use the subject's own movement, look or shape as the reason for the change
transition-economy|Choose one default, one accent, one for chapters, and save them as presets
sound-the-transition|Whoosh peak on the cut frame, tail after it, -12 to -16 dB under the voice
flash-safety|Count flashes per second; soften to 30-60% opacity and add 2-4 fade frames
glitch-restraint|Adjustment layer trimmed to 4-8 frames with displacement and RGB split, then nothing
hide-the-cut|Put the cut where the blur peaks or an object covers the lens; 2-3 frames of cover is enough
match-the-vector|Compare speeds in the Speed Graph (px/s) on both sides of the cut and make them equal
counter-motion-mask|Mask opens one way while the image inside moves the other, 10-15% of its size, same ease
`;
AE.trim().split('\n').forEach(l=>{const i=l.indexOf('|'),n=l.slice(0,i),t=l.slice(i+1);const r=by['motion-'+n]&&!by['motion-'+n].ae?by['motion-'+n]:by['principle-'+n];if(r&&!r.ae)r.ae=t});
})();
