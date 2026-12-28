// motion15.js — light Claude-style UI story: one-shot morph chain (reference "Claude Taste", 17.12.2026)
// 20 motion prompts (7 UI, 2 text, 11 transitions; timings read from frames) and 1 caption style.
(function(){
const BL='#2F6BFF',NV='#1b2340',GR='#9aa3bb',LT='#C9D5F5',BGc='#F4F3FA';
const W='background:#fff;border-radius:8px;box-shadow:0 4px 10px rgba(40,50,90,.12)';
const ST=h=>`<div style="position:absolute;inset:0;background:${BGc}"></div><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><div style="position:relative;width:200px;height:118px">${h}</div></div>`;
const A=(st,inner)=>`<div style="position:absolute;${st}">${inner||''}</div>`;
const OUT='cubic-bezier(.2,.8,.2,1)',INOUT='cubic-bezier(.7,0,.2,1)';
const L=[],C=[];const add=(g,arr)=>arr.forEach(o=>{o.g=g;o.tr='';L.push(o)});

add('Data and UI',[
{a:'prompt-type-send',en:'a chat box types a prompt letter by letter, then the send button is pressed',
 ex:'White rounded input bar on a pale lavender background. Type "make me a cool edit" at about 12 characters per second with a blinking cursor, then a cursor arrow clicks the blue send button (scale 100→80→100 in 0.15 s) with a soft click sound.',
 k:'prompt typing chat input send button cursor click ai claude ui',ae:'Text Animator Range Selector End 0→100 % (or Typewriter preset) + cursor layer, send button Scale keys, Ease Out',
 css:'@keyframes §t{0%,10%{width:0}60%,100%{width:84px}}@keyframes §c{0%,62%{transform:scale(1)}66%{transform:scale(.8)}72%,100%{transform:scale(1)}}',
 demo:ST(A(`top:44px;left:25px;width:150px;height:30px;${W};display:flex;align-items:center;gap:6px;padding:0 8px`,`<span style="color:${BL};font-size:12px">✳</span><span style="display:inline-block;overflow:hidden;white-space:nowrap;font:500 11px Inter,sans-serif;color:${NV};animation:§t 3s steps(18) infinite">make me a cool edit</span><span style="margin-left:auto;width:16px;height:16px;border-radius:4px;background:${BL};animation:§c 3s infinite"></span>`))},
{a:'scan-line-tag',en:'a thin scan line sweeps over an image carrying a small label',
 ex:'Sweep a 2 px blue vertical line left to right across the image card over 1 s and back, with a small blue tag ("looks like AI") riding on its top end.',
 k:'scan line sweep tag label image inspect analyze',ae:'Shape layer line + tag parented to it, Position X keys with Easy Ease',
 css:'@keyframes §s{0%{left:40px}50%{left:150px}100%{left:40px}}',
 demo:ST(A('top:20px;left:40px;width:120px;height:74px;border-radius:6px;background:linear-gradient(120deg,#cfd3df,#9aa1b6)')+A(`top:14px;width:2px;height:86px;background:${BL};animation:§s 3s ease-in-out infinite`,`<div style="position:absolute;top:-2px;left:-22px;background:${BL};color:#fff;font:600 8px Inter,sans-serif;padding:2px 4px;border-radius:3px;white-space:nowrap">looks like AI</div>`))},
{a:'line-to-slider',en:'a line rotates flat into a slider track and the knob gets dragged',
 ex:'A blue line rotates from -70° to flat and becomes a slider track; a round knob appears at the left and a cursor drags it to the right while the blue fill grows behind it (1.2 s, ease in-out). Land the drag on the spoken key word.',
 k:'slider knob drag line rotate fill value choose',ae:'Track shape Rotation keys, knob Position X, fill = Trim Paths End linked to knob X',
 css:'@keyframes §r{0%,30%{transform:rotate(-70deg)}60%,100%{transform:rotate(0)}}@keyframes §k{0%,35%{left:30px}80%,100%{left:150px}}@keyframes §f{0%,35%{width:0}80%,100%{width:120px}}',
 demo:ST(A(`top:46px;left:25px;width:150px;height:26px;${W}`)+A(`top:58px;left:30px;width:140px;height:3px;background:#DDE3F2;transform-origin:70px 1px;animation:§r 3.4s ease-in-out infinite`)+A(`top:58px;left:30px;height:3px;background:${BL};animation:§f 3.4s ease-in-out infinite`)+A(`top:51px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:${BL};border:2px solid #fff;animation:§k 3.4s ease-in-out infinite`))},
{a:'folder-files-rise',en:'files slide up out of a blue folder one after another',
 ex:'A blue rounded folder sits still; 2-3 white file cards (with an Ae icon and file name) slide up out of it one by one, 0.25 s apart, ease out.',
 k:'folder files rise project files stagger documents',ae:'File layers behind the folder front, Position Y keys staggered 6-8 frames, track matte or layer order',
 css:'@keyframes §u{0%,20%{transform:translateY(18px);opacity:0}45%,100%{transform:translateY(0);opacity:1}}',
 demo:ST(A('left:62px;top:20px;width:76px;height:80px',A(`left:10px;top:4px;width:56px;height:30px;${W};animation:§u 3s ease-out infinite;font:600 7px Inter,sans-serif;color:${BL};padding:4px`,'Ae CCC_Edit.aep')+A(`left:6px;top:12px;width:62px;height:30px;${W};animation:§u 3s .25s ease-out infinite`)+A(`left:0;top:28px;width:76px;height:52px;border-radius:8px;background:${BL};color:#fff;font:600 8px Inter,sans-serif;padding:30px 0 0 6px`,'Project files')))},
{a:'picker-wheel-list',en:'a list scrolls like a phone date picker; the middle item is lit',
 ex:'Vertical list (Notes, Images, Videos, Project files, References) scrolls one row at a time like an iOS picker; the row in the middle sits in a white highlight pill and is darker, rows above and below fade and blur. Step on each spoken item.',
 k:'picker wheel list scroll ios select highlight',ae:'Text list Position Y keys per item, highlight pill fixed, opacity/blur by distance with an expression',
 css:'@keyframes §w{0%,20%{transform:translateY(0)}40%,60%{transform:translateY(-18px)}80%,100%{transform:translateY(-36px)}}',
 demo:ST(A('left:55px;top:23px;width:90px;height:72px;overflow:hidden',`<div style="animation:§w 3.6s ${INOUT} infinite alternate;font:500 10px Inter,sans-serif;color:${GR};line-height:18px;padding-top:27px"><div>Notes</div><div style="color:${NV}">Images</div><div style="color:${NV}">Videos</div><div style="color:${NV}">Project files</div><div>References</div></div>`)+A(`left:48px;top:48px;width:104px;height:20px;${W};background:rgba(255,255,255,.55)`))},
{a:'orbit-icon-hub',en:'one app icon sits in the middle while small icons circle around it',
 ex:'A white rounded app icon with a soft blue halo sits in the centre; one or two thin rings around it carry small white icon tiles that orbit slowly (one turn in 6-8 s), the tiles stay upright.',
 k:'orbit icon hub app ring circle tools integrations',rel:'motion-orbit-reveal',ae:'Null at centre with Rotation time*45, tiles parented with counter-rotation expression',
 css:'@keyframes §o{to{transform:rotate(360deg)}}@keyframes §n{to{transform:rotate(-360deg)}}',
 demo:ST(A(`left:60px;top:19px;width:80px;height:80px;border:1px solid ${LT};border-radius:50%;animation:§o 6s linear infinite`,A(`left:32px;top:-8px;width:16px;height:16px;${W};animation:§n 6s linear infinite`)+A(`left:72px;top:32px;width:16px;height:16px;${W};animation:§n 6s linear infinite`)+A(`left:32px;top:72px;width:16px;height:16px;${W};animation:§n 6s linear infinite`))+A(`left:84px;top:43px;width:32px;height:32px;${W};display:flex;align-items:center;justify-content:center;color:${BL};font-size:18px;box-shadow:0 0 0 10px rgba(47,107,255,.12)`,'✳'))},
{a:'voice-tick-list',en:'each checklist item ticks blue the moment the voice says it',
 ex:'A white checklist card (keyframes, curves, effects, settings); each box fills blue with a tick exactly on the frame its word is spoken (about 0.7 s apart), and the label darkens at the same time.',
 k:'checklist tick voice sync list items check',rel:'motion-checklist',ae:'Checkbox shape Fill opacity keys on each word time (from the transcript), label Fill colour keys',
 css:'@keyframes §k{0%,30%{background:#fff;border-color:#B8C4E0}40%,100%{background:'+BL+';border-color:'+BL+'}}',
 demo:ST(A(`left:55px;top:14px;width:90px;height:90px;${W};padding:10px;display:flex;flex-direction:column;gap:6px;font:500 10px Inter,sans-serif;color:${NV}`,['keyframes','curves','effects','settings'].map((w,i)=>`<div style="display:flex;gap:5px;align-items:center"><i style="width:9px;height:9px;border-radius:3px;border:1.5px solid;animation:§k 4s ${i*.5}s infinite"></i>${w}</div>`).join('')))},
]);

add('Text effects',[
{a:'word-liquid-wave',en:'a giant key word fills up with blue liquid from the bottom',
 ex:'Set the key word huge (Arial Black / SF Pro Black, about 60 % of frame width) in pale outline; a blue liquid with a moving wave surface rises inside the letters over 0.6 s and keeps rippling.',
 k:'liquid fill wave word key word water rise',rel:'motion-liquid-fill',ae:'Text as alpha matte for a blue solid with Wave Warp, Position Y rising',
 css:'@keyframes §v{0%{background-position:0 60px}100%{background-position:120px 0}}',
 demo:ST(A(`inset:0;display:flex;align-items:center;justify-content:center;font:900 44px 'Arial Black',sans-serif;letter-spacing:-1px;color:transparent;background:linear-gradient(transparent 50%,${BL} 50%) repeat-x;background-size:120px 120px;-webkit-background-clip:text;background-clip:text;-webkit-text-stroke:.5px ${LT};animation:§v 3s ease-in-out infinite alternate`,'taste'))},
{a:'select-word-toolbar',en:'a selection box drags over a word and a toggle toolbar pops above it',
 ex:'A blue text-selection box with handles drags over one word of the line; a small dark toolbar pops up above it (0.15 s) with two options, and the cursor clicks the one that matches the voice ("Video" vs "Graphic design").',
 k:'text selection handles toolbar toggle choose word highlight',ae:'Shape rect Size X keys for the selection, toolbar Scale/Opacity pop, cursor layer',
 css:'@keyframes §s{0%,20%{width:0;opacity:0}50%,100%{width:52px;opacity:1}}@keyframes §p{0%,50%{opacity:0;transform:translateY(6px)}65%,100%{opacity:1;transform:none}}',
 demo:ST(A(`left:14px;top:62px;font:500 15px/24px Inter,sans-serif;white-space:nowrap;color:${NV}`,"it's editing a")+A(`left:112px;top:62px;height:24px;background:rgba(47,107,255,.2);border-left:2px solid ${BL};border-right:2px solid ${BL};animation:§s 3s ease-out infinite;font:600 15px Inter,sans-serif;color:${NV};padding-left:4px;overflow:hidden`,'video')+A(`left:88px;top:30px;white-space:nowrap;background:${NV};border-radius:5px;padding:3px;display:flex;gap:3px;font:600 9px Inter,sans-serif;animation:§p 3s infinite`,`<span style="background:${BL};color:#fff;padding:2px 4px;border-radius:3px">Video</span><span style="color:#aab;padding:2px 4px">Graphic design</span>`))},
]);

add('Seamless transitions',[
{a:'one-shot-morph-chain',en:'no cuts: one shape carries the whole video, changing into the main element of every scene',
 ex:'Build the whole video as one continuous shot: never hard-cut. Keep one hero shape on screen the whole time (a dot becomes a line, the line becomes a panel, the panel becomes a dot again). Each morph takes 0.6-0.9 s for a big change and 0.2-0.5 s for a small one, on cubic-bezier(.5,0,.15,1); everything else fades out with a 2-4 px blur. After each morph, hold at least 1 s so it can be read.',
 k:'one shot morph chain seamless no cut continuous container morph hero shape dot',ae:'One rounded-rect shape layer for the full length: key Position, Size, Roundness and Fill together with the same curve; build the rest of each scene around it',
 css:'@keyframes §h{0%,14%{left:91px;top:50px;width:18px;height:18px;border-radius:9px}25%,39%{left:98.5px;top:27px;width:3px;height:64px;border-radius:1.5px}50%,72%{left:35px;top:25px;width:130px;height:68px;border-radius:8px}84%,100%{left:91px;top:50px;width:18px;height:18px;border-radius:9px}}',
 demo:ST(A(`background:linear-gradient(135deg,#4C82FF,#2460F5);animation:§h 6s cubic-bezier(.5,0,.15,1) infinite`))},
{a:'tilted-card-wall',en:'opening: tilted 3D screens slide in from the right as the first word fades up',
 ex:'Open on a row of tilted 3D screens (phones and 16:9 frames, rotated ±30-35° in Y) sliding in from the right over 0.8 s with a strong ease out, while the first caption word fades up 0.3 s later.',
 k:'tilted cards wall 3d screens carousel opening portfolio',rel:'motion-card-carousel',ae:'3D layers with Y Rotation, a parent null sliding Position X, camera with slight perspective',
 css:'@keyframes §a{0%{transform:translateX(170px)}40%,100%{transform:translateX(0)}}@keyframes §b{0%,30%{opacity:0;transform:translateY(5px)}55%,100%{opacity:1;transform:none}}',
 demo:ST(A(`top:16px;left:20px;display:flex;gap:8px;perspective:300px;animation:§a 3.4s ${OUT} infinite`,`<div style="${W};width:30px;height:60px;background:#1d2230;transform:rotateY(35deg)"></div><div style="${W};width:84px;height:54px;background:#3A5BD9;margin-top:3px"></div><div style="${W};width:60px;height:54px;background:#163322;margin-top:3px;transform:rotateY(-30deg)"></div>`)+A(`left:0;right:0;top:86px;text-align:center;font:500 13px Inter,sans-serif;color:${BL};animation:§b 3.4s infinite`,'I made'))},
{a:'cards-collapse-to-input',en:'cards fill with blue haze, blur and shrink into one white input bar',
 ex:'Morph transition (0.24 s): the card group fills with a soft blue haze, blurs and scales down to 40 % while fading, and a single white rounded input bar scales up from 60 % to 100 % in its place.',
 k:'cards collapse input bar morph blur haze container',ae:'Card precomp Scale + Gaussian Blur + Opacity, input bar shape Scale 60→100 overlapping 4 frames',
 css:'@keyframes §a{0%,25%{opacity:1;transform:scale(1);filter:none}55%{opacity:.6;filter:blur(3px);transform:scale(.6)}70%,100%{opacity:0;transform:scale(.4)}}@keyframes §h{0%,25%{opacity:0}45%{opacity:.7}70%,100%{opacity:0}}@keyframes §p{0%,55%{opacity:0;transform:scale(.6)}75%,100%{opacity:1;transform:scale(1)}}',
 demo:ST(A('top:26px;left:30px;display:flex;gap:6px;animation:§a 3s ease-in-out infinite',`<div style="${W};width:30px;height:60px;background:#1d2230"></div><div style="${W};width:70px;height:52px;background:#3A5BD9"></div><div style="${W};width:40px;height:52px;background:#163322"></div>`)+A('left:40px;top:30px;width:120px;height:56px;border-radius:10px;background:#9DBBFF;filter:blur(8px);animation:§h 3s infinite')+A(`top:45px;left:45px;width:110px;height:28px;${W};animation:§p 3s ${OUT} infinite`))},
{a:'input-grow-to-card',en:'prompt text fades, the bar grows taller into a card, the image fades in',
 ex:'Morph transition (0.5 s): the prompt text fades out first (0.15 s), then the same white bar grows taller into an image card with a hard ease in-out, and the picture fades in inside it during the last third.',
 k:'input bar grow card morph expand image container',ae:'One rounded-rect shape: Size and Roundness keys, image as alpha matte inside, Opacity in',
 css:'@keyframes §g{0%,25%{width:140px;height:26px;top:46px;left:30px}65%,100%{width:110px;height:78px;top:20px;left:45px}}@keyframes §x{0%,15%{opacity:1}30%,100%{opacity:0}}@keyframes §i{0%,60%{opacity:0}85%,100%{opacity:1}}',
 demo:ST(A(`${W};animation:§g 3s ${INOUT} infinite;display:flex;align-items:center;justify-content:center;overflow:hidden`,`<span style="font:500 10px Inter,sans-serif;color:${NV};white-space:nowrap;animation:§x 3s infinite">make me a cool edit</span>`+A('inset:8px;border-radius:5px;background:linear-gradient(120deg,#cfd3df,#9aa1b6);animation:§i 3s infinite;display:flex;align-items:center;justify-content:center;color:#fff;font:600 9px Inter,sans-serif','COOL EDIT!')))},
{a:'card-fold-to-line',en:'the card shrinks into the scan line, which tips flat into a slider track',
 ex:'Morph transition (0.45 s): the image card squashes down into the scan line and fades, while the line rotates from a 45° diagonal to flat and lands as a slider track; the slider knob pops in last.',
 k:'card fold line slider morph scan line rotate',ae:'Card Scale Y 100→10 + Opacity, line Rotation keys, knob Scale pop with overshoot',
 css:'@keyframes §c{0%,20%{opacity:1;transform:scaleY(1)}60%,100%{opacity:0;transform:scaleY(.1)}}@keyframes §l{0%,20%{transform:rotate(-45deg)}70%,100%{transform:rotate(0)}}@keyframes §k{0%,72%{opacity:0;transform:scale(0)}88%,100%{opacity:1;transform:scale(1)}}',
 demo:ST(A(`top:22px;left:45px;width:110px;height:72px;border-radius:7px;background:linear-gradient(120deg,#cfd3df,#9aa1b6);transform-origin:50% 100%;animation:§c 3s ${INOUT} infinite`)+A(`top:80px;left:30px;width:140px;height:3px;border-radius:2px;background:${BL};animation:§l 3s ${INOUT} infinite`)+A(`top:73px;left:28px;width:16px;height:16px;border-radius:50%;border:2px solid ${NV};background:#fff;animation:§k 3s infinite`))},
{a:'line-to-liquid-word',en:'a line stays on screen, starts to wave, and becomes the liquid inside the next word',
 ex:'Morph transition (0.5 s): the old text blurs out but the thin blue line stays; it starts to wave and rises as the liquid surface inside the next giant key word.',
 k:'line wave liquid word morph fill transition',rel:'motion-word-liquid-wave',ae:'Line shape with Wave Warp, then becomes the top edge of the liquid matte inside the text',
 css:'@keyframes §y{0%,20%{opacity:1;filter:none}45%,100%{opacity:0;filter:blur(4px)}}@keyframes §v{0%,30%{background-position:0 63px}100%{background-position:240px 0}}@keyframes §l{0%,35%{opacity:1}55%,100%{opacity:0}}@keyframes §t{0%,40%{opacity:0}65%,100%{opacity:1}}',
 demo:ST(A(`left:0;right:0;top:22px;text-align:center;font:800 22px Inter,sans-serif;color:${NV};animation:§y 3.4s infinite`,'yours')+A(`top:80px;left:40px;width:120px;height:2px;background:${BL};animation:§l 3.4s infinite`)+A(`inset:0;display:flex;align-items:center;justify-content:center;padding-top:20px;font:900 42px 'Arial Black',sans-serif;color:transparent;background:linear-gradient(transparent 50%,${BL} 50%) repeat-x;background-size:120px 120px;-webkit-background-clip:text;background-clip:text;-webkit-text-stroke:.5px ${LT};animation:§v 3.4s ease-in-out infinite,§t 3.4s infinite`,'taste'))},
{a:'word-melt-to-shape',en:'the big word squashes into a blue bar that rounds into the next object',
 ex:'Morph transition (0.75 s): the giant key word squashes vertically into a flat blue bar, the bar grows and rounds into a square, and the square becomes the next object (a folder).',
 k:'word melt squash bar shape morph folder transition',ae:'Text Scale Y 100→15 then Opacity off, blue shape takes over: Size + Roundness keys',
 css:'@keyframes §w{0%,20%{transform:scale(1,1);opacity:1}45%{transform:scale(1.1,.15);opacity:1}55%,100%{transform:scale(1.1,.15);opacity:0}}@keyframes §b{0%,40%{opacity:0;width:90px;height:12px;border-radius:3px}70%{opacity:1;width:64px;height:48px;border-radius:12px}100%{opacity:1;width:70px;height:52px;border-radius:8px 8px 10px 10px}}@keyframes §f{0%,82%{opacity:0}100%{opacity:1}}',
 demo:ST(A(`inset:0;display:flex;align-items:center;justify-content:center;font:900 36px 'Arial Black',sans-serif;color:${BL};animation:§w 3.2s ease-in infinite`,'taste')+A(`left:50%;top:50%;transform:translate(-50%,-50%);background:${BL};animation:§b 3.2s cubic-bezier(.6,0,.2,1) infinite`,`<span style="position:absolute;left:6px;bottom:6px;font:600 8px Inter,sans-serif;color:#fff;animation:§f 3.2s infinite">Project files</span>`))},
{a:'file-to-list-row',en:'the folder fades but its front file grows into a row; list items appear around it',
 ex:'Morph transition (0.4 s): the folder fades away but its front file card stays and widens into a white list row; the other list items fade in above and below it.',
 k:'file row list morph folder picker transition',ae:'File card shape Size keys, folder Opacity out, list text Opacity in staggered 2 frames',
 css:'@keyframes §f{0%,25%{opacity:1}55%,100%{opacity:0}}@keyframes §r{0%,25%{width:56px;height:26px;top:34px;left:72px}60%,100%{width:110px;height:22px;top:48px;left:45px}}@keyframes §i{0%,60%{opacity:0}85%,100%{opacity:1}}',
 demo:ST(A(`left:62px;top:50px;width:76px;height:50px;border-radius:8px;background:${BL};animation:§f 3s infinite`)+A(`${W};animation:§r 3s ${OUT} infinite;font:500 9px Inter,sans-serif;color:${NV};display:flex;align-items:center;padding-left:6px;overflow:hidden;white-space:nowrap`,'Project files')+A(`left:58px;top:24px;font:500 9px Inter,sans-serif;color:${GR};line-height:13px;animation:§i 3s infinite`,'Images<br>Videos')+A(`left:58px;top:74px;font:500 9px Inter,sans-serif;color:${GR};line-height:13px;animation:§i 3s infinite`,'References<br>Assets'))},
{a:'row-to-selection',en:'the list blurs away and its highlighted row reshapes into a blue text selection',
 ex:'Morph transition (0.2 s): the list blurs out and the highlighted row slides and reshapes into a blue text-selection box around the key word of the next line.',
 k:'row selection morph highlight text transition',ae:'Highlight shape Position + Size keys, colour to 20 % blue, list Gaussian Blur + Opacity out',
 css:'@keyframes §l{0%,20%{opacity:1;filter:none}55%,100%{opacity:0;filter:blur(4px)}}@keyframes §r{0%,20%{width:104px;left:48px;top:48px;height:20px;background:rgba(255,255,255,.8)}60%,100%{width:62px;left:120px;top:46px;height:24px;background:rgba(47,107,255,.22)}}@keyframes §t{0%,55%{opacity:0}80%,100%{opacity:1}}',
 demo:ST(A(`left:58px;top:26px;font:500 9px Inter,sans-serif;color:${GR};line-height:13px;animation:§l 3s infinite`,'Notes<br><br><br><br>Assets')+A(`border-radius:4px;border-left:2px solid ${BL};border-right:2px solid ${BL};animation:§r 3s ${OUT} infinite`)+A(`left:22px;top:50px;font:500 15px Inter,sans-serif;color:${NV};animation:§t 3s infinite`,"it's editing a <b style=\"margin-left:10px\">video</b>"))},
{a:'dots-scatter-to-orbit',en:'selection handles fly out to become orbit dots, a ring draws, the icon pops in',
 ex:'Morph transition (0.45 s): the text fades, the selection-box handle dots fly outward and become orbit dots, a thin ring draws around them and the centre app icon pops in with a small overshoot.',
 k:'dots scatter orbit ring icon pop morph transition',rel:'motion-orbit-icon-hub',ae:'Dot layers Position keys to ring points, ring Trim Paths, icon Scale 0→115→100',
 css:'@keyframes §a{0%,25%{opacity:1}50%,100%{opacity:0}}@keyframes §d{0%,25%{transform:translate(0,0)}70%,100%{transform:translate(var(--x),var(--y))}}@keyframes §r{0%,45%{opacity:0;transform:scale(.4)}80%,100%{opacity:1;transform:scale(1)}}@keyframes §i{0%,55%{opacity:0;transform:scale(0)}75%{transform:scale(1.15)}85%,100%{opacity:1;transform:scale(1)}}',
 demo:ST(A(`left:22px;top:48px;font:600 15px Inter,sans-serif;color:${NV};animation:§a 3.2s infinite`,'editing a video')+[[-38,-34],[38,-10],[12,38]].map(([x,y])=>A(`left:100px;top:57px;width:5px;height:5px;border-radius:50%;background:${BL};--x:${x}px;--y:${y}px;animation:§d 3.2s ${OUT} infinite`)).join('')+A(`left:60px;top:19px;width:80px;height:80px;border:1px solid ${LT};border-radius:50%;animation:§r 3.2s ${OUT} infinite`)+A(`left:85px;top:44px;width:30px;height:30px;${W};display:flex;align-items:center;justify-content:center;color:${BL};font-size:16px;animation:§i 3.2s infinite`,'✳'))},
{a:'icon-to-panel',en:'the icon\'s glow ring becomes a square that grows, turns solid blue, and a sheet slides up',
 ex:'Morph transition (0.55 s): the icon\'s glow becomes a rounded square that grows into a panel and turns solid blue; a white sheet then slides up from the bottom carrying the next content (a checklist).',
 k:'icon panel grow morph sheet slide up container transition',ae:'One rounded rect: Size, Roundness and Fill colour keys, white sheet Position Y with ease out',
 css:'@keyframes §p{0%,15%{width:32px;height:32px;top:43px;left:84px;background:rgba(47,107,255,.18);border-radius:16px}40%{width:70px;height:70px;top:24px;left:65px;background:#7FA6FF;border-radius:16px}65%,100%{width:110px;height:92px;top:13px;left:45px;background:'+BL+';border-radius:12px}}@keyframes §s{0%,62%{height:0}85%,100%{height:62px}}',
 demo:ST(A(`overflow:hidden;animation:§p 3.4s ${INOUT} infinite`,A(`bottom:0;left:0;right:0;background:#fff;border-radius:8px 8px 0 0;animation:§s 3.4s ${OUT} infinite`)))},
]);

// caption style
C.push({g:'Word by word',a:'spoken-word-blue',tr:'',en:'each word arrives light blue on its syllable, sharpens as it rises, then settles to grey; key words go bold navy',
 ex:'Light-background caption, no box: SF Pro / Inter Medium in grey (#5D6470), key words ExtraBold navy (#0F1B3D). Each word enters on its syllable over 0.28 s: rises 22 px, blur 9 px to 0, colour light blue (#8FB4F5) to accent blue (#2F6BFF). It stays blue until 0.3 s, then settles to its final colour over 0.25 s. The whole line leaves with a 6 px blur in 0.16 s, before the next line starts.',
 k:'spoken word blue caption light background karaoke settle grey bold navy kinetic blur rise',
 css:'@keyframes §w{0%{opacity:0;color:#8FB4F5;filter:blur(3px);transform:translateY(6px)}7%{opacity:1;color:'+BL+';filter:none;transform:none}9%{color:'+BL+'}15%,88%{opacity:1;color:var(--f);filter:none;transform:none}92%,100%{opacity:0;color:var(--f);filter:blur(2px)}}',
 demo:ST(A('left:0;right:0;top:46px;text-align:center;white-space:nowrap;font:500 13px Inter,sans-serif',[['The',0],['good',.2],['ones',.45],['pick',.75],['one',1.05,1],['thing',1.3,1]].map(([w,d,b])=>`<span style="display:inline-block;--f:${b?'#0F1B3D':'#5D6470'};${b?'font-weight:800;':''}animation:§w 4s ${d}s ease-out infinite both">${w}</span>`).join(' ')))});
window.__MREG(L,[],'tq');
window.CAPTIONS=window.CAPTIONS||[];
const before=window.MOTION.length;
window.__MREG(C,[],'tqc');
window.MOTION.splice(before).forEach(r=>{r.a=r.a.replace(/^motion-/,'caption-');window.CAPTIONS.push(r)});
})();
