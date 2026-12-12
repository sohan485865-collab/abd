import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(process.cwd());
const DIST = path.join(ROOT, 'dist');
const DIST_APK = path.join(ROOT, 'dist-apk');

if (!fs.existsSync(DIST)) {
  console.error('dist/ folder not found. Run vite build first.');
  process.exit(1);
}

fs.rmSync(DIST_APK, {recursive: true, force: true});
fs.cpSync(DIST, DIST_APK, {recursive: true});

// Security: NEVER bundle Seller Keygen or duplicate offline HTML installers inside the Android APK
const forbiddenPaths = [
  path.join(DIST_APK, 'PharmaCare-Keygen.html'),
  path.join(DIST_APK, 'downloads'),
];

for (const target of forbiddenPaths) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, {recursive: true, force: true});
  }
}

console.log('Prepared clean APK web assets in dist-apk/ (Keygen excluded).');
