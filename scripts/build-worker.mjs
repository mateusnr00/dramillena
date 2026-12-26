// Gera worker/static.js com todos os arquivos de public/ embutidos, para o
// Worker da Cloudflare servir o site sem precisar de upload de arquivos.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'public');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.json': 'application/json',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2'
};
const TEXT = new Set(['.html', '.css', '.js', '.svg', '.txt', '.xml', '.json']);
const SKIP = new Set(['_headers', '_redirects', '_routes.json']);

const files = {};
(function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) { walk(full); continue; }
    if (SKIP.has(name)) continue;
    const ext = path.extname(name).toLowerCase();
    if (!TYPES[ext]) continue;
    const rel = '/' + path.relative(ROOT, full).split(path.sep).join('/');
    const buf = fs.readFileSync(full);
    files[rel] = TEXT.has(ext)
      ? { path: rel, type: TYPES[ext], text: buf.toString('utf8') }
      : { path: rel, type: TYPES[ext], b64: buf.toString('base64') };
  }
})(ROOT);

fs.writeFileSync(path.join(process.cwd(), 'worker', 'static.js'),
  '// Gerado por scripts/build-worker.mjs. Não edite.\nexport const FILES = ' + JSON.stringify(files) + ';\n');
console.log('worker/static.js:', Object.keys(files).length, 'arquivos');
