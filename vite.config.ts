import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const RELEASE_DIR =
  '/Users/taeseoneo/Library/CloudStorage/Dropbox-개인용/게임/OnePieceSLG-Transfer-xl2jeayu/release';

const ALLOWED_FILES = new Set<string>([
  'ONE-PIECE-GRAND-VOYAGE-v1.5.0-macOS.dmg',
  'ONE-PIECE-GRAND-VOYAGE-v1.5.0-Setup.exe',
  'ONE-PIECE-GRAND-VOYAGE-v1.5.0-Android.apk',
  'ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg',
  'ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe',
  'ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk',
  'ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg',
  'ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe',
  'ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk',
]);

function handleDownloadRequest(req: IncomingMessage, res: ServerResponse): void {
  const urlPath = (req.url ?? '').split('?')[0];
  let filename = '';
  try {
    filename = decodeURIComponent(urlPath.replace(/^\/+/, ''));
  } catch {
    res.statusCode = 400;
    res.end('Bad Request');
    return;
  }

  if (!filename || !ALLOWED_FILES.has(filename)) {
    res.statusCode = 404;
    res.end('Not Found');
    return;
  }

  const filePath = path.join(RELEASE_DIR, filename);
  let stat: fs.Stats;
  try {
    stat = fs.statSync(filePath);
  } catch {
    res.statusCode = 404;
    res.end('Not Found');
    return;
  }

  if (!stat.isFile()) {
    res.statusCode = 404;
    res.end('Not Found');
    return;
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Content-Length', String(stat.size));
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      res.statusCode = 500;
    }
    res.end();
  });
  stream.pipe(res);
}

function localDownloadsPlugin(): Plugin {
  return {
    name: 'opgv-local-downloads',
    configureServer(server) {
      server.middlewares.use('/downloads', handleDownloadRequest);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/downloads', handleDownloadRequest);
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [localDownloadsPlugin()],
});
