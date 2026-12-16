// sections.js — splits the library into clear top sections (16.12.2026).
// Moves transition prompts out of window.MOTION into window.TRANSITIONS and transition
// principles out of window.PRINCIPLES into window.TPRINCIPLES, regrouped by what they do.
// Call names do not change. Load after every motion*.js file.
(function(){
const TG=[
 ['Wipes and reveals','stripe-wipe venetian-blinds split-reveal pixel-iris circle-wipe liquid-wipe aperture-iris diagonal-slice gradient-wipe curtain-open split-circle-reveal line-sweep iris-out foreground-wipe hex-reveal door-open text-mask-transition'],
 ['Pushes, zooms and spins','kinetic-cut whip-pan slide-push vox-push direction-cut zoom-through-letter zoom-into-screen spin-zoom twirl-transition cube-rotate grid-flip frame-flip corner-swing card-stack-transition through-object scroll-roll ball-roll-away'],
 ['Cuts','match-cut flash-cut one-framer stretch-cut freeze-frame-photo'],
 ['Dissolves and textures','pixel-dissolve halftone-dissolve color-burst ink-transition smoke-transition ripple-transition melt-away kaleido-transition stretch-smear tv-off static-switch'],
 ['Objects, devices and paper','device-rise logo-portal split-screen paper-cutout-layers paper-fold film-strip sliding-puzzle flipbook'],
 ['Seamless transitions','device-pullout shrink-to-card connector-fly anchor-swap'],
 ['Flash and glitch',null]
];
const LOOPS='loop-pulse path-flow';
// effects that sat in transition groups but don't change the scene: back to motion prompts
const FX={'motion-glitch-word-swap':'Text effects','motion-word-reform':'Text effects','motion-signal-wobble':'Look'};
const PG=[
 ['Basics','cut-on-action motivated-transition hide-the-cut match-the-vector sound-the-transition let-the-effect-cut'],
 ['Restraint','transition-economy save-the-loud-one flash-safety glitch-restraint'],
 ['Bridges and morphs','element-as-bridge fill-the-frame frame-to-card keep-the-container text-as-portal enter-the-prop open-a-window gather-into-the-logo'],
 ['Flow and rhythm','signature-return same-door-every-chapter one-canvas color-worlds react-dont-cut float-beside-speaker toss-in-the-evidence hold-the-label cut-both-halves-together'],
 ['Feel','blur-in-blur-out soft-edge-push silhouette-cue grade-the-turn same-shot-new-state']
];
const M=window.MOTION||[],P=window.PRINCIPLES||[];
// transitions
const tOf={};TG.forEach(([g,l])=>{if(l)l.split(' ').forEach(n=>tOf['motion-'+n]=g)});
const loops=new Set(LOOPS.split(' ').map(n=>'motion-'+n));
const T=[],keepM=[];
M.forEach(r=>{
 if(loops.has(r.a)){r.g='Movement';keepM.push(r);return}
 if(FX[r.a]){r.g=FX[r.a];keepM.push(r);return}
 const g=tOf[r.a]||(r.g==='Seamless transitions'||r.g==='Flash and glitch'?r.g:(r.g==='Transitions and loops'?'Wipes and reveals':null));
 if(g){r.g=g;T.push(r)}else keepM.push(r);
});
const tOrder=TG.map(x=>x[0]);T.sort((a,b)=>tOrder.indexOf(a.g)-tOrder.indexOf(b.g));
M.length=0;M.push(...keepM);
window.TRANSITIONS=T;
// transition principles
const pOf={};PG.forEach(([g,l])=>l.split(' ').forEach(n=>pOf['principle-'+n]=g));
const TP=[],keepP=[];
P.forEach(r=>{const g=pOf[r.a]||(r.g==='Transition rules'?'Basics':null);if(g){r.g=g;TP.push(r)}else keepP.push(r)});
const pOrder=PG.map(x=>x[0]);TP.sort((a,b)=>pOrder.indexOf(a.g)-pOrder.indexOf(b.g));
P.length=0;P.push(...keepP);
window.TPRINCIPLES=TP;
})();
