import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {fileURLToPath} from 'url';
import {buildSourceZipBuffer} from './server-zip.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'server_data');
const DB_FILE = path.join(DATA_DIR, 'pharmacare_db.json');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');

function ensureDirs(): void {
  fs.mkdirSync(DATA_DIR, {recursive: true});
  fs.mkdirSync(BACKUP_DIR, {recursive: true});
}

function isTailscaleIp(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some(Number.isNaN)) return false;
  // CGNAT 100.64.0.0/10 used by Tailscale
  return parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127;
}

function getNetworkEndpoints() {
  const interfaces = os.networkInterfaces();
  const tailscaleIps: Array<{name: string; address: string; url: string}> = [];
  const lanIps: Array<{name: string; address: string; url: string}> = [];

  for (const [name, addrs] of Object.entries(interfaces)) {
    if (!addrs) continue;
    for (const addr of addrs) {
      if (addr.family !== 'IPv4' || addr.internal) continue;
      const entry = {
        name,
        address: addr.address,
        url: `http://${addr.address}:${PORT}`,
      };
      if (isTailscaleIp(addr.address) || name.toLowerCase().includes('tailscale')) {
        tailscaleIps.push(entry);
      } else {
        lanIps.push(entry);
      }
    }
  }

  return {
    hostname: os.hostname(),
    port: PORT,
    tailscaleIps,
    lanIps,
  };
}

function pruneOldBackups(dirPath: string): number {
  let removed = 0;
  if (!fs.existsSync(dirPath)) return removed;
  const cutoffMs = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    if (!file.startsWith('pharmacare-backup-') || !file.endsWith('.json')) continue;
    const datePart = file.replace('pharmacare-backup-', '').replace('.json', '');
    const fullPath = path.join(dirPath, file);
    let shouldDelete = false;
    const parsedDate = Date.parse(`${datePart}T00:00:00Z`);
    if (!Number.isNaN(parsedDate)) {
      if (parsedDate < cutoffMs - 24 * 60 * 60 * 1000) {
        shouldDelete = true;
      }
    } else {
      const stat = fs.statSync(fullPath);
      if (stat.mtimeMs < cutoffMs) shouldDelete = true;
    }
    if (shouldDelete) {
      fs.unlinkSync(fullPath);
      removed++;
    }
  }
  return removed;
}

async function startServer(): Promise<void> {
  ensureDirs();
  const app = express();
  app.use(express.json({limit: '32mb'}));

  app.use((_req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (_req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ok: true, timestamp: Date.now()});
  });

  app.get('/api/network-info', (_req, res) => {
    res.json(getNetworkEndpoints());
  });

  app.get('/api/db', (_req, res) => {
    try {
      if (!fs.existsSync(DB_FILE)) {
        res.json({exists: false, data: null, updatedAt: 0});
        return;
      }
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      res.json({exists: true, data: parsed.data ?? parsed, updatedAt: parsed.updatedAt ?? 0});
    } catch (err) {
      res.status(500).json({ok: false, error: (err as Error).message});
    }
  });

  app.post('/api/db', (req, res) => {
    try {
      ensureDirs();
      const payload = req.body?.data ?? req.body;
      const updatedAt = Number(req.body?.updatedAt || Date.now());
      const tmpFile = `${DB_FILE}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify({updatedAt, data: payload}), 'utf8');
      fs.renameSync(tmpFile, DB_FILE);
      res.json({ok: true, updatedAt});
    } catch (err) {
      res.status(500).json({ok: false, error: (err as Error).message});
    }
  });

  app.post('/api/backup', (req, res) => {
    try {
      ensureDirs();
      const payload = req.body?.data ?? req.body;
      const todayKey = new Date().toISOString().slice(0, 10);
      const dailyFile = path.join(BACKUP_DIR, `pharmacare-backup-${todayKey}.json`);
      const latestFile = path.join(BACKUP_DIR, 'pharmacare-latest.json');
      const serialized = JSON.stringify(payload, null, 2);

      fs.writeFileSync(dailyFile, serialized, 'utf8');
      fs.writeFileSync(latestFile, serialized, 'utf8');
      const pruned = pruneOldBackups(BACKUP_DIR);

      res.json({
        ok: true,
        fileName: `pharmacare-backup-${todayKey}.json`,
        pruned,
        savedAt: Date.now(),
      });
    } catch (err) {
      res.status(500).json({ok: false, error: (err as Error).message});
    }
  });

  app.get('/api/backups', (_req, res) => {
    try {
      ensureDirs();
      pruneOldBackups(BACKUP_DIR);
      const files = fs
        .readdirSync(BACKUP_DIR)
        .filter((f) => f.startsWith('pharmacare-backup-') && f.endsWith('.json'))
        .sort()
        .reverse()
        .map((name) => {
          const stat = fs.statSync(path.join(BACKUP_DIR, name));
          return {name, size: stat.size, mtimeMs: stat.mtimeMs};
        });
      res.json({files});
    } catch (err) {
      res.status(500).json({ok: false, error: (err as Error).message});
    }
  });

  app.get('/api/download/offline-app', (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'downloads', 'PharmaCare-Offline.html'),
      path.resolve(__dirname, 'dist', 'downloads', 'PharmaCare-Offline.html'),
    ];
    const target = candidates.find((p) => fs.existsSync(p));
    if (!target) {
      res.status(404).json({ok: false, error: 'Offline bundle not built yet'});
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="PharmaCare-Pro-Offline.html"');
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(target);
  });

  app.get('/api/download/keygen', (_req, res) => {
    const candidates = [
      path.resolve(__dirname, 'public', 'PharmaCare-Keygen.html'),
      path.resolve(__dirname, 'dist', 'PharmaCare-Keygen.html'),
    ];
    const target = candidates.find((p) => fs.existsSync(p));
    if (!target) {
      res.status(404).json({ok: false, error: 'Keygen file not found'});
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="PharmaCare-Keygen.html"');
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(target);
  });

  app.get('/api/download/github-source', (_req, res) => {
    try {
      const zipBuf = buildSourceZipBuffer(__dirname);
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="PharmaCare-Pro-GitHub-Source.zip"');
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('Content-Length', String(zipBuf.length));
      res.send(zipBuf);
    } catch (err) {
      res.status(500).json({ok: false, error: (err as Error).message});
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PharmaCare Pro server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
