import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { prepareSongs } from '../site/song-data.js';

const segment = process.env.BOOK_PATH;
if (!/^[a-f0-9]{48}$/.test(segment ?? '')) {
  console.error('BOOK_PATH muss aus 48 kleingeschriebenen Hex-Zeichen bestehen.');
  process.exit(1);
}

const source = new URL('../site/', import.meta.url);
prepareSongs(JSON.parse(await readFile(new URL('songs.json', source), 'utf8')));

const target = resolve(process.argv[2] ?? 'dist');
const neutralPage = `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>Seite nicht gefunden</title>
</head>
<body><main><h1>Seite nicht gefunden</h1></main></body>
</html>
`;

// Require a fresh target so that a previous link never remains in the bundle.
await mkdir(target);
await cp(source, join(target, segment), { recursive: true });
await cp(new URL('robots.txt', source), join(target, 'robots.txt'));
await writeFile(join(target, 'index.html'), neutralPage);
await writeFile(join(target, '404.html'), neutralPage);
