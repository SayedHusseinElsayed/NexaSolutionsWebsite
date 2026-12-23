// Local preview of dist/ (used by .claude/launch.json → «nexa-site»).
// Usage: node tools/serve.mjs [port]. Also runs functions/api/latest.js and cities.js
// so the trial cards and the customers map behave like on Cloudflare Pages. /api/chat is not served here.
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const port = Number(process.env.PORT) || Number(process.argv[2]) || 4321;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.md': 'text/markdown; charset=utf-8', '.xml': 'application/xml', '.txt': 'text/plain', '.mp4': 'video/mp4',
  '.woff2': 'font/woff2' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/latest' || url.pathname === '/api/cities') {
    const { onRequestGet } = await import(`../functions${url.pathname}.js`);
    const r = await onRequestGet({ request: new Request(url) });
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(await r.text()); return;
  }
  let p = normalize(join(root, decodeURIComponent(url.pathname)));
  if (!p.startsWith(normalize(root))) { res.writeHead(403); res.end(); return; }
  try {
    if ((await stat(p)).isDirectory()) p = join(p, 'index.html');
  } catch { if (!extname(p)) p += '.html'; }
  try {
    const body = await readFile(p);
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(await readFile(join(root, '404.html')).catch(() => 'Not found'));
  }
}).listen(port, () => console.log(`dist/ on http://localhost:${port}`));
