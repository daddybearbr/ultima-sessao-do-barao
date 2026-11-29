/* Som ambiente gerado na hora (Web Audio). Uma trilha por cena. */
(function(){
let ctx=null, master=null, cur=null, curId=null, vol=0.7;
const N=(n)=>440*Math.pow(2,(n-69)/12); // midi -> Hz
const M={A3:57,B3:59,C4:60,D4:62,E4:64,F4:65,G4:67,A4:69,B4:71,C5:72,D5:74,E5:76,F5:77,G5:79,A5:81};
let noiseBuf=null;
function init(){ if(ctx) return; ctx=new (window.AudioContext||window.webkitAudioContext)(); master=ctx.createGain(); master.gain.value=vol; master.connect(ctx.destination);
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
function layer(){ const g=ctx.createGain(); g.gain.value=0; g.connect(master); const stops=[]; const timers=[];
  return {g, add:(f)=>stops.push(f), t:(id)=>timers.push(id), stop(){ const now=ctx.currentTime; g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value,now); g.gain.linearRampToValueAtTime(0,now+1.5);
    timers.forEach(clearInterval); timers.forEach(clearTimeout); setTimeout(()=>{stops.forEach(f=>{try{f()}catch(e){}}); g.disconnect();},1700);} };}
function noise(L,type,freq,q,gain){ const s=ctx.createBufferSource(); s.buffer=noiseBuf; s.loop=true; const f=ctx.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q||0.7; const g=ctx.createGain(); g.gain.value=gain; s.connect(f).connect(g).connect(L.g); s.start(); L.add(()=>s.stop()); return {f,g}; }
function drone(L,freqs,wave,gain,cut){ const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=cut||800; const g=ctx.createGain(); g.gain.value=gain; f.connect(g).connect(L.g);
  freqs.forEach((fr,i)=>{ const o=ctx.createOscillator(); o.type=wave; o.frequency.value=fr; o.detune.value=(i%2?7:-7); o.connect(f); o.start(); L.add(()=>o.stop()); });
  const lfo=ctx.createOscillator(); lfo.frequency.value=0.08; const lg=ctx.createGain(); lg.gain.value=gain*0.4; lfo.connect(lg).connect(g.gain); lfo.start(); L.add(()=>lfo.stop()); return {f,g}; }
function note(L,freq,t,dur,wave,gain,detune){ const o=ctx.createOscillator(); o.type=wave; o.frequency.value=freq; if(detune) o.detune.value=detune; const g=ctx.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(gain,t+0.01); g.gain.exponentialRampToValueAtTime(0.0008,t+dur); o.connect(g).connect(L.g); o.start(t); o.stop(t+dur+0.05); }
function thump(L,t,gain){ const o=ctx.createOscillator(); o.type='sine'; o.frequency.setValueAtTime(70,t); o.frequency.exponentialRampToValueAtTime(38,t+0.18); const g=ctx.createGain(); g.gain.setValueAtTime(gain,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.25); o.connect(g).connect(L.g); o.start(t); o.stop(t+0.3); }
function burst(L,t,dur,type,freq,gain){ const s=ctx.createBufferSource(); s.buffer=noiseBuf; const f=ctx.createBiquadFilter(); f.type=type; f.frequency.value=freq; const g=ctx.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(gain,t+0.05); g.gain.exponentialRampToValueAtTime(0.001,t+dur); s.connect(f).connect(g).connect(L.g); s.start(t,Math.random()); s.stop(t+dur+0.1); }
function seq(L,notes,step,fn){ let i=0, next=ctx.currentTime+0.1; const id=setInterval(()=>{ while(next<ctx.currentTime+0.3){ const n=notes[i%notes.length]; if(n) fn(n,next); next+=step; i++; } },80); L.t(id); }
function random(L,minMs,maxMs,fn){ let alive=true; const go=()=>{ if(!alive) return; fn(ctx.currentTime+0.05); const id=setTimeout(go,minMs+Math.random()*(maxMs-minMs)); L.t(id); }; const id=setTimeout(go,minMs*Math.random()); L.t(id); L.add(()=>alive=false); }
const LULLABY=['E5',0,'C5','D5','E5',0,'A4',0,'B4','C5','D5',0,'C5','B4','A4',0,'G4','A4','B4','C5','B4',0,'A4',0,'E4',0,'A4',0,0,0,0,0];

const T={
  chuva(L){ noise(L,'bandpass',2600,0.5,0.22); noise(L,'lowpass',300,0.7,0.25); random(L,9000,22000,t=>burst(L,t,4,'lowpass',160,0.9)); },
  vitrola(L){ noise(L,'bandpass',3000,0.6,0.035); random(L,60,400,t=>burst(L,t,0.02,'highpass',3000,0.25*Math.random()));
    const chords=[[57,60,64,67],[53,57,60,63],[58,62,65,69],[51,55,58,62]]; let k=0;
    seq(L,[1,1,1,1],0.6,(x,t)=>{ const c=chords[Math.floor(k/4)%4]; if(k%2) c.forEach(m=>note(L,N(m),t,0.5,'triangle',0.05)); note(L,N(c[0]-12+(k%4===2?7:0)),t,0.55,'sine',0.18); k++; });
    seq(L,['C5',0,'E5','G5',0,'F5','E5',0,'D5',0,'C5',0,0,0,0,0],0.6,(n,t)=>note(L,N(M[n]),t,0.9,'sine',0.05,-15)); noise(L,'bandpass',2600,0.5,0.08); },
  caixa(L){ seq(L,LULLABY,0.42,(n,t)=>{note(L,N(M[n]),t,1.4,'triangle',0.09,(Math.random()-0.5)*40); note(L,N(M[n])*2,t,0.6,'sine',0.03,(Math.random()-0.5)*40);});
    seq(L,[1,1],0.5,(x,t)=>burst(L,t,0.03,'highpass',5000,0.25)); drone(L,[N(45),N(52)],'sine',0.05,300); },
  drone(L){ drone(L,[N(38),N(45),N(51)],'sawtooth',0.06,260); noise(L,'bandpass',900,6,0.05); random(L,4000,9000,t=>{ const n=noise(L,'bandpass',600+Math.random()*1200,9,0); n.g.gain.setValueAtTime(0,t); n.g.gain.linearRampToValueAtTime(0.12,t+1); n.g.gain.linearRampToValueAtTime(0,t+2.6); }); },
  gotas(L){ drone(L,[N(36),N(43)],'sine',0.12,200); random(L,300,1600,t=>{ const o=ctx.createOscillator(); o.type='sine'; const f=900+Math.random()*900; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*0.45,t+0.12); const g=ctx.createGain(); g.gain.setValueAtTime(0.12,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.2); o.connect(g).connect(L.g); o.start(t); o.stop(t+0.25); });
    random(L,5000,11000,t=>{ const n=noise(L,'lowpass',500,1,0); n.g.gain.setValueAtTime(0,t); n.g.gain.linearRampToValueAtTime(0.18,t+1.2); n.g.gain.linearRampToValueAtTime(0,t+2.4); }); },
  cordas(L){ const d=drone(L,[N(52),N(53),N(64)],'sawtooth',0.05,1200); const lfo=ctx.createOscillator(); lfo.frequency.value=7; const lg=ctx.createGain(); lg.gain.value=0.03; lfo.connect(lg).connect(d.g.gain); lfo.start(); L.add(()=>lfo.stop());
    random(L,2400,5000,t=>{ note(L,N(40),t,1.2,'sawtooth',0.08); }); },
  tempestade(L){ noise(L,'bandpass',2200,0.5,0.28); const w=noise(L,'bandpass',500,3,0.12); const lfo=ctx.createOscillator(); lfo.frequency.value=0.07; const lg=ctx.createGain(); lg.gain.value=350; lfo.connect(lg).connect(w.f.frequency); lfo.start(); L.add(()=>lfo.stop());
    random(L,5000,12000,t=>{ burst(L,t,0.15,'highpass',1500,0.6); burst(L,t+0.1,5,'lowpass',140,1); }); },
  coracao(L){ seq(L,[1,0,0,0],0.28,(x,t)=>{thump(L,t,0.7); thump(L,t+0.22,0.45);}); seq(L,LULLABY,0.6,(n,t)=>note(L,N(M[n]),t,1.6,'sine',0.035,-30)); drone(L,[N(33)],'sine',0.1,120); },
  boss(L){ drone(L,[N(33),N(40),N(45),N(48)],'sawtooth',0.07,500);
    [700,1150].forEach(fr=>{ const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=fr; f.Q.value=6; const g=ctx.createGain(); g.gain.value=0.12; f.connect(g).connect(L.g); [57,60,64,69].forEach((m,i)=>{ const o=ctx.createOscillator(); o.type='sawtooth'; o.frequency.value=N(m); o.detune.value=(i-1.5)*9; o.connect(f); o.start(); L.add(()=>o.stop()); }); });
    noise(L,'lowpass',700,0.7,0.12); random(L,80,500,t=>burst(L,t,0.04,'bandpass',2500,0.3*Math.random())); seq(L,[1,0,0,0,0,0,1,0],0.5,(x,t)=>thump(L,t,0.6)); },
  piano(L){ seq(L,['C4','G4','E5',0,'D5',0,'G4',0,'A3','E4','C5',0,'B4',0,'E4',0,'F4','C5','A4',0,'G4',0,'E4',0,'C4','G4','E4',0,0,0,0,0],0.55,(n,t)=>{note(L,N(M[n]),t,2.4,'triangle',0.08); note(L,N(M[n])*2,t,1.2,'sine',0.02);}); noise(L,'lowpass',400,0.7,0.03); },
  fogo(L){ const n=noise(L,'lowpass',900,0.7,0.2); const lfo=ctx.createOscillator(); lfo.frequency.value=0.3; const lg=ctx.createGain(); lg.gain.value=0.08; lfo.connect(lg).connect(n.g.gain); lfo.start(); L.add(()=>lfo.stop());
    random(L,40,260,t=>burst(L,t,0.05,'bandpass',1800+Math.random()*2000,0.5*Math.random())); drone(L,[N(31)],'sine',0.12,100); },
  silencio(L){},
};
const FILES={chuva:'som/chuva.mp3',vitrola:'som/vitrola.mp3',caixa:'som/caixa.mp3',drone:'som/biblioteca.mp3',gotas:'som/adega.mp3',cordas:'som/alvaro.mp3',tempestade:'som/capela.mp3',coracao:'som/alaoeste.mp3',boss:'som/boss.mp3',piano:'som/amanhecer.mp3',fogo:'som/chamas.mp3'};
// Dois players que se alternam para trocar de trilha suavemente. São liberados no toque em "Ligar som" (exigência do celular).
let P=null, pi=0, on=false, fadeT=null;
function players(){ if(P) return P; P=[new Audio(),new Audio()]; P.forEach(a=>{a.loop=true;a.preload='auto';a.volume=0;}); return P; }
function fade(a,to,ms,done){ const from=a.volume, t0=performance.now(); const step=()=>{ const k=Math.min(1,(performance.now()-t0)/ms); a.volume=Math.max(0,Math.min(1,from+(to-from)*k)); if(k<1) requestAnimationFrame(step); else if(done) done(); }; requestAnimationFrame(step); }
function synthPlay(id){ init(); if(ctx.state==='suspended') ctx.resume(); if(cur) cur.stop(); const L=layer(); (T[id]||T.silencio)(L); L.g.gain.linearRampToValueAtTime(1,ctx.currentTime+2); cur=L; }
window.AMB={
  get on(){return on},
  start(id){ on=true; const ps=players(); ps.forEach(a=>{ if(!a.src){ a.src=FILES.chuva; a.muted=true; a.play().then(()=>{ if(a.src.indexOf(FILES.chuva)>=0&&a.volume===0) a.pause(); a.muted=false; }).catch(()=>{ a.muted=false; }); } }); curId=null; this.play(id); },
  play(id){ if(!on){curId=id;return;} if(id===curId) return; curId=id;
    const src=FILES[id];
    if(!src){ P&&P.forEach(a=>fade(a,0,1200,()=>a.pause())); synthPlay(id); return; }
    if(cur){ cur.stop(); cur=null; }
    const ps=players(), old=ps[pi], nx=ps[pi=1-pi];
    fade(old,0,1500,()=>old.pause());
    nx.src=src; nx.muted=false; nx.currentTime=0; nx.volume=0;
    nx.play().then(()=>fade(nx,vol,2000)).catch(()=>synthPlay(id)); },
  stop(){ on=false; curId=null; if(P) P.forEach(a=>fade(a,0,800,()=>a.pause())); if(cur) cur.stop(); cur=null; },
  vol(v){ vol=v; if(P) P[pi].volume=v; if(master) master.gain.value=v; },
  sting(){ init(); if(ctx.state==='suspended') ctx.resume(); const L=layer(); L.g.gain.value=1; const t=ctx.currentTime; [45,46,51,52].forEach(m=>note(L,N(m),t,2.5,'sawtooth',0.12)); burst(L,t,1.5,'lowpass',300,1); setTimeout(()=>L.stop(),2600); },
};
})();
