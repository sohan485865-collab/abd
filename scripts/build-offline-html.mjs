import * as esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const DIST_ASSETS = path.join(ROOT, 'dist', 'assets');
const OUT_PUBLIC_DIR = path.join(ROOT, 'public', 'downloads');
const OUT_DIST_DIR = path.join(ROOT, 'dist', 'downloads');

async function buildOfflineHtml() {
  // Find compiled Tailwind CSS from vite build
  let cssContent = '';
  if (fs.existsSync(DIST_ASSETS)) {
    const cssFiles = fs.readdirSync(DIST_ASSETS).filter((f) => f.endsWith('.css'));
    for (const f of cssFiles) {
      cssContent += fs.readFileSync(path.join(DIST_ASSETS, f), 'utf8') + '\n';
    }
  }

  // Bundle React app as a single IIFE script (works cleanly on file:// and Android browsers without CORS module issues)
  const result = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src', 'main.tsx')],
    bundle: true,
    minify: true,
    write: false,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    jsx: 'automatic',
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    loader: {
      '.css': 'empty',
    },
    plugins: [
      {
        name: 'virtual-pwa-stub',
        setup(build) {
          build.onResolve({filter: /^virtual:pwa-register$/}, () => ({
            path: 'virtual:pwa-register',
            namespace: 'pwa-stub',
          }));
          build.onLoad({filter: /.*/, namespace: 'pwa-stub'}, () => ({
            contents: 'export function registerSW() { return () => {}; }',
            loader: 'js',
          }));
        },
      },
    ],
  });

  const jsBundle = result.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>');
  const safeCss = cssContent.replace(/<\/style>/gi, '<\\/style>');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover" />
    <title>PharmaCare Pro — Offline Edition</title>
    <script>
      (function () {
        try {
          if (localStorage.getItem('pc_theme') === 'dark') {
            document.documentElement.classList.add('dark');
          }
        } catch (e) {}
      })();
    </script>
    <style>${safeCss}</style>
  </head>
  <body class="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased">
    <div id="root"></div>
    <script>${jsBundle}</script>
  </body>
</html>
`;

  fs.mkdirSync(OUT_PUBLIC_DIR, {recursive: true});
  fs.writeFileSync(path.join(OUT_PUBLIC_DIR, 'PharmaCare-Offline.html'), html, 'utf8');

  if (fs.existsSync(path.join(ROOT, 'dist'))) {
    fs.mkdirSync(OUT_DIST_DIR, {recursive: true});
    fs.writeFileSync(path.join(OUT_DIST_DIR, 'PharmaCare-Offline.html'), html, 'utf8');
  }

  console.log(`Built self-contained offline bundle (${(html.length / 1024).toFixed(1)} KB)`);
}

buildOfflineHtml().catch((err) => {
  console.error('Failed to build offline HTML bundle:', err);
  process.exit(1);
});
