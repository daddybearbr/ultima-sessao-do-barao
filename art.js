if(!Object.fromEntries)Object.fromEntries=function(a){var o={};Array.from(a).forEach(function(e){o[e[0]]=e[1]});return o};
/* Arte do jogo: desenho animado anos 30 ("rubber hose") em preto e branco.
   Personagens originais: bichos de terno, olhos de torta, luvas brancas. */
(function(){
const K='#141414',P='#f4f1ea',W='#fbf9f4',G1='#c9c6c0',G2='#8e8b86',G3='#4a4845';
let N=0; const uid=()=>'r'+(++N)+'_';

function defs(p){return `<defs>
<linearGradient id="${p}gK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4846"/><stop offset="1" stop-color="#101010"/></linearGradient>
<linearGradient id="${p}gM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3b0aa"/><stop offset="1" stop-color="#5e5c58"/></linearGradient>
<linearGradient id="${p}gL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ebe8e1"/><stop offset="1" stop-color="#a3a09a"/></linearGradient>
<linearGradient id="${p}gW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d3d0c9"/></linearGradient>
<linearGradient id="${p}d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d6cf"/><stop offset="1" stop-color="#99968f"/></linearGradient>
<linearGradient id="${p}d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f8c86"/><stop offset="1" stop-color="#4c4a47"/></linearGradient>
<linearGradient id="${p}d3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f3d3b"/><stop offset="1" stop-color="#151515"/></linearGradient>
<linearGradient id="${p}w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset="1" stop-color="#ffffff" stop-opacity=".25"/></linearGradient>
<pattern id="${p}ht" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="${K}" stroke-width="1.5"/></pattern>
<pattern id="${p}xh" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V9M0 0H9" stroke="#3c3a38" stroke-width="1.2"/></pattern>
<pattern id="${p}rain" width="90" height="140" patternUnits="userSpaceOnUse" patternTransform="rotate(14)"><path d="M10 0v38M52 50v30M78 92v40M30 100v22M64 6v18" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></pattern>
<radialGradient id="${p}bg" cx="50%" cy="42%" r="72%"><stop offset="0" stop-color="#9a9792"/><stop offset=".5" stop-color="#3c3b39"/><stop offset="1" stop-color="#0b0b0b"/></radialGradient>
<radialGradient id="${p}vig" cx="50%" cy="46%" r="72%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".85"/></radialGradient>
<radialGradient id="${p}glow"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".35" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}dark"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="1"/></radialGradient>
<linearGradient id="${p}fadeU" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${p}fadeD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="${p}mU"><rect width="100%" height="100%" fill="url(#${p}fadeU)"/></mask>
<mask id="${p}mD"><rect width="100%" height="100%" fill="url(#${p}fadeD)"/></mask>
<radialGradient id="${p}rg"><stop offset=".45" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>
<mask id="${p}mR"><rect width="100%" height="100%" fill="url(#${p}rg)"/></mask>
<filter id="${p}ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter>
<filter id="${p}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0.08 0 0 0 0 0.08 0 0 0 0 0.08 0 0 0 -1.3 0.6"/></filter>
<filter id="${p}wob" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.0045" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="18"/></filter>
<filter id="${p}soft"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="${p}blur2"><feGaussianBlur stdDeviation="2"/></filter>
</defs>`}
function wrap(w,h,p,body,opt={}){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${defs(p)}
<rect width="${w}" height="${h}" fill="${opt.bg||`url(#${p}bg)`}"/>
<g filter="url(#${p}${opt.wob?'wob':'ink'})">${body}</g>
<rect width="${w}" height="${h}" fill="url(#${p}vig)" opacity="${opt.vig??.9}"/>
<rect width="${w}" height="${h}" filter="url(#${p}grain)" opacity=".5"/></svg>`;
}

/* ---------- PEÇAS ---------- */
const o=(d,fill,sw=5,extra='')=>`<path d="${d}" fill="${fill}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const el=(cx,cy,rx,ry,fill,sw=5,extra='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${K}" stroke-width="${sw}" ${extra}/>`;
const ln=(d,sw=4,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shine=(cx,cy,rx,ry,rot=-30,op=.85)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}" transform="rotate(${rot} ${cx} ${cy})"/>`;
const mirror=(d)=>d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g,(m,x,y)=>`${400-(+x)},${y}`);
let EN=0;
function eye(p,cx,cy,s,op={}){
  const rx=15*s, ry=22*s, id=p+'e'+(++EN); let r='';
  if(op.glow) return el(cx,cy,rx,ry,W,4)+`<circle cx="${cx}" cy="${cy}" r="${34*s}" fill="url(#${p}glow)"/>`;
  r+=el(cx,cy,rx,ry,W,4);
  const px=cx+(op.look||0)*s*5, py=cy+(op.up||0)*s*5+4*s;
  r+=`<clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath><g clip-path="url(#${id})">`;
  if(op.x){ r+=`</g>`+ln(`M${cx-8*s},${cy-8*s} L${cx+8*s},${cy+8*s} M${cx+8*s},${cy-8*s} L${cx-8*s},${cy+8*s}`,4); return r; }
  r+=`<ellipse cx="${px}" cy="${py}" rx="${8.5*s}" ry="${13.5*s}" fill="${K}"/><path d="M${px},${py} L${px+5*s},${py-16*s} L${px+12*s},${py-8*s} Z" fill="${W}"/>`;
  if(op.lid!=null){ const yl=cy-ry+2*ry*op.lid, sk=op.skin||G1, tilt=(op.angry||0)*s*10*(op.side||1);
    r+=`<path d="M${cx-rx-4},${yl+tilt} Q${cx},${yl+4*s} ${cx+rx+4},${yl-tilt} L${cx+rx+4},${cy-ry-6} L${cx-rx-4},${cy-ry-6} Z" fill="${sk}" stroke="${K}" stroke-width="4"/>`; }
  r+=`</g>`+el(cx,cy,rx,ry,'none',4);
  if(op.lash) r+=ln(`M${cx+(op.side||1)*rx*.6},${cy-ry*.8} l${(op.side||1)*8*s},${-8*s} M${cx+(op.side||1)*rx*.9},${cy-ry*.45} l${(op.side||1)*10*s},${-4*s} M${cx+(op.side||1)*rx*.2},${cy-ry*.98} l${(op.side||1)*4*s},${-10*s}`,3.5);
  return r;
}
function eyes(p,x1,x2,y,s,op={}){ return eye(p,x1,y,s,{...op,side:-1})+eye(p,x2,y,s,{...op,side:1}); }
function glove(x,y,s=1,rot=0,p){ return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
 ${o('M-24,26 L24,26 L30,44 L-30,44 Z',`url(#${p}gW)`,4)}
 ${o('M-30,22 C-38,-6 -30,-34 -4,-38 C22,-40 38,-24 36,0 C34,16 26,26 12,28 L-20,28 C-26,28 -29,26 -30,22 Z',`url(#${p}gW)`,5)}
 ${o('M-30,-4 C-44,-8 -48,-26 -36,-32 C-28,-36 -20,-26 -20,-18',`url(#${p}gW)`,4)}
 ${ln('M-8,-36 C-6,-26 -6,-18 -8,-10 M8,-38 C10,-28 10,-20 8,-12 M22,-32 C24,-24 24,-16 20,-8',3)}
 ${ln('M-10,6 v14 M2,6 v16 M14,6 v14',2.5,G2)}</g>`; }
function suit(p,type,op={}){
  const sh='M0,500 C10,420 70,382 142,372 Q200,398 258,372 C330,382 390,420 400,500 Z';
  let s=(type==='gown'||op.noNeck)?'':o('M174,280 L168,392 Q200,404 232,392 L226,280 Z',`url(#${p}gM)`,5);
  switch(type){
    case 'suit': s=o(sh,`url(#${p}gM)`)+o('M160,376 L200,470 L240,376 Q200,394 160,376 Z',`url(#${p}gW)`,4)+o('M190,392 L210,392 L218,462 L200,486 L182,462 Z',`url(#${p}gK)`,4)+ln('M142,374 L180,450 L160,500 M258,374 L220,450 L240,500',5)+`<circle cx="226" cy="476" r="5" fill="${K}"/>`;break;
    case 'trench': s=o(sh,`url(#${p}gL)`)+o('M150,372 L118,318 L176,342 L200,418 L224,342 L282,318 L250,372 L226,460 L200,428 L174,460 Z',`url(#${p}gL)`,5)+o('M176,344 L200,418 L224,344 Q200,358 176,344 Z',`url(#${p}gW)`,4)+o('M192,370 L208,370 L212,420 L200,434 L188,420 Z',`url(#${p}gK)`,3)+ln('M60,470 C120,456 280,456 340,470',6)+`<rect x="186" y="456" width="28" height="22" rx="4" fill="none" stroke="${K}" stroke-width="5"/>`;break;
    case 'coat': s=o(sh,`url(#${p}gW)`)+o('M160,376 L200,452 L240,376 Q200,392 160,376 Z',`url(#${p}gK)`,4)+ln('M142,374 L174,452 L150,500 M258,374 L226,452 L250,500',5)+o('M270,440 h46 v34 h-46 Z',`url(#${p}gL)`,4)+ln('M282,440 v-14 M296,440 v-10',4);break;
    case 'vest': s=o(sh,`url(#${p}gW)`)+o('M110,392 C130,440 150,480 160,500 L200,500 L200,420 L162,378 C140,380 124,384 110,392 Z M290,392 C270,440 250,480 240,500 L200,500 L200,420 L238,378 C260,380 276,384 290,392 Z',`url(#${p}gK)`,4)+o('M196,400 L214,396 L230,452 L216,476 L204,460 Z',`url(#${p}gM)`,3)+ln('M166,380 L190,404 L200,394 M234,380 L210,404 L200,394',4)+`<circle cx="186" cy="450" r="4" fill="${W}"/><circle cx="186" cy="474" r="4" fill="${W}"/>`;break;
    case 'blouse': s=o(sh,`url(#${p}gL)`)+o('M160,386 Q180,418 200,400 Q220,418 240,386 L230,376 L200,394 L170,376 Z',`url(#${p}gW)`,4)+ln('M200,402 V500',3)+`<circle cx="200" cy="430" r="4" fill="${K}"/><circle cx="200" cy="460" r="4" fill="${K}"/>`;break;
    case 'robe': s=o(sh,`url(#${p}gK)`)+o('M40,500 C60,430 120,396 170,388 L200,440 L230,388 C280,396 340,430 360,500 Z',`url(#${p}gM)`,4)+[[90,460],[140,430],[300,440],[260,470],[330,480]].map(([x,y])=>`<path d="M${x},${y-9} l3,6 7,1 -5,5 1,7 -6,-3 -6,3 1,-7 -5,-5 7,-1 Z" fill="${W}"/>`).join('');break;
    case 'military': s=o(sh,`url(#${p}gM)`)+o('M160,376 L200,430 L240,376 Q200,392 160,376 Z',`url(#${p}gW)`,4)+o('M160,376 L200,430 L240,376 L244,394 L200,446 L156,394 Z',`url(#${p}gM)`,4)+o('M66,410 h72 v14 h-72 Z M262,410 h72 v14 h-72 Z',`url(#${p}gK)`,3)+o('M112,444 h52 v44 h-52 Z M236,444 h52 v44 h-52 Z','none',4)+el(318,452,22,22,`url(#${p}gW)`,4)+`<text x="318" y="458" font-size="14" text-anchor="middle" font-family="Courier,monospace" font-weight="bold" fill="${K}">FEB</text>`;break;
    case 'tux': s=o(sh,`url(#${p}gK)`)+o('M164,376 L200,500 L236,376 Q200,394 164,376 Z',`url(#${p}gW)`,4)+o('M176,394 L200,406 L224,394 L224,420 L200,408 L176,420 Z',`url(#${p}gK)`,3)+`<circle cx="200" cy="440" r="4" fill="${K}"/><circle cx="200" cy="464" r="4" fill="${K}"/>`+ln('M146,378 L184,470 M254,378 L216,470',4,G2)+flower(116,420,p);break;
    case 'fur': s=o(sh,`url(#${p}gK)`)+o('M36,470 C70,410 130,388 170,384 C190,400 210,400 230,384 C270,388 330,410 364,470 C330,452 290,446 250,450 C230,420 170,420 150,450 C110,446 70,452 36,470 Z',`url(#${p}gW)`,5)+ln('M70,444 q10,-8 20,0 M110,428 q10,-8 20,0 M270,428 q10,-8 20,0 M310,444 q10,-8 20,0',3,G2);break;
    case 'tweed': s=o(sh,`url(#${p}gM)`)+`<path d="${sh}" fill="url(#${p}xh)" opacity=".55"/>`+o('M160,376 L200,470 L240,376 Q200,394 160,376 Z',`url(#${p}gW)`,4)+o('M176,392 L200,404 L224,392 L224,418 L200,406 L176,418 Z',`url(#${p}gK)`,3)+ln('M142,374 L180,456 M258,374 L220,456',6);break;
    case 'smoking': s=o(sh,`url(#${p}gK)`)+o('M160,376 L200,466 L240,376 Q200,394 160,376 Z',`url(#${p}gW)`,4)+o('M144,378 L120,500 L184,500 L176,450 Z M256,378 L280,500 L216,500 L224,450 Z',`url(#${p}gM)`,4)+o('M186,394 L200,402 L214,394 L214,414 L200,406 L186,414 Z',`url(#${p}gK)`,3);break;
    case 'dress': s=o(sh,`url(#${p}gK)`)+o('M152,384 Q176,420 200,398 Q224,420 248,384 L234,374 L200,394 L166,374 Z',`url(#${p}gW)`,4);break;
    case 'maid': s=o(sh,`url(#${p}gK)`)+o('M148,500 L158,420 Q200,438 242,420 L252,500 Z',`url(#${p}gW)`,4)+ln('M160,424 Q200,442 240,424',2.5,G2)+o('M160,384 Q182,412 200,398 Q218,412 240,384 L228,374 L200,394 L172,374 Z',`url(#${p}gW)`,4);break;
    case 'overall': s=o(sh,`url(#${p}gL)`)+o('M120,500 L130,410 L170,400 L170,440 L230,440 L230,400 L270,410 L280,500 Z',`url(#${p}gM)`,4)+`<circle cx="150" cy="420" r="6" fill="${K}"/><circle cx="250" cy="420" r="6" fill="${K}"/>`;break;
    case 'gown': s=o(sh,`url(#${p}w1)`,4,'stroke-opacity=".8"')+ln('M150,400 Q200,430 250,400',3,G2);break;
  }
  return s;
}
function flower(x,y,p){ return `<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>el(Math.cos(a*Math.PI/180)*9,Math.sin(a*Math.PI/180)*9,8,8,`url(#${p}gW)`,3)).join('')}<circle r="6" fill="${K}"/></g>`; }
function fedora(p,cx,cy,s=1,rot=0,extra=''){ return `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">${el(0,0,118,24,`url(#${p}gK)`)}${o('M-76,0 C-80,-50 -46,-74 0,-74 C46,-74 80,-50 76,0 Q0,14 -76,0 Z',`url(#${p}gM)`)}${o('M-76,-4 Q0,10 76,-4 L74,-24 Q0,-12 -74,-24 Z',`url(#${p}gK)`,4)}${ln('M-20,-70 Q0,-54 20,-70',4)}${shine(-40,-46,8,20,20,.5)}${extra}</g>`; }
function cloud(cx,cy,rx,ry,n,fill){ let d=''; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, a2=(i+1)/n*Math.PI*2; const x1=cx+Math.cos(a)*rx, y1=cy+Math.sin(a)*ry, x2=cx+Math.cos(a2)*rx, y2=cy+Math.sin(a2)*ry; const am=(a+a2)/2, bx=cx+Math.cos(am)*rx*1.22, by=cy+Math.sin(am)*ry*1.22; d+=(i?'':`M${x1.toFixed(1)},${y1.toFixed(1)} `)+`Q${bx.toFixed(1)},${by.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} `; } return o(d+'Z',fill,5); }
function lips(cx,cy){ return o(`M${cx-14},${cy} Q${cx-7},${cy-9} ${cx},${cy-3} Q${cx+7},${cy-9} ${cx+14},${cy} Q${cx},${cy+14} ${cx-14},${cy} Z`,K,2)+shine(cx-4,cy+3,4,2,0,.6); }
function bg(p){ return `<rect width="400" height="500" fill="url(#${p}bg)"/><ellipse cx="200" cy="220" rx="190" ry="200" fill="url(#${p}glow)" opacity=".25"/>`; }
function ground(){ return ''; }

/* ---------- PERSONAGENS (400x500) ---------- */
const CH={};
// DETETIVE: basset
CH.detetive=(g)=>{const p=uid(),F=g==='f';let s=bg(p);
  const earL='M144,168 C104,176 92,280 106,346 C114,374 150,372 156,340 C164,290 164,224 154,180 Z';
  s+=suit(p,'trench');
  s+=o(earL,`url(#${p}gK)`)+o(mirror(earL),`url(#${p}gK)`);
  s+=o('M128,204 C122,124 166,98 204,98 C244,98 282,124 276,204 C274,246 258,274 236,284 L170,284 C148,274 132,246 128,204 Z',`url(#${p}gL)`);
  s+=o('M150,130 C170,106 236,104 256,132 C236,150 206,150 200,126 C192,150 164,150 150,130 Z',`url(#${p}gM)`,4);
  s+=o('M140,262 C136,230 166,226 202,234 C238,226 268,230 264,262 C262,300 236,318 202,316 C168,318 142,300 140,262 Z',`url(#${p}gW)`);
  s+=el(202,240,28,19,`url(#${p}gK)`)+shine(192,233,9,5,-10);
  s+=ln('M202,258 V276',4)+(F?lips(202,290):ln('M176,284 Q202,300 228,284',4));
  s+=eyes(p,176,228,186,1.15,{lid:.42,skin:'#d2cfc8',look:1,lash:F});
  s+=ln('M156,152 Q176,142 194,152 M210,152 Q228,142 248,152',6);
  s+=fedora(p,204,112,F?.95:1,F?-8:0,F?flower(52,-16,p):'');
  s+=glove(318,430,1,-20,p)+`<g transform="translate(330 360) rotate(20)">${el(0,0,34,34,'none',8)}${el(0,0,30,30,`url(#${p}glow)`,0)}${shine(-10,-12,8,14,30)}${o('M-6,32 L6,32 L10,80 L-10,80 Z',`url(#${p}gK)`,4)}</g>`;
  return wrap(400,500,p,s);};
// MÉDICA: ovelha
CH.medica=(g)=>{const p=uid(),F=g==='f';let s=bg(p)+suit(p,'coat');
  s+=ln('M150,384 C150,440 176,456 188,444 M250,384 C250,440 224,456 212,444',6)+ln('M250,420 C274,464 300,474 300,494',6)+el(300,494,12,12,`url(#${p}gL)`,4);
  s+=el(128,206,34,16,`url(#${p}gM)`,5,'transform="rotate(-20 128 206)"')+el(272,206,34,16,`url(#${p}gM)`,5,'transform="rotate(20 272 206)"');
  s+=cloud(200,170,96,84,13,`url(#${p}gW)`);
  s+=o('M152,200 C150,150 176,128 200,128 C224,128 250,150 248,200 C248,250 230,300 200,304 C170,300 152,250 152,200 Z',`url(#${p}gM)`);
  s+=el(200,272,40,28,`url(#${p}gL)`,4)+ln('M190,264 q10,8 20,0 M200,270 v10 M186,284 Q200,292 214,284',3.5);
  s+=eyes(p,180,222,206,1,{lid:F?.3:.2,skin:'#8f8c86',lash:F});
  if(!F) s+=el(180,206,24,24,'none',4)+el(222,206,24,24,'none',4)+ln('M204,204 q-4,-4 -2,0',4);
  s+=cloud(200,124,52,26,8,`url(#${p}gW)`);
  s+=ln('M132,140 Q200,104 268,140',7)+el(200,108,24,24,`url(#${p}gL)`,5)+el(200,108,8,8,K,0)+shine(192,100,5,8);
  if(F) s+=o('M232,128 l26,-14 -4,28 Z M232,128 l-26,-14 4,28 Z',`url(#${p}gK)`,4)+lips(200,286);
  s+=glove(96,440,1,20,p)+`<g transform="translate(96 376)">${o('M-14,-30 h28 v10 h-28 Z',`url(#${p}gK)`,3)}${o('M-18,-20 C-26,-10 -26,30 -18,40 L18,40 C26,30 26,-10 18,-20 Z',`url(#${p}w1)`,4)}${o('M-14,6 h28 v20 h-28 Z',`url(#${p}gW)`,2)}<text x="0" y="22" font-size="14" text-anchor="middle" font-family="Courier" font-weight="bold" fill="${K}">R</text></g>`;
  return wrap(400,500,p,s);};
// JORNALISTA: guaxinim
CH.jornalista=(g)=>{const p=uid(),F=g==='f';let s=bg(p)+suit(p,F?'blouse':'vest');
  const ear='M132,150 C120,110 126,80 140,72 C160,84 172,110 170,130 Z';
  s+=o(ear,`url(#${p}gM)`)+o(mirror(ear),`url(#${p}gM)`)+o('M140,128 C134,106 138,92 144,88 C152,98 158,112 156,124 Z',K,0)+o(mirror('M140,128 C134,106 138,92 144,88 C152,98 158,112 156,124 Z'),K,0);
  s+=o('M122,206 C112,140 154,104 200,104 C246,104 288,140 278,206 L304,228 L272,238 L286,262 L246,264 C232,292 168,292 154,264 L114,262 L128,238 L96,228 Z',`url(#${p}gL)`);
  s+=o('M190,108 C194,140 196,160 200,180 C204,160 206,140 210,108 Z',`url(#${p}gK)`,3);
  s+=o('M122,196 C148,160 180,174 200,192 C220,174 252,160 278,196 C272,232 242,234 200,214 C158,234 128,232 122,196 Z',`url(#${p}gK)`,4);
  s+=eyes(p,172,228,198,1,{look:1,lash:F});
  s+=el(200,250,42,28,`url(#${p}gW)`,4)+el(200,236,16,11,K,0)+shine(195,232,5,3,-10)+(F?lips(200,266):o('M180,256 Q200,282 222,254 Q200,264 180,256 Z',K,3));
  if(F) s+=o('M118,150 C104,110 150,84 210,88 C266,92 292,120 278,150 C240,132 160,132 118,150 Z',`url(#${p}gK)`)+ln('M206,88 l4,-14',6);
  else s+=fedora(p,198,118,.92,8,`<g transform="rotate(4)">${o('M34,-56 h40 v26 h-40 Z',`url(#${p}gW)`,3)}<text x="54" y="-38" font-size="9" text-anchor="middle" font-family="Courier" font-weight="bold" fill="${K}">IMPRENSA</text></g>`)+ln('M286,170 L318,124',8)+ln('M286,170 L318,124',3,'#fff');
  if(F) s+=ln('M120,384 L300,500',10)+`<g transform="translate(250 404) rotate(-6)">${o('M0,0 h100 v62 h-100 Z',`url(#${p}gK)`)}${el(56,32,24,24,`url(#${p}gL)`)}${el(56,32,12,12,K,0)}${shine(50,26,4,6)}${o('M70,-36 h30 v36 h-30 Z',`url(#${p}gW)`,4)}<circle cx="85" cy="-18" r="20" fill="url(#${p}glow)"/></g>`+glove(254,470,.9,-10,p);
  else s+=glove(318,428,1,-15,p)+`<g transform="translate(300 330) rotate(-12)">${o('M0,0 h58 v76 h-58 Z',`url(#${p}gW)`,4)}${ln('M8,16 h42 M8,30 h42 M8,44 h30',2.5,G2)}${o('M0,0 h58 v10 h-58 Z',`url(#${p}gK)`,3)}</g>`;
  return wrap(400,500,p,s);};
// MÉDIUM: gato listrado
CH.medium=(g)=>{const p=uid(),F=g==='f';let s=bg(p)+suit(p,'robe');
  const ear='M128,170 C116,120 118,84 128,68 C150,80 176,110 182,134 Z';
  s+=o(ear,`url(#${p}gM)`)+o(mirror(ear),`url(#${p}gM)`)+o('M136,150 C130,118 132,96 136,88 C150,100 162,118 166,132 Z',`url(#${p}gK)`,0)+o(mirror('M136,150 C130,118 132,96 136,88 C150,100 162,118 166,132 Z'),`url(#${p}gK)`,0);
  s+=o('M120,214 C112,150 154,116 200,116 C246,116 288,150 280,214 L304,236 L274,244 L284,266 L248,268 C232,294 168,294 152,268 L116,266 L126,244 L96,236 Z',`url(#${p}gM)`);
  s+=o('M184,120 L192,160 L200,124 L208,160 L216,120 Q200,114 184,120 Z',`url(#${p}gK)`,0)+o('M114,220 l30,6 -28,8 Z M286,220 l-30,6 28,8 Z',`url(#${p}gK)`,0);
  s+=o('M168,250 C168,232 232,232 232,250 C232,276 168,276 168,250 Z',`url(#${p}gW)`,4)+o('M190,240 h20 l-10,12 Z',K,3)+ln('M200,252 v8 M186,264 q14,10 28,0',3.5);
  s+=ln('M166,252 L96,240 M166,260 L94,266 M234,252 L304,240 M234,260 L306,266',2.5);
  s+=eyes(p,174,226,206,1.05,{lid:.35,skin:'#8a8782',look:-1,lash:F});
  if(F){ s+=o('M110,200 C98,130 150,98 200,98 C250,98 302,130 290,200 C276,160 250,140 200,140 C150,140 124,160 110,200 Z',`url(#${p}gK)`)+Array.from({length:9},(_,i)=>`<circle cx="${130+i*17.5}" cy="${150-Math.sin(i/8*Math.PI)*12}" r="5" fill="url(#${p}gW)" stroke="${K}" stroke-width="2"/>`).join('')+el(118,262,10,14,'none',4)+el(282,262,10,14,'none',4)+lips(200,272); }
  else s+=o('M124,150 C110,100 150,70 200,70 C250,70 290,100 276,150 C250,136 150,136 124,150 Z',`url(#${p}gW)`)+ln('M140,120 Q200,104 260,120 M136,138 Q200,122 264,138',3,G2)+el(200,122,14,16,`url(#${p}gK)`,4)+shine(196,116,4,6)+o('M206,108 C230,80 250,60 270,56 C256,74 236,92 214,112 Z',`url(#${p}gW)`,3)+o('M192,284 L200,312 L208,284 Z',`url(#${p}gK)`,3);
  s+=`<circle cx="200" cy="440" r="90" fill="url(#${p}glow)" opacity=".8"/>`+el(200,440,52,52,`url(#${p}w1)`)+shine(184,420,12,20,30)+glove(138,462,.9,40,p)+glove(262,462,.9,-40,p)+o('M160,484 h80 l10,16 h-100 Z',`url(#${p}gK)`,4);
  return wrap(400,500,p,s);};
// PRACINHA: buldogue
CH.pracinha=(g)=>{const p=uid(),F=g==='f';let s=bg(p)+suit(p,'military');
  s+=ln('M174,374 L200,420 L226,374',2.5)+o('M192,416 h16 v22 h-16 Z',`url(#${p}gL)`,3);
  s+=o('M124,128 C104,118 98,150 120,160 Z',`url(#${p}gK)`,4)+o(mirror('M124,128 C104,118 98,150 120,160 Z'),`url(#${p}gK)`,4);
  s+=o('M114,180 C110,128 150,108 200,108 C250,108 290,128 286,180 C300,220 300,280 266,300 C240,316 160,316 134,300 C100,280 100,220 114,180 Z',`url(#${p}gL)`);
  s+=o('M132,250 C110,256 106,300 140,306 C160,300 162,270 150,252 Z',`url(#${p}gM)`,4)+o(mirror('M132,250 C110,256 106,300 140,306 C160,300 162,270 150,252 Z'),`url(#${p}gM)`,4);
  s+=o('M150,262 C150,236 250,236 250,262 C252,300 230,316 200,316 C170,316 148,300 150,262 Z',`url(#${p}gW)`);
  s+=o('M164,288 Q200,306 236,288 Q232,312 200,314 Q168,312 164,288 Z',K,3)+o('M170,290 l8,-18 8,16 Z M230,290 l-8,-18 -8,16 Z',`url(#${p}gW)`,3);
  s+=el(200,246,30,18,`url(#${p}gK)`)+shine(190,240,9,5,-10);
  s+=eyes(p,172,228,196,.95,{lid:.38,angry:1,skin:'#d2cfc8',lash:F});
  s+=ln('M148,166 L188,180 M252,166 L212,180',7);
  if(!F) s+=o('M232,214 l26,-8 4,12 -26,8 Z',`url(#${p}gW)`,3)+ln('M240,208 l8,18 M250,206 l-4,18',2);
  if(F){ s+=el(150,120,30,24,`url(#${p}gM)`)+el(250,120,30,24,`url(#${p}gM)`)+ln('M130,120 q20,-16 40,0 M230,120 q20,-16 40,0',3)+lips(200,272); }
  s+=`<g transform="rotate(${F?-8:-14} 200 120)">`+o('M140,124 L156,84 L268,96 L272,126 Q200,136 140,124 Z',`url(#${p}gM)`)+ln('M146,120 Q200,128 268,122',4)+`<circle cx="160" cy="110" r="5" fill="${W}" stroke="${K}" stroke-width="2"/></g>`;
  s+=glove(330,410,1.1,-10,p);
  return wrap(400,500,p,s);};
// VIGARISTA: raposa
CH.vigarista=(g)=>{const p=uid(),F=g==='f';let s=bg(p)+suit(p,F?'fur':'tux');
  const ear='M136,150 C118,104 118,66 128,46 C158,64 180,96 186,124 Z';
  s+=o(ear,`url(#${p}gM)`)+o(mirror(ear),`url(#${p}gM)`)+o('M140,132 C130,104 132,80 136,70 C152,84 164,102 168,118 Z',`url(#${p}gK)`,0)+o(mirror('M140,132 C130,104 132,80 136,70 C152,84 164,102 168,118 Z'),`url(#${p}gK)`,0);
  s+=o('M116,200 C110,140 152,112 200,112 C248,112 290,140 284,200 L320,226 L276,236 C260,286 232,316 200,326 C168,316 140,286 124,236 L80,226 Z',`url(#${p}gM)`);
  s+=o('M124,232 C150,236 176,250 200,260 C224,250 250,236 276,232 C262,280 232,316 200,326 C168,316 138,280 124,232 Z',`url(#${p}gW)`,4);
  s+=el(200,300,18,13,K,0)+shine(195,296,5,3,-10);
  s+=o('M168,262 Q200,290 238,256 Q226,280 200,282 Q182,280 168,262 Z',K,3)+ln('M180,268 l4,8 M192,272 l2,8 M206,272 l-1,8 M220,268 l-3,8',2.5,'#fff');
  s+=eyes(p,174,226,194,1,{lid:.45,skin:'#8e8b86',look:2,lash:F});
  if(F) s+=lips(200,272).replace('cy','cy')+el(124,258,6,10,`url(#${p}gW)`,3)+el(276,258,6,10,`url(#${p}gW)`,3)+`<circle cx="232" cy="236" r="4" fill="${K}"/>`+Array.from({length:11},(_,i)=>{const t=i/10;return `<circle cx="${160+80*t}" cy="${360+40*4*t*(1-t)}" r="6" fill="url(#${p}gW)" stroke="${K}" stroke-width="2"/>`}).join('');
  else s+=ln('M176,252 Q200,246 224,252',4)+`<g transform="rotate(-6 200 100)">${el(200,116,92,16,`url(#${p}gK)`)}${o('M140,116 L148,30 Q200,18 252,30 L260,116 Q200,126 140,116 Z',`url(#${p}gK)`)}${o('M144,100 Q200,110 256,100 L254,86 Q200,96 146,86 Z',`url(#${p}gW)`,3)}${shine(166,56,6,22,8,.4)}</g>`;
  s+=glove(326,420,1,-20,p)+(F?`<g transform="translate(330 330)">${ln('M0,0 C-20,40 20,60 0,90',4,G1)}${Array.from({length:6},(_,i)=>`<circle cx="${Math.sin(i)*10}" cy="${i*15}" r="7" fill="url(#${p}gW)" stroke="${K}" stroke-width="2"/>`).join('')}${o('M-12,92 L0,78 L12,92 L0,112 Z',`url(#${p}w1)`,3)}</g>`:`<g transform="translate(312 316) rotate(14)">${o('M0,0 h56 v80 h-56 Z',`url(#${p}gW)`,4)}<text x="10" y="22" font-size="20" font-family="Georgia" font-weight="bold" fill="${K}">A</text><path d="M28,32 C16,46 18,58 28,54 C38,58 40,46 28,32 Z M26,54 l-4,10 h12 l-4,-10" fill="${K}"/></g>`);
  return wrap(400,500,p,s);};
// PROFESSOR: coruja
CH.professor=(g)=>{const p=uid(),F=g==='f';let s=bg(p)+suit(p,'tweed');
  if(F) s+=Array.from({length:11},(_,i)=>{const t=i/10;return `<circle cx="${164+72*t}" cy="${390+30*4*t*(1-t)}" r="5" fill="url(#${p}gW)" stroke="${K}" stroke-width="2"/>`}).join('');
  s+=o('M120,140 C104,96 112,70 124,58 C140,80 160,100 170,116 Z',`url(#${p}gM)`)+o(mirror('M120,140 C104,96 112,70 124,58 C140,80 160,100 170,116 Z'),`url(#${p}gM)`);
  s+=o('M106,220 C100,140 146,106 200,106 C254,106 300,140 294,220 C292,290 250,330 200,334 C150,330 108,290 106,220 Z',`url(#${p}gM)`);
  s+=ln('M150,292 q10,8 20,0 M180,304 q10,8 20,0 M210,304 q10,8 20,0 M240,292 q10,8 20,0 M164,318 q10,8 20,0 M216,318 q10,8 20,0',3,G3);
  s+=el(164,206,48,50,`url(#${p}gL)`,4)+el(236,206,48,50,`url(#${p}gL)`,4);
  s+=eyes(p,164,236,208,1.25,{lid:F?.15:.25,skin:'#cfccc5',lash:F});
  s+=o('M190,244 L210,244 L200,272 Z',`url(#${p}gK)`,4);
  s+=el(164,208,30,30,'none',5)+el(236,208,30,30,'none',5)+ln('M194,206 q6,-6 12,0',5)+(F?ln('M134,214 C120,260 130,320 150,360',2,G1):'');
  if(F) s+=el(200,104,26,18,`url(#${p}gM)`)+ln('M186,94 L224,84',4,G2);
  else s+=o('M184,380 l16,8 16,-8 v22 l-16,-8 -16,8 Z',`url(#${p}gK)`,3);
  s+=glove(96,428,1,24,p)+`<g transform="translate(70 330) rotate(-14)">${o('M0,0 h70 v90 h-70 Z',`url(#${p}gK)`)}${o('M8,0 h62 v84 h-62 Z',`url(#${p}gW)`,3)}${ln('M18,16 h40 M18,28 h40',3)}<text x="38" y="58" font-size="16" text-anchor="middle" font-family="Georgia" fill="${K}">Lat.</text></g>`;
  return wrap(400,500,p,s);};

/* ---------- NPCs ---------- */
const NP={};
NP.barao=()=>{const p=uid();let s=bg(p)+suit(p,'smoking');
  const ant='M150,130 C130,90 110,70 92,40 M118,76 C100,70 86,62 74,46 M132,100 C112,104 92,100 76,92 M108,58 C108,40 112,28 118,16';
  s+=ln(ant,14)+ln(ant,7,'#d8d5ce')+ln(mirror(ant),14)+ln(mirror(ant),7,'#d8d5ce');
  s+=el(124,170,34,14,`url(#${p}gM)`,5,'transform="rotate(-24 124 170)"')+el(276,170,34,14,`url(#${p}gM)`,5,'transform="rotate(24 276 170)"');
  s+=o('M140,180 C136,130 166,112 200,112 C234,112 264,130 260,180 C258,240 238,296 220,320 C210,332 190,332 180,320 C162,296 142,240 140,180 Z',`url(#${p}gM)`);
  s+=el(200,306,24,16,`url(#${p}gK)`)+shine(192,300,6,4,-10);
  s+=o('M140,272 C160,256 186,262 200,272 C214,262 240,256 260,272 C262,296 240,304 220,292 Q200,300 180,292 C160,304 138,296 140,272 Z',`url(#${p}gW)`);
  s+=eyes(p,176,224,190,1,{lid:.4,angry:.6,skin:'#a09d97'});
  s+=el(224,190,24,26,'none',4)+ln('M246,200 C262,240 260,300 250,360',2,G1);
  s+=ln('M156,158 Q176,148 192,160 M208,160 Q224,148 244,158',8,'#e8e5de')+ln('M156,158 Q176,148 192,160 M208,160 Q224,148 244,158',2);
  s+=glove(316,436,1,-12,p)+`<g transform="translate(320 360)">${o('M-24,-20 C-26,10 -12,26 0,26 C12,26 26,10 24,-20 Z',`url(#${p}w1)`,4)}${o('M-20,0 C-18,14 -8,20 0,20 C8,20 18,14 20,0 Z',`url(#${p}gM)`,0)}${ln('M0,26 V54 M-14,56 h28',4)}</g>`;
  return wrap(400,500,p,s);};
function goose(p,glow){ let s=suit(p,'dress')+o('M96,500 C110,450 150,420 200,414 C250,420 290,450 304,500 Z',`url(#${p}gM)`,4)+ln('M110,470 l-6,24 M130,456 l-5,28 M270,456 l5,28 M290,470 l6,24',3);
  s+=o('M176,400 C170,340 176,300 184,270 L216,270 C224,300 230,340 224,400 Z',`url(#${p}gW)`);
  s+=o('M136,196 C132,140 166,112 200,112 C234,112 268,140 264,196 C262,240 236,274 200,278 C164,274 138,240 136,196 Z',`url(#${p}gW)`);
  s+=el(200,96,34,28,`url(#${p}gL)`)+ln('M172,92 q28,-18 56,4 M180,106 q20,8 40,-2',3,G2);
  s+=o('M168,222 C176,212 224,212 232,222 C236,236 222,262 200,268 C178,262 164,236 168,222 Z',`url(#${p}gM)`)+ln('M172,236 Q200,246 228,236',3)+`<circle cx="190" cy="226" r="3" fill="${K}"/><circle cx="210" cy="226" r="3" fill="${K}"/>`;
  s+=glow?eyes(p,176,224,184,.95,{glow:1}):eyes(p,176,224,184,.95,{lid:.35,skin:'#e6e3dc'});
  s+=el(176,184,24,24,'none',4)+el(224,184,24,24,'none',4)+ln('M200,182 q0,-6 0,0',4)+ln('M152,180 L138,176',4);
  s+=ln(glow?'M300,500 L344,330 M330,500 L370,350':'M300,500 L344,330 M330,500 L370,350',7,glow?'#fff':K)+(glow?`<circle cx="344" cy="330" r="30" fill="url(#${p}glow)"/><circle cx="370" cy="350" r="30" fill="url(#${p}glow)"/>`:'');
  s+=glove(330,440,.95,-14,p)+`<g transform="translate(330 470)">${el(0,0,26,20,`url(#${p}gL)`,4)}${ln('M-20,-4 q20,10 40,0 M-22,6 q22,10 44,0',2,G2)}</g>`;
  return s; }
NP.celeste=()=>{const p=uid();return wrap(400,500,p,bg(p)+goose(p,false));};
NP.possuida=()=>{const p=uid();let s=`<rect width="400" height="500" fill="#0d0d0d"/><ellipse cx="200" cy="220" rx="200" ry="230" fill="url(#${p}glow)" opacity=".45"/>`+goose(p,true)+o('M150,170 C170,150 186,160 196,176 M250,170 C230,150 214,160 204,176','none',6);
  return wrap(400,500,p,s,{bg:'#0d0d0d'});};
NP.alvaro=()=>{const p=uid();let s=bg(p)+suit(p,'vest');
  const ear='M138,150 C126,110 128,76 138,60 C160,78 178,104 184,128 Z';
  s+=o(ear,`url(#${p}gK)`)+o(mirror(ear),`url(#${p}gK)`);
  s+=o('M120,204 C112,146 154,116 200,116 C246,116 288,146 280,204 C282,240 266,262 250,270 C240,300 224,326 200,330 C176,326 160,300 150,270 C134,262 118,240 120,204 Z',`url(#${p}gK)`);
  s+=o('M150,250 C160,236 240,236 250,250 C246,290 230,322 200,330 C170,322 154,290 150,250 Z',`url(#${p}gM)`,4)+el(200,304,16,11,K,0)+shine(195,300,4,3);
  s+=o('M160,268 Q200,300 244,264 Q236,288 200,292 Q170,290 160,268 Z',K,3)+ln('M170,272 l3,10 M182,278 l2,10 M196,280 l0,10 M210,280 l-1,10 M224,276 l-2,10 M236,270 l-3,9',2.5,'#fff');
  s+=o('M150,150 C160,96 250,90 264,140 C240,120 210,118 190,140 C182,124 166,130 150,150 Z',`url(#${p}gK)`)+shine(214,118,22,6,-8,.5);
  s+=el(178,214,24,22,`url(#${p}gM)`,0)+el(222,214,24,22,`url(#${p}gM)`,0);
  s+=eyes(p,178,222,200,1,{lid:.5,skin:'#55534f',look:-1});
  s+=glove(110,410,1,30,p)+`<g transform="translate(60 310) rotate(-30)">${o('M0,40 h96 v14 h-96 Z',`url(#${p}gK)`,4)}${o('M60,30 h40 v34 h-40 Z',`url(#${p}gK)`,4)}${ln('M66,40 h28 M66,50 h28',2,G2)}${o('M90,54 C92,80 86,100 70,116 L96,120 C110,104 116,82 112,54 Z',`url(#${p}gM)`,4)}${shine(20,44,14,3,0,.6)}</g>`;
  return wrap(400,500,p,s);};
function doe(p,op={}){ let s='';
  const ear='M136,176 C96,170 70,140 76,118 C104,116 138,138 156,162 Z';
  s+=o(ear,op.ghost?`url(#${p}w1)`:`url(#${p}gM)`)+o(mirror(ear),op.ghost?`url(#${p}w1)`:`url(#${p}gM)`);
  s+=o('M138,196 C134,140 166,112 200,112 C234,112 266,140 262,196 C260,250 236,300 200,312 C164,300 140,250 138,196 Z',op.ghost?`url(#${p}w1)`:`url(#${p}gL)`);
  s+=o('M170,256 C170,240 230,240 230,256 C230,290 216,308 200,312 C184,308 170,290 170,256 Z',op.ghost?`url(#${p}w1)`:`url(#${p}gW)`,4)+el(200,270,14,10,K,0)+shine(196,267,4,3);
  if(!op.scream) s+=op.lips?lips(200,292):ln('M190,290 Q200,298 210,290',3.5); else s+=el(200,292,14,18,K,0);
  if(op.spots) s+=[[176,150],[200,140],[224,150],[188,128],[212,128]].map(([x,y])=>el(x,y,5,4,`url(#${p}gW)`,0)).join('');
  s+=op.glow?eyes(p,176,224,200,1.1,{glow:1}):eyes(p,176,224,200,1.1,{lid:op.lid??.15,skin:op.ghost?'#d8d6d0':'#d2cfc8',lash:true,look:op.look||0});
  return s; }
NP.lucia=()=>{const p=uid();let s=bg(p)+suit(p,'maid')+doe(p,{spots:1,look:-1});
  s+=o('M140,148 C146,118 254,118 260,148 Q244,140 232,150 Q218,136 204,150 Q190,136 176,150 Q162,138 140,148 Z',`url(#${p}gW)`,4);
  s+=glove(110,440,.95,18,p)+`<g transform="translate(96 374)">${o('M-30,-6 h60 v8 h-60 Z',`url(#${p}gL)`,3)}${o('M-20,-30 h40 v24 h-40 Z',`url(#${p}gW)`,3)}${ln('M-14,-36 q14,-14 28,0',3,G1)}</g>`;
  return wrap(400,500,p,s);};
NP.benedito=()=>{const p=uid();let s=bg(p)+suit(p,'overall');
  const ear='M156,140 C136,96 136,52 150,30 C172,52 182,96 178,132 Z';
  s+=o(ear,`url(#${p}gM)`)+o(mirror(ear),`url(#${p}gM)`);
  s+=o('M146,180 C140,130 170,112 200,112 C230,112 260,130 254,180 C262,250 256,320 200,334 C144,320 138,250 146,180 Z',`url(#${p}gM)`);
  s+=o('M158,270 C158,250 242,250 242,270 C244,310 228,334 200,336 C172,334 156,310 158,270 Z',`url(#${p}gL)`,4)+el(184,280,6,8,K,0)+el(216,280,6,8,K,0)+ln('M182,312 Q200,322 218,312',3.5);
  s+=eyes(p,178,222,196,1,{x:1});
  s+=el(200,118,100,18,`url(#${p}gL)`)+o('M150,118 C150,80 250,80 250,118 Z',`url(#${p}gL)`)+ln('M152,106 Q200,114 248,106',5)+ln('M110,120 l-10,6 M290,120 l10,6 M130,128 l-6,8',2.5);
  return wrap(400,500,p,s);};
NP.isadora1=()=>{const p=uid();let s=`<rect width="400" height="500" fill="#101010"/><ellipse cx="200" cy="220" rx="210" ry="240" fill="url(#${p}glow)" opacity=".45"/>`;
  s+=o('M200,60 C110,70 80,220 50,500 L350,500 C320,220 290,70 200,60 Z',`url(#${p}w1)`,3,'stroke-opacity=".6"');
  s+=suit(p,'gown')+doe(p,{ghost:1,lid:.45,lips:1});
  s+=Array.from({length:9},(_,i)=>`<circle cx="${144+i*14}" cy="${118-Math.sin(i/8*Math.PI)*18}" r="6" fill="url(#${p}gW)" stroke="${K}" stroke-width="2"/>`).join('');
  s+=lilies(p,130,450)+lilies(p,268,456);
  return wrap(400,500,p,s,{bg:'#101010'});};
NP.isadora2=()=>{const p=uid();let s=`<rect width="400" height="500" fill="#0c0c0c"/><ellipse cx="200" cy="260" rx="220" ry="260" fill="url(#${p}glow)" opacity=".55"/>`;
  s+=o('M200,60 C110,70 80,220 50,500 L350,500 C320,220 290,70 200,60 Z',`url(#${p}w1)`,3);
  s+=suit(p,'gown')+doe(p,{ghost:1,glow:1});
  s+=flames(p,500,10,400,90,220,5);
  return wrap(400,500,p,s,{bg:'#0c0c0c'});};
NP.isadora3=()=>{const p=uid();let s=`<rect width="400" height="500" fill="#0a0a0a"/>`+flames(p,520,12,400,220,480,13,`url(#${p}d2)`);
  s+=`<ellipse cx="200" cy="230" rx="200" ry="220" fill="url(#${p}glow)" opacity=".6"/>`;
  s+=flames(p,330,7,400,60,140,31,`url(#${p}gW)`).replace(/translate\(0 0\)/g,'');
  s+=o('M136,176 C96,170 70,140 76,118 C104,116 138,138 156,162 Z',`url(#${p}gW)`)+o(mirror('M136,176 C96,170 70,140 76,118 C104,116 138,138 156,162 Z'),`url(#${p}gW)`);
  s+=o('M138,196 C134,140 166,112 200,112 C234,112 266,140 262,196 C260,250 236,300 200,312 C164,300 140,250 138,196 Z',`url(#${p}gW)`);
  s+=o('M160,196 Q176,176 192,196 Q176,214 160,196 Z M208,196 Q224,176 240,196 Q224,214 208,196 Z',K,3)+el(200,268,20,30,K,0)+ln('M150,170 L188,184 M250,170 L212,184',7);
  s+=flames(p,520,9,400,120,260,51,`url(#${p}gW)`);
  return wrap(400,500,p,s,{bg:'#0a0a0a'});};
function lilies(p,x,y){ return `<g transform="translate(${x} ${y})">${[[-20,0,-20],[16,-6,15],[0,-24,0]].map(([dx,dy,r])=>`<g transform="translate(${dx} ${dy}) rotate(${r})">${o('M0,0 C-20,-30 -10,-50 0,-60 C10,-50 20,-30 0,0 Z M0,0 C-34,-16 -44,-34 -40,-44 C-24,-40 -10,-22 0,0 Z M0,0 C34,-16 44,-34 40,-44 C24,-40 10,-22 0,0 Z',`url(#${p}gW)`,3)}</g>`).join('')}${ln('M0,0 v40 M-20,0 l10,40 M16,-6 l-10,46',4,G3)}</g>`; }
function flamePath(x,base,h,w,seed){
  const r=(i)=>{const v=Math.sin(seed*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
  const tip=x+(r(1)-.5)*w*.9;
  return `M${x-w/2},${base} C${x-w/2},${base-h*.3} ${x-w*.02},${base-h*.42} ${x-w*.22},${base-h*.66} C${x-w*.36},${base-h*.84} ${tip-w*.1},${base-h*.9} ${tip},${base-h} C${tip+w*.12},${base-h*.82} ${x+w*.42},${base-h*.62} ${x+w*.16},${base-h*.42} C${x+w*.46},${base-h*.3} ${x+w/2},${base-h*.16} ${x+w/2},${base} Z`;
}
function flames(p,base,n,w,hmin,hmax,seed,fill){ let s=''; for(let i=0;i<n;i++){ const r=Math.abs(Math.sin(seed+i*2.3)); const x=(i+.5)*(w/n)+Math.sin(i*3+seed)*10, h=hmin+r*(hmax-hmin); s+=o(flamePath(x,base,h,w/n*1.7,i+seed),fill||`url(#${p}gW)`,4)+o(flamePath(x,base,h*.5,w/n*.8,i+seed+9),`url(#${p}gL)`,3); } return s; }

/* ---------- INIMIGOS ---------- */
const S={};
function hound(p,dx,dy,sc){ let s=`<g transform="translate(${dx} ${dy}) scale(${sc})">`;
  const ear='M128,150 C110,96 116,56 130,40 C154,64 172,100 176,136 Z';
  s+=o('M60,500 C70,420 120,370 200,362 C280,370 330,420 340,500 Z',`url(#${p}gK)`);
  s+=o('M120,372 Q200,400 280,372 L284,396 Q200,426 116,396 Z',`url(#${p}gM)`,4)+[130,160,190,220,250].map(x=>o(`M${x},${392+(x===190||x===220?8:0)} l10,-22 10,22 Z`,`url(#${p}gW)`,3)).join('');
  s+=o(ear,`url(#${p}gK)`)+o(mirror(ear),`url(#${p}gK)`);
  s+=o('M124,196 C118,140 156,114 200,114 C244,114 282,140 276,196 C274,236 256,256 246,264 C236,310 220,344 200,348 C180,344 164,310 154,264 C144,256 126,236 124,196 Z',`url(#${p}gK)`);
  s+=o('M156,262 C166,248 234,248 244,262 C240,300 226,340 200,348 C174,340 160,300 156,262 Z',`url(#${p}gM)`,4)+el(200,264,22,14,K,0)+shine(193,259,6,3);
  s+=o('M152,292 C170,330 230,330 248,292 L238,298 L230,286 L222,302 L212,288 L204,306 L196,288 L188,302 L178,286 L170,298 Z',`url(#${p}gW)`,4);
  s+=ln('M176,320 q-2,20 4,34 M222,320 q4,18 -2,30',3,'#fff');
  s+=eyes(p,174,226,200,1,{glow:1})+ln('M146,170 L190,190 M254,170 L210,190',8);
  return s+'</g>'; }
S.mastim=()=>{const p=uid();let s=bg(p)+hound(p,170,-10,.62)+hound(p,-30,40,1);return wrap(400,500,p,s);};
S.dama=()=>{const p=uid();let s=`<rect width="400" height="500" fill="#121212"/><ellipse cx="200" cy="220" rx="200" ry="230" fill="url(#${p}glow)" opacity=".4"/>`;
  s+=o('M200,60 C130,60 110,130 112,200 C114,300 96,400 70,500 L330,500 C304,400 286,300 288,200 C290,130 270,60 200,60 Z',`url(#${p}w1)`,5);
  s+=o('M150,330 C160,400 150,450 140,500 L260,500 C250,450 240,400 250,330 Q200,350 150,330 Z',`url(#${p}gK)`,4)+o('M166,350 L172,500 L228,500 L234,350 Q200,362 166,350 Z',`url(#${p}gW)`,4);
  s+=o('M140,94 C150,70 250,70 260,94 Q244,86 232,96 Q218,82 204,96 Q190,82 176,96 Q162,86 140,94 Z',`url(#${p}gW)`,4);
  s+=el(170,170,22,30,K,0)+el(230,170,22,30,K,0)+el(200,236,18,24,K,0);
  s+=o('M112,250 C80,250 60,240 40,220 C46,250 70,280 110,290 Z',`url(#${p}w1)`,4)+o(mirror('M112,250 C80,250 60,240 40,220 C46,250 70,280 110,290 Z'),`url(#${p}w1)`,4)+glove(44,214,.8,-60,p)+glove(356,214,.8,60,p);
  return wrap(400,500,p,s,{bg:'#121212'});};
S.poltergeist=()=>{const p=uid();let s=bg(p);
  for(let i=0;i<7;i++){ const a=i*0.9, rr=70+i*20, x=200+Math.cos(a)*rr, y=250+Math.sin(a)*rr*1.05, rot=a*40-20, sc=.8+((i*37)%5)/10;
    s+=`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${o('M-46,-10 L0,-26 L46,-10 L46,26 L0,10 L-46,26 Z',`url(#${p}gW)`,5)}${o('M-46,-10 L-46,26 L-40,30 L-40,-6 Z',`url(#${p}gK)`,3)}${ln('M0,-26 V10',4)}${eye(p,-20,0,.45,{look:1})}${eye(p,20,0,.45,{look:1})}${ln('M-12,14 Q0,22 12,14',3)}${ln('M-56,-16 l-14,-6 M-56,0 l-18,0 M56,-16 l14,-6',3,'#fff')}</g>`; }
  return wrap(400,500,p,s);};
S.eco=()=>{const p=uid();let s=`<rect width="400" height="500" fill="#121212"/><ellipse cx="200" cy="220" rx="200" ry="230" fill="url(#${p}glow)" opacity=".35"/>`;
  s+=o('M200,80 C130,80 110,150 112,220 C114,320 100,420 80,500 L120,470 L150,500 L180,470 L210,500 L240,470 L270,500 L300,470 L320,500 C300,420 286,320 288,220 C290,150 270,80 200,80 Z',`url(#${p}w1)`,5);
  s+=eyes(p,176,224,200,1,{lid:.3,skin:'#e9e7e1'})+ln('M184,258 Q200,270 216,258',4);
  return wrap(400,500,p,s,{bg:'#121212'});};

/* ---------- CATÁLOGO ---------- */
const ANIMAL={detetive:'Basset',medica:'Ovelha',jornalista:'Guaxinim',medium:'Gato listrado',pracinha:'Buldogue',vigarista:'Raposa',professor:'Coruja'};
const api={P,K,ANIMAL};
api.PROF=Object.fromEntries(Object.keys(CH).map(k=>[k,{m:1,f:1}]));
api.portrait=(prof,g)=>(CH[prof]||CH.detetive)(g==='f'?'f':'m');
api.npc=(id)=> NP[id]?NP[id]() : (S[id]?S[id]():'');
api._SPR=S; api._wrap=wrap; api._uid=uid; api._lily=(x,y,sc)=>''; api._flamePath=flamePath;
api._c={K,P,G1,G2,G3}; api._doe=(p,op)=>doe(p,op); api._hound=hound; api._flames=flames; api._lilies=lilies; api._o=o; api._el=el; api._ln=ln; api._shine=shine; api._eye=eye; api._glove=glove;
window.ART=api;
})();
