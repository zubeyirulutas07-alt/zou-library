// motion13.js — principles learned from Envato SaaS templates (OLSOVA, SnnDesign) and the Claude promo practice (16.12.2026)
(function(){const {ctr,box,C}=window.__M2;const {Y,P2,P3,PK}=C;
const lbl=(t,x)=>`<span style="position:absolute;left:8px;top:${x};font:600 11px Inter,sans-serif;color:#a59fa9">${t}</span>`;
const P=[
{g:'Advanced animation rules',a:'own-motion-per-element',en:'Own motion per element: a crowd never moves in lockstep',tr:'Kalabalık elemanlar (sekmeler, kartlar, parçacıklar) aynı hareketi yapmaz; her biri kendi yön, hız, dönüş ve zamanlamasını alır, böylece gerçekçi durur',
 ex:'Give every floating tab its own motion: different drift direction and speed, a slight individual tilt and wobble, and fade-ins offset by a few frames, so the group feels real instead of copy-pasted.',
 k:'individual motion random drift crowd background elements organic not identical lockstep seed random',rel:'motion-delay',
 ae:'One expression on every layer, seeded per layer: seedRandom(index,true); then random() for drift direction/speed, sin wobble, tilt and scale. Shared opacity keys, shifted per layer with valueAtTime(time - random(0,0.3)). Note: Common fate (move together) is for things that must read as ONE group; this is for background crowds.',
 css:'@keyframes §a{0%,100%{transform:translate(0,0) rotate(-3deg)}50%{transform:translate(14px,-6px) rotate(2deg)}}'+
  '@keyframes §b{0%,100%{transform:translate(0,0) rotate(2deg)}50%{transform:translate(-10px,8px) rotate(-4deg)}}'+
  '@keyframes §c{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(6px,10px) rotate(5deg)}}',
 demo:[[14,22,'§a',3.1,0,52],[56,14,'§b',2.4,.4,40],[30,52,'§c',3.7,.9,60],[64,58,'§a',2.8,1.3,44],[10,74,'§b',3.4,.2,36],[50,80,'§c',2.6,.7,50]]
  .map(([x,y,a,d,dl,w],i)=>`<div style="position:absolute;left:${x}%;top:${y}%;animation:${a} ${d}s ease-in-out ${dl}s infinite">${box(w,12,[P2,P3,'#5f5a63',P2,'#5f5a63',P3][i],6,'','opacity:.85')}</div>`).join('')},
{g:'UX motion principles',a:'one-sided-ease',en:'One-sided ease: strong ease only on the end that matters',tr:'Tek taraflı easing: önemli uç (iniş ya da kalkış) güçlü, öbür uç varsayılan kalır; hareket hem canlı hem kontrollü durur',
 ex:'Use a one-sided ease on the slide-in: leave the start at the default and put a long, strong ease on the landing, so it leaves quickly and settles softly.',
 k:'one sided ease asymmetric easing influence landing velocity graph',rel:'motion-slide-in',
 ae:'Measured in Envato SaaS templates: entrance out 30% / landing in 80% (SnnDesign); big landings in 100% / out 17%; main camera-style moves symmetric 76/76 (OLSOVA). Never zero the speed on in-between keys.',
 css:'@keyframes §m{0%,10%{left:36%}60%,100%{left:84%}}',
 demo:lbl('symmetric','27%')+lbl('one-sided','65%')+
  `<div style="position:absolute;top:22%;left:36%;animation:§m 2.6s cubic-bezier(.65,0,.35,1) infinite">${box(22,22,'#a59fa9',11)}</div>`+
  `<div style="position:absolute;top:60%;left:36%;animation:§m 2.6s cubic-bezier(.3,0,.0,1) infinite">${box(22,22,Y,11)}</div>`},
{g:'UX motion principles',a:'cursor-narrator',en:'Cursor as narrator: the click triggers the next event',tr:'Cursor anlatıcıdır: hedefe kavisle gider, tıklarken hafifçe geri çekilip sıkışır ve tık bir sonraki olayı başlatır',
 ex:'Make the cursor the narrator: it glides to the send button leaning into its travel, pulls back slightly, clicks with a quick squeeze, and that click sets off the ripple and the next scene.',
 k:'cursor click narrator trigger anticipation squeeze ui demo product promo',rel:'motion-cursor-click',
 ae:'Click = scale 100 → 80 → 100 over 3 + 3 frames (20-25% squeeze); rotate -10 to -15° while travelling, back to 0 on arrival; a small overshoot/pull-back just before the click; start the ripple or panel expand on the click frame. Enter and leave from off-screen. When the cursor drags content (a carousel), key it on the same frames and ease as the content (≈71/73) so it looks like it is pulling it.',
 css:'@keyframes §c{0%{transform:translate(70px,40px) rotate(0)}35%{transform:translate(4px,4px) rotate(-14deg)}42%{transform:translate(8px,8px) rotate(0)}48%,100%{transform:translate(0,0) rotate(0)}}'+
  '@keyframes §s{0%,48%{transform:scale(1)}52%{transform:scale(.8)}56%,100%{transform:scale(1)}}'+
  '@keyframes §p{0%,52%{transform:scale(1);opacity:0}53%{opacity:.8}75%,100%{transform:scale(3.2);opacity:0}}',
 demo:ctr(`<div style="position:relative;width:34px;height:34px"><div style="position:absolute;inset:0;border-radius:50%;border:2px solid ${PK};animation:§p 3s ease-out infinite"></div><div style="position:absolute;inset:0;border-radius:50%;background:#D97757;animation:§s 3s ease-in-out infinite"></div><svg viewBox="0 0 20 20" style="position:absolute;left:14px;top:14px;width:18px;height:18px;animation:§c 3s cubic-bezier(.3,0,.2,1) infinite"><path d="M2 1 L2 16 L6 12 L9 18 L11.5 17 L8.6 11 L14 11 Z" fill="#fff" stroke="#17141a" stroke-width="1"/></svg></div>`)}
,
{g:'Advanced animation rules',a:'split-scale-and-position',en:'Split scale and position: rig each on its own null',tr:'Ölçek ve pozisyonu ayrı null\'lara koy: her biri kendi easing\'iyle çalışır, hareketler birbirine karışmaz',
 ex:'Rig the card with two nulls: one carries the position move, the other the scale, so each gets its own timing and ease and the motion layers cleanly.',
 k:'rig null parent scale position separate ease control layer layered motion',rel:'motion-camera-push',
 ae:'Primary Null (scale) → Null (position) → content (OLSOVA). Animate the nulls, not the layers. Keep colours and switches (cursor on/off, blink speed) on one Controls layer linked by expression, so one change updates every scene.',
 css:'@keyframes §x{0%,8%{transform:translateX(-58px)}55%,100%{transform:translateX(58px)}}'+
  '@keyframes §z{0%,25%{transform:scale(.55)}80%,100%{transform:scale(1.15)}}',
 demo:ctr(`<div style="animation:§x 3s cubic-bezier(.65,0,.35,1) infinite alternate"><div style="animation:§z 3s cubic-bezier(.3,0,0,1) infinite alternate">${box(46,32,P2,8)}</div></div>`)+lbl('position null: 76/76','12%')+lbl('scale null: 0/100','78%')},
{g:'Transition rules',a:'big-in-small-out',en:'Big in, small out: the new scene lands from big, the old one shrinks away',tr:'Büyük gir, küçük çık: gelen sahne büyükten yerine oturur, giden sahne küçülerek uzaklaşır; kamera hep ileri dalıyormuş gibi durur',
 ex:'Hand over with scale: the outgoing scene shrinks to about 50% and fades while the next scene starts at 150-200% and settles to 100% with a long landing, so it feels like one continuous push forward.',
 k:'scale handoff big in small out push forward zoom transition settle land',rel:'motion-scale-down-title',
 ae:'Incoming: scale 150-360 → 100 over 12-40 frames, landing in 80-100. Outgoing: 100 → 25-60, or fly toward camera 100 → 157. Optional bridge (OLSOVA): an 11-frame adjustment layer with Fast Box Blur 12.9 → 0, linear.',
 css:'@keyframes §o{0%,35%{transform:scale(1);opacity:1}60%,100%{transform:scale(.5);opacity:0}}'+
  '@keyframes §n{0%,42%{transform:scale(2);opacity:0}46%{opacity:1}75%,100%{transform:scale(1);opacity:1}}',
 demo:ctr(`<div style="position:relative;width:92px;height:58px"><div style="position:absolute;inset:0;animation:§o 3s cubic-bezier(.5,0,.9,.6) infinite">${box(92,58,'#5f5a63',10)}</div><div style="position:absolute;inset:0;animation:§n 3s cubic-bezier(.2,.7,0,1) infinite">${box(92,58,Y,10)}</div></div>`)},
{g:'Transition rules',a:'no-empty-frame',en:'No empty frame: overlap scenes so one starts while the other leaves',tr:'Boş kare yok: sahneleri bindir, biri biterken öbürü başlasın',
 ex:'Overlap every scene change by a few frames: the next scene is already arriving while the current one exits, so there is never a blank moment between them.',
 k:'overlap scenes no gap blank frame flow handoff pacing transition',rel:'motion-sequence',
 ae:'Overlap scene layers by 1-18 frames (OLSOVA) or 6-9 frames at 60 fps (SnnDesign). Check the cut frames in a contact sheet: no frame may be background only.',
 css:'@keyframes §h{0%{left:4%}100%{left:94%}}',
 demo:lbl('gap','12%')+lbl('overlap','56%')+
  `<div style="position:absolute;left:4%;top:28%;width:42%;height:12px;border-radius:4px;background:#5f5a63"></div><div style="position:absolute;left:56%;top:28%;width:40%;height:12px;border-radius:4px;background:${P2}"></div><div style="position:absolute;left:46%;top:28%;width:10%;height:12px;border-radius:4px;border:1px dashed #D85A30"></div>`+
  `<div style="position:absolute;left:4%;top:72%;width:48%;height:12px;border-radius:4px;background:#5f5a63"></div><div style="position:absolute;left:44%;top:72%;width:52%;height:12px;border-radius:4px;background:${P2};opacity:.85"></div>`+
  `<div style="position:absolute;top:18%;bottom:12%;width:2px;background:${Y};animation:§h 3s linear infinite"></div>`}
];
const L=[
{g:'Text effects',a:'type-accent-tail',en:'typed text with an accent-coloured tail',tr:'Harf harf yazılan metnin son harfleri vurgu renginde gelir, sonra beyaza döner',
 ex:'Type the prompt letter by letter; the last few typed letters glow in the accent colour and fade to white, so you can see the typing speed.',
 k:'typewriter typing accent tail prompt box colour trail ai',ae:'Text animator: Fill Color (accent) with a Range Selector that trails the typing selector by 3-4 characters',
 css:'@keyframes §t{0%{opacity:0;color:#00FF78}2%{opacity:1;color:#00FF78}12%{color:#f3f0ea}82%{opacity:1;color:#f3f0ea}88%,100%{opacity:0}}',
 demo:ctr(`<div style="font:600 17px Inter,sans-serif;white-space:pre;padding:8px 14px;border-radius:10px;background:#242027">`+[...'Make a promo'].map((ch,i)=>`<span style="opacity:0;animation:§t 4s linear ${(i*.11).toFixed(2)}s infinite">${ch}</span>`).join('')+`</div>`)},
{g:'Data and UI',a:'hover-wave',en:'cards pop one by one as the cursor passes over them',tr:'Cursor kartların üstünden geçerken her kart sırayla büyüyüp küçülür',
 ex:'Slide the cursor across the row of cards; each card pops up slightly as the cursor reaches it and settles back, in a wave that follows the cursor speed.',
 k:'hover wave cards cursor pass pop sequence carousel ui',ae:'Each card: scale 50 → 60 → 50 over 6 + 6 frames (60 fps), delayed 4-10 frames per card to match cursor speed',
 css:'@keyframes §w{0%,100%{transform:scale(1)}6%{transform:scale(1.22)}13%{transform:scale(1)}}@keyframes §c{0%{left:6%}45%,100%{left:90%}}',
 demo:[15,32,50,68,85].map((x,i)=>`<div style="position:absolute;left:${x-6}%;top:36%;width:12%;height:28%;border-radius:6px;background:${[P2,P3,'#5f5a63',P2,P3][i]};animation:§w 3s ease-in-out ${[.12,.41,.71,1.01,1.3][i]}s infinite"></div>`).join('')+
  `<svg viewBox="0 0 20 20" style="position:absolute;top:56%;width:16px;height:16px;animation:§c 3s linear infinite"><path d="M2 1 L2 16 L6 12 L9 18 L11.5 17 L8.6 11 L14 11 Z" fill="#fff" stroke="#17141a" stroke-width="1"/></svg>`},
{g:'Shapes and abstract',a:'draw-and-retract',en:'a line draws on, then its tail follows and it disappears',tr:'Çizgi önce çizilir, sonra kuyruğu arkasından gelip çizgiyi geri toplar',
 ex:'Draw the connector line on, and a few frames later let its tail chase the head so the line retracts and vanishes at the far end.',
 k:'trim paths draw on retract line chase tail connector stroke',ae:'Trim Paths: animate End 0 → 100, and Start 0 → 100 the same way but 7 frames later',
 css:'@keyframes §d{0%{stroke-dashoffset:100}100%{stroke-dashoffset:-100}}',
 demo:ctr(`<svg viewBox="0 0 160 60" style="width:160px;height:60px"><path d="M8 46 C40 6, 70 6, 86 30 S130 56, 152 14" fill="none" stroke="${Y}" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100" style="animation:§d 2.4s cubic-bezier(.6,0,.3,1) infinite"/></svg>`)}
];
window.__MREG(L,P,'n');
})();
