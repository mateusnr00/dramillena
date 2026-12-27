// Site inteiro num Worker da Cloudflare: os arquivos de public/ vão embutidos
// (worker/static.js, gerado por scripts/build-worker.mjs) e o resto passa
// pelas mesmas rotas da Vercel e das Pages (src/routes.js), com o D1 (DB) e
// o R2 (MEDIA) da Cloudflare.

import { handle } from '../src/routes.js';
import { FILES } from './static.js';

const SECURITY = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'SAMEORIGIN'
};

const bytes = new Map();
function body(file) {
  if (file.text !== undefined) return file.text;
  if (!bytes.has(file.path)) bytes.set(file.path, Uint8Array.from(atob(file.b64), c => c.charCodeAt(0)));
  return bytes.get(file.path);
}

function cacheFor(path) {
  if (path === '/admin.html') return 'no-store';
  if (path.startsWith('/img/')) return 'public, max-age=2592000';
  if (/^\/(css|js|assets)\//.test(path)) return 'public, max-age=31536000, immutable';
  return 'public, max-age=3600';
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'GET' || request.method === 'HEAD') {
      let path = decodeURIComponent(url.pathname);
      if (path !== '/' && path.endsWith('/')) path = path.slice(0, -1);
      // Como nas Pages: /admin serve admin.html.
      const file = (path !== '/' && FILES[path]) || FILES[path + '.html'];
      if (file) {
        const headers = { 'content-type': file.type, 'cache-control': cacheFor(file.path), ...SECURITY };
        if (file.path === '/admin.html') headers['x-robots-tag'] = 'noindex';
        return new Response(request.method === 'HEAD' ? null : body(file), { headers });
      }
    }
    try {
      return await handle(request, env);
    } catch (err) {
      console.error(err);
      return new Response('Erro interno', { status: 500 });
    }
  }
};
