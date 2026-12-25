// Production-like static server: compression and cache headers, as a CDN would send.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { brotliCompressSync, gzipSync } from 'node:zlib';

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.txt': 'text/plain', '.xml': 'application/xml' };
const cache = new Map();
const port = Number(process.env.PORT ?? 4174);
createServer(async (req, res) => {
  const path = normalize(new URL(req.url, 'http://x').pathname).replace(/^[\\/]+/, '') || 'index.html';
  const ext = extname(path);
  const accept = req.headers['accept-encoding'] ?? '';
  const enc = ['.html', '.js', '.svg', '.txt', '.xml'].includes(ext) ? (accept.includes('br') ? 'br' : accept.includes('gzip') ? 'gzip' : '') : '';
  try {
    // The change time is part of the key, so a new build shows up without a restart.
    const key = `${path}|${enc}|${(await stat(join('dist', path))).mtimeMs}`;
    if (!cache.has(key)) {
      const raw = await readFile(join('dist', path));
      cache.set(key, enc === 'br' ? brotliCompressSync(raw) : enc ? gzipSync(raw) : raw);
    }
    res.writeHead(200, {
      'Content-Type': types[ext] ?? 'application/octet-stream', Vary: 'Accept-Encoding', ...(enc && { 'Content-Encoding': enc }),
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff',
    }).end(cache.get(key));
  } catch { res.writeHead(404).end('Not found'); }
}).listen(port, () => console.log(`http://localhost:${port}`));
