import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('./dist', import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg' };
const port = Number(process.env.TRILHA_PORT || 4173);

createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const decoded = decodeURIComponent(pathname);
    const routed = decoded === '/' ? '/index.html' : extname(decoded) ? decoded : `${decoded.replace(/\/$/, '')}.html`;
    const file = resolve(site, `.${routed}`);
    if (!file.startsWith(site + sep)) {
      throw new Error('Página fora da prévia');
    }
    const contents = await readFile(file);
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' }).end(contents);
  } catch {
    const fallback = await readFile(resolve(site, '404.html')).catch(() => 'Página não encontrada');
    response.writeHead(404, { 'Content-Type': mime['.html'] }).end(fallback);
  }
}).listen(port, '127.0.0.1', () => console.log(`Prévia em http://127.0.0.1:${port}/`));
