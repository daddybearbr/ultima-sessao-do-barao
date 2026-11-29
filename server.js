// Servidor da mesa: entrega o app e sincroniza fichas, cena e painel entre os aparelhos.
// Sem dependências: roda com `node server.js` (Node 18+).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const DATA_FILE = process.env.DATA_FILE || path.join(ROOT, 'data.json');

// Mesmas contas do app.js: hash SHA-256 de "barao:<usuario>:<senha>".
const CONTAS = {
  bianca: '39814f311081c2dbd3d7d21320f19668bf1dc9271ba5fed2cf6ae30409c7b769',
  neto: 'f6e78581ea80ff8737e0bbd4befdaaba229452a9d7670cd8889a85c7a756be40',
  mariana: '06f0225384de504f5dda6b24ef64af6107babdf6fe9d0bc0da7b7cad1310afcc',
  sandra: 'f7125a8620ca24174a0c430992ea30f8422cd4cc6ce10f9d878c9de5015fed42',
  william: '06fa83a574dc293eaecdcce05ca4c8c9da0c09cddddce189aa2cb7db8a011e61',
  mestre: 'c8eb23ff99456512506b12a860c4ad10abb530ef47c06cef5b15ed0dda050e21'
};

/* ---------- dados ---------- */
let docs = {};
try { docs = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')) || {}; } catch (e) { docs = {}; }
let saveT = null;
function persist() {
  clearTimeout(saveT);
  saveT = setTimeout(() => { fs.writeFile(DATA_FILE, JSON.stringify(docs), () => {}); }, 400);
}
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
function merge(a, b) {
  const o = isObj(a) ? { ...a } : {};
  for (const k in b) o[k] = (isObj(b[k]) && isObj(a && a[k])) ? merge(a[k], b[k]) : b[k];
  return o;
}

/* ---------- quem pode o quê ---------- */
function auth(u, h) { return (u && CONTAS[u] && CONTAS[u] === h) ? u : null; }
const PATH_OK = /^[a-z0-9_-]+(\/[a-z0-9_-]+)+$/i;
function canRead(u, p) {
  if (!u || !PATH_OK.test(p)) return false;
  if (p.startsWith('data/')) return u === 'mestre';            // anotações secretas do mestre
  return true;                                                 // mesa e fichas: todos leem
}
function canWrite(u, p) {
  if (!u || !PATH_OK.test(p)) return false;
  if (u === 'mestre') return true;
  return p === 'fichas/' + u;                                  // jogador só escreve a própria ficha
}

/* ---------- tempo real (Server-Sent Events) ---------- */
const clients = new Set();
function send(res, path, data) {
  res.write(`data: ${JSON.stringify({ path, exists: data != null, data: data ?? null })}\n\n`);
}
function broadcast(p) {
  for (const c of clients) if (canRead(c.u, p)) send(c.res, p, docs[p]);
}
setInterval(() => { for (const c of clients) c.res.write(': ping\n\n'); }, 25000);

/* ---------- arquivos do app ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg', '.md': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };
const PUBLIC = /^\/(index\.html|app\.js|art\.js|art2\.js|audio\.js|roteiro\.js|(img|som)\/[A-Za-z0-9._-]+)$/;
/* TVs e navegadores antigos não entendem JS moderno (?. ??). O servidor entrega uma versão compatível. */
let esbuild = null; try { esbuild = require('esbuild'); } catch (e) { console.log('esbuild ausente: JS sem conversão'); }
const jsCache = {};
function legacyJs(file) {
  const st = fs.statSync(file); const c = jsCache[file];
  if (c && c.m === st.mtimeMs) return c.buf;
  let code = fs.readFileSync(file, 'utf8');
  if (esbuild) { try { code = esbuild.transformSync(code, { loader: 'js', target: 'chrome58', charset: 'utf8' }).code; } catch (e) { console.error('conversão falhou', file, e.message); } }
  const buf = Buffer.from(code, 'utf8'); jsCache[file] = { m: st.mtimeMs, buf }; return buf;
}
function serveFile(req, res, urlPath) {
  if (urlPath === '/') urlPath = '/index.html';
  if (!PUBLIC.test(urlPath)) { res.writeHead(404); return res.end('Não encontrado'); }
  const file = path.join(ROOT, urlPath);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Não encontrado'); }
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const cache = /^\/(img|som)\//.test(urlPath) ? 'public, max-age=86400' : 'no-cache';
    if (path.extname(file) === '.js') {
      let buf; try { buf = legacyJs(file); } catch (e) { res.writeHead(500); return res.end('erro'); }
      res.writeHead(200, { 'Content-Type': type, 'Content-Length': buf.length, 'Cache-Control': cache });
      return res.end(req.method === 'HEAD' ? undefined : buf);
    }
    const range = req.headers.range;
    if (range && /^bytes=\d*-\d*$/.test(range)) {               // áudio no celular pede pedaços
      let [s, e] = range.slice(6).split('-');
      let start = s === '' ? Math.max(0, st.size - Number(e)) : Number(s);
      let end = (s !== '' && e !== '') ? Math.min(Number(e), st.size - 1) : st.size - 1;
      if (start >= st.size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'Cache-Control': cache });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': cache });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

/* ---------- API ---------- */
function json(res, code, obj) { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); }
function readBody(req, cb) {
  let body = '', size = 0;
  req.on('data', c => { size += c.length; if (size > 400000) { req.destroy(); return; } body += c; });
  req.on('end', () => { try { cb(JSON.parse(body || '{}')); } catch (e) { cb(null); } });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;

  if (p === '/api/ping') return json(res, 200, { ok: true });

  if (p === '/api/events' && req.method === 'GET') {
    const u = auth(url.searchParams.get('u'), url.searchParams.get('h'));
    if (!u) return json(res, 401, { error: 'login' });
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'Connection': 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write('retry: 3000\n\n');
    const c = { u, res };
    clients.add(c);
    for (const k of Object.keys(docs)) if (canRead(u, k)) send(res, k, docs[k]);
    res.write(`event: ready\ndata: {}\n\n`);
    req.on('close', () => clients.delete(c));
    return;
  }

  if (p === '/api/doc' && req.method === 'POST') {
    const u = auth(req.headers['x-u'], req.headers['x-h']);
    if (!u) return json(res, 401, { error: 'login' });
    return readBody(req, b => {
      if (!b || typeof b.path !== 'string' || !['set', 'update'].includes(b.op) || !isObj(b.data)) return json(res, 400, { error: 'invalid_argument' });
      if (!canWrite(u, b.path)) return json(res, 403, { error: 'invalid_argument' });
      if (b.op === 'update' && !docs[b.path]) return json(res, 404, { error: 'invalid_argument' });
      docs[b.path] = b.op === 'set' ? b.data : merge(docs[b.path], b.data);
      persist();
      broadcast(b.path);
      json(res, 200, { ok: true });
    });
  }

  if (req.method === 'GET' || req.method === 'HEAD') return serveFile(req, res, decodeURIComponent(p));
  res.writeHead(405); res.end();
});

server.listen(PORT, () => console.log('Mesa do Solar de Monteluz no ar na porta ' + PORT));
