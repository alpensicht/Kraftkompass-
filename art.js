// Leitbilder als animierte SVG-Szenen (viewBox 360 x 250)
window.KK = window.KK || {};
(function(){
const G='#C9A96E',G2='#DFC08A',G3='#A3824F',S='#EFE2C6';
function rnd(seed){let s=seed;return()=>{s=(s*9301+49297)%233280;return s/233280}}
function wrap(inner,extraDefs){
  return `<svg class="stage" viewBox="0 0 360 250" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
  <defs>
   <linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${G2}"/><stop offset="1" stop-color="${G3}"/></linearGradient>
   <radialGradient id="halo"><stop offset="0" stop-color="${G2}" stop-opacity=".55"/><stop offset="1" stop-color="${G2}" stop-opacity="0"/></radialGradient>
   <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   ${extraDefs||''}
  </defs>${stars(14)}${inner}</svg>`;
}
function stars(n,seed=7){const r=rnd(seed);let s='';for(let i=0;i<n;i++){s+=`<circle class="twinkle" style="animation-delay:${(r()*3).toFixed(2)}s" cx="${(r()*360).toFixed(1)}" cy="${(r()*110).toFixed(1)}" r="${(r()*1.1+.4).toFixed(2)}" fill="${S}"/>`}return s}
function hills(y=200,c='#2a1f15'){return `<path d="M0 ${y} C60 ${y-26} 110 ${y-10} 160 ${y-22} S260 ${y-30} 360 ${y-8} V250 H0Z" fill="${c}"/>`}

const A={};
// Kompassnadel
A.compass=st=>wrap(`
 <circle cx="180" cy="112" r="92" fill="url(#halo)" opacity=".5"/>
 <circle cx="180" cy="112" r="78" fill="none" stroke="${G}" stroke-width="1.2" opacity=".8"/>
 <circle cx="180" cy="112" r="68" fill="none" stroke="${G3}" stroke-width=".8" stroke-dasharray="2 5" opacity=".9"/>
 ${[0,90,180,270].map(a=>`<line x1="180" y1="40" x2="180" y2="50" stroke="${G2}" stroke-width="2" transform="rotate(${a} 180 112)"/>`).join('')}
 <text x="180" y="30" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="16" fill="${G2}">N</text>
 <g class="sw ${st.calm?'calm':''}" ${st.calm?'filter="url(#glow)"':''}>
  <path d="M180 52 L190 112 L180 172 L170 112Z" fill="url(#gg)"/><path d="M180 52 L190 112 L170 112Z" fill="${G2}"/>
 </g>
 <circle cx="180" cy="112" r="6" fill="#2A2018" stroke="${G2}" stroke-width="2"/>
 ${st.calm?`<circle cx="180" cy="44" r="5" fill="${G2}" class="breathe" filter="url(#glow)"/>`:''}
 ${hills(236,'#22180f')}`);
// Fünf Sinne und Tor
A.gate=st=>{const lit=st.lit||[];const open=lit.length>=5;
 const pts=[[54,190],[78,140],[112,104],[156,86],[200,84]];
 const names=['Sehen','Hören','Riechen','Schmecken','Fühlen'];
 return wrap(`
 <path d="M248 250 V110 Q290 70 332 110 V250Z" fill="#1a130d"/>
 <g style="opacity:${open?1:.25};transition:opacity 1.5s">
  <path d="M252 250 V112 Q290 76 328 112 V250Z" fill="#5a4426"/>
  <circle cx="290" cy="150" r="22" fill="${G2}" opacity=".9" filter="url(#glow)"/>
  <path d="M252 210 C270 196 300 204 328 192 V250 H252Z" fill="#7d6236"/><path d="M252 226 C280 214 300 222 328 214 V250 H252Z" fill="#3D2E1A"/>
 </g>
 <rect x="252" y="112" width="38" height="138" fill="#2A2018" stroke="${G3}" style="transform-origin:252px 180px;transform:${open?'perspective(400px) rotateY(-70deg)':'none'};transition:transform 1.6s ease"/>
 <rect x="290" y="112" width="38" height="138" fill="#2A2018" stroke="${G3}" style="transform-origin:328px 180px;transform:${open?'perspective(400px) rotateY(70deg)':'none'};transition:transform 1.6s ease"/>
 <path d="M248 110 Q290 70 332 110" fill="none" stroke="${G}" stroke-width="2"/>
 <path d="M54 190 Q100 110 200 84 Q236 80 252 120" fill="none" stroke="${G3}" stroke-width="1" stroke-dasharray="3 5" opacity=".7"/>
 ${pts.map((p,i)=>{const on=lit.includes(i);return `<g><circle cx="${p[0]}" cy="${p[1]}" r="${on?13:8}" fill="${on?G2:'none'}" stroke="${G}" stroke-width="1.4" ${on?'filter="url(#glow)" class="breathe"':''} style="transition:all .6s"/><text x="${p[0]}" y="${p[1]+(i<2?28:-18)}" text-anchor="middle" font-size="10" fill="${S}" opacity=".85" font-family="Inter,sans-serif">${names[i]}</text></g>`}).join('')}
 `)};
// Glas
A.glass=st=>{const v=Math.max(0,Math.min(10,st.v??5));const h=150*v/10;const y=196-h;
 const r=rnd(3);let bub='';for(let i=0;i<9;i++){const x=150+r()*60;bub+=`<circle cx="${x.toFixed(0)}" cy="${(y+10+r()*(h-14)).toFixed(0)}" r="${(r()*2+1).toFixed(1)}" fill="#fff" opacity=".55" class="twinkle" style="animation-delay:${(r()*3).toFixed(1)}s"/>`}
 return wrap(`
 <ellipse cx="180" cy="206" rx="80" ry="10" fill="#000" opacity=".25"/>
 <circle cx="180" cy="${y}" r="70" fill="url(#halo)" opacity="${.25+v/14}"/>
 <clipPath id="gc"><path d="M138 46 H222 L212 196 Q211 204 202 204 H158 Q149 204 148 196Z"/></clipPath>
 <g clip-path="url(#gc)"><rect x="130" y="${y}" width="100" height="${h+12}" fill="url(#gg)" style="transition:all 1.2s cubic-bezier(.2,.8,.2,1)"/>
  <path class="wave" d="M120 ${y} q15 -5 30 0 t30 0 t30 0 t30 0 t30 0 v8 h-150z" fill="${G2}" opacity=".8"/>${bub}</g>
 <path d="M138 46 H222 L212 196 Q211 204 202 204 H158 Q149 204 148 196Z" fill="none" stroke="${S}" stroke-width="2" opacity=".85"/>
 <path d="M146 60 L152 180" stroke="#fff" stroke-width="3" opacity=".18" stroke-linecap="round"/>
 <text x="180" y="236" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="20" fill="${G2}">${v} von 10</text>`)};
// Mosaik
A.mosaic=st=>{const n=st.n||0;const r=rnd(11);let t='';let k=0;
 for(let row=0;row<5;row++)for(let col=0;col<9;col++){const x=46+col*30+(row%2?8:0),y=34+row*32;const on=k<n*5;const d=(r()*1.2).toFixed(2);
  t+=`<rect class="rise" style="animation-delay:${d}s" x="${x}" y="${y}" width="26" height="28" rx="4" fill="${on?(r()>.5?G2:G):'#4a3923'}" opacity="${on?1:.7}" ${on?'filter="url(#glow)"':''}/>`;k++}
 return wrap(`${t}<path d="M40 214 Q180 190 320 214" stroke="${G}" fill="none" opacity=".6"/>`)};
// Pfad im Gras
A.grass=st=>{const n=st.n||0;const w=8+Math.min(n,8)*5;const r=rnd(5);let g='';
 for(let i=0;i<150;i++){const x=r()*360,y=120+r()*130,h=10+r()*22;if(Math.abs(x-(180+(y-185)*.6))<w/2+6&&y>130)continue;g+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q${(r()*6-3).toFixed(1)} ${(-h/2).toFixed(0)} ${(r()*8-4).toFixed(1)} ${(-h).toFixed(0)}" stroke="${r()>.6?'#6d5a33':'#4b3d22'}" stroke-width="1.4" fill="none"/>`}
 return wrap(`
 <circle cx="290" cy="70" r="26" fill="${G2}" opacity=".85" filter="url(#glow)"/>
 ${hills(150,'#2e2316')}
 <path d="M40 250 C80 200 70 170 120 140" stroke="#5c4a2a" stroke-width="3" fill="none" stroke-dasharray="2 6" opacity=".6"/>
 <path class="draw" style="--len:260" d="M228 250 C210 214 160 196 150 140" stroke="${G2}" stroke-width="${w}" stroke-linecap="round" fill="none" opacity=".9"/>
 ${g}`)};
// Netz
A.net=st=>{const ppl=st.p||[];const pos=[[70,70],[290,66],[318,170],[180,214],[42,170]];
 return wrap(`
 ${pos.map((p,i)=>{const on=ppl[i];const b=on?Math.min(1,.35+(on.c||0)*.2):.12;return `<line x1="180" y1="128" x2="${p[0]}" y2="${p[1]}" stroke="${G2}" stroke-width="${on?2:1}" opacity="${b}" ${on?'filter="url(#glow)"':''} style="transition:all 1s"/>`}).join('')}
 ${pos.map((p,i)=>{const on=ppl[i];return `<circle cx="${p[0]}" cy="${p[1]}" r="${on?12:7}" fill="${on?G:'#3a2c1b'}" stroke="${G3}" ${on?'class="breathe"':''}/>${on?`<text x="${p[0]}" y="${p[1]+(p[1]>150?-18:26)}" text-anchor="middle" font-size="11" fill="${S}" font-family="Inter,sans-serif">${esc(on.n).slice(0,14)}</text>`:''}`}).join('')}
 <circle cx="180" cy="128" r="40" fill="url(#halo)"/><circle cx="180" cy="128" r="18" fill="url(#gg)" filter="url(#glow)"/><text x="180" y="133" text-anchor="middle" font-size="13" font-weight="600" fill="#2A2018" font-family="Inter,sans-serif">Du</text>`)};
// Verankern: Kompass mit goldenem Weg
A.anchor=st=>{const a=st.a??null,b=st.b??null;
 const pa=a==null?null:[60,212-a*14], pb=b==null?null:[300,212-b*14];
 return wrap(`
 <g transform="translate(180 62) scale(.42) translate(-180 -112)"><circle cx="180" cy="112" r="78" fill="none" stroke="${G}" stroke-width="2"/><path d="M180 52 L190 112 L180 172 L170 112Z" fill="url(#gg)"/><circle cx="180" cy="112" r="7" fill="#2A2018" stroke="${G2}" stroke-width="3"/></g>
 ${hills(232,'#22180f')}
 ${pa&&pb?`<path class="draw" style="--len:400" d="M${pa[0]} ${pa[1]} Q180 ${Math.min(pa[1],pb[1])-60} ${pb[0]} ${pb[1]}" stroke="${G2}" stroke-width="3" fill="none" filter="url(#glow)"/>`:`<path d="M40 210 C120 170 230 200 320 120" stroke="${G3}" stroke-width="1.5" fill="none" stroke-dasharray="3 6"/>`}
 ${pa?`<circle cx="${pa[0]}" cy="${pa[1]}" r="7" fill="${S}"/><text x="${pa[0]}" y="${pa[1]+22}" text-anchor="middle" font-size="11" fill="${S}" font-family="Inter,sans-serif">Start ${a}</text>`:''}
 ${pb?`<circle cx="${pb[0]}" cy="${pb[1]}" r="9" fill="${G2}" class="breathe" filter="url(#glow)"/><text x="${pb[0]}" y="${pb[1]-16}" text-anchor="middle" font-size="11" fill="${G2}" font-family="Inter,sans-serif">Heute ${b}</text>`:''}`)};
// Haus mit Fensterlicht
A.window=st=>{const w=Math.max(0,Math.min(1,st.w||0));const col=`rgb(${Math.round(90+w*133)},${Math.round(72+w*120)},${Math.round(50+w*88)})`;
 return wrap(`
 <rect x="0" y="0" width="360" height="250" fill="url(#dusk)"/>${stars(18,3)}
 <circle cx="70" cy="64" r="16" fill="${S}" opacity=".8"/>
 ${hills(206,'#20170f')}
 <path d="M130 206 V128 L190 84 L250 128 V206Z" fill="#1a120b"/><path d="M122 132 L190 80 L258 132" stroke="${G3}" stroke-width="3" fill="none"/>
 <rect x="214" y="96" width="14" height="26" fill="#1a120b"/>
 <circle cx="190" cy="152" r="${30+w*40}" fill="url(#halo)" opacity="${.2+w*.8}" style="transition:all 1.4s"/>
 <rect x="172" y="134" width="36" height="34" rx="2" fill="${col}" style="transition:fill 1.4s" ${w>.3?'filter="url(#glow)"':''}/>
 <path d="M190 134 V168 M172 151 H208" stroke="#1a120b" stroke-width="2.5"/>
 <path d="M150 206 C170 220 220 222 250 250" stroke="${G3}" stroke-width="2" fill="none" stroke-dasharray="2 6" opacity=".8"/>`,
 `<linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1711"/><stop offset=".7" stop-color="#4a3420"/><stop offset="1" stop-color="#7a5530"/></linearGradient>`)};
// Boot im Hafen
A.boat=st=>{const k=Math.max(0,Math.min(7,st.k||0));
 const ropes=[[118,150,60,196],[124,156,70,206],[132,160,80,214],[238,150,300,196],[232,156,290,206],[226,160,280,214],[180,132,180,90]];
 return wrap(`
 <rect x="0" y="176" width="360" height="74" fill="#2b2117"/>
 <rect x="40" y="186" width="44" height="64" fill="#3b2c1b"/><rect x="276" y="186" width="44" height="64" fill="#3b2c1b"/>
 <g class="wave"><path d="M-20 196 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="${G3}" fill="none" opacity=".6"/><path d="M-20 214 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="${G3}" fill="none" opacity=".35"/></g>
 <g class="${k>=7?'':'bob'}">
  <path d="M110 150 H250 L232 182 Q230 186 224 186 H136 Q130 186 128 182Z" fill="url(#gg)"/>
  <rect x="176" y="96" width="8" height="54" fill="${G3}"/><path d="M184 98 L232 140 H184Z" fill="${S}" opacity=".9"/>
 </g>
 ${ropes.map((r,i)=>i<k?`<line class="rise" x1="${r[0]}" y1="${r[1]}" x2="${r[2]}" y2="${r[3]}" stroke="${G2}" stroke-width="2"/>`:`<line x1="${r[0]}" y1="${r[1]}" x2="${r[2]}" y2="${r[3]}" stroke="${G3}" stroke-width="1" stroke-dasharray="2 4" opacity=".3"/>`).join('')}
 <text x="180" y="240" text-anchor="middle" font-size="11" fill="${S}" opacity=".8" font-family="Inter,sans-serif">${k} von 7 Leinen fest</text>`)};
// Steinbrücke
A.bridge=st=>{const n=Math.max(0,Math.min(7,st.n||0));
 return wrap(`
 ${hills(120,'#2e2316')}
 <path d="M0 150 C80 140 140 160 200 150 S300 140 360 150 V250 H0Z" fill="#2c3540" opacity=".9"/>
 <g class="wave" opacity=".6"><path d="M-10 170 q25 -5 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#8aa0b0" fill="none"/><path d="M-10 200 q25 -5 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#8aa0b0" fill="none" opacity=".6"/></g>
 <path d="M0 236 H50" stroke="#3d2e1a" stroke-width="20"/><path d="M310 140 H360" stroke="#3d2e1a" stroke-width="16"/>
 ${[0,1,2,3,4,5,6].map(i=>{const x=74+i*36,y=222-i*12;return i<n?`<ellipse class="rise" style="animation-delay:${i*.12}s" cx="${x}" cy="${y}" rx="17" ry="7" fill="url(#gg)" filter="url(#glow)"/>`:`<ellipse cx="${x}" cy="${y}" rx="15" ry="6" fill="none" stroke="${G3}" stroke-dasharray="2 4" opacity=".4"/>`}).join('')}`)};
// Weg mit Markierungen
A.markers=st=>{const n=st.n||0;const pts=[[40,232],[86,206],[140,196],[186,172],[226,150],[262,128],[296,108],[326,90]];
 return wrap(`
 <circle cx="310" cy="58" r="20" fill="${G2}" opacity=".8" filter="url(#glow)"/>
 ${hills(170,'#33271a')}${hills(205,'#261c12')}
 <path d="M20 250 C60 220 110 200 150 192 S220 160 250 136 S310 96 340 84" stroke="#5e4a2c" stroke-width="10" fill="none" stroke-linecap="round"/>
 ${pts.map((p,i)=>i<n?`<g class="rise" style="animation-delay:${i*.1}s"><line x1="${p[0]}" y1="${p[1]}" x2="${p[0]}" y2="${p[1]-18}" stroke="${G3}" stroke-width="2"/><circle cx="${p[0]}" cy="${p[1]-20}" r="5" fill="${G2}" filter="url(#glow)" class="breathe"/></g>`:'').join('')}`)};
// Leuchtturm
A.light=st=>wrap(`
 <rect x="0" y="180" width="360" height="70" fill="#22303a"/>
 <g class="wave" opacity=".5"><path d="M-20 196 q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#7d95a6" fill="none"/></g>
 <path d="M200 250 L210 180 H300 L320 250Z" fill="#1b140d"/>
 <g class="beam"><path d="M250 72 L470 30 L470 114Z" fill="${G2}" opacity=".35"/></g>
 <path d="M236 180 L242 86 H258 L264 180Z" fill="${S}"/><path d="M238 150 H262 M240 120 H260" stroke="#b9825a" stroke-width="7"/>
 <rect x="240" y="66" width="20" height="20" fill="${G2}" filter="url(#glow)" ${st.sent?'class="breathe"':''}/><path d="M236 66 L250 54 L264 66Z" fill="#1b140d"/>
 ${st.sent?`<circle cx="250" cy="76" r="40" fill="url(#halo)" class="breathe"/>`:''}`);
// Kapitelbild, das sich aus Linien aufbaut
A.lines=st=>{const k=st.k||0;const ph=k<4?0:k<9?1:2;const sun=[60,180,300][ph];
 return wrap(`
 <circle class="draw" style="--len:240" cx="${sun}" cy="${ph===2?70:110}" r="34" fill="none" stroke="${G2}" stroke-width="2"/>
 <path class="draw" style="--len:700;animation-delay:.3s" d="M0 200 L60 140 L100 170 L160 100 L210 160 L250 120 L300 170 L360 130" fill="none" stroke="${G}" stroke-width="2"/>
 <path class="draw" style="--len:700;animation-delay:.8s" d="M0 225 C80 205 140 220 200 208 S300 196 360 214" fill="none" stroke="${G3}" stroke-width="2"/>
 <text x="180" y="244" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="18" fill="${G2}" class="rise" style="animation-delay:1.4s">Kapitel ${k+1} · ${['Erkennen','Stärken','Wachsen'][ph]}</text>`)};
// Wetterhimmel
A.sky=st=>{const v=st.v??6;const t=Math.max(0,Math.min(1,(v-3)/5));const top=`rgb(${Math.round(40+t*30)},${Math.round(44+t*40)},${Math.round(58+t*50)})`;const low=`rgb(${Math.round(90+t*110)},${Math.round(80+t*80)},${Math.round(70+t*30)})`;const clouds=Math.round((1-t)*5);
 const r=rnd(9);let c='';for(let i=0;i<clouds;i++){const x=r()*300,y=40+r()*70;c+=`<g class="cloud" style="animation-delay:-${(r()*18).toFixed(1)}s"><ellipse cx="${x}" cy="${y}" rx="34" ry="12" fill="#cfc6b8" opacity=".55"/><ellipse cx="${x+20}" cy="${y-8}" rx="22" ry="12" fill="#cfc6b8" opacity=".55"/></g>`}
 return `<svg class="stage" viewBox="0 0 360 250" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="3"/></filter></defs>
 <rect width="360" height="250" fill="url(#skyg)"/>
 <circle cx="280" cy="${70+(1-t)*60}" r="26" fill="${G2}" opacity="${.4+t*.6}"/>${c}
 ${st.sig?`<path d="M0 182 H360" stroke="${G2}" stroke-width="2" opacity=".9"/><path d="M0 182 H360" stroke="${G2}" stroke-width="6" opacity=".3" filter="url(#glow)"/>`:''}
 <path d="M0 190 C80 176 160 196 240 184 S330 176 360 186 V250 H0Z" fill="#2a2018"/></svg>`};
// Tür
A.door=st=>{const o=Math.max(0,Math.min(1,st.o||0));
 return wrap(`
 <rect x="0" y="0" width="360" height="250" fill="#211810"/>
 <rect x="130" y="44" width="100" height="176" fill="${G2}" opacity="${.25+o*.75}" filter="url(#glow)" style="transition:opacity 1.2s"/>
 <path d="M130 220 L60 250 H300 L230 220Z" fill="${G2}" opacity="${o*.35}" style="transition:opacity 1.2s"/>
 <rect x="130" y="44" width="100" height="176" fill="#3a2a19" stroke="${G3}" stroke-width="2" style="transform-origin:130px 132px;transform:perspective(500px) rotateY(${-10-o*62}deg);transition:transform 1.4s ease"/>
 <rect x="124" y="38" width="112" height="182" fill="none" stroke="${G}" stroke-width="3"/>`)};
// Kreis um das Licht
A.circle=st=>{const n=st.n||0;const r=34+Math.min(n,8)*6;
 return wrap(`
 <circle cx="180" cy="128" r="${r+40}" fill="url(#halo)" style="transition:all 1.2s" opacity="${.4+Math.min(n,8)*.07}"/>
 <circle cx="180" cy="128" r="14" fill="url(#gg)" filter="url(#glow)" class="breathe"/>
 ${[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*Math.PI*2-Math.PI/2;const x=180+Math.cos(a)*92,y=128+Math.sin(a)*72;return `<g><circle cx="${x.toFixed(0)}" cy="${(y-12).toFixed(0)}" r="7" fill="${S}" opacity=".85"/><path d="M${(x-11).toFixed(0)} ${(y+10).toFixed(0)} Q${x.toFixed(0)} ${(y-8).toFixed(0)} ${(x+11).toFixed(0)} ${(y+10).toFixed(0)}" fill="${S}" opacity=".85"/></g>`}).join('')}
 <text x="180" y="238" text-anchor="middle" font-size="11" fill="${S}" opacity=".8" font-family="Inter,sans-serif">${n} Teamimpuls${n===1?'':'e'} durchgeführt</text>`)};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
KK.ART=A;KK.esc=esc;
})();
