// plugins.js — marks motion prompts that need (or look better with) a third-party After Effects plugin.
// level: "needs" = the look in the prompt depends on the plugin; "optional" = built-in works, plugin is nicer.
(function(){
const PLUG={
 'motion-lens-flare':{level:'needs',name:'Optical Flares',by:'Video Copilot',cost:'paid, about $125',alt:'Built-in Lens Flare effect (simpler, less cinematic)'},
 'motion-light-trail':{level:'needs',name:'Saber',by:'Video Copilot',cost:'free, needs installing',alt:'Built-in Echo + Glow'},
 'motion-tactile-hover':{level:'needs',name:'an effector rig/preset (e.g. Stephan Zammit\'s free MoGraph Effector preset)',by:'third-party preset',cost:'free preset, needs installing',alt:'A distance-based expression on each bar (no install)'},
 'motion-glow':{level:'optional',name:'Deep Glow 2',by:'Plugin Everything (aescripts)',cost:'paid, about $100',alt:'Built-in Glow, stacked 2-3 times'},
 'motion-gradient-outline':{level:'optional',name:'Deep Glow 2',by:'Plugin Everything (aescripts)',cost:'paid, about $100',alt:'Built-in Glow'},
 'motion-film-bloom':{level:'optional',name:'Deep Glow 2',by:'Plugin Everything (aescripts)',cost:'paid, about $100',alt:'Built-in Glow ×3 + Curves (as described)'},
 'motion-neon-flicker':{level:'optional',name:'Deep Glow 2',by:'Plugin Everything (aescripts)',cost:'paid, about $100',alt:'Built-in Glow'},
};
(window.MOTION||[]).forEach(r=>{if(PLUG[r.a])r.plug=PLUG[r.a]});
window.PLUGINS=PLUG;
const st=document.createElement('style');
st.textContent=`.mc .plg{font:600 12px/1.4 Inter,sans-serif;border-radius:8px;padding:6px 9px;margin-top:4px}
.mc .plg.needs{background:rgba(226,75,74,.12);border:1px solid rgba(226,75,74,.45);color:#f09595}
.mc .plg.optional{background:rgba(239,159,39,.1);border:1px solid rgba(239,159,39,.4);color:#fac775}
.mc .plg b{color:inherit}
.mc .plg small{display:block;font:400 11.5px/1.4 Inter,sans-serif;color:var(--mut);margin-top:2px}
.mc .pb2{font:700 10.5px Inter,sans-serif;border-radius:6px;padding:2px 6px}
.mc .pb2.needs{background:#E24B4A;color:#fff}
.mc .pb2.optional{background:#EF9F27;color:#17141a}`;
document.head.appendChild(st);
})();
