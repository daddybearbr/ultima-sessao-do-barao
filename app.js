{
/* ====== DADOS FIXOS ====== */
const PLAYERS=[{k:'bianca',n:'Bianca',g:'f'},{k:'neto',n:'Neto',g:'m'},{k:'mariana',n:'Mariana',g:'f'},{k:'sandra',n:'Sandra',g:'f'},{k:'william',n:'William',g:'m'}];
const ATTR=[['for','Força'],['agi','Agilidade'],['int','Intelecto'],['per','Percepção'],['car','Carisma'],['von','Vontade']];
const PROFS={
 detetive:{n:'Detetive Particular',b:{per:2,int:1},esp:'Investigação, Armas de fogo',hab:'Faro de Cão: uma vez por cena, pergunte ao Mestre algo sobre o lugar e receba uma verdade curta.',fraco:'Cético: desvantagem em rituais e ao acalmar fantasmas.',equip:'Revólver .38 (6 balas), lanterna, bloco de notas'},
 medica:{n:'Médica / Médico',b:{int:2,von:1},esp:'Medicina, Venenos',hab:'Mãos Firmes: uma vez por ato tira um aliado do estado Caído sem poção. Poções aplicadas em outros curam +2.',fraco:'Nunca atirou: desvantagem com armas de fogo.',equip:'Maleta com bisturi (dano 2), ataduras, láudano, 2 Elixires Rubros extras',poc:{rubro:3}},
 jornalista:{n:'Jornalista',b:{car:2,per:1},esp:'Interrogatório, Arquivos',hab:'Fonte Quente: vantagem para interrogar. Uma vez por sessão, um NPC é obrigado a dizer a verdade.',fraco:'Frágil: Vida máxima -1.',equip:'Câmera com 4 flashes, canivete (dano 2), isqueiro, bloco'},
 medium:{n:'Médium / Ocultista',b:{von:2,int:1},esp:'Ocultismo, Rituais',hab:'Véu Fino: vê e fala com fantasmas. Ataques com Vontade ferem fantasmas (dano 2). Uma vez por ato, faz um fantasma menor recuar (Vontade 7+).',fraco:'Os mortos a veem: fantasmas atacam o Médium primeiro.',equip:'Sal grosso (5 punhados), rosário de prata, velas, fósforos, baralho cigano'},
 pracinha:{n:'Ex-Pracinha da FEB',b:{for:2,agi:1},esp:'Briga, Armas de fogo',hab:'Sangue Frio: +1 de dano corpo a corpo e ignora o primeiro ponto de dano de cada combate.',fraco:'Trauma de guerra: tiro ou explosão de surpresa pede teste de Medo.',equip:'Colt .45 (7 balas), faca de trincheira (dano 2), cantil de cachaça (2 goles, +1 SAN)'},
 vigarista:{n:'Vigarista',b:{agi:2,car:1},esp:'Fechaduras, Furtividade',hab:'Dedos Leves: abre fechaduras comuns sem rolar. Uma vez por ato, pega um objeto de alguém sem ser notado (Agilidade 7+).',fraco:'Pego roubando, NPCs e aliados podem se virar contra ele.',equip:'Gazuas, navalha (dano 2), luvas, documentos falsos'},
 professor:{n:'Professor(a) de Ciências',b:{int:2,per:1},esp:'Ciência, Latim',hab:'Método: uma vez por ato, analisa uma pista e recebe a conclusão completa. Fabrica 1 Elixir ou Tônico na Cozinha ou Biblioteca (Intelecto 7+).',fraco:'Corpo mole: desvantagem em Força.',equip:'Lupa, kit de química, bengala (dano 2), fósforos'}
};
const FOTOS={detetive:'img/detetive.jpg',medica:'img/medica.jpg',jornalista:'img/jornalista.jpg',medium:'img/medium.jpg',pracinha:'img/pracinha.jpg',vigarista:'img/vigarista.jpg',professor:'img/professor.jpg'};
const TEMPS=['Impulsivo','Calculista','Melancólico','Otimista','Desconfiado','Sarcástico','Protetor','Vaidoso','Devoto','Covarde-mas-leal'];
const POC=[['rubro','Elixir Rubro','Cura 1d6+2 de Vida'],['ambar','Tônico Âmbar','Recupera 1d6 de Sanidade'],['oleo','Óleo de Arruda e Prata','Arma fere fantasmas por uma cena'],['lagrima','Lágrima de Isadora','Revive alguém ou 6 de dano em Isadora']];
const HORAS=['0h13','1h00','1h40','2h20','2h50','3h15','3h33'];
const PISTAS=[['P1','Cinzas com cheiro de lavanda'],['P2','Láudano na taça do Barão'],['P3','Abotoadura “A.V.”'],['P4','Testamento novo'],['P5','Diário de Isadora'],['P6','Passagem atrás do relógio'],['P7','Agulha de tricô e véu queimado'],['P8','Foto de 1933'],['P9','Relicário de prata'],['P10','Bilhete de Seu Benedito']];
const BEST=[{id:'mastim',n:'Mastim do Barão',hp:4},{id:'dama',n:'Dama de Cinza',hp:4},{id:'alvaro',n:'Álvaro armado',hp:6},{id:'poltergeist',n:'Poltergeist',hp:0},{id:'possuida',n:'Celeste Possuída',hp:10},{id:'barao',n:'Barão Valença',hp:0},{id:'celeste',n:'Dona Celeste',hp:0},{id:'lucia',n:'Lúcia',hp:0},{id:'benedito',n:'Seu Benedito',hp:0}];
const SAB=[['mao','Mão Trêmula'],['pista','Pista Apagada'],['porta','Porta Destrancada'],['sussurro','Sussurro Falso']];
const MESA0={cena:'fachada',apagao:false,relogio:0,cast:[],boss:{ativo:false,hp:20,max:20},lucia:0,pistas:{},log:[]};
const FICHA0=()=>({nome:'',prof:'',foto:'',fotoUp:'',idade:'',origem:'',aparencia:'',traco:'',temp1:'',temp2:'',frase:'',atr:{for:0,agi:0,int:0,per:0,car:0,von:0},hp:10,san:10,destino:1,morte:0,estado:'vivo',traumas:'',crenca:'',pessoa:'',lugar:'',objeto:'',medo:'',segredo:'',armas:'',equip:'',poc:{rubro:1,ambar:0,oleo:0,lagrima:0},notas:'',rol:null});

/* ====== UTIL ====== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const IMG={};
const url=(key,gen)=>IMG[key]||(IMG[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(gen()));
const SIMG={fachada:'img/cena-fachada.jpg',jantar:'img/cena-jantar.jpg',musica:'img/cena-musica.jpg',biblioteca:'img/cena-biblioteca.jpg',adega:'img/cena-adega.jpg',alvaro:'img/cena-alvaro.jpg',capela:'img/cena-capela.jpg',alaoeste:'img/cena-alaoeste.jpg',nupcial:'img/cena-nupcial.jpg',amanhecer:'img/cena-amanhecer.jpg',chamas:'img/cena-chamas.jpg'};
const sceneImg=id=>SIMG[id]||url('s:'+id,()=>ART.scene(id));
const NIMG={barao:'img/barao.jpg',alvaro:'img/alvaro.jpg',possuida:'img/possuida.jpg',mastim:'img/mastim.jpg',dama:'img/dama.jpg',poltergeist:'img/poltergeist.jpg',isadora1:'img/isadora.jpg',isadora2:'img/isadora.jpg',isadora3:'img/isadora.jpg'};
const npcImg=id=>NIMG[id]||url('n:'+id,()=>ART.npc(id));
const portImg=(pr,g)=>url('p:'+pr+g,()=>ART.portrait(pr,g));
const titleImg=()=>url('title',()=>ART.titleArt());
const plOf=k=>PLAYERS.find(p=>p.k===k);
const SEMFOTO='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><radialGradient id="g" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#5a5855"/><stop offset="1" stop-color="#111"/></radialGradient></defs><rect width="400" height="500" fill="url(#g)"/><path d="M200 120c-55 0-90 40-90 95 0 40 22 70 52 84-62 14-102 58-112 131h300c-10-73-50-117-112-131 30-14 52-44 52-84 0-55-35-95-90-95z" fill="#0d0d0d" stroke="#eeebe4" stroke-width="5"/><text x="200" y="250" font-family="Georgia,serif" font-size="120" text-anchor="middle" fill="#eeebe4">?</text></svg>');
function fotoOf(f,k){ if(!f) return SEMFOTO;
  if(f.fotoUp && f.foto==='up' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(f.fotoUp)) return f.fotoUp;
  const [pr,g]=(f.foto||'').split(':'); if(pr==='img'&&FOTOS[g]) return FOTOS[g]; if(PROFS[pr]&&FOTOS[pr]) return FOTOS[pr];
  if(f.prof&&FOTOS[f.prof]) return FOTOS[f.prof];
  return SEMFOTO; }
const hpMax=f=>10+(+f.atr?.for||0)+(f.prof==='jornalista'?-1:0);
const sanMax=f=>10+(+f.atr?.von||0);
const estadoTxt={vivo:'Vivo',caido:'Caído',morto:'Morto',eco:'Eco'};

/* ====== LOGIN ======
   Cada conta guarda só o hash SHA-256 de "barao:<usuario>:<senha>".
   Para trocar uma senha, gere o novo hash (veja o README) e substitua aqui. */
const CONTAS={
  bianca:'39814f311081c2dbd3d7d21320f19668bf1dc9271ba5fed2cf6ae30409c7b769',
  neto:'f6e78581ea80ff8737e0bbd4befdaaba229452a9d7670cd8889a85c7a756be40',
  mariana:'06f0225384de504f5dda6b24ef64af6107babdf6fe9d0bc0da7b7cad1310afcc',
  sandra:'f7125a8620ca24174a0c430992ea30f8422cd4cc6ce10f9d878c9de5015fed42',
  william:'06fa83a574dc293eaecdcce05ca4c8c9da0c09cddddce189aa2cb7db8a011e61',
  mestre:'c8eb23ff99456512506b12a860c4ad10abb530ef47c06cef5b15ed0dda050e21'
};
async function sha256(t){ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); }
let sessao=null; try{ const s=JSON.parse(localStorage.getItem('rpg:sessao')); if(s&&CONTAS[s.u]&&s.h===CONTAS[s.u]) sessao=s; }catch(e){}
const souMestre=()=>sessao&&sessao.u==='mestre';
function sair(){ try{localStorage.removeItem('rpg:sessao')}catch(e){} sessao=null; AMB.stop(); location.hash='#login'; if(srvMode) location.reload(); else go(); }

/* ====== ARMAZENAMENTO (db compartilhado, com reserva local) ====== */
let db=null, user=null, uid=null, isOwner=false, canWrite=null, local=false, srvMode=false;
const ST={}; // path -> {exists,data}
const LS={get(k){try{return JSON.parse(localStorage.getItem('rpg:'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('rpg:'+k,JSON.stringify(v))}catch(e){}}};
const listeners={};
function merge(a,b){ const o=Array.isArray(a)?[...a]:{...(a||{})}; for(const k in b){ const v=b[k]; o[k]=(v&&typeof v==='object'&&!Array.isArray(v)&&a&&typeof a[k]==='object'&&!Array.isArray(a[k]))?merge(a[k],v):v; } return o; }
function watch(path,cb){
  (listeners[path]||(listeners[path]=[])).push(cb);
  if(ST[path]) cb(ST[path].data,ST[path].exists);
  if(listeners[path].length>1) return;
  if(local||!db){ const d=LS.get(path); ST[path]={exists:!!d,data:d}; cb(d,!!d); return; }
  let timer=setTimeout(()=>note('Sem resposta do servidor ainda. Os dados podem estar desatualizados.'),10000);
  db.doc(path).onSnapshot(s=>{ if(!s.metadata.fromCache){clearTimeout(timer);note('');} ST[path]={exists:s.exists,data:s.exists?s.data():null}; listeners[path].forEach(f=>f(ST[path].data,s.exists)); },
    e=>{ clearTimeout(timer); note('A conexão com os dados caiu ('+esc(e.code)+'). Recarregue a página.'); });
}
const Q={};
function save(path,patch,base){ const q=Q[path]||(Q[path]={p:null,busy:false,base}); q.base=base||q.base; q.p=q.p?merge(q.p,patch):patch;
  // otimista: aplica localmente
  const cur=ST[path]?.data||q.base||{}; ST[path]={exists:ST[path]?.exists,data:merge(cur,patch)};
  if(path.startsWith('fichas/')) fichas[path.slice(7)]=ST[path].data;
  if(!q.busy) flush(path); }
async function flush(path){ const q=Q[path]; if(!q.p){q.busy=false;return;} q.busy=true; const patch=q.p; q.p=null;
  try{
    if(local||!db){ const cur=LS.get(path)||q.base||{}; const nx=merge(cur,patch); LS.set(path,nx); ST[path]={exists:true,data:nx}; (listeners[path]||[]).forEach(f=>f(nx,true)); }
    else{ const ref=db.doc(path); if(ST[path]?.exists){ await ref.update(patch); } else { const s=await ref.get(); if(s.exists) await ref.update(patch); else await ref.set(merge(q.base||{},patch)); } }
  }catch(e){ if(e&&e.code==='invalid_argument'){ canWrite=false; note('Você só pode ver esta página, não alterar. Peça ao mestre para te convidar como Editor.'); } else note('Não consegui salvar ('+esc(e&&e.code||'erro')+'). Tente de novo.'); }
  setTimeout(()=>flush(path),120); }
function note(t){ const n=$('#note'); if(n){ n.textContent=t; n.classList.toggle('hide',!t);} }

/* ====== ROTEAMENTO ====== */
let route='', unsub=[];
function go(){ route=(location.hash||'').slice(1);
  if(!sessao) route='login';
  else if(souMestre()){ if(!['inicio','mestre','tela',...PLAYERS.map(p=>p.k)].includes(route)) route='mestre'; }
  else route=sessao.u;
  if(route!=='login' && location.hash.slice(1)!==route) history.replaceState(null,'','#'+route);
  render(); window.scrollTo(0,0); }
window.addEventListener('hashchange',go);
const MESA='mesa/estado', FP=k=>'fichas/'+k;
let mesa=MESA0, fichas={};
function topbar(t,extra=''){ return `<div class="top">${souMestre()?'<a href="#inicio" aria-label="Ver todos os investigadores">◂ Mesa</a>':''}<div class="t">${t}</div>${extra}<button class="sm" id="regras">Regras</button><button class="sm" id="sair">Sair</button><button class="sm" id="snd" aria-pressed="${AMB.on}">${AMB.on?'Som ligado':'Ligar som'}</button></div><div class="banner hide" id="note" role="status"></div>${local?'<div class="banner info">Sem servidor de dados: o que muda aqui fica só neste aparelho e não chega ao painel do mestre.</div>':''}`; }
function bindSnd(){ const sb=$('#sair'); if(sb) sb.onclick=sair; const rg=$('#regras'); if(rg) rg.onclick=()=>openTut();  const b=$('#snd'); if(!b) return; b.onclick=()=>{ if(AMB.on){AMB.stop();}else{AMB.start(curSom());} b.setAttribute('aria-pressed',AMB.on); b.textContent=AMB.on?'Som ligado':'Ligar som'; }; }
function curSom(){ if(mesa.boss?.ativo) return 'boss'; return ART.SCENES[mesa.cena]?.som||'silencio'; }

/* ====== RENDER ====== */
let lastCena=null, lastApagao=false;
function cleanMesa(m){ if(!ART.SCENES[m.cena]) m.cena='fachada'; m.apagao=!!m.apagao; m.relogio=clamp(num(m.relogio),0,6); m.lucia=clamp(num(m.lucia),0,3);
  m.boss={ativo:!!m.boss?.ativo,max:num(m.boss?.max,20)===25?25:20,hp:0}; m.boss.hp=clamp(num((m._b||{}).hp),0,m.boss.max);
  m.tutorial=Math.max(0,num(m.tutorial)); return m; }
function onMesa(d){ const raw=merge(MESA0,d||{}); raw._b=raw.boss; mesa=cleanMesa(raw); delete mesa._b;
  mesa.cast=(Array.isArray(raw.cast)?raw.cast:[]).filter(c=>c&&BEST.some(b=>b.id===c.id)).slice(0,12).map(c=>({id:c.id,max:Math.max(0,num(c.max)),hp:Math.max(0,num(c.hp))}));
  mesa.log=(Array.isArray(raw.log)?raw.log:[]).map(x=>String(x)).slice(0,30); const pi={}; for(const [id] of PISTAS) pi[id]=!!(raw.pistas||{})[id]; mesa.pistas=pi; if(AMB.on) AMB.play(curSom()); if(mesa.apagao&&!lastApagao&&AMB.on) AMB.sting(); lastApagao=mesa.apagao; refresh(); checkTut(); }
function refresh(){ if(route==='login') return; if(rotOpen) drawRot(); if(route==='mestre') drawMestre(); else if(route==='tela') drawTV(); else if(route==='inicio') drawInicio(); else drawPlayerLive(); }
function render(){ const a=$('#app'); a.className=''; document.body.classList.toggle('tvz',route==='tela');
  if(route==='login'){ drawLogin(a); }
  else if(route==='inicio'){ a.innerHTML=topbar('Investigadores','<a href="#mestre">Painel</a>')+`<div id="ini"></div>`; bindSnd(); drawInicio(); }
  else if(route==='mestre'){ a.innerHTML=topbar('Painel do Mestre','<button class="sm solid" id="rotBtn">Roteiro</button><a href="#tela">Tela da mesa</a>')+`<div class="wrap" style="padding-top:18px;padding-bottom:60px"><div id="mst"></div></div>`; bindSnd(); $('#rotBtn').onclick=()=>openRot(); drawMestre(true); }
  else if(route==='tela'){ a.innerHTML=`<div class="tv" id="tv"></div>`; drawTV(); checkTut(); }
  else { const p=plOf(route); a.innerHTML=topbar('Ficha de '+esc(p.n))+`<div class="wrap" style="padding-top:18px;padding-bottom:60px"><div class="pl"><div class="left" id="plL"></div><div id="plR"></div></div></div>`; bindSnd(); drawPlayer(p.k); checkTut(); }
}
function drawLogin(a){
  a.innerHTML=`<div class="hero" style="min-height:100vh;align-items:center"><img src="${SIMG.fachada}" alt="O Solar de Monteluz sob chuva, à noite">
   <div class="in" style="background:rgba(0,0,0,.72);margin:0 auto;width:min(440px,92vw);padding:28px;border:3px solid var(--paper)">
    <div class="lab">Petrópolis · 21 de junho de 1953</div><h1 style="font-size:clamp(32px,6vw,44px)">A Última Sessão do Barão</h1>
    <form id="lf" style="margin-top:18px;display:grid;gap:12px" autocomplete="on">
     <label class="f"><span class="lab">Usuário</span><input id="lu" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
     <label class="f"><span class="lab">Senha</span><input id="lp" name="password" type="password" autocomplete="current-password" required></label>
     <button class="solid" type="submit">Entrar no Solar</button><p id="lerr" class="lab" role="alert" style="color:var(--red2);min-height:1.5em;margin:0"></p>
    </form></div></div>`;
  $('#lu').focus();
  $('#lf').onsubmit=async e=>{ e.preventDefault(); const u=$('#lu').value.trim().toLowerCase(), p=$('#lp').value;
    let h=''; try{ h=await sha256('barao:'+u+':'+p); }catch(err){ $('#lerr').textContent='Este navegador bloqueou o login. Abra a página por https.'; return; }
    if(CONTAS[u] && CONTAS[u]===h){ sessao={u,h}; try{localStorage.setItem('rpg:sessao',JSON.stringify(sessao))}catch(err){} location.hash='#'+(u==='mestre'?'mestre':u); if(srvMode) location.reload(); else go(); }
    else { $('#lerr').textContent='Usuário ou senha não conferem.'; $('#lp').value=''; $('#lp').focus(); } };
}
function drawInicio(){ const el=$('#ini'); if(!el) return;
  el.innerHTML=`<div class="hero"><img src="${SIMG.fachada}" alt="O Solar de Monteluz sob chuva, à noite"><div class="in"><div class="lab">Petrópolis · 21 de junho de 1953</div><h1>A Última Sessão do Barão</h1><p style="max-width:60ch;margin:8px 0 0">Um mistério de assassinato com fantasmas. Escolha seu nome para abrir a sua ficha.</p></div></div>
  <div class="wrap"><div class="who">${PLAYERS.map(p=>{const f=fichas[p.k];return `<a href="#${p.k}"><img src="${fotoOf(f,p.k)}" alt=""><b>${esc(p.n)}</b><span>${f&&f.nome?esc(f.nome)+' · '+esc(PROFS[f.prof]?.n||'sem profissão'):f&&f.prof?esc(PROFS[f.prof]?.n||''):'Ficha em branco: escolha a profissão'}</span></a>`}).join('')}</div>
  <div class="row" style="padding-bottom:40px"><a href="#mestre" style="border:2px solid var(--paper);padding:12px 18px;text-decoration:none;font-family:'Special Elite'">Painel do Mestre</a><a href="#tela" style="border:2px solid var(--line);padding:12px 18px;text-decoration:none;font-family:'Special Elite'">Tela da mesa (TV)</a></div></div>`; }

/* ---------- JOGADOR ---------- */
let editing=null;
const num=(v,d=0)=>{v=Number(v);return Number.isFinite(v)?Math.round(v):d};
function cleanRol(r){ if(!r||typeof r!=='object') return null; const t=num(r.t);
  if(r.msg) return {msg:String(r.msg).slice(0,120),t};
  const d=Array.isArray(r.d)?r.d.slice(0,3).map(x=>clamp(num(x,1),1,6)):null; if(!d||d.length<1) return null;
  const n=d.length===1?1:2; const keep=Array.isArray(r.keep)&&r.keep.length===n?r.keep.map(x=>clamp(num(x),0,d.length-1)):(n===1?[0]:[0,1]);
  return {d,keep,total:num(r.total),mod:num(r.mod),label:String(r.label||'').slice(0,80),t,opt:r.opt&&typeof r.opt==='object'?{a:ATTR.some(x=>x[0]===r.opt.a)?r.opt.a:null,esp:!!r.opt.esp,mode:['n','v','d'].indexOf(r.opt.mode)>=0?r.opt.mode:'n'}:null}; }
/* ---------- DADOS NA TELA ---------- */
const ROLL={a:null,esp:false,mode:'n'}; let rollAnimT=0;
function d6(){ try{ const b=new Uint8Array(1); do{ crypto.getRandomValues(b); }while(b[0]>=252); return b[0]%6+1; }catch(e){ return 1+Math.floor(Math.random()*6); } }
function rolOut(r){ if(!r||r.msg||r.d.length<2&&r.keep.length<2) return null; const a=r.d[r.keep[0]], b=r.d[r.keep[1]];
  if(a===6&&b===6) return {t:'Crítico!',c:'ok'}; if(a===1&&b===1) return {t:'Desastre!',c:'bad'};
  const base=r.total>=10?{t:'Deu certo',c:'ok'}:r.total>=7?{t:'Certo, com custo',c:'mid'}:{t:'Deu errado',c:'bad'};
  if(a===b) base.p='Presságio '+a+'-'+a; return base; }
function rolTxt(r){ if(!r) return '—'; if(r.msg) return r.msg; if(r.keep.length===1) return (r.label||'1 dado')+': '+r.d[0];
  const o=rolOut(r); return r.total+' · '+o.t+(o.p?' · '+o.p:'')+(r.label?' ('+r.label+')':''); }
function doRoll(k,again){ const f=F(k); const o=again&&f.rol&&f.rol.opt?f.rol.opt:{a:ROLL.a,esp:ROLL.esp,mode:ROLL.mode};
  const n=o.mode==='n'?2:3, d=Array.from({length:n},d6);
  const idx=d.map((v,i)=>i).sort((x,y)=>o.mode==='d'?d[x]-d[y]:d[y]-d[x]); const keep=n===2?[0,1]:idx.slice(0,2).sort((x,y)=>x-y);
  const mod=(o.a?f.atr[o.a]:0)+(o.esp?1:0); const total=d[keep[0]]+d[keep[1]]+mod;
  const label=[o.a?(ATTR.find(x=>x[0]===o.a)||[,''])[1]:'Sem atributo',o.esp?'Especialidade':'',o.mode==='v'?'Vantagem':o.mode==='d'?'Desvantagem':'',again?'Destino':''].filter(Boolean).join(' + ');
  const t=Date.now(); rollAnimT=t; const patch={rol:{d,keep,total,mod,label,t,opt:o}}; if(again) patch.destino=0;
  save(FP(k),patch,FICHA0()); fichas[k]=merge(fichas[k]||{},patch); drawPlayerLive(); }
function dieBox(v,drop){ const pips={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
  return `<div class="die ${drop?'drop':''}">${Array.from({length:9},(_,i)=>`<span style="${pips[v].indexOf(i+1)>=0?'':'visibility:hidden'}"></span>`).join('')}</div>`; }
function rollHTML(r){ if(!r||r.msg) return '<p class="lab" style="text-align:center;margin:10px 0 0">Nenhuma rolagem ainda.</p>';
  const anim=r.t&&r.t===rollAnimT&&Date.now()-r.t<2000; const o=rolOut(r);
  const sum=r.keep.map(i=>r.d[i]).join(' + ')+(r.mod?` ${r.mod>0?'+':'−'} ${Math.abs(r.mod)}`:'');
  return `<div class="dice ${anim?'roll':''}">${r.d.map((v,i)=>dieBox(v,r.keep.indexOf(i)<0)).join('')}</div>
   <div class="res"><span class="${o?o.c:''}">${r.total} · ${o?o.t:''}</span><small>${esc(sum)} = ${r.total}</small><small>${esc(r.label||'')}</small>${o&&o.p?`<small class="red">${o.p}: a rolagem vale e a casa reage.</small>`:''}</div>`; }
function rollBox(f){ const b=(on,attr,txt)=>`<button class="sm ${on?'solid':''}" aria-pressed="${on}" ${attr}>${txt}</button>`;
  return `<div class="paper rollbox" style="margin-top:18px"><h3>Rolar dados</h3>
    <div class="lab" style="margin:4px 0 6px">1. Qual atributo o mestre pediu?</div>
    <div class="rgrid2">${ATTR.map(([a,n])=>b(ROLL.a===a,`data-ra="${a}"`,`${n} <b>${f.atr[a]>=0?'+':''}${f.atr[a]}</b>`)).join('')}${b(ROLL.a===null,'data-ra=""','Nenhum')}</div>
    <div class="lab" style="margin:10px 0 6px">2. Alguma ajuda? (opcional)</div>
    <div class="row" style="gap:6px">${b(ROLL.esp,'id="resp"','Especialidade +1')}${b(ROLL.mode==='v','data-rm="v"','Vantagem')}${b(ROLL.mode==='d','data-rm="d"','Desvantagem')}</div>
    <button class="solid rollgo" id="rgo">Rolar ${ROLL.mode==='n'?'2':'3'} dados</button>
    <div id="rres">${rollHTML(f.rol)}</div>
    ${f.rol&&!f.rol.msg&&f.rol.keep.length===2&&f.destino>0?`<button class="sm" id="rdest" style="margin-top:8px;width:100%">Usar meu Destino: rolar de novo (vale a segunda)</button>`:''}
    <div class="rlegend"><div><b>10+</b><br>Deu certo</div><div><b>7–9</b><br>Com custo</div><div class="bad"><b>6−</b><br>Deu errado</div></div>
    <p class="lab" style="margin:8px 0 0">O resultado aparece na TV para todos. 6+6 crítico, 1+1 desastre, dados iguais: presságio.</p>
    ${f.rol&&f.rol.msg?`<p style="margin:10px 0 0;font-family:'Special Elite'">${esc(f.rol.msg)}</p>`:''}
  </div>`; }
function bindRoll(k){ $$('[data-ra]').forEach(x=>x.onclick=()=>{ ROLL.a=x.dataset.ra||null; drawPlayerLive(); });
  const e=$('#resp'); if(e) e.onclick=()=>{ ROLL.esp=!ROLL.esp; drawPlayerLive(); };
  $$('[data-rm]').forEach(x=>x.onclick=()=>{ ROLL.mode=ROLL.mode===x.dataset.rm?'n':x.dataset.rm; drawPlayerLive(); });
  const g=$('#rgo'); if(g) g.onclick=()=>doRoll(k); const dd=$('#rdest'); if(dd) dd.onclick=()=>doRoll(k,true); }
function F(k){ const f=merge(FICHA0(),fichas[k]||{});
  f.hp=num(f.hp,10); f.san=num(f.san,10); f.destino=num(f.destino,1); f.morte=clamp(num(f.morte),0,3);
  if(!estadoTxt[f.estado]) f.estado='vivo'; if(!PROFS[f.prof]) f.prof='';
  for(const [a] of ATTR) f.atr[a]=clamp(num(f.atr[a]),-1,3); for(const [p] of POC) f.poc[p]=Math.max(0,num(f.poc[p]));
  for(const key of ['nome','foto','idade','origem','aparencia','traco','temp1','temp2','frase','traumas','crenca','pessoa','lugar','objeto','medo','segredo','armas','equip','notas']) f[key]=typeof f[key]==='string'?f[key]:'';
  f.rol=cleanRol(f.rol); return f; }
function drawPlayer(k){ editing=k; drawPlayerLive(true); }
function sceneBlock(){ const sc=ART.SCENES[mesa.cena]||ART.SCENES.fachada;
  const cast=(mesa.cast||[]).map(c=>{const b=BEST.find(x=>x.id===c.id);return `<div class="c"><img src="${npcImg(c.id)}" alt=""><div>${esc(b?.n||c.id)}</div>${c.max?`<div class="bar" style="height:10px;border-color:var(--ink)"><i style="width:${clamp(c.hp/c.max*100,0,100)}%"></i></div>`:''}</div>`}).join('');
  const boss=mesa.boss?.ativo?`<div style="margin-top:8px"><div class="lab">Isadora, a Noiva em Chamas</div><div class="bar boss"><i style="width:${clamp(mesa.boss.hp/mesa.boss.max*100,0,100)}%"></i></div></div>`:'';
  const pist=PISTAS.filter(([id])=>mesa.pistas?.[id]).map(([id,n])=>`<li>${esc(n)}</li>`).join('');
  return `<div class="${mesa.apagao?'dark':''}"><div class="scene"><img src="${sceneImg(mesa.cena)}" alt="${esc(sc.nome)}"><div class="clk">Relógio ${mesa.relogio}/6 · ${HORAS[mesa.relogio]}</div><div class="nm">${esc(sc.nome)}</div></div></div>
   ${boss}${cast?`<div class="cast">${mesa.boss?.ativo?'':''}${cast}</div>`:''}${pist?`<details style="border-color:var(--line)"><summary>Pistas do grupo</summary><ul style="margin:0;padding-left:20px">${pist}</ul></details>`:''}`; }
function drawPlayerLive(first){ const k=editing; if(!k||!$('#plL')) return; const f=F(k), p=plOf(k), hm=hpMax(f), sm=sanMax(f);
  const L=$('#plL');
  const bossBlock=mesa.boss?.ativo?`<div style="margin-bottom:10px"><img src="${npcImg(mesa.boss.hp>=14?'isadora1':mesa.boss.hp>=7?'isadora2':'isadora3')}" alt="Isadora" style="width:100%;max-height:260px;object-fit:cover;border:3px solid var(--paper)"></div>`:'';
  L.innerHTML=sceneBlock()+bossBlock+`<div class="paper" style="margin-top:14px"><div class="clip"></div>
    <div class="idcard"><button class="photo" id="ph" aria-label="Trocar a foto do personagem"><img class="${f.foto==='up'?'up':''}" src="${fotoOf(f,k)}" alt="Foto do personagem"></button>
    <div><div class="lab">Arquivo nº ${PLAYERS.indexOf(p)+1}/53 · ${esc(p.n)}</div><h2 style="color:var(--ink)">${esc(f.nome||'Sem nome')}</h2><div class="lab" style="margin:2px 0 8px">${esc(PROFS[f.prof]?.n||'Escolha uma profissão')}</div>
     ${f.estado!=='vivo'?`<span class="stamp">${estadoTxt[f.estado]||''}</span>`:''}</div></div>
    <div style="margin-top:14px" class="grid2"><div><div class="row" style="justify-content:space-between"><span class="lab">Vida</span><span class="num">${f.hp}<small style="font-size:16px">/${hm}</small></span></div><div class="bar"><i style="width:${clamp(f.hp/hm*100,0,100)}%"></i></div></div>
     <div><div class="row" style="justify-content:space-between"><span class="lab">Sanidade</span><span class="num">${f.san}<small style="font-size:16px">/${sm}</small></span></div><div class="bar san"><i style="width:${clamp(f.san/sm*100,0,100)}%"></i></div></div></div>
    <div class="row" style="margin-top:12px;justify-content:space-between"><div><div class="lab">Ponto de Destino</div><button class="sm" id="dest" aria-pressed="${f.destino>0}">${f.destino>0?'Disponível':'Gasto'}</button></div>
     <div><div class="lab">Sinais de Morte</div><div class="dots">${[1,2,3].map(i=>`<button aria-pressed="${f.morte>=i}" data-morte="${i}" aria-label="Sinal de morte ${i}">${f.morte>=i?'✕':''}</button>`).join('')}</div></div></div>
  </div>
  ${rollBox(f)}
  <div class="paper" style="margin-top:18px"><h3>Poções</h3>${POC.map(([id,n,d])=>`<div class="row" style="justify-content:space-between;border-bottom:1px dashed #b9b4a8;padding:6px 0"><div><b>${n}</b> <span class="lab">× ${f.poc[id]||0}</span><div class="lab">${d}</div></div><div class="row"><button class="sm" data-pm="${id}" aria-label="Menos ${n}">−</button><button class="sm" data-pp="${id}" aria-label="Mais ${n}">+</button><button class="sm" data-use="${id}" ${(f.poc[id]||0)<1?'disabled':''}>Usar</button></div></div>`).join('')}</div>`;
  bindPlayerLeft(k,f);
  if(first||!$('#plR').dataset.on) drawFicha(k);
  else syncFicha(k,f);
}
function bindPlayerLeft(k,f){
  $('#ph').onclick=()=>openGallery(k);
  $('#dest').onclick=()=>save(FP(k),{destino:f.destino>0?0:1},FICHA0());
  $$('[data-morte]').forEach(b=>b.onclick=()=>{const i=+b.dataset.morte; const m=f.morte>=i?i-1:i; save(FP(k),{morte:m,estado:m>=3?'morto':f.estado},FICHA0());});
  $$('[data-pm]').forEach(b=>b.onclick=()=>save(FP(k),{poc:{[b.dataset.pm]:Math.max(0,(f.poc[b.dataset.pm]||0)-1)}},FICHA0()));
  $$('[data-pp]').forEach(b=>b.onclick=()=>save(FP(k),{poc:{[b.dataset.pp]:(f.poc[b.dataset.pp]||0)+1}},FICHA0()));
  $$('[data-use]').forEach(b=>b.onclick=()=>usePotion(k,b.dataset.use)); bindRoll(k);

}
function usePotion(k,id){ const f=F(k); if((f.poc[id]||0)<1) return;
  if(id==='rubro'||id==='ambar'){ const M=$('#modal'), I=$('#modalIn'), nm=id==='rubro'?'Elixir Rubro':'Tônico Âmbar';
    I.innerHTML=`<div class="row" style="justify-content:space-between"><h2 style="color:var(--ink)">${nm}</h2><button class="sm" id="mx" style="border-color:var(--ink);color:var(--ink)">Cancelar</button></div>
      <button class="solid rollgo" id="pdr" style="margin:6px 0 12px">Rolar 1 dado aqui</button><p class="lab" style="margin:0 0 6px">Ou, se rolou um dado de verdade, toque no número que saiu:</p><div class="row">${[1,2,3,4,5,6].map(v=>`<button class="solid" data-dv="${v}" style="background:var(--ink);color:var(--paper);width:56px;height:56px;font-size:24px">${v}</button>`).join('')}</div>
      <p class="lab">${id==='rubro'?'Cura o valor do dado + 2 de Vida.':'Recupera o valor do dado em Sanidade.'}</p>`;
    M.classList.add('on'); $('#mx').onclick=()=>M.classList.remove('on');
    $$('[data-dv]',I).forEach(b=>b.onclick=()=>{ M.classList.remove('on'); applyPotion(k,id,+b.dataset.dv); });
    $('#pdr').onclick=()=>{ M.classList.remove('on'); applyPotion(k,id,d6()); };
    return; }
  applyPotion(k,id,0); }
function applyPotion(k,id,dv){ const f=F(k), hm=hpMax(f), sm=sanMax(f); if((f.poc[id]||0)<1) return; const patch={poc:{[id]:f.poc[id]-1}}; let msg='';
  if(id==='rubro'){ const v=dv+2; patch.hp=Math.min(hm,Math.max(f.hp,0)+v); if(f.estado==='caido'){patch.estado='vivo';patch.morte=0;} msg=`Elixir Rubro: dado ${dv}, +${v} de Vida`; }
  else if(id==='ambar'){ patch.san=Math.min(sm,f.san+dv); msg=`Tônico Âmbar: dado ${dv}, +${dv} de Sanidade`; }
  else if(id==='oleo') msg='Óleo passado na arma: ela fere fantasmas nesta cena';
  else msg='A Lágrima de Isadora foi usada';
  patch.rol={msg,t:Date.now()}; save(FP(k),patch,FICHA0()); drawPlayerLive(); }
function fld(id,label,val,type='text',ph=''){ return `<label class="f"><span class="lab">${label}</span>${type==='area'?`<textarea data-k="${id}" placeholder="${esc(ph)}">${esc(val)}</textarea>`:`<input data-k="${id}" value="${esc(val)}" placeholder="${esc(ph)}">`}</label>`; }
function drawFicha(k){ const R=$('#plR'); R.dataset.on=1; const f=F(k), pr=PROFS[f.prof];
  const sum=ATTR.reduce((s,[a])=>s+(+f.atr[a]||0),0), neg=ATTR.filter(([a])=>f.atr[a]<0).length;
  R.innerHTML=`<div class="paper"><div class="row" style="justify-content:space-between"><h2 style="color:var(--ink)">Ficha do investigador</h2><span class="lab" id="saved">Salva sozinha</span></div>
  <details open><summary>Identidade</summary><div class="grid2">${fld('nome','Nome do personagem',f.nome,'text','ex.: Otávio Brandão')}
   <label class="f"><span class="lab">Profissão</span><select data-k="prof"><option value="">— escolha —</option>${Object.entries(PROFS).map(([id,p])=>`<option value="${id}" ${f.prof===id?'selected':''}>${p.n}</option>`).join('')}</select></label>
   ${fld('idade','Idade',f.idade)}${fld('origem','Cidade de origem',f.origem)}</div>
   <div style="margin-top:10px" class="grid2">${fld('aparencia','Aparência (altura, porte, cabelo, roupa)',f.aparencia,'area')}${fld('traco','Traço marcante',f.traco,'area','uma cicatriz, um chapéu, um tique')}</div>
   <div class="grid2" style="margin-top:10px"><label class="f"><span class="lab">Temperamento principal</span><select data-k="temp1"><option value=""></option>${TEMPS.map(t=>`<option ${f.temp1===t?'selected':''}>${t}</option>`).join('')}</select></label>
   <label class="f"><span class="lab">Temperamento secundário</span><select data-k="temp2"><option value=""></option>${TEMPS.map(t=>`<option ${f.temp2===t?'selected':''}>${t}</option>`).join('')}</select></label></div>
   <div style="margin-top:10px">${fld('frase','Frase de efeito',f.frase)}</div></details>
  <details open><summary>Profissão</summary><div id="profInfo">${profInfo(f)}</div></details>
  <details open><summary>Atributos</summary><p class="lab" style="margin:0 0 8px">Some os bônus da profissão e distribua +2 livres. Pode baixar um atributo para -1 e ganhar +1. Nenhum passa de +3. A soma deve dar 5.</p>
   <div id="attrs">${attrsHTML(f)}</div><div class="row" style="margin-top:10px"><span class="pts ${sum===5&&neg<=1?'':'bad'}" id="sum">Soma: ${sum} de 5</span>${pr?`<button class="sm" id="applyB">Aplicar bônus da profissão</button>`:''}</div></details>
  <details><summary>Passado</summary><div class="grid2">${fld('crenca','Crença',f.crenca,'area','Em que você acredita de verdade?')}${fld('pessoa','Pessoa importante',f.pessoa,'area','Quem você protegeria a qualquer custo?')}${fld('lugar','Lugar significativo',f.lugar,'area','Onde você se sente em paz?')}${fld('objeto','Objeto precioso',f.objeto,'area','O que você não perderia por nada?')}${fld('medo','Medo profundo',f.medo,'area','O que te paralisa?')}${fld('segredo','Segredo',f.segredo,'area','O que ninguém na mesa sabe?')}</div></details>
  <details><summary>Equipamento e notas</summary>${fld('armas','Armas e munição',f.armas,'area',pr?pr.equip:'')}<div style="margin-top:10px">${fld('equip','Outros itens',f.equip,'area')}</div><div style="margin-top:10px">${fld('traumas','Traumas',f.traumas,'area','Fobias ou manias ganhas em surtos')}</div><div style="margin-top:10px">${fld('notas','Pistas e anotações',f.notas,'area','O que você descobriu')}</div></details>
  </div>`;
  bindFicha(k);
}
function profInfo(f){ const pr=PROFS[f.prof]; if(!pr) return '<p class="lab">Escolha a profissão em Identidade.</p>';
  return `<p style="margin:0 0 6px"><b>Bônus:</b> ${Object.entries(pr.b).map(([a,v])=>`${ATTR.find(x=>x[0]===a)[1]} +${v}`).join(', ')}</p><p style="margin:0 0 6px"><b>Especialidades:</b> ${pr.esp}</p><p style="margin:0 0 6px"><b>Habilidade:</b> ${pr.hab}</p><p style="margin:0 0 6px"><b>Ponto fraco:</b> ${pr.fraco}</p><p style="margin:0"><b>Equipamento:</b> ${pr.equip}</p>`; }
function attrsHTML(f){ return ATTR.map(([a,n])=>`<div class="attr"><span>${n}</span><b>${f.atr[a]>=0?'+':''}${f.atr[a]}</b><button class="sm" data-am="${a}" aria-label="Diminuir ${n}">−</button><button class="sm" data-ap="${a}" aria-label="Aumentar ${n}">+</button></div>`).join(''); }
const timers={};
function bindFicha(k){
  $$('#plR [data-k]').forEach(el=>{ const ev=el.tagName==='SELECT'?'change':'input'; el.addEventListener(ev,()=>{ const key=el.dataset.k, v=el.value;
    clearTimeout(timers[key]); $('#saved').textContent='Salvando…';
    timers[key]=setTimeout(()=>{ const patch={[key]:v};
      if(key==='prof'){ const f=F(k), pr=PROFS[v]; if(pr&&!f.foto) patch.foto='img:'+v; if(pr?.poc && (f.poc.rubro||0)<pr.poc.rubro) patch.poc={rubro:pr.poc.rubro}; if(pr&&!f.armas) patch.armas=pr.equip; }
      save(FP(k),patch,FICHA0()); $('#saved').textContent='Salvo';
      if(key==='prof'){ $('#profInfo').innerHTML=profInfo(F(k)); drawFicha(k); drawPlayerLive(); }
      if(key==='nome') drawPlayerLive(); },ev==='change'?0:600); }); });
  const setA=(a,dlt)=>{ const f=F(k); const atr={...f.atr}; let v=clamp((+atr[a]||0)+dlt,-1,3); if(v<0&&ATTR.some(([x])=>x!==a&&atr[x]<0)) return; atr[a]=v;
    const patch={atr}; const nf=merge(f,patch); patch.hp=Math.min(f.hp,hpMax(nf)); if(f.hp===hpMax(f)) patch.hp=hpMax(nf); patch.san=Math.min(f.san,sanMax(nf)); if(f.san===sanMax(f)) patch.san=sanMax(nf);
    save(FP(k),patch,FICHA0()); refreshAttrs(k); drawPlayerLive(); };
  $$('#plR [data-am]').forEach(b=>b.onclick=()=>setA(b.dataset.am,-1));
  $$('#plR [data-ap]').forEach(b=>b.onclick=()=>setA(b.dataset.ap,1));
  const ab=$('#applyB'); if(ab) ab.onclick=()=>{ const f=F(k), pr=PROFS[f.prof]; const atr={for:0,agi:0,int:0,per:0,car:0,von:0,...pr.b}; const nf=merge(f,{atr}); save(FP(k),{atr,hp:hpMax(nf),san:sanMax(nf)},FICHA0()); refreshAttrs(k); drawPlayerLive(); };
}
function refreshAttrs(k){ const f=F(k); $('#attrs').innerHTML=attrsHTML(f); const sum=ATTR.reduce((s,[a])=>s+(+f.atr[a]||0),0), neg=ATTR.filter(([a])=>f.atr[a]<0).length; const s=$('#sum'); s.textContent=`Soma: ${sum} de 5`; s.classList.toggle('bad',!(sum===5&&neg<=1)); bindFicha(k); }
function syncFicha(k,f){ // atualiza campos sem perder o foco de quem está digitando
  $$('#plR [data-k]').forEach(el=>{ if(document.activeElement===el) return; const v=f[el.dataset.k]??''; if(el.value!==v) el.value=v; });
  if($('#attrs')){ const html=attrsHTML(f); if($('#attrs').innerHTML!==html) refreshAttrs(k); } }
function openGallery(k){ const f=F(k); const M=$('#modal'), I=$('#modalIn');
  I.innerHTML=`<div class="row" style="justify-content:space-between"><h2 style="color:var(--ink)">Foto do personagem</h2><button class="sm" id="mx" style="border-color:var(--ink);color:var(--ink)">Fechar</button></div>
   <p class="lab">A foto muda sozinha quando você escolhe a profissão. Você também pode escolher outra ilustração ou enviar uma foto.</p>
   <label class="f" style="margin:10px 0"><span class="lab">Enviar foto</span><input type="file" accept="image/*" id="upf"></label>
   <h3 style="color:var(--ink);margin:12px 0 8px">Ilustrações</h3>
   <div class="gal">${Object.keys(FOTOS).map(pr=>`<button data-foto="img:${pr}" aria-pressed="${f.foto==='img:'+pr}"><img src="${FOTOS[pr]}" alt=""><span>${esc(ART.ANIMAL[pr]||'')} · ${PROFS[pr].n.split(' ')[0]}</span></button>`).join('')}</div>
</div>`;
  M.classList.add('on'); $('#mx').focus();
  $('#mx').onclick=()=>M.classList.remove('on');
  $$('[data-foto]',I).forEach(b=>b.onclick=()=>{ save(FP(k),{foto:b.dataset.foto},FICHA0()); M.classList.remove('on'); drawPlayerLive(); });
  $('#upf').onchange=e=>{ const file=e.target.files[0]; if(!file) return; const im=new Image(); im.onload=()=>{ const c=document.createElement('canvas'); c.width=320;c.height=400; const x=c.getContext('2d');
      const r=Math.max(320/im.width,400/im.height), w=im.width*r, h=im.height*r; x.filter='grayscale(1) contrast(1.4)'; x.drawImage(im,(320-w)/2,(400-h)/2,w,h);
      const data=c.toDataURL('image/jpeg',0.72); save(FP(k),{foto:'up',fotoUp:data},FICHA0()); M.classList.remove('on'); drawPlayerLive(); URL.revokeObjectURL(im.src); };
    im.src=URL.createObjectURL(file); };
}
document.addEventListener('keydown',e=>{ if(e.key==='Escape') $('#modal').classList.remove('on'); });

/* ---------- TUTORIAL ---------- */
let tutI=0, tutOpen=false;
const tutKey=()=>'rpg:tut:'+(sessao?sessao.u:'x')+':'+route;
function checkTut(){ if(!(plOf(route)||route==='tela')||tutOpen) return; let st={}; try{st=JSON.parse(localStorage.getItem(tutKey()))||{}}catch(e){}
  if((mesa.tutorial&&mesa.tutorial!==st.ack) || (!st.first && plOf(route))) openTut(); }
function markTut(){ try{localStorage.setItem(tutKey(),JSON.stringify({first:1,ack:mesa.tutorial||0}))}catch(e){} }
function dieSVG(v){ const pips={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}; return `<div class="die">${Array.from({length:9},(_,i)=>`<span style="${pips[v].includes(i+1)?'':'visibility:hidden'}"></span>`).join('')}</div>`; }
function tutSlides(){
  const k=plOf(route)?route:null, f=k?F(k):null, hm=f?hpMax(f):10, sm=f?sanMax(f):10;
  const pic=(src)=>`<img class="tbg" src="${src}" alt=""><img class="tfg" src="${src}" alt="">`, dice=(a,b)=>`<div class="tdice">${dieSVG(a)}${dieSVG(b)}</div>`;
  const ATRX={for:'Bater, carregar, aguentar dor',agi:'Correr, desviar, atirar',int:'Entender pistas, ler, lembrar',per:'Notar detalhes, ouvir, achar coisas',car:'Convencer, mentir, acalmar alguém',von:'Coragem, enfrentar fantasmas e o medo'};
  return [
   {p:pic(SIMG.fachada),t:'Bem-vindos ao Solar de Monteluz',x:`<p>Petrópolis, 1953. Uma noite de chuva, uma sessão mediúnica e um assassinato.</p><p>Vocês são investigadores presos na mansão até o amanhecer.</p><p><b>Objetivo:</b> descobrir quem matou o Barão e sair vivo.</p>`},
   {p:f?`<div class="tme"><img src="${fotoOf(f,k)}" alt=""><div><div class="lab" style="color:#cfccc5">Você é</div><div style="font-family:Limelight;font-size:28px">${esc(f.nome||plOf(k).n)}</div><div class="lab" style="color:#cfccc5">${esc(PROFS[f.prof]?.n||'escolha sua profissão na ficha')}</div></div></div>`:pic(FOTOS.detetive),t:'Sua Vida e sua Sanidade',
    x:`<div class="rule"><b>Vida ${f?f.hp+'/'+hm:''}</b><span>Machucados tiram Vida. Em 0, você fica <b>Caído</b> no chão.</span></div><div class="rule"><b>Sanidade ${f?f.san+'/'+sm:''}</b><span>Fantasmas e horrores tiram Sanidade. Em 0, você <b>surta</b> por uma rodada.</span></div><p style="margin-top:10px">O mestre muda esses números. Você vê tudo na sua ficha, na hora.</p>`},
   {p:dice(4,5),t:'Os dados: 2 dados + 1 número',x:`<p>Sempre que for arriscado, role <b>2 dados</b> e some o <b>atributo</b> que o mestre pedir.</p>
     <div class="rule"><b>10 ou mais</b><span>Deu certo!</span></div><div class="rule"><b>7 a 9</b><span>Deu certo, mas custa algo: um machucado, barulho, tempo.</span></div><div class="rule"><b class="red">6 ou menos</b><span>Deu errado. O mestre decide o que acontece.</span></div>
     <p style="margin-top:10px">Role no botão <b>Rolar dados</b> da sua ficha: o app soma o atributo sozinho e o resultado aparece na TV para todos.</p>`},
   {p:pic(SIMG.biblioteca),t:f?'Seus atributos':'Os 6 atributos',x:`<p>Cada personagem é bom em umas coisas e ruim em outras. O número vai de -1 a +3.</p>${ATTR.map(([a,n])=>`<div class="rule"><b>${n}${f?` ${f.atr[a]>=0?'+':''}${f.atr[a]}`:''}</b><span>${ATRX[a]}</span></div>`).join('')}`},
   {p:pic(FOTOS.detetive),t:'Quatro ajudas',x:`<div class="rule"><b>Especialidade</b><span>+1 quando a sua profissão sabe fazer aquilo.</span></div><div class="rule"><b>Vantagem</b><span>Role 3 dados e fique com os 2 maiores. Desvantagem: os 2 menores.</span></div><div class="rule"><b>Destino</b><span>Uma vez na noite, role de novo. Vale a segunda.</span></div><div class="rule"><b>Ajudar</b><span>Dê +1 a um amigo. Se der errado, os dois sofrem.</span></div>`},
   {p:dice(3,3),t:'Dados iguais mudam a história',x:`<div class="rule"><b>6 e 6</b><span>Crítico: o melhor resultado possível.</span></div><div class="rule"><b class="red">1 e 1</b><span>Desastre: o pior.</span></div><div class="rule"><b>2-2 a 5-5</b><span>Presságio: a rolagem vale normal e a casa reage. Luzes apagam, portas batem, alguém aparece…</span></div>`},
   {p:pic(NIMG.mastim),t:'Combate',x:`<p>Os inimigos não rolam dados: <b>só vocês rolam</b>.</p><div class="rule"><b>10 ou mais</b><span>Você acerta e sai ileso.</span></div><div class="rule"><b>7 a 9</b><span>Você acerta, mas leva o golpe.</span></div><div class="rule"><b class="red">6 ou menos</b><span>Você erra e leva o golpe.</span></div><p style="margin-top:10px"><b>Fantasmas:</b> armas comuns atravessam. Use sal, água benta, prata, Óleo de Arruda ou o Médium.</p>`},
   {p:pic(NIMG.dama),t:'Medo',x:`<p>Na primeira vez que vir um fantasma, faça o <b>teste de Medo</b>: 2 dados + Vontade.</p><div class="rule"><b>10 ou mais</b><span>Você aguenta firme.</span></div><div class="rule"><b>7 a 9</b><span>Perde 1 de Sanidade.</span></div><div class="rule"><b class="red">6 ou menos</b><span>Perde 3 de Sanidade.</span></div>`},
   {p:pic(SIMG.alaoeste),t:'Caído, morte e Eco',x:`<div class="rule"><b>Caído</b><span>Vida em 0. No fim de cada rodada, role 2 dados: 10+ levanta; 6 ou menos marca um Sinal de Morte.</span></div><div class="rule"><b class="red">3 Sinais</b><span>Morte de verdade. Não tem volta nesta noite.</span></div><div class="rule"><b>Eco</b><span>Quem morre vira um fantasma que ainda pode ajudar o grupo uma vez por ato.</span></div><p style="margin-top:10px">Um Elixir Rubro ou a Médica levantam quem caiu.</p>`},
   {p:pic(FOTOS.medica),t:'Poções',x:`${POC.map(([id,n,d])=>`<div class="rule"><b>${n}${f?` ×${f.poc[id]||0}`:''}</b><span>${d}.</span></div>`).join('')}<p style="margin-top:10px">Na sua ficha, toque em <b>Usar</b> e role 1 dado ali mesmo. Há mais poções escondidas pela casa.</p>`},
   {p:`<div class="tclock">${[1,2,3,4,5,6].map(i=>`<div><span>${i}</span><small>${HORAS[i]}</small></div>`).join('')}</div>`,t:'O Relógio da Mansão',x:`<p>Cada falha importante, barulho alto ou acusação errada faz o <b>relógio andar</b>.</p><p>Quando chegar às <b>3h33</b>, algo terrível acontece onde vocês estiverem.</p><p>Sejam rápidos e cuidadosos.</p>`},
   {p:pic(SIMG.musica),t:'Como jogar',x:`<ol style="margin:0 0 10px;padding-left:22px;font-size:17px"><li>Diga ao mestre o que seu personagem faz.</li><li>O mestre diz qual atributo usar.</li><li>Escolha o atributo na sua ficha e toque em <b>Rolar dados</b>. O resultado aparece na TV.</li><li>Ouça o que acontece e decida o próximo passo.</li></ol><p>Conversem, dividam tarefas, guardem as pistas… e desconfiem de todo mundo.</p>`,last:1},
  ];
}
function openTut(){ tutOpen=true; tutI=0; markTut(); drawTut(); }
function closeTut(){ tutOpen=false; markTut(); const t=$('#tut'); if(t) t.remove(); }
function drawTut(){ if(!tutOpen) return; const S=tutSlides(); tutI=clamp(tutI,0,S.length-1); const sl=S[tutI];
  let el=$('#tut'); if(!el){ el=document.createElement('div'); el.id='tut'; el.className='tut'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Regras do jogo'); document.body.appendChild(el);
    let x0=null; el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true}); el.addEventListener('touchend',e=>{ if(x0==null) return; const dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>60){ tutI+=dx<0?1:-1; drawTut(); } x0=null; }); }
  el.innerHTML=`<div class="tin"><div class="tpic">${sl.p}<button class="tx" id="tClose" aria-label="Fechar as regras">Fechar</button></div>
   <div class="ttx"><div class="lab">Regra ${tutI+1} de ${S.length}</div><h2>${sl.t}</h2>${sl.x}</div>
   <div class="tnav"><button id="tPrev" ${tutI===0?'disabled':''}>Voltar</button><div class="tdots">${S.map((_,i)=>`<i class="${i===tutI?'on':''}"></i>`).join('')}</div><button class="solid" id="tNext">${sl.last?'Começar':'Próxima'}</button></div></div>`;
  $('#tClose').onclick=closeTut; $('#tPrev').onclick=()=>{tutI--;drawTut();}; $('#tNext').onclick=()=>{ if(sl.last) closeTut(); else {tutI++;drawTut();} };
  $('#tNext').focus(); }
document.addEventListener('keydown',e=>{ if(!tutOpen) return; if(e.key==='ArrowRight'){tutI++;drawTut();} else if(e.key==='ArrowLeft'){tutI--;drawTut();} else if(e.key==='Escape') closeTut(); });

/* ---------- ROTEIRO DO MESTRE (slides passo a passo) ---------- */
const R=()=>window.ROTEIRO||[];
let rotOpen=false, rotMin=false, rotI=0, rotDone={};
try{ rotI=+localStorage.getItem('rpg:rotI')||0; rotDone=JSON.parse(localStorage.getItem('rpg:rotDone'))||{}; }catch(e){}
function rotSave(){ try{ localStorage.setItem('rpg:rotI',String(rotI)); localStorage.setItem('rpg:rotDone',JSON.stringify(rotDone)); }catch(e){} }
function openRot(){ if(route!=='mestre') return; rotOpen=true; rotMin=false; drawRot(); }
function closeRot(){ rotOpen=false; const e=$('#rot'); if(e) e.remove(); }
function rotGo(i){ rotI=clamp(i,0,R().length-1); rotSave(); rotMin=false; drawRot(true); }
function rotJump(id){ const i=R().findIndex(x=>x.id===id); if(i>=0) rotGo(i); }
const BN=id=>BEST.find(b=>b.id===id)?.n||id;
function actLabel(a){ const p=[]; if(a.cena) p.push('Mostrar a cena “'+ART.SCENES[a.cena].nome+'” em todas as telas');
  if(a.apagao===true) p.push('Ligar o apagão (todas as telas escurecem)'); if(a.apagao===false) p.push('Desligar o apagão');
  if(a.relogio!=null) p.push('Relógio na casa '+a.relogio+' ('+HORAS[a.relogio]+')'); if(a.relogioMais) p.push('Avançar o Relógio +'+a.relogioMais);
  if(a.clearCast) p.push('Tirar todos os inimigos de cena'); if(a.cast) p.push('Pôr em cena: '+a.cast.map(BN).join(', '));
  if(a.pista) p.push('Mostrar a pista '+a.pista+' aos jogadores'); if(a.tutorial) p.push('Abrir as regras em todas as telas');
  if(a.san) p.push('Sanidade '+a.san+' em todos os vivos'); if(a.boss===true) p.push('Isadora entra: barra de Vida para todos'); if(a.boss===false) p.push('Tirar Isadora de cena');
  if(a.bossMax) p.push('Vida de Isadora: '+a.bossMax); return p.join(' · '); }
function runAct(a){ const patch={}; const log=[];
  if(a.cena){ patch.cena=a.cena; log.push('Cena: '+ART.SCENES[a.cena].nome); }
  if(a.apagao!=null){ patch.apagao=a.apagao; log.push(a.apagao?'Apagão!':'Luzes de volta'); }
  if(a.relogio!=null){ patch.relogio=a.relogio; log.push('Relógio: '+a.relogio+'/6'); }
  if(a.relogioMais){ patch.relogio=clamp(mesa.relogio+a.relogioMais,0,6); log.push('Relógio: '+patch.relogio+'/6'); }
  let cast=[...(mesa.cast||[])]; if(a.clearCast) cast=[]; if(a.cast) a.cast.forEach(id=>{ const b=BEST.find(x=>x.id===id); cast.push({id,hp:b?.hp||0,max:b?.hp||0}); });
  if(a.clearCast||a.cast){ patch.cast=cast; if(a.cast) log.push(a.cast.map(BN).join(', ')+' em cena'); }
  if(a.pista){ patch.pistas={...mesa.pistas,[a.pista]:true}; log.push('Pista '+a.pista+' encontrada'); }
  if(a.tutorial){ patch.tutorial=Date.now(); log.push('Regras abertas na tela de todos'); }
  if(a.boss!=null){ patch.boss={ativo:a.boss}; log.push(a.boss?'Isadora surge!':'Isadora saiu de cena'); }
  if(a.bossMax){ patch.boss={...(patch.boss||{}),max:a.bossMax,hp:a.bossMax}; }
  if(Object.keys(patch).length) setMesa(patch,log.join(' · '));
  if(a.san) PLAYERS.forEach(p=>{ const f=F(p.k); if(f.estado!=='morto'&&f.estado!=='eco') hit(p.k,0,a.san); });
  if(AMB.on) AMB.play(curSom()); }
function drawRot(jump){ if(!rotOpen) return; const S=R(); if(!S.length) return; rotI=clamp(rotI,0,S.length-1); const st=S[rotI];
  let el=$('#rot'); if(!el){ el=document.createElement('div'); el.id='rot'; el.setAttribute('role','dialog'); el.setAttribute('aria-label','Roteiro do Mestre'); document.body.appendChild(el); }
  el.className='rot'+(rotMin?' min':'');
  if(rotMin){ el.innerHTML=`<button id="rotMax" class="rotbar">Roteiro · passo ${rotI+1}/${S.length}: ${esc(st.t)} <span>Abrir ▴</span></button>`; $('#rotMax').onclick=()=>{rotMin=false;drawRot();}; return; }
  const scroll=$('#rotBody')?.scrollTop||0;
  // cartões de ação
  const acts=[]; if(st.cena) acts.push({a:{cena:st.cena},k:'cena'});
  (st.acoes||[]).forEach((x,i)=>acts.push({a:x.a,l:x.l,k:'a'+i})); (st.acoes2||[]).forEach((x,i)=>acts.push({a:x.a,l:x.l,k:'b'+i}));
  (st.pistas||[]).forEach(([id])=>acts.push({a:{pista:id},l:'Marcar pista '+id,k:'p'+id}));
  const card=(o)=>{ const key=st.id+':'+o.k; const done=rotDone[key]; const cur=o.a.cena&&mesa.cena===o.a.cena;
    return `<div class="act ${done||cur?'done':''}"><div><b>${esc(o.l||'Trocar a cena')}</b><small>${esc(actLabel(o.a))}</small></div><button class="sm ${done||cur?'':'solid'}" data-act="${esc(o.k)}">${done||cur?'Feito ✓':'Executar'}</button></div>`; };
  const party=PLAYERS.map(p=>{ const f=F(p.k), hm=hpMax(f), sm=sanMax(f); return `<div class="rp ${f.estado}"><div class="rpn"><b>${esc(f.nome||p.n)}</b><small>${esc(p.n)} · ${estadoTxt[f.estado]}</small></div>
    <div class="rpv"><span>Vida ${f.hp}/${hm}</span><span class="rpb">${[-1,-2,-3].map(v=>`<button class="sm d" data-rh="${p.k}" data-v="${v}">${v}</button>`).join('')}<button class="sm" data-rh="${p.k}" data-v="1">+1</button></span></div>
    <div class="rpv"><span>SAN ${f.san}/${sm}</span><span class="rpb">${[-1,-3].map(v=>`<button class="sm d" data-rs="${p.k}" data-v="${v}">${v}</button>`).join('')}<button class="sm" data-rs="${p.k}" data-v="1">+1</button></span></div></div>`; }).join('');
  const castH=(mesa.cast||[]).map((c,i)=>`<div class="rp"><div class="rpn"><b>${esc(BN(c.id))}</b><small>${c.max?`Vida ${c.hp}/${c.max}`:'em cena'}</small></div>${c.max?`<span class="rpb">${[-1,-2,-3].map(v=>`<button class="sm d" data-rc="${i}" data-v="${v}">${v}</button>`).join('')}</span>`:''}</div>`).join('');
  const bossH=mesa.boss.ativo?`<div class="rp"><div class="rpn"><b>Isadora</b><small>Vida ${mesa.boss.hp}/${mesa.boss.max} · ${mesa.boss.hp>=14?'Fase 1':mesa.boss.hp>=7?'Fase 2':'Fase 3'}</small></div><span class="rpb">${[-1,-2,-3,-6].map(v=>`<button class="sm d" data-rb="${v}">${v}</button>`).join('')}</span></div>`:'';
  const nx=S[rotI+1];
  el.innerHTML=`<div class="rin">
   <div class="rhead"><div><div class="lab">${esc(st.ato)} · passo ${rotI+1} de ${S.length}</div><h2>${esc(st.t)}</h2></div>
    <div class="row"><select id="rotIdx" aria-label="Ir para o passo">${S.map((x,i)=>`<option value="${i}" ${i===rotI?'selected':''}>${i+1}. ${esc(x.ato)} — ${esc(x.t)}</option>`).join('')}</select><button class="sm" id="rotMinB">Minimizar</button><button class="sm" id="rotX">Fechar</button></div></div>
   <div class="rgrid"><div class="rmain" id="rotBody">
    ${acts.length?`<section class="ractsTop"><div class="rtag">Mudanças deste passo</div>${acts.map(card).join('')}</section>`:''}
    ${st.ler?`<section class="rler"><div class="rtag">Leia em voz alta</div>${st.ler.map(t=>`<p>${t}</p>`).join('')}</section>`:''}
    ${st.dados==='nenhum'?`<p class="rnodice">Ninguém rola dados neste passo.</p>`:typeof st.dados==='string'?`<p class="rnodice">${st.dados}</p>`:st.dados?`<section class="rdice"><div class="rdh">Dados neste passo</div><p class="rdn">Cada jogador rola no celular, no quadro Rolar dados. O resultado aparece no card dele na TV.</p>${st.dados.map(d=>`<div class="rdr"><div><span>Quem rola</span><b>${d.quem}</b></div><div><span>O que rolar</span><b>${d.rola}</b></div><div><span>Quando</span><b>${d.quando}</b></div></div>`).join('')}</section>`:''}
    ${st.falas?`<section><div class="rtag">Falas por profissão</div>${st.falas.map(([a,b])=>`<div class="rrow"><b>${a}</b><span><i>${b}</i></span></div>`).join('')}</section>`:''}
    ${st.fazer?`<section><div class="rtag">O que fazer</div><ol>${st.fazer.map(t=>`<li>${t}</li>`).join('')}</ol></section>`:''}
    ${st.rol?`<section class="rrol"><div class="rtag">Rolagem: ${st.rol.quem} · ${st.rol.attr}</div>${st.rol.res.map(([a,b])=>`<div class="rrow"><b class="${/6/.test(a)&&/−|-/.test(a)?'red':''}">${a}</b><span>${b}</span></div>`).join('')}</section>`:''}
    ${st.opcoes?`<section><div class="rtag">Opções dos jogadores</div>${st.opcoes.map(([a,b])=>`<div class="rrow"><b>${a}</b><span>${b}</span></div>`).join('')}</section>`:''}
    ${st.pistas?`<section><div class="rtag">Pistas deste lugar</div>${st.pistas.map(([id,como,txt])=>`<div class="rrow"><b>${id}</b><span><small>${como}</small><br>${txt}</span></div>`).join('')}</section>`:''}
    ${st.dica?`<section class="rdica"><div class="rtag">Dica</div><p>${st.dica}</p></section>`:''}
    ${st.ir?`<section><div class="rtag">Escolha para onde ir</div><div class="row">${st.ir.map(([l,id])=>`<button class="solid" data-jump="${esc(id)}">${esc(l)} ▸</button>`).join('')}</div></section>`:''}
   </div>
   <aside class="rside">
    ${acts.length?`<div class="rtag">Mudanças deste passo</div>${acts.map(card).join('')}`:`<div class="rtag">Mudanças deste passo</div><p class="lab">Nada para executar aqui.</p>`}
    <div class="rtag" style="margin-top:14px">Mesa agora</div><p class="lab" style="margin:0 0 6px">${esc(ART.SCENES[mesa.cena]?.nome||'')} · Relógio ${mesa.relogio}/6 · ${HORAS[mesa.relogio]}${mesa.apagao?' · apagão':''}</p>
    ${bossH}${castH}
    <div class="rtag" style="margin-top:14px">Investigadores</div>${party}
   </aside></div>
   <div class="rfoot"><button id="rotPrev" ${rotI===0?'disabled':''}>◂ Anterior</button><span class="lab">${nx?'Próximo: '+esc(nx.t):'Fim do roteiro'}</span><button class="solid" id="rotNext" ${nx?'':'disabled'}>Próximo ▸</button></div>
  </div>`;
  const body=$('#rotBody'); if(body) body.scrollTop=jump?0:scroll;
  $('#rotX').onclick=closeRot; $('#rotMinB').onclick=()=>{rotMin=true;drawRot();};
  $('#rotPrev').onclick=()=>rotGo(rotI-1); $('#rotNext').onclick=()=>rotGo(rotI+1);
  $('#rotIdx').onchange=e=>rotGo(+e.target.value);
  $$('[data-jump]',el).forEach(b=>b.onclick=()=>rotJump(b.dataset.jump));
  $$('[data-act]',el).forEach(b=>b.onclick=()=>{ const o=acts.find(x=>x.k===b.dataset.act); if(!o) return; runAct(o.a); rotDone[st.id+':'+o.k]=1; rotSave(); drawRot(); });
  $$('[data-rh]',el).forEach(b=>b.onclick=()=>{ hit(b.dataset.rh,+b.dataset.v,0); drawRot(); });
  $$('[data-rs]',el).forEach(b=>b.onclick=()=>{ hit(b.dataset.rs,0,+b.dataset.v); drawRot(); });
  $$('[data-rc]',el).forEach(b=>b.onclick=()=>{ const i=+b.dataset.rc; const c=[...mesa.cast]; c[i]={...c[i],hp:clamp(c[i].hp+ +b.dataset.v,0,c[i].max)}; setMesa({cast:c},`${BN(c[i].id)}: ${c[i].hp}/${c[i].max}${c[i].hp===0?' · caiu':''}`); drawRot(); });
  $$('[data-rb]',el).forEach(b=>b.onclick=()=>{ const hp=clamp(mesa.boss.hp+ +b.dataset.rb,0,mesa.boss.max); setMesa({boss:{hp}},`Isadora ${b.dataset.rb} → ${hp}`); drawRot(); });
}
document.addEventListener('keydown',e=>{ if(!rotOpen||rotMin||tutOpen) return; if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')) return;
  if(e.key==='ArrowRight') rotGo(rotI+1); else if(e.key==='ArrowLeft') rotGo(rotI-1); else if(e.key==='Escape'){ rotMin=true; drawRot(); } });
window.addEventListener('hashchange',()=>{ if(route!=='mestre') closeRot(); });

/* ---------- MESTRE ---------- */
let priv={sab:{},descoberta:false,notas:''}, PRIV=null;
function mlog(t){ const h=new Date(); const s=`${String(h.getHours()).padStart(2,'0')}:${String(h.getMinutes()).padStart(2,'0')} ${t}`; return [s,...(mesa.log||[])].slice(0,30); }
function setMesa(patch,logTxt){ if(logTxt) patch.log=mlog(logTxt); save(MESA,patch,MESA0); mesa=merge(mesa,patch); drawMestre(); }
function hit(k,dh,ds){ const f=F(k), hm=hpMax(f), sm=sanMax(f); const patch={};
  if(dh){ const hp=clamp(f.hp+dh,-10,hm); patch.hp=hp; if(hp<=-5) patch.estado='morto'; else if(hp<=0 && f.estado!=='morto') patch.estado='caido'; else if(hp>0&&f.estado==='caido') {patch.estado='vivo';patch.morte=0;} }
  if(ds){ patch.san=clamp(f.san+ds,0,sm); }
  save(FP(k),patch,FICHA0());
  const nm=f.nome||plOf(k).n; setMesa({},`${nm}: ${dh?(dh>0?'+':'')+dh+' Vida':''}${ds?(dh?', ':'')+(ds>0?'+':'')+ds+' SAN':''}${patch.estado&&patch.estado!==f.estado?' · '+estadoTxt[patch.estado]:''}`); }
function drawMestre(first){ const el=$('#mst'); if(!el) return;
  if(!isOwner && !first && el.dataset.warned) {}
  const scroll=window.scrollY;
  const party=PLAYERS.map(p=>{ const f=F(p.k), hm=hpMax(f), sm=sanMax(f); const rl=esc(rolTxt(f.rol));
    return `<div class="pc ${f.estado}"><div><img src="${fotoOf(f,p.k)}" class="${f.foto==='up'?'up':''}" alt=""><div class="lab" style="text-align:center">${esc(p.n)}</div></div>
     <div><div class="row" style="justify-content:space-between"><b style="font-family:Limelight;font-size:18px">${esc(f.nome||'Sem nome')}</b><span class="tag">${estadoTxt[f.estado]}</span></div><div class="lab">${esc(PROFS[f.prof]?.n||'—')}${p.k==='bianca'?' · <span style="color:var(--red)">sabotadora</span>':''}</div>
      <div class="row" style="justify-content:space-between;margin-top:4px"><span>Vida <b>${f.hp}</b>/${hm}</span><span>SAN <b>${f.san}</b>/${sm}</span></div>
      <div class="bar"><i style="width:${clamp(f.hp/hm*100,0,100)}%"></i></div>
      <div class="row" style="margin-top:6px;gap:4px">${[-1,-2,-3,-4].map(v=>`<button class="d" data-h="${p.k}" data-v="${v}">${v}</button>`).join('')}<button data-h="${p.k}" data-v="1">+1</button><button data-h="${p.k}" data-v="3">+3</button></div>
      <div class="row" style="margin-top:4px;gap:4px"><span class="lab">SAN</span>${[-1,-2,-3].map(v=>`<button class="d" data-s="${p.k}" data-v="${v}">${v}</button>`).join('')}<button data-s="${p.k}" data-v="2">+2</button></div>
      <div class="row" style="margin-top:4px;gap:4px"><span class="lab">Morte ${'✕'.repeat(f.morte)}${'·'.repeat(3-f.morte)}</span><button data-mt="${p.k}" data-v="1">+✕</button><button data-mt="${p.k}" data-v="-1">−✕</button><button data-st="${p.k}" data-v="${f.estado==='morto'?'eco':'morto'}">${f.estado==='morto'?'Virar Eco':'Matar'}</button><button data-st="${p.k}" data-v="vivo">Reviver</button></div>
      <div class="lab" style="margin-top:4px">Destino: ${f.destino?'disponível':'gasto'} · Poções: ${f.poc.rubro||0}R ${f.poc.ambar||0}T ${f.poc.oleo||0}O ${f.poc.lagrima||0}L</div>
      <div class="lab">Última rolagem: ${rl}</div><a href="#${p.k}" class="lab">Abrir ficha</a></div></div>`; }).join('');
  const cast=(mesa.cast||[]).map((c,i)=>{const b=BEST.find(x=>x.id===c.id);return `<div class="row" style="border-bottom:1px dashed var(--line);padding:4px 0"><img src="${npcImg(c.id)}" alt="" style="width:44px;aspect-ratio:4/5"><b style="flex:1">${esc(b?.n||c.id)}${c.max?` · ${c.hp}/${c.max}`:''}</b>${c.max?`<button class="sm red" data-ch="${i}" data-v="-1">−1</button><button class="sm red" data-ch="${i}" data-v="-2">−2</button><button class="sm red" data-ch="${i}" data-v="-3">−3</button><button class="sm" data-ch="${i}" data-v="1">+1</button>`:''}<button class="sm" data-cx="${i}">Tirar</button></div>`}).join('')||'<p class="lab">Ninguém em cena.</p>';
  const bh=mesa.boss.hp, fase=bh>=14?'Fase 1 · A Noiva':bh>=7?'Fase 2 · As Chamas':'Fase 3 · A Desesperada';
  el.innerHTML=`
  <div class="panel">
   <div class="box wide rotcall"><div><h3 style="margin:0 0 4px">Roteiro do Mestre</h3><p class="lab" style="margin:0">Passo ${rotI+1} de ${R().length}: ${esc(R()[rotI]?.t||'')}. Tudo o que ler e fazer, passo a passo.</p></div><button class="solid" id="rotOpen2">Abrir o roteiro ▸</button></div>
   <div class="box wide"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h3 style="margin:0">Cena</h3><div class="row"><button id="tutAll" class="sm">Mostrar regras em todas as telas</button><button id="apg" aria-pressed="${mesa.apagao}" class="${mesa.apagao?'red':''}">${mesa.apagao?'Desligar apagão':'Apagão'}</button></div></div>
    <div class="scgrid">${Object.entries(ART.SCENES).map(([id,s])=>`<button data-sc="${id}" aria-pressed="${mesa.cena===id}"><img src="${sceneImg(id)}" alt=""><span>${esc(s.nome)}</span></button>`).join('')}</div></div>
   <div class="box"><h3>Relógio da Mansão · ${HORAS[mesa.relogio]}</h3><div class="clock">${[0,1,2,3,4,5,6].map(i=>`<button data-rl="${i}" aria-pressed="${mesa.relogio>=i&&i>0}">${i}<br>${HORAS[i]}</button>`).join('')}</div><p class="lab">Ao avançar, leia o interlúdio da casa nova no Livro de Narração.</p></div>
   <div class="box"><h3>Isadora · Boss</h3><div class="row"><button id="bon" aria-pressed="${mesa.boss.ativo}" class="${mesa.boss.ativo?'red':''}">${mesa.boss.ativo?'Boss em cena':'Chamar o Boss'}</button><button class="sm" id="bmax">Vida máx. ${mesa.boss.max} (trocar)</button></div>
    <div style="margin:10px 0"><div class="row" style="justify-content:space-between"><b>${fase}</b><span class="num" style="font-size:26px">${bh}/${mesa.boss.max}</span></div><div class="bar boss"><i style="width:${clamp(bh/mesa.boss.max*100,0,100)}%"></i></div></div>
    <div class="row">${[-1,-2,-3,-4,-6].map(v=>`<button class="sm red" data-bh="${v}">${v}</button>`).join('')}<button class="sm" data-bh="1">+1</button><button class="sm" data-bh="99">Restaurar</button></div>
    <div class="row" style="margin-top:10px"><span class="lab">Passos de Lúcia rumo ao fogo</span>${[0,1,2,3].map(i=>`<button class="sm ${i===3?'red':''}" data-lu="${i}" aria-pressed="${mesa.lucia===i}">${i}</button>`).join('')}</div></div>
   <div class="box wide"><h3>Investigadores</h3><div class="row" style="margin-bottom:10px"><span class="lab">Em todos:</span><button class="sm red" id="allS1">−1 SAN</button><button class="sm red" id="allS2">−2 SAN</button><button class="sm red" id="allH2">−2 Vida</button><button class="sm" id="allFull">Restaurar todos</button></div><div class="party">${party}</div></div>
   <div class="box"><h3>Em cena</h3>${cast}<div class="row" style="margin-top:10px"><select id="addSel" style="flex:1">${BEST.map(b=>`<option value="${b.id}">${b.n}${b.hp?` (Vida ${b.hp})`:''}</option>`).join('')}</select><button id="addB">Pôr em cena</button></div></div>
   <div class="box"><h3>Pistas encontradas</h3>${PISTAS.map(([id,n])=>`<label class="chk"><input type="checkbox" data-pi="${id}" ${mesa.pistas?.[id]?'checked':''}> <span><b>${id}</b> ${esc(n)}${id==='P3'?' <span class="lab">(plantada)</span>':''}</span></label>`).join('')}<p class="lab">As marcadas aparecem para os jogadores.</p></div>
   <div class="box"><h3>Carta secreta de Bianca</h3><p class="lab" style="margin-top:0">Só você vê isto.</p>${SAB.map(([id,n])=>`<label class="chk"><input type="checkbox" data-sb="${id}" ${priv.sab?.[id]?'checked':''}> <span>${n}${priv.sab?.[id]?' — usada':''}</span></label>`).join('')}<p class="lab">Pode usar 3 das 4. Usadas: ${SAB.filter(([id])=>priv.sab?.[id]).length}/3</p><label class="chk"><input type="checkbox" id="sbd" ${priv.descoberta?'checked':''}> <span>Bianca foi descoberta</span></label><label class="f" style="margin-top:8px"><span class="lab">Anotações secretas</span><textarea id="sbn">${esc(priv.notas||'')}</textarea></label></div>
   <div class="box"><h3>Registro da noite</h3><div class="log">${(mesa.log||[]).map(l=>`<div>${esc(l)}</div>`).join('')||'<span class="lab">Vazio.</span>'}</div><button class="sm" id="newGame" style="margin-top:10px">Nova partida (zerar mesa e vidas)</button></div>
  </div>`;
  window.scrollTo(0,scroll);
  bindMestre();
}
function bindMestre(){
  const ro=$('#rotOpen2'); if(ro) ro.onclick=()=>openRot();
  $$('[data-sc]').forEach(b=>b.onclick=()=>setMesa({cena:b.dataset.sc},'Cena: '+ART.SCENES[b.dataset.sc].nome));
  $('#tutAll').onclick=()=>setMesa({tutorial:Date.now()},'Regras abertas na tela de todos');
  $('#apg').onclick=()=>setMesa({apagao:!mesa.apagao},mesa.apagao?'Luzes de volta':'Apagão!');
  $$('[data-rl]').forEach(b=>b.onclick=()=>{const i=+b.dataset.rl; setMesa({relogio:i},`Relógio: ${i}/6 (${HORAS[i]})`);});
  $('#bon').onclick=()=>setMesa({boss:{ativo:!mesa.boss.ativo}},mesa.boss.ativo?'Boss saiu de cena':'Isadora surge!');
  $('#bmax').onclick=()=>{ const m=mesa.boss.max===20?25:20; setMesa({boss:{max:m,hp:m}},'Vida de Isadora: '+m); };
  $$('[data-bh]').forEach(b=>b.onclick=()=>{ const v=+b.dataset.bh; const hp=v===99?mesa.boss.max:clamp(mesa.boss.hp+v,0,mesa.boss.max); setMesa({boss:{hp}},`Isadora ${v===99?'restaurada':(v>0?'+':'')+v} → ${hp}`); });
  $$('[data-lu]').forEach(b=>b.onclick=()=>setMesa({lucia:+b.dataset.lu},'Lúcia: '+b.dataset.lu+' passo(s)'));
  $$('[data-h]').forEach(b=>b.onclick=()=>hit(b.dataset.h,+b.dataset.v,0));
  $$('[data-s]').forEach(b=>b.onclick=()=>hit(b.dataset.s,0,+b.dataset.v));
  $$('[data-mt]').forEach(b=>b.onclick=()=>{ const k=b.dataset.mt, f=F(k); const m=clamp(f.morte+ +b.dataset.v,0,3); save(FP(k),{morte:m,estado:m>=3?'morto':f.estado},FICHA0()); setMesa({},`${f.nome||plOf(k).n}: ${m} sinal(is) de morte`); });
  $$('[data-st]').forEach(b=>b.onclick=()=>{ const k=b.dataset.st, f=F(k), v=b.dataset.v; const patch={estado:v}; if(v==='vivo'){patch.morte=0; if(f.hp<1) patch.hp=1;} save(FP(k),patch,FICHA0()); setMesa({},`${f.nome||plOf(k).n}: ${estadoTxt[v]}`); });
  const all=(dh,ds)=>PLAYERS.forEach(p=>{ if(F(p.k).estado!=='morto'&&F(p.k).estado!=='eco') hit(p.k,dh,ds); });
  $('#allS1').onclick=()=>all(0,-1); $('#allS2').onclick=()=>all(0,-2); $('#allH2').onclick=()=>all(-2,0);
  $('#allFull').onclick=()=>{ PLAYERS.forEach(p=>{const f=F(p.k); save(FP(p.k),{hp:hpMax(f),san:sanMax(f),morte:0,estado:'vivo'},FICHA0());}); setMesa({},'Todos restaurados'); };
  $$('[data-ch]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.ch; const c=[...mesa.cast]; c[i]={...c[i],hp:clamp(c[i].hp+ +b.dataset.v,0,c[i].max)}; const nm=BEST.find(x=>x.id===c[i].id)?.n; setMesa({cast:c},`${nm}: ${c[i].hp}/${c[i].max}${c[i].hp===0?' · caiu':''}`); });
  $$('[data-cx]').forEach(b=>b.onclick=()=>{ const c=[...mesa.cast]; c.splice(+b.dataset.cx,1); setMesa({cast:c}); });
  $('#addB').onclick=()=>{ const b=BEST.find(x=>x.id===$('#addSel').value); setMesa({cast:[...(mesa.cast||[]),{id:b.id,hp:b.hp,max:b.hp}]},b.n+' entra em cena'); };
  $$('[data-pi]').forEach(c=>c.onchange=()=>setMesa({pistas:{...mesa.pistas,[c.dataset.pi]:c.checked}},c.checked?'Pista '+c.dataset.pi+' encontrada':''));
  const sp=(patch)=>{ priv=merge(priv,patch); if(PRIV) save(PRIV,patch,{sab:{},descoberta:false,notas:''}); else LS.set('priv',priv); drawMestre(); };
  $$('[data-sb]').forEach(c=>c.onchange=()=>sp({sab:{[c.dataset.sb]:c.checked}}));
  $('#sbd').onchange=e=>sp({descoberta:e.target.checked});
  let nt; $('#sbn').oninput=e=>{ clearTimeout(nt); const v=e.target.value; nt=setTimeout(()=>{ priv.notas=v; if(PRIV) save(PRIV,{notas:v},{}); else LS.set('priv',priv); },700); };
  let armed=false; $('#newGame').onclick=e=>{ if(!armed){armed=true;e.target.textContent='Toque de novo para confirmar';setTimeout(()=>{armed=false;if(e.target.isConnected)e.target.textContent='Nova partida (zerar mesa e vidas)';},4000);return;}
    save(MESA,{...MESA0,log:['Nova partida']},MESA0); mesa=merge(MESA0,{log:['Nova partida']}); PLAYERS.forEach(p=>{const f=F(p.k); save(FP(p.k),{hp:hpMax(f),san:sanMax(f),morte:0,estado:'vivo',destino:1,rol:null},FICHA0());}); sp({sab:{mao:false,pista:false,porta:false,sussurro:false},descoberta:false}); };
}

/* ---------- TELA DA MESA ---------- */
const TVSEEN={};
function tvRoll(k,f){ const r=f.rol; if(!r||!r.t) return ''; const now=Date.now(); let s=TVSEEN[k]; let pop='';
  if(!s||s.t!==r.t){ s=TVSEEN[k]={t:r.t,at:now}; pop=' pop'; }
  const age=now-s.at, cls=(age<15000?' hot':'')+(age>120000?' old':'')+pop;
  if(r.msg) return `<div class="rb${cls}"><div class="mg">${esc(r.msg)}</div></div>`;
  if(r.keep.length===1) return `<div class="rb${cls}"><span class="dd">${r.d[0]}</span><div class="ot"><b>${esc(r.label||'1 dado')}</b></div></div>`;
  const o=rolOut(r);
  return `<div class="rb${cls}${o.c==='bad'?' bad':''}">${r.d.map((v,i)=>`<span class="dd${r.keep.indexOf(i)<0?' x':''}">${v}</span>`).join('')}<span class="tot">${r.total}</span><div class="ot"><b>${o.t}</b><i>${o.p?o.p+' · ':''}${esc(r.label||'')}${r.mod?` (${r.mod>0?'+':''}${r.mod})`:''}</i></div></div>`; }
let tvT=0;
function drawTV(){ const el=$('#tv'); if(!el) return; clearTimeout(tvT); tvT=setTimeout(()=>{ if(route==='tela') drawTV(); },15500); const sc=ART.SCENES[mesa.cena]||ART.SCENES.fachada;
  const bs=mesa.boss.ativo?(mesa.boss.hp>=14?'isadora1':mesa.boss.hp>=7?'isadora2':'isadora3'):null;
  const spot=bs||(mesa.cast?.[0]?.id);
  el.className='tv'+(mesa.apagao?' dark':'');
  const spn=spot&&!bs?((BEST.find(x=>x.id===spot)||{}).n||''):'';
  el.innerHTML=`<img class="bg" src="${sceneImg(mesa.cena)}" alt=""><div class="shade"></div><div class="ttl">${esc(sc.nome)}</div>
   <div class="tside"><div class="tclk">Relógio ${mesa.relogio}/6 · ${HORAS[mesa.relogio]}</div><div class="tbtns"><a href="#mestre">◂ Painel</a><button id="tvf">Tela cheia</button><button id="tvs">${AMB.on?'Som ligado':'Ligar som'}</button></div></div>
   ${bs?`<div class="bossb"><div class="bn">Isadora, a Noiva em Chamas</div><div class="bar boss" style="height:2vw"><i style="width:${clamp(mesa.boss.hp/mesa.boss.max*100,0,100)}%"></i></div></div>`:''}
   ${spot?`<div class="spot"><img src="${npcImg(spot)}" alt="">${spn?`<div class="sn">${esc(spn)}</div>`:''}</div>`:''}
   <div class="strip">${PLAYERS.map(p=>{const f=F(p.k), hm=hpMax(f);return `<div class="m" style="${f.estado==='morto'||f.estado==='eco'?'filter:grayscale(1) brightness(.6)':''}">${tvRoll(p.k,f)}<img src="${fotoOf(f,p.k)}" class="${f.foto==='up'?'up':''}" alt=""><div class="i"><div class="nm">${esc(f.nome||p.n)}</div><div class="hp">Vida ${f.hp}/${hm}</div><div class="bar"><i style="width:${clamp(f.hp/hm*100,0,100)}%"></i></div>${f.estado!=='vivo'?`<div class="st">${estadoTxt[f.estado]}</div>`:''}</div></div>`}).join('')}</div>`;
  $('#tvf').onclick=()=>{ const d=document.documentElement, on=document.fullscreenElement||document.webkitFullscreenElement;
    if(on){ (document.exitFullscreen||document.webkitExitFullscreen||function(){}).call(document); } else { const r=d.requestFullscreen||d.webkitRequestFullscreen; if(r) r.call(d); } };
  $('#tvs').onclick=()=>{ if(AMB.on) AMB.stop(); else AMB.start(curSom()); drawTV(); };
}

/* ====== INÍCIO ====== */
/* Servidor próprio (Render): mesma interface que o banco do Claude, em tempo real por SSE. */
function makeSrvDb(s){
  const subs={}, cache={}; let ready=false;
  const snap=m=>({exists:!!m.exists,data:()=>m.data,metadata:{fromCache:false,hasPendingWrites:false}});
  const es=new EventSource('/api/events?u='+encodeURIComponent(s.u)+'&h='+encodeURIComponent(s.h));
  es.onopen=()=>note('');
  es.onerror=()=>note('Reconectando à mesa…');
  es.onmessage=e=>{ let m; try{m=JSON.parse(e.data)}catch(x){return} if(!m||typeof m.path!=='string') return; cache[m.path]=m; (subs[m.path]||[]).forEach(f=>f(snap(m))); };
  es.addEventListener('ready',()=>{ ready=true; for(const p in subs) if(!cache[p]){ cache[p]={path:p,exists:false,data:null}; subs[p].forEach(f=>f(snap(cache[p]))); } });
  async function post(path,op,data){ let r; try{ r=await fetch('/api/doc',{method:'POST',headers:{'Content-Type':'application/json','x-u':s.u,'x-h':s.h},body:JSON.stringify({path,op,data})}); }catch(x){ throw {code:'unavailable'}; }
    if(!r.ok) throw {code:(r.status===403||r.status===404||r.status===400)?'invalid_argument':'unavailable'};
    cache[path]={path,exists:true,data:op==='set'?data:merge(cache[path]?.data||{},data)}; }
  return {doc(path){ return {
    onSnapshot(next){ (subs[path]||(subs[path]=[])).push(next); if(cache[path]) next(snap(cache[path])); else if(ready){ cache[path]={path,exists:false,data:null}; next(snap(cache[path])); } return ()=>{}; },
    get:async()=>snap(cache[path]||{exists:false,data:null}),
    set:d=>post(path,'set',d), update:d=>post(path,'update',d) }; }};
}
async function boot(){
  const tm=new Promise(r=>setTimeout(()=>r(null),10000));
  for(let i=0;i<30&&!(window.claude&&window.claude.use);i++) await new Promise(r=>setTimeout(r,100));
  const host=window.claude&&window.claude.use;
  if(host){ try{ [db,user]=await Promise.all([Promise.race([window.claude.use('db'),tm]),Promise.race([window.claude.use('user'),tm])]); }catch(e){ db=null; } }
  if(!db && !host){ try{ const r=await fetch('api/ping',{cache:'no-store'}); srvMode=r.ok&&(await r.json()).ok===true; }catch(e){} }
  if(srvMode){ setInterval(()=>{ fetch('api/ping',{cache:'no-store'}).catch(()=>{}); },240000);
    if(sessao){ db=makeSrvDb(sessao); isOwner=souMestre(); uid=souMestre()?'mestre':null; canWrite=true; } else { go(); return; } }
  if(!db) local=true;
  if(user){ try{ isOwner=await user.isOwner(); uid=await user.id(); canWrite=await user.can('data.write'); }catch(e){} }
  if(local) isOwner=true;
  if(srvMode) isOwner=souMestre();
  watch(MESA,onMesa);
  PLAYERS.forEach(p=>watch(FP(p.k),(d)=>{ fichas[p.k]=d||null; if(route===p.k) drawPlayerLive(); else refresh(); }));
  if(uid&&db){ PRIV='data/users/'+uid+'/mestre'; watch(PRIV,d=>{ priv=merge({sab:{},descoberta:false,notas:''},d||{}); if(route==='mestre') drawMestre(); }); }
  else priv=merge(priv,LS.get('priv')||{});
  go();
  if(canWrite===false && route!=='tela') note('Você está só olhando. Para preencher a ficha, peça ao mestre para te convidar como Editor.');
}
go(); boot();
}
