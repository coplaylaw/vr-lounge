// Lille statisk server uden afhængigheder: node server.mjs [port]
import { createServer } from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('.', import.meta.url)));
const port = Number(process.argv[2] ?? process.env.PORT ?? 8080);
const host = process.env.HOST ?? '127.0.0.1';

// Kun det, siden selv henter, udleveres. Resten af checkoutet (.git, .claude, .env, værktøjer) holdes ude.
const publicFiles = ['index.html', 'tools/sounds.json'];
const publicDirs = ['assets/', 'src/'];

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

// Tjekkes på den rigtige sti på disken, så symlinks, store/små bogstaver og korte Windows-navne ikke kan snyde.
async function publicFile(path) {
  try {
    const file = await realpath(join(root, path));
    const name = relative(root, file).split(sep).join('/');
    return publicFiles.includes(name) || publicDirs.some((dir) => name.startsWith(dir)) ? file : null;
  } catch {
    return null;
  }
}

async function handle(req, res) {
  let path;
  try {
    path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  } catch {
    res.writeHead(400).end('Ugyldig adresse');
    return;
  }
  const file = await publicFile(path === '/' ? 'index.html' : path);
  const body = file && (await readFile(file).catch(() => null));
  if (!body) {
    res.writeHead(404).end('Ikke fundet');
    return;
  }
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
  res.end(body);
}

createServer((req, res) => {
  handle(req, res).catch(() => {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
}).listen(port, host, () => {
  console.log(`CO:PLAY Lounge kører på http://localhost:${port}`);
});
