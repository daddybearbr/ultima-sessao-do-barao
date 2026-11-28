/* Inimigos e cenários */
(function(){
const A=window.ART, {K,P,G1,G2,G3}=A._c, wrap=A._wrap, uid=A._uid, lily=A._lily, fp=A._flamePath; const S=A._SPR;
const R=(seed)=>{let t=seed*9301+49297;return()=>{t=(t*9301+49297)%233280;return t/233280}};

/* ---------- PEÇAS DE CENÁRIO ---------- */
function rainL(p,w,h,op=1){return `<rect width="${w}" height="${h}" fill="url(#${p}rain)" opacity="${op}"/>`}
function araucaria(x,y,sc,col=K){ const o=A._o, ln=A._ln;
  return `<g transform="translate(${x} ${y}) scale(${sc})">${o('M-26,0 C-14,-70 -34,-150 -14,-220 C-8,-240 10,-240 16,-222 C34,-150 14,-70 30,0 Z','#1d1c1b',6)}
  ${ln('M-8,-150 C-60,-168 -96,-214 -84,-256 C-80,-276 -56,-276 -58,-256 M6,-196 C40,-230 90,-236 112,-212 C124,-196 110,-180 98,-190 M-12,-212 C-30,-250 -20,-300 6,-320 C20,-330 34,-318 24,-306 M12,-120 C60,-120 100,-150 120,-130 C130,-118 116,-104 106,-114 M-4,-80 C-40,-84 -70,-70 -84,-86',14,'#1d1c1b')}
  ${ln('M-14,-60 q8,-6 6,-16 M6,-110 q8,4 4,14',3,'#5a5855')}</g>`; }
function win(x,y,w,h,lit,p,ghost){ const o=A._o; let s='';
  if(lit) s+=`<circle cx="${x+w/2}" cy="${y+h/2}" r="${w*1.6}" fill="url(#${p}glow)" opacity=".55"/>`;
  s+=o(`M${x},${y+h} V${y+w*.5} Q${x+w/2},${y-w*.35} ${x+w},${y+w*.5} V${y+h} Z`,lit?P:'#262524',4);
  if(ghost) s+=`<path d="M${x+w/2},${y+h*.18} c-9,0 -12,8 -12,16 c0,10 -6,14 -8,${h*.58} l40,0 c-2,${-h*.4} -8,${-h*.48} -8,${-h*.58+16} c0,-8 -3,-16 -12,-16 Z" fill="${P}" opacity=".9"/><circle cx="${x+w/2-5}" cy="${y+h*.34}" r="2.5" fill="${K}"/><circle cx="${x+w/2+5}" cy="${y+h*.34}" r="2.5" fill="${K}"/>`;
  s+=`<path d="M${x+w/2},${y+w*.1} V${y+h} M${x},${y+h*.55} H${x+w}" stroke="${K}" stroke-width="3.5"/>`;
  return s;}
function mansion(p,x,y,sc,o2={}){ const o=A._o, ln=A._ln; const lit=o2.lit!==false; let s=`<g transform="translate(${x} ${y}) scale(${sc})">`;
  s+=ln('M-322,-300 c-10,-40 20,-60 6,-100 c-10,-30 14,-50 4,-80 M84,-424 c-12,-40 18,-60 4,-96',6,'#6e6c68');
  s+=o('M-318,-250 C-322,-280 -316,-300 -310,-320 L-286,-320 C-282,-296 -284,-274 -280,-250 Z M-116,-360 C-120,-400 -112,-420 -106,-440 L-80,-440 C-78,-418 -82,-390 -78,-360 Z',`url(#${p}d3)`,6);
  s+=o('M-440,0 C-446,-80 -436,-150 -424,-200 C-404,-262 -236,-272 -204,-208 C-196,-140 -194,-70 -190,0 Z',`url(#${p}d3)`,7);
  s+=o('M-212,0 C-220,-120 -212,-230 -202,-296 C-186,-376 186,-384 204,-296 C214,-220 218,-110 212,0 Z',`url(#${p}d3)`,7);
  s+=o('M-224,-290 C-206,-372 -120,-404 0,-406 C120,-404 206,-372 224,-290 C150,-276 -150,-276 -224,-290 Z','#232221',7);
  s+=o('M84,-300 C80,-364 88,-414 100,-446 L178,-446 C190,-404 190,-352 184,-300 Z',`url(#${p}d3)`,7);
  s+=o('M88,-440 C104,-478 132,-560 146,-610 C152,-560 180,-484 192,-440 C150,-430 120,-430 88,-440 Z','#232221',7)+ln('M146,-610 c-6,-20 10,-30 22,-24 c10,6 2,22 -8,16',6);
  s+=o('M196,0 C192,-80 198,-160 210,-210 C232,-272 410,-268 430,-206 C440,-150 446,-70 444,0 Z',`url(#${p}d3)`,7);
  if(o2.fire){ s+=`</g>`; return s; }
  const L=(xx,yy,on,g)=>win(xx,yy,36,58,on&&lit,p,g);
  for(const [xx,yy] of [[-160,-250],[-96,-256],[-30,-258],[34,-256],[-160,-160],[-96,-164],[34,-164],[100,-160],[-160,-74],[-96,-76],[100,-74],[140,-250]]) L&&(s+=L(xx,yy,(xx*7+yy)%5!==0));
  for(const [xx,yy] of [[240,-170],[300,-176],[364,-170],[240,-80],[300,-82],[364,-80]]) s+=L(xx,yy,true);
  for(const [xx,yy] of [[-404,-170],[-334,-176],[-264,-170],[-404,-80],[-334,-82],[-264,-80]]) s+=L(xx,yy,false,o2.ghost&&xx===-334&&yy===-176);
  s+=L(122,-412,true);
  s+=o('M-40,0 V-56 Q0,-110 40,-56 V0 Z',lit?P:'#262524',6)+(lit?`<circle cx="0" cy="-40" r="80" fill="url(#${p}glow)" opacity=".5"/>`:'')+`<circle cx="22" cy="-30" r="5" fill="${K}"/>`;
  s+=`</g>`;return s;}
function candle(p,x,y,sc=1,lean=0){return `<g transform="translate(${x} ${y}) scale(${sc})"><circle cx="0" cy="-70" r="70" fill="url(#${p}glow)" opacity=".7"/><rect x="-7" y="-50" width="14" height="50" fill="${P}" stroke="${K}" stroke-width="2.5"/><path d="M0,-52 C-8,-62 -4,-74 ${lean},-88 C4,-74 8,-62 0,-52 Z" fill="${P}" stroke="${K}" stroke-width="2"/></g>`}
function candelabra(p,x,y,sc=1,lean=0){return `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0,0 V-60 M-50,-60 Q-50,-30 0,-30 Q50,-30 50,-60 M-14,6 h28" stroke="${K}" stroke-width="6" fill="none"/>${candle(p,-50,-60,1,lean)}${candle(p,0,-60,1,lean)}${candle(p,50,-60,1,lean)}</g>`}
function barrel(p,x,y,r){return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="${r}" ry="${r}" fill="${K}"/><ellipse cx="0" cy="0" rx="${r*.82}" ry="${r*.82}" fill="url(#${p}d2)" stroke="${P}" stroke-width="2"/><circle r="${r*.5}" fill="none" stroke="${K}" stroke-width="3"/><circle r="${r*.12}" fill="${K}"/></g>`}
function shelf(p,x,y,w,h,seed){const r=R(seed);let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${K}"/>`;
  const rows=Math.floor(h/90);for(let j=0;j<rows;j++){let bx=x+8;const by=y+j*90+8;while(bx<x+w-14){const bw=10+r()*16, bh=50+r()*26, f=r();
    s+=`<rect x="${bx}" y="${by+80-bh}" width="${bw}" height="${bh}" fill="${f<.33?P:f<.66?`url(#${p}d3)`:`url(#${p}d2)`}" stroke="${K}" stroke-width="1.5"/>`;
    if(f<.33) s+=`<path d="M${bx+2},${by+80-bh+10} h${bw-4} M${bx+2},${by+80-bh+16} h${bw-4}" stroke="${K}" stroke-width="1.5"/>`;bx+=bw+1;}
    s+=`<rect x="${x}" y="${by+80}" width="${w}" height="8" fill="${G3}"/>`;}
  return s;}
function flameRow(p,y,n,w,hmin,hmax,seed,fill=P,stroke=K){const r=R(seed);let s='';for(let i=0;i<n;i++){const x=(i+.5)*(w/n)+(r()-.5)*30;const h=hmin+r()*(hmax-hmin);s+=`<path d="${fp(x,y,h,w/n*1.6,i+seed)}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`}return s;}
function lightning(x,y,sc){return `<path transform="translate(${x} ${y}) scale(${sc})" d="M0,0 L-30,120 L10,118 L-40,260 L60,90 L18,94 L52,0 Z" fill="${P}" stroke="${K}" stroke-width="3"/>`}
function caption(t){return ''}

/* ---------- CENÁRIOS (1600x900) ---------- */
const SC={};
SC.fachada=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${P}"/><rect width="1600" height="640" fill="url(#${p}d2)"/><rect width="1600" height="640" fill="url(#${p}d3)" mask="url(#${p}mD)"/>
  <circle cx="300" cy="200" r="420" fill="url(#${p}glow)" opacity=".7"/>${lightning(250,0,1.3)}
  <path d="M0,640 C300,560 600,600 900,560 C1200,520 1400,580 1600,540 V900 H0 Z" fill="${K}"/>`;
  s+=araucaria(150,640,1.1)+araucaria(1450,600,1.25)+araucaria(1290,620,.8);
  s+=mansion(p,820,600,.95,{ghost:1});
  s+=`<path d="M560,900 C620,800 760,760 820,600 L860,600 C820,760 720,820 760,900 Z" fill="url(#${p}d2)"/>`;
  // carro com faróis
  s+=`<path d="M560,800 L100,690 L100,900 Z" fill="url(#${p}glow)" opacity=".55"/><g transform="translate(600 790)">${A._o('M-20,30 C-24,-10 10,-30 60,-34 C80,-70 120,-90 180,-90 C240,-90 270,-70 284,-34 C330,-30 356,-6 352,30 Z',`url(#${p}d3)`,6)}${A._o('M86,-36 C100,-66 130,-78 176,-78 C220,-78 246,-64 256,-36 Z','#5a5855',5)}${A._o('M-24,40 C-30,0 30,-6 46,30 Z M260,40 C254,0 330,-6 340,36 Z',`url(#${p}d3)`,6)}${A._el(30,46,34,34,'#1b1b1b',6)}${A._el(30,46,12,12,`url(#${p}d1)`,4)}${A._el(300,46,34,34,'#1b1b1b',6)}${A._el(300,46,12,12,`url(#${p}d1)`,4)}${A._el(-14,8,20,20,P,5)}<circle cx="-14" cy="8" r="40" fill="url(#${p}glow)"/></g>`;
  s+=rainL(p,1600,900);return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.jantar=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/>
  <path d="M600,120 H1000 V520 H600 Z" fill="url(#${p}d3)"/><path d="M660,160 H940 V420 H660 Z" fill="${G3}"/>${rainL(p,1600,900,0).replace('width="1600"','x="660" y="160" width="280"').replace('height="900"','height="260"')}
  <path d="M800,160 V420 M660,290 H940" stroke="${K}" stroke-width="8"/>
  <path d="M0,0 L600,120 V520 L0,900 Z" fill="url(#${p}d3)"/><path d="M1600,0 L1000,120 V520 L1600,900 Z" fill="url(#${p}d3)"/>
  ${[0,1,2,3].map(i=>`<path d="M${120+i*120},${150+i*26} V${720-i*60} M${1480-i*120},${150+i*26} V${720-i*60}" stroke="${K}" stroke-width="4"/>`).join('')}
  <path d="M0,900 L600,520 H1000 L1600,900 Z" fill="${K}"/>
  <path d="M420,900 L720,560 H880 L1180,900 Z" fill="${P}" stroke="${K}" stroke-width="4"/><path d="M420,900 L720,560 H880 L1180,900 Z" fill="url(#${p}d1)" opacity=".5"/>
  ${[0,1,2,3].map(i=>{const t=i/4, y=900-t*320, xl=420+t*300-50, xr=1180-t*300+20;return `<path d="M${xl},${y-60} h${46-t*20} v${-120+t*60} h${-46+t*20} Z M${xr},${y-60} h${46-t*20} v${-120+t*60} h${-46+t*20} Z" fill="${K}" stroke="${P}" stroke-width="2"/>`}).join('')}
  ${candelabra(p,640,760,1.2)}${candelabra(p,960,760,1.2)}${candelabra(p,760,620,.7)}${candelabra(p,840,620,.7)}
  <path d="M800,0 V80" stroke="${K}" stroke-width="4"/><path d="M700,80 Q800,140 900,80 Z" fill="${K}"/>${[700,750,800,850,900].map(x=>`<path d="M${x},84 v40" stroke="${P}" stroke-width="2"/><circle cx="${x}" cy="128" r="5" fill="${P}"/>`).join('')}
  <path d="M790,600 h20 v-40 h-20 Z" fill="${K}"/><ellipse cx="800" cy="556" rx="24" ry="8" fill="${K}"/>`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.musica=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/><circle cx="800" cy="560" r="560" fill="url(#${p}glow)" opacity=".45"/>
  <rect y="0" width="1600" height="620" fill="url(#${p}d3)" opacity=".7"/>
  <g transform="translate(260 120)"><rect x="0" y="0" width="150" height="620" fill="${K}" stroke="${P}" stroke-width="3"/><path d="M0,0 Q75,-70 150,0" fill="${K}" stroke="${P}" stroke-width="3"/><circle cx="75" cy="80" r="56" fill="${P}" stroke="${K}" stroke-width="6"/>
   ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<path d="M${75+Math.sin(a)*44},${80-Math.cos(a)*44} L${75+Math.sin(a)*50},${80-Math.cos(a)*50}" stroke="${K}" stroke-width="4"/>`}).join('')}
   <path d="M75,80 L75,32 M75,80 L91,84" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M40,60 L110,110" stroke="${K}" stroke-width="2"/>
   <rect x="30" y="170" width="90" height="300" fill="url(#${p}d2)" stroke="${P}" stroke-width="2"/><path d="M75,180 L95,400" stroke="${P}" stroke-width="3"/><circle cx="97" cy="420" r="22" fill="${P}" stroke="${K}" stroke-width="4"/>
   <path d="M28,180 v280 h8 v-280 Z" fill="${P}" opacity=".6"/></g>
  <path d="M1080,520 L1160,330 L1520,330 L1560,520 Z" fill="${K}" stroke="${P}" stroke-width="3"/><path d="M1080,520 H1560 V560 H1080 Z" fill="${K}" stroke="${P}" stroke-width="3"/>${Array.from({length:22},(_,i)=>`<rect x="${1090+i*21}" y="522" width="18" height="34" fill="${i%3?P:K}" stroke="${K}" stroke-width="1"/>`).join('')}<path d="M1120,560 v180 M1520,560 v180" stroke="${K}" stroke-width="14"/>
  <ellipse cx="800" cy="700" rx="420" ry="110" fill="${K}"/><path d="M380,700 Q400,860 420,900 H1180 Q1200,860 1220,700" fill="${K}"/><ellipse cx="800" cy="690" rx="400" ry="96" fill="url(#${p}d3)"/>
  ${candle(p,640,700,1.2,-14)}${candle(p,800,670,1.2,-14)}${candle(p,960,700,1.2,-14)}
  <path d="M760,700 l20,-20 l22,6 -20,20 Z" fill="${P}" stroke="${K}" stroke-width="2"/>
  <g opacity=".8"><path d="M800,250 C730,252 700,320 700,380 C700,450 690,500 660,570 L940,570 C910,500 900,450 900,380 C900,320 870,252 800,250 Z" fill="url(#${p}w1)" stroke="${P}" stroke-width="3"/><g transform="translate(800 330) scale(.42) translate(-200 -220)">${A._doe(p,{ghost:1,lid:.5})}</g></g>
  ${[[540,790],[660,830],[940,830],[1060,790],[800,850]].map(([x,y])=>`<path d="M${x-40},${y} q0,-120 40,-140 q40,20 40,140 Z" fill="${K}" stroke="${P}" stroke-width="2"/>`).join('')}`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.biblioteca=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/>
  ${shelf(p,0,40,420,820,3)}${shelf(p,1180,40,420,820,8)}
  <rect x="420" y="0" width="760" height="900" fill="url(#${p}d3)"/>
  <path d="M560,560 H1040 V620 H560 Z" fill="${P}" stroke="${K}" stroke-width="4"/><path d="M600,620 H1000 V900 H600 Z" fill="${K}"/><path d="M660,660 H940 V900 H660 Z" fill="${K}" stroke="${P}" stroke-width="3"/><path d="M680,900 Q720,820 760,880 Q800,800 840,880 Q880,830 920,900" fill="url(#${p}d2)"/>
  <rect x="640" y="120" width="320" height="400" fill="${K}" stroke="${P}" stroke-width="6"/><rect x="660" y="140" width="280" height="360" fill="${P}"/>
  <g transform="translate(660 140)"><rect width="280" height="360" fill="url(#${p}d1)"/><path d="M140,30 C70,40 50,200 30,360 L250,360 C230,200 210,40 140,30 Z" fill="url(#${p}w1)"/><g transform="translate(140 170) scale(.62) translate(-200 -210)">${A._doe(p,{lid:.35,lips:1})}</g><path d="M60,360 C70,300 100,280 140,280 C180,280 210,300 220,360 Z" fill="${P}" stroke="${K}" stroke-width="5"/></g>
  ${Array.from({length:7},(_,i)=>{const x=480+i*100+((i*37)%50), y=160+((i*71)%300), rot=(i*47)%360;return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-40,-8 L0,-22 L40,-8 L40,18 L0,4 L-40,18 Z" fill="${P}" stroke="${K}" stroke-width="3"/><path d="M0,-22 V4" stroke="${K}" stroke-width="3"/></g>`}).join('')}
  <path d="M380,900 L470,80 M450,900 L540,80" stroke="${P}" stroke-width="6"/>${Array.from({length:9},(_,i)=>`<path d="M${382+i*10},${880-i*92} h70" stroke="${P}" stroke-width="5"/>`).join('')}`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.adega=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/>
  ${[0,1,2,3].map(i=>{const sc=1-i*.2, w=1400*sc, h=700*sc, x=800-w/2, y=120+i*70;return `<path d="M${x},900 V${y+h*.45} Q${800},${y-h*.15} ${x+w},${y+h*.45} V900" fill="none" stroke="${i===3?P:G3}" stroke-width="${30*sc}"/><path d="M${x},900 V${y+h*.45} Q${800},${y-h*.15} ${x+w},${y+h*.45} V900" fill="none" stroke="url(#${p}d3)" stroke-width="${24*sc}"/>`}).join('')}
  <circle cx="800" cy="520" r="260" fill="url(#${p}glow)" opacity=".25"/>
  <path d="M0,0 L0,300 L360,80 L360,0 Z" fill="url(#${p}d3)"/><path d="M40,0 L300,0 L300,140 L40,300 Z" fill="${P}" opacity=".18"/>
  ${Array.from({length:8},(_,i)=>`<path d="M${40+i*40},${280-i*24} h40 v-24" stroke="${P}" stroke-width="4" fill="none"/>`).join('')}
  ${[[130,700,110],[130,480,100],[330,760,90],[330,580,84],[1470,700,110],[1470,480,100],[1270,760,90],[1270,580,84]].map(([x,y,r])=>barrel(p,x,y,r)).join('')}
  <g transform="translate(1080 300)"><rect width="120" height="160" fill="${G3}" stroke="${P}" stroke-width="3"/><rect x="0" y="-10" width="120" height="20" fill="${P}" transform="rotate(-30 0 0)" opacity=".8"/>${[0,1,2].map(i=>`<rect x="${18+i*32}" y="40" width="18" height="60" fill="${P}"/><rect x="${18+i*32}" y="${i===1?76:44}" width="18" height="20" fill="${K}"/>`).join('')}<path d="M60,94 L104,50" stroke="${P}" stroke-width="4"/></g>
  ${[680,920].map(x=>`<g opacity=".92" transform="translate(${x} 560) scale(.5)">${A._o('M0,-300 C-70,-300 -90,-230 -88,-160 C-86,-60 -104,40 -130,140 L-90,110 L-60,140 L-30,110 L0,140 L30,110 L60,140 L90,110 L130,140 C104,40 86,-60 88,-160 C90,-230 70,-300 0,-300 Z',`url(#${p}w1)`,6)}${A._o('M-60,-266 C-50,-290 50,-290 60,-266 Q44,-274 32,-264 Q18,-278 4,-264 Q-10,-278 -24,-264 Q-38,-274 -60,-266 Z',P,5)}${A._el(-30,-190,20,28,K,0)}${A._el(30,-190,20,28,K,0)}${A._el(0,-126,16,22,K,0)}${A._o('M-50,-60 L-40,100 L40,100 L50,-60 Q0,-48 -50,-60 Z','#2a2928',5)}${A._o('M-30,-50 L-26,100 L26,100 L30,-50 Z',P,4)}</g>`).join('')}
  <path d="M0,820 Q800,760 1600,820 V900 H0 Z" fill="${K}"/>`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.alvaro=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/>
  <path d="M0,0 L640,260 V660 L0,900 Z" fill="url(#${p}d3)"/><path d="M1600,0 L960,260 V660 L1600,900 Z" fill="url(#${p}d3)"/>
  <path d="M640,260 H960 V660 H640 Z" fill="${G3}"/><path d="M720,300 H880 V660 H720 Z" fill="${K}" stroke="${P}" stroke-width="4"/><path d="M720,650 H880 V662 H720 Z" fill="${P}"/><path d="M640,660 L720,662 L880,662 L960,660 L1260,900 H340 Z" fill="url(#${p}glow)" opacity=".25"/>
  <circle cx="860" cy="480" r="7" fill="${P}"/>
  ${[[180,260,1],[420,320,.75],[1420,260,1],[1180,320,.75]].map(([x,y,sc],i)=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-60,-40 H60 V60 H-60 Z" fill="${P}" stroke="${K}" stroke-width="5"/>${i%2?`<path d="M-30,30 C-30,-10 30,-10 30,30 C20,60 -20,60 -30,30 Z" fill="${K}"/><path d="M-26,0 C-60,-40 -70,-90 -40,-130 M-40,-60 l-30,-10 M26,0 C60,-40 70,-90 40,-130 M40,-60 l30,-10" stroke="${K}" stroke-width="8" fill="none" stroke-linecap="round"/>`:`<path d="M-50,10 C-50,-40 50,-40 50,10 C50,60 20,90 0,90 C-20,90 -50,60 -50,10 Z" fill="${K}"/><path d="M-44,-20 l-14,-26 l26,8 Z M44,-20 l14,-26 l-26,8 Z" fill="${K}"/><path d="M-26,0 q10,-8 18,0 M8,0 q10,-8 18,0" stroke="${P}" stroke-width="4"/><path d="M-18,50 l6,16 l6,-14 l6,14 l6,-14 l6,14 l6,-16" stroke="${P}" stroke-width="3" fill="none"/>${Array.from({length:8},(_,j)=>`<circle cx="${-30+j*9}" cy="${30+(j%3)*10}" r="3" fill="${P}"/>`).join('')}`}</g>`).join('')}
  <g transform="translate(1000 560) rotate(-6)"><rect x="0" y="0" width="240" height="14" fill="${P}"/><path d="M200,0 L270,-10 L300,30 L240,30 Z" fill="${P}" stroke="${K}" stroke-width="2"/></g><path d="M1000,560 h300 v4 h-300 Z" fill="${K}"/>
  <g transform="translate(560 820) rotate(70)"><path d="M0,0 h70 l20,-12 h40 v24 h-40 l-20,-12" fill="${P}" stroke="${K}" stroke-width="3"/></g><ellipse cx="620" cy="860" rx="60" ry="10" fill="url(#${p}d1)"/>`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.capela=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/><rect width="1600" height="560" fill="url(#${p}d3)"/>${lightning(1300,0,1)}<circle cx="1300" cy="140" r="300" fill="url(#${p}glow)" opacity=".3"/>
  <path d="M0,620 C400,580 1200,600 1600,600 V900 H0 Z" fill="${K}"/>
  <g transform="translate(1060 640)"><path d="M-200,0 V-300 L0,-460 L200,-300 V0 Z" fill="${K}" stroke="${P}" stroke-width="3"/><path d="M-10,-460 v-80 M-40,-510 h60" stroke="${K}" stroke-width="14"/><path d="M-10,-460 v-80 M-40,-510 h60" stroke="${P}" stroke-width="3"/>
   <path d="M-60,0 V-160 Q-10,-230 40,-160 V0 Z" fill="${P}"/><circle cx="-10" cy="-120" r="150" fill="url(#${p}glow)" opacity=".7"/><path d="M-20,-80 h20 v-34 h-20 Z" fill="${K}"/>
   ${[-160,140].map(x=>`<path d="M${x},-260 v-60 q20,-30 40,0 v60 Z" fill="${P}" stroke="${K}" stroke-width="3"/>`).join('')}</g>
  <path d="M-20,900 L120,560 L140,900 M100,900 L220,580 L240,900 M200,900 L320,600 L330,900" stroke="${P}" stroke-width="4"/><path d="M0,640 H420 M0,720 H420 M0,800 H420" stroke="${P}" stroke-width="5"/>
  <g transform="translate(420 840) scale(.9)">${['',''].map((_,i)=>`<g transform="translate(${i*170} ${-i*40}) scale(${1-i*.25})"><path d="M0,0 C-10,-60 20,-120 90,-130 C120,-170 150,-200 180,-190 C200,-180 210,-150 196,-120 C230,-90 220,-40 200,0 Z" fill="${K}" stroke="${P}" stroke-width="3"/><path d="M150,-186 L140,-236 L176,-196 Z M178,-190 L182,-240 L196,-192 Z" fill="${K}" stroke="${P}" stroke-width="3"/><circle cx="170" cy="-160" r="7" fill="${P}"/><circle cx="170" cy="-160" r="20" fill="url(#${p}glow)"/><path d="M196,-120 l18,10 l-4,10 l10,6" stroke="${P}" stroke-width="3" fill="none"/></g>`).join('')}</g>
  ${[[700,720],[800,740],[1380,720]].map(([x,y])=>`<path d="M${x-30},${y} V${y-80} Q${x},${y-120} ${x+30},${y-80} V${y} Z" fill="${G3}" stroke="${P}" stroke-width="2"/><path d="M${x},${y-90} v-10 M${x-8},${y-92} h16" stroke="${P}" stroke-width="2"/>`).join('')}
  ${rainL(p,1600,900)}`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.alaoeste=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/>
  <path d="M0,0 L620,280 V640 L0,900 Z" fill="url(#${p}d2)"/><path d="M1600,0 L980,280 V640 L1600,900 Z" fill="url(#${p}d2)"/>
  <path d="M0,0 L620,280 V640 L0,900 Z M1600,0 L980,280 V640 L1600,900 Z" fill="${K}" opacity=".45"/>
  ${Array.from({length:14},(_,i)=>{const r=R(i+50);const left=i<7, x=left? 40+r()*480 : 1060+r()*480, y=100+r()*560, h=60+r()*180;return `<path d="${fp(x,y+h,h,50+r()*40,i+5)}" fill="${K}"/>`}).join('')}
  ${[[160,240],[380,320],[1240,320],[1440,240]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) skewY(${i<2?14:-14})"><rect x="-60" y="-80" width="120" height="160" fill="none" stroke="${P}" stroke-width="7"/><rect x="-46" y="-66" width="92" height="132" fill="${K}"/></g>`).join('')}
  ${Array.from({length:8},(_,i)=>{const x=i<4?60+i*120:1080+(i-4)*120, y=60+i%3*40;return `<path d="M${x},${y} q20,60 -6,120 q-10,30 12,60" stroke="${G2}" stroke-width="6" fill="none"/>`}).join('')}
  <path d="M620,280 H980 V640 H620 Z" fill="${K}"/><path d="M700,330 H900 V640 H700 Z" fill="${K}" stroke="${P}" stroke-width="5"/>
  <path d="M700,628 H900 V644 H700 Z" fill="${P}"/><path d="M700,640 L900,640 L1300,900 L300,900 Z" fill="url(#${p}glow)" opacity=".5"/>
  <circle cx="870" cy="500" r="9" fill="${P}"/><path d="M886,490 h40 v14 h-40 Z" fill="${G2}" stroke="${P}" stroke-width="2"/>
  ${Array.from({length:6},(_,i)=>`<path d="M${520+i*110},${0} C${560+i*110},${120} ${480+i*110},${220} ${540+i*110},${330}" stroke="${G2}" stroke-width="${14-i%3*3}" fill="none" opacity=".35"/>`).join('')}
  <path d="M0,900 L620,640 H980 L1600,900 Z" fill="url(#${p}d3)" opacity=".6"/>`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.nupcial=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/>
  ${flameRow(p,900,14,1600,300,760,3,G3,K)}${flameRow(p,900,10,1600,140,420,9,P,K)}
  <circle cx="800" cy="520" r="420" fill="url(#${p}glow)" opacity=".55"/>
  <g transform="translate(1160 500)"><path d="M0,0 V260 M360,0 V260 M0,60 H360 M0,0 Q180,-80 360,0" stroke="${P}" stroke-width="12" fill="none"/>${[1,2,3,4,5].map(i=>`<path d="M${i*60},60 Q${i*60+20},-10 ${i*60-10},-30" stroke="${P}" stroke-width="6" fill="none"/>`).join('')}<path d="M0,170 L360,200 L360,250 L0,220 Z" fill="${G2}" stroke="${P}" stroke-width="3"/></g>
  <g transform="translate(140 470)"><rect x="0" y="80" width="260" height="190" fill="${K}" stroke="${P}" stroke-width="4"/><path d="M40,80 V-80 Q130,-160 220,-80 V80" fill="none" stroke="${P}" stroke-width="10"/><path d="M60,-60 L200,60 M200,-60 L60,60" stroke="${G2}" stroke-width="3"/><rect x="30" y="110" width="200" height="40" fill="none" stroke="${P}" stroke-width="3"/></g>
  <ellipse cx="800" cy="800" rx="260" ry="56" fill="none" stroke="${G1}" stroke-width="18" stroke-dasharray="4 10"/><ellipse cx="800" cy="800" rx="260" ry="56" fill="none" stroke="url(#${p}d2)" stroke-width="10"/>
  <g transform="translate(800 470)">${A._o('M-20,-50 C-60,0 -80,200 -90,330 L90,330 C80,200 60,0 20,-50 Z',P,5)}${A._ln('M-30,30 q30,20 60,0 M-50,140 q50,24 100,0 M-60,240 q60,24 120,0',2,'#8e8b86')}<g transform="translate(0 -110) scale(.5) translate(-200 -220)">${A._doe(p,{lid:.85,spots:1})}</g>${A._ln('M-24,-40 C-50,20 -70,60 -60,110 M24,-40 C50,20 70,60 60,110',16,'#141414')}${A._ln('M-24,-40 C-50,20 -70,60 -60,110 M24,-40 C50,20 70,60 60,110',9,P)}</g>
  <g opacity=".85"><path d="M800,140 C700,150 640,300 600,700 L1000,700 C960,300 900,150 800,140 Z" fill="url(#${p}w1)"/><path d="M800,140 C700,150 640,300 600,700 M800,140 C900,150 960,300 1000,700" stroke="${P}" stroke-width="2" fill="none"/></g>`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.amanhecer=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${P}"/>
  <circle cx="800" cy="560" r="140" fill="${P}" stroke="${K}" stroke-width="4"/>
  ${Array.from({length:18},(_,i)=>{const a=Math.PI+i*Math.PI/17;return `<path d="M${800+Math.cos(a)*170},${560+Math.sin(a)*170} L${800+Math.cos(a)*900},${560+Math.sin(a)*900}" stroke="${K}" stroke-width="${i%2?2:5}"/>`}).join('')}
  <path d="M0,0 H1600 V300 C1300,260 1100,330 800,290 C500,250 300,320 0,280 Z" fill="url(#${p}d1)" opacity=".8"/>
  <path d="M0,600 C200,480 360,520 520,460 C700,400 820,520 1000,470 C1200,420 1360,500 1600,440 V900 H0 Z" fill="url(#${p}d2)"/>
  <path d="M0,680 C260,600 480,660 700,610 C920,560 1160,650 1600,590 V900 H0 Z" fill="url(#${p}d3)"/>
  <path d="M0,760 C300,700 600,760 900,720 C1200,680 1400,740 1600,700 V900 H0 Z" fill="${K}"/>
  ${mansion(p,1120,742,.32,{lit:false})}${araucaria(250,770,.7)}${araucaria(1480,740,.5)}
  ${[[400,200],[460,240],[520,210],[1100,180],[1150,220]].map(([x,y])=>`<path d="M${x-14},${y} q7,-8 14,0 q7,-8 14,0" stroke="${K}" stroke-width="3" fill="none"/>`).join('')}`;
  return wrap(1600,900,p,s,{vig:.5,wob:1});};
SC.chamas=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/>
  ${Array.from({length:7},(_,i)=>`<path d="M${520+i*90},600 C${480+i*100},400 ${640+i*80},300 ${560+i*110},0" stroke="url(#${p}d2)" stroke-width="${120-i*8}" fill="none" opacity=".5"/>`).join('')}
  <circle cx="800" cy="540" r="520" fill="url(#${p}glow)" opacity=".5"/>
  ${mansion(p,800,660,.85,{})}
  ${flameRow(p,700,18,1600,120,330,21,P,K)}${flameRow(p,700,9,1600,60,180,41,`url(#${p}d1)`,K)}
  <path d="M0,700 C300,660 600,700 900,680 C1200,660 1400,700 1600,690 V900 H0 Z" fill="${K}"/>
  ${[[300,860],[380,850],[440,866],[1180,860],[1260,850]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-14,-160 L-24,-196 L-2,-168 Z M14,-160 L24,-196 L2,-168 Z" fill="${K}" stroke="${P}" stroke-width="2"/><circle cx="0" cy="-150" r="22" fill="${K}" stroke="${P}" stroke-width="2"/><path d="M-26,0 C-30,-60 -30,-110 0,-126 C30,-110 30,-60 26,0 Z" fill="${K}" stroke="${P}" stroke-width="2"/></g>`).join('')}
  ${Array.from({length:40},(_,i)=>{const r=R(i+90);return `<circle cx="${300+r()*1000}" cy="${r()*500}" r="${1.5+r()*3}" fill="${P}"/>`}).join('')}`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};
SC.titulo=()=>{const p=uid();let s=`<rect width="1600" height="900" fill="${K}"/><circle cx="800" cy="400" r="560" fill="url(#${p}glow)" opacity=".3"/>${mansion(p,800,820,.9,{ghost:1})}${araucaria(160,860,1)}${araucaria(1440,860,1.1)}${rainL(p,1600,900)}`;
  return wrap(1600,900,p,s,{bg:K,wob:1});};

A.SCENES={
  fachada:{nome:'Fachada do Solar',f:SC.fachada,som:'chuva'},
  jantar:{nome:'Salão de Jantar',f:SC.jantar,som:'vitrola'},
  musica:{nome:'Salão de Música',f:SC.musica,som:'caixa'},
  biblioteca:{nome:'Biblioteca',f:SC.biblioteca,som:'drone'},
  adega:{nome:'Cozinha e Adega',f:SC.adega,som:'gotas'},
  alvaro:{nome:'Quarto de Álvaro',f:SC.alvaro,som:'cordas'},
  capela:{nome:'Canil e Capela',f:SC.capela,som:'tempestade'},
  alaoeste:{nome:'Ala Oeste',f:SC.alaoeste,som:'coracao'},
  nupcial:{nome:'Quarto Nupcial',f:SC.nupcial,som:'boss'},
  amanhecer:{nome:'Amanhecer',f:SC.amanhecer,som:'piano'},
  chamas:{nome:'Solar em Chamas',f:SC.chamas,som:'fogo'},
};
A.titleArt=SC.titulo;
const cache={};
A.scene=(id)=> cache[id]||(cache[id]=(A.SCENES[id]?A.SCENES[id].f():''));
})();
