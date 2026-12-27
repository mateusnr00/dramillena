// Ponto de entrada na Vercel. Monta o "env" com o banco Postgres
// (DATABASE_URL) e o Vercel Blob (BLOB_READ_WRITE_TOKEN) e entrega a
// requisição para as rotas compartilhadas em src/routes.js.
// O vercel.json manda para cá tudo o que não é arquivo estático.

import { handle } from '../src/routes.js';
import { PgD1, pgDriver } from '../src/pg-d1.js';
import { blobBucket } from '../src/blob-r2.js';

// Uma conexão por instância da função, criada na primeira requisição.
let envPromise = null;
function vercelEnv() {
  if (!envPromise) {
    envPromise = (async () => {
      const p = process.env;
      const url = p.DATABASE_URL || p.POSTGRES_URL || '';
      return {
        DB: url ? new PgD1(await pgDriver(url)) : undefined,
        MEDIA: p.BLOB_READ_WRITE_TOKEN ? blobBucket(p.BLOB_READ_WRITE_TOKEN) : undefined,
        AUTH_SECRET: p.AUTH_SECRET,
        ADMIN_EMAIL: p.ADMIN_EMAIL,
        ADMIN_PASSWORD: p.ADMIN_PASSWORD
      };
    })().catch(err => { envPromise = null; throw err; });
  }
  return envPromise;
}

async function serve(request) {
  try {
    return await handle(request, await vercelEnv());
  } catch (err) {
    console.error(err);
    return new Response('Erro interno', { status: 500 });
  }
}

export const GET = serve;
export const HEAD = serve;
export const POST = serve;
export const PUT = serve;
export const PATCH = serve;
export const DELETE = serve;
