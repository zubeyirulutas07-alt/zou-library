// captions.js — caption styles used in our videos (16.12.2026)
// Registers through __MREG, then moves the items to window.CAPTIONS as "caption-<name>"
(function(){
const SF='\'SF Pro Display\',-apple-system,\'Segoe UI\',Inter,Roboto,sans-serif';
const AN='Anton,Impact,\'Arial Narrow\',sans-serif';
const RD='\'SF Pro Rounded\',\'Nunito\',\'Varela Round\',Inter,sans-serif';
const HW='Caveat,\'Segoe Script\',\'Bradley Hand\',cursive';
// talking-head stand-in: wall gradient + dark silhouette
const BG=`<div style="position:absolute;inset:0;background:linear-gradient(#cfd6dc,#9aa5ad)"></div><div style="position:absolute;left:50%;top:14%;width:26%;height:44%;margin-left:-13%;border-radius:50%;background:#3b3a40"></div><div style="position:absolute;left:50%;top:52%;width:70%;height:70%;margin-left:-35%;border-radius:45% 45% 0 0;background:#1d1c21"></div>`;
// one chunk visible per window; ent = entrance keyframe fragment (from-state), base = resting transform
function cyc(chunks,dur,box,ent){let css='',h='';const n=chunks.length;chunks.forEach((c,i)=>{const a=(i/n*100),b=((i+1)/n*100);const a2=Math.min(a+4,b-.1);
 css+=`@keyframes §w${i}{0%${a>0?','+(a-.01).toFixed(2)+'%':''}{opacity:0}${a.toFixed(2)}%{opacity:1;${ent||''}}${a2.toFixed(2)}%,${(b-.01).toFixed(2)}%{opacity:1;transform:none;filter:none}${b<100?b.toFixed(2)+'%,100%{opacity:0}':''}}`;
 h+=`<div style="position:absolute;${box};display:flex;justify-content:center;opacity:0;animation:§w${i} ${dur}s linear infinite">${c}</div>`});return {css,h}}
const L=[];const add=(g,arr)=>arr.forEach(o=>{o.g=g;L.push(o)});

// 1  single word
const s1=cyc(['Day 49','of','learning','editing'].map(w=>`<span style="font:700 22px ${SF};color:#fff;text-shadow:0 1px 1px rgba(0,0,0,.6),0 3px 16px rgba(0,0,0,.95)">${w}</span>`),2.4,'left:0;right:0;bottom:20%','');
// 2 Anton pop
const s2=cyc(['you','lied','to the','court'].map(w=>`<span style="font:400 26px ${AN};color:#fff;-webkit-text-stroke:3px #000;paint-order:stroke fill;text-shadow:0 2px 4px rgba(0,0,0,.5)">${w}</span>`),2.2,'left:0;right:0;top:56%','transform:scale(.55)');
// 3 speaker colors
const s3=cyc([['where were','#fff'],['at home','#FFD400'],['all night?','#fff'],['yes sir','#FFD400']].map(([w,c])=>`<span style="font:400 26px ${AN};color:${c};-webkit-text-stroke:3px #000;paint-order:stroke fill;text-shadow:0 2px 4px rgba(0,0,0,.5)">${w}</span>`),2.6,'left:0;right:0;top:56%','transform:scale(.55)');
// 4 karaoke green (2 lines of 3 words)
const K=[['make','it','better'],['post','it','daily']];let s4css='',s4h='';
K.forEach((line,li)=>{const a=li*50,b=a+50;s4css+=`@keyframes §l${li}{0%${a>0?','+(a-.01)+'%':''}{opacity:0}${a}%,${b-.01}%{opacity:1}${b<100?b+'%,100%{opacity:0}':''}}`;
 s4h+=`<div style="position:absolute;left:0;right:0;top:44%;display:flex;justify-content:center;gap:7px;opacity:0;animation:§l${li} 3.6s steps(1) infinite">`+line.map((w,wi)=>{const t=a+6+wi*13;s4css+=`@keyframes §k${li}${wi}{0%,${t-.01}%{color:#fff}${t}%,100%{color:#3A9161}}`;return `<span style="font:700 21px ${SF};-webkit-text-stroke:3px #051F20;paint-order:stroke fill;text-shadow:0 2px 6px rgba(0,0,0,.45);animation:§k${li}${wi} 3.6s steps(1) infinite">${w}</span>`}).join('')+'</div>'});
// 5 kinetic stack (trailer)
const ST=['she','lied','again'];let s5css='',s5h='<div style="position:absolute;left:0;right:0;top:24%;display:flex;flex-direction:column;align-items:center;gap:0;line-height:1">';
ST.forEach((w,i)=>{const t=8+i*7;s5css+=`@keyframes §s${i}{0%,${t}%{opacity:0;transform:translateY(12px);filter:blur(6px)}${t+9}%,78%{opacity:1;transform:none;filter:blur(0)}86%,100%{opacity:0;transform:translateY(-6px);filter:blur(3px)}}`;
 s5h+=`<span style="font:800 ${i==1?28:22}px ${RD};color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.55);opacity:0;animation:§s${i} 2.8s cubic-bezier(.2,.7,.3,1) infinite">${w}</span>`});s5h+='</div>';
// 6 clean base sentence case
const s6=cyc(['Therapy doesn\'t','work for','teenagers','anymore'].map(w=>`<span style="font:600 15px ${RD};color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.7)">${w}</span>`),2.6,'left:0;right:0;top:50%','opacity:0');
// 7 emphasis glow
const s7=cyc(['It\'s not','for',`<span style="font:800 25px ${RD};color:#ff4b4b;text-shadow:0 0 8px rgba(255,60,60,.9),0 0 22px rgba(255,40,40,.7)">teenagers</span>`,'anymore'].map(w=>w.startsWith('<')?w:`<span style="font:600 15px ${RD};color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.7)">${w}</span>`),2.8,'left:0;right:0;top:50%','transform:scale(.6)');
// 8 handwriting emphasis
const s8=cyc(['They grew','on',`<span style="font:700 28px ${HW};color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.6)">social media</span>`,'not TV'].map(w=>w.startsWith('<')?w:`<span style="font:600 15px ${RD};color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.7)">${w}</span>`),2.8,'left:0;right:0;top:50%','transform:translateY(6px)');
// 9 bold italic red
const s9=cyc(['Blame','it on',`<span style="font:italic 900 24px ${SF};color:#e8322f;text-shadow:0 2px 6px rgba(0,0,0,.5)">the algorithm</span>`,'right?'].map(w=>w.startsWith('<')?w:`<span style="font:600 15px ${RD};color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.7)">${w}</span>`),2.8,'left:0;right:0;top:50%','transform:skewX(-12deg) translateX(-8px)');
// 10 callout word
const s10css='@keyframes §c{0%,30%{opacity:0;transform:scale(.4) rotate(-8deg)}38%{opacity:1;transform:scale(1.15) rotate(3deg)}44%,85%{opacity:1;transform:scale(1) rotate(-4deg)}92%,100%{opacity:0;transform:scale(1.05) rotate(-4deg)}}@keyframes §u{0%,29.9%{opacity:1}30%,91.9%{opacity:0}92%,100%{opacity:1}}';
const s10h=`<div style="position:absolute;left:0;right:0;bottom:20%;display:flex;justify-content:center;animation:§u 3s steps(1) infinite"><span style="font:700 20px ${SF};color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.95)">no paywall</span></div><div style="position:absolute;left:0;right:0;top:30%;display:flex;justify-content:center"><span style="display:inline-block;font:900 38px ${SF};color:#FFD200;text-shadow:0 0 12px rgba(255,210,0,.8),3px 3px 0 #000,0 6px 14px rgba(0,0,0,.7);opacity:0;animation:§c 3s cubic-bezier(.3,1.4,.5,1) infinite">Free</span></div>`;

add('Word by word',[
{a:'single-word-shadow',en:'one word at a time, white SF Pro Bold with a soft heavy shadow, low on screen',tr:'Ekranda tek kelime: beyaz SF Pro Display Bold, yumuşak koyu gölge, alt-orta',ex:'Single-word captions: SF Pro Display Bold 96, white, no stroke, black shadow (distance 3, size 6, blur 112), bottom center at Y -300. Each word stays until the next starts, no gaps; a number joins the word before it ("Day 49"). Premiere: Subtitle, Single Word, Remove Punctuation.',k:'single word caption sf pro shadow subtitle',css:s1.css,demo:BG+s1.h},
{a:'anton-pop',en:'lowercase Anton with a thick black outline, 1-2 words popping in',tr:'Küçük harf Anton, kalın siyah kontur, 1-2 kelime pop ile girer (podcast / show klipleri)',ex:'Anton Regular 70 (1080x1920), white fill, ~5 px black stroke, light shadow, lowercase, centered slightly below the middle; 1-2 words per chunk, 0.33-0.46 s each, small pop-in. Swear words as F***.',k:'anton outline lowercase pop caption podcast show clips',css:s2.css,demo:BG+s2.h},
{a:'speaker-colors',en:'same Anton style, color alternates by speaker (white / yellow)',tr:'Aynı Anton stili, konuşmacıya göre renk değişir: biri beyaz, diğeri sarı',ex:'For two-person clips, give each speaker a caption color: speaker 1 white, speaker 2 yellow (#FFD400, Graphic Parameters Color 255,212,0). Everything else as the Anton pop style.',k:'speaker color alternate white yellow dialogue caption',css:s3.css,demo:BG+s3.h},
]);
add('Karaoke highlight',[
{a:'karaoke-green',en:'the line appears white and each word turns green as it is spoken',tr:'Cümle beyaz gelir, söylenen kelime o anda yeşile döner ve öyle kalır',ex:'Up to 3 words, SF Pro Display Bold 84, screen center, no punctuation. Words start white and turn green (#3A9161) at the moment they are spoken, then stay green; 5 px dark green stroke (#051F20) and a light dark shadow so it reads on black shirts and white walls. No glow. Hide captions while an animation with text is on screen.',k:'karaoke highlight spoken word green caption',css:s4css,demo:BG+s4h},
]);
add('Kinetic stack',[
{a:'kinetic-stack',en:'2-4 key words stack vertically, each blurring in and rising 0.18 s apart',tr:'2-4 anahtar kelime alt alta dizilir, her biri 0.15-0.2 sn arayla bulanıktan netleşip yukarı kayar (sadece trailer)',ex:'Trailer-only: write only key lines, 2-4 words stacked; each word enters 0.15-0.2 s after the previous with Gaussian Blur + Transform (blur-in, slide up), every word on its own track. Chest height (Y about 63%), bold rounded sans.',k:'kinetic stack trailer blur in word by word key line',css:s5css,demo:BG+s5h},
]);
add('Clean sentence style',[
{a:'clean-sentence',en:'small white rounded sans in sentence case, soft shadow, no box, chest height',tr:'Küçük beyaz yuvarlak hatlı font, normal cümle yazımı, hafif gölge, kutusuz, göğüs hizası',ex:'Clean base captions: small white rounded sans, sentence case (not all caps), soft shadow, no box, centered at chest height, 1-3 words at a time.',k:'clean sentence case small rounded caption chest',css:s6.css,demo:BG+s6.h},
{a:'emphasis-glow',en:'the key word jumps bigger in a colored glow (red for bad, green for good)',tr:'Anahtar kelime büyür ve renkli parlar: kötü anlam kırmızı, iyi anlam yeşil',ex:'Keep the normal small captions, but design the key word separately: bigger, colored glow in its meaning color (red "teenagers", green "$15,000,000+").',k:'emphasis keyword glow red green bigger caption',css:s7.css,demo:BG+s7.h},
{a:'emphasis-script',en:'the key word switches to a handwriting font',tr:'Anahtar kelime el yazısı fontuna geçer',ex:'Swap the emphasized phrase into a handwriting font (e.g. "social media") while the rest stays in the plain caption font.',k:'handwriting script emphasis word caption',css:s8.css,demo:BG+s8.h},
{a:'emphasis-italic-red',en:'the key phrase turns bold italic red',tr:'Anahtar ifade kalın italik kırmızı olur',ex:'Set the key phrase in bold italic red (e.g. "the algorithm") with a slight slant-in; the rest stays white.',k:'bold italic red emphasis caption algorithm',css:s9.css,demo:BG+s9.h},
]);
add('Emphasis callouts',[
{a:'callout-word',en:'a big yellow glowing word pops above while the normal caption is hidden',tr:'Büyük sarı parlayan vurgu kelimesi üstte pop ile çıkar, o sırada alttaki altyazı kapanır',ex:'For an important word, build a big yellow word graphic (glow + two drop shadows), reuse it for every emphasized word by changing the text and position, and disable the normal caption underneath while it is on screen.',k:'callout emphasis word yellow glow free graphic',css:s10css,demo:BG+s10h},
]);
window.CAPTIONS=window.CAPTIONS||[];
const before=window.MOTION.length;
window.__MREG(L,[],'cap');
const added=window.MOTION.splice(before);
added.forEach(r=>{r.a=r.a.replace(/^motion-/,'caption-');window.CAPTIONS.push(r)});
})();
