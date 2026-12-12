export interface DownloadResult {
  ok: boolean;
  message: string;
}

export function isCapacitorNativeApp(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    (window as unknown as {Capacitor?: {isNativePlatform?: () => boolean}}).Capacitor?.isNativePlatform?.(),
  );
}

export function isWebDownloadEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.protocol.startsWith('http') && !isCapacitorNativeApp();
}

export function isDeveloperPreviewHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return host.startsWith('ais-dev-') || params.get('seller') === '1';
}

export async function downloadZipAsset(
  urlPath: string,
  downloadFilename: string,
): Promise<DownloadResult> {
  if (typeof window === 'undefined') {
    return {ok: false, message: 'Download only works in a browser.'};
  }
  try {
    const res = await fetch(urlPath, {cache: 'no-store'});
    if (!res.ok) {
      return {ok: false, message: `HTTP ${res.status}`};
    }
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if (!ct.includes('zip') && !ct.includes('octet-stream')) {
      return {ok: false, message: 'ZIP endpoint not available on this host yet.'};
    }
    const blob = await res.blob();
    if (blob.size < 10000) {
      return {ok: false, message: 'Downloaded ZIP archive looks incomplete.'};
    }
    triggerBlobDownload(blob, downloadFilename);
    return {ok: true, message: `${downloadFilename} downloaded!`};
  } catch (err) {
    return {ok: false, message: `ZIP download failed: ${(err as Error).message}`};
  }
}

export async function downloadOfflineAsset(
  urlPath: string,
  downloadFilename: string,
): Promise<DownloadResult> {
  if (typeof window === 'undefined') {
    return {ok: false, message: 'Download only works in a browser.'};
  }
  if (isCapacitorNativeApp()) {
    return {ok: false, message: 'Already installed as offline Android app.'};
  }

  // If already opened directly from local file:// storage, offer self-export for the app file
  if (!window.location.protocol.startsWith('http')) {
    if (downloadFilename.toLowerCase().includes('offline')) {
      try {
        const html = '<!doctype html>\n' + document.documentElement.outerHTML;
        const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
        triggerBlobDownload(blob, downloadFilename);
        return {ok: true, message: `${downloadFilename} saved.`};
      } catch {
        return {
          ok: false,
          message: 'You are already running the offline .html file — share this file directly from File Manager.',
        };
      }
    }
    return {
      ok: false,
      message: 'Please download the Keygen file once from the web link, then keep it offline.',
    };
  }

  const isOfflineBundle =
    urlPath.includes('PharmaCare-Offline') || urlPath.includes('offline-app');
  const isKeygen = urlPath.includes('Keygen') || urlPath.includes('keygen');

  const urlsToTry = isOfflineBundle
    ? ['/api/download/offline-app', '/downloads/PharmaCare-Offline.html']
    : isKeygen
      ? ['/api/download/keygen', '/PharmaCare-Keygen.html']
      : [urlPath];

  let lastError = 'Download failed.';

  for (const candidate of urlsToTry) {
    try {
      const res = await fetch(candidate, {cache: 'no-store'});
      if (!res.ok) {
        lastError = `HTTP ${res.status}`;
        continue;
      }
      const text = await res.text();
      const viteClientMarker = ['/@vite', 'client'].join('/');
      const devEntryMarker = ['/src', 'main.tsx'].join('/');
      const looksLikeViteDevShell =
        text.length < 10000 &&
        (text.includes(viteClientMarker) || text.includes(devEntryMarker));
      if (looksLikeViteDevShell) {
        lastError = 'Server returned app shell instead of download file.';
        continue;
      }
      if (isOfflineBundle && text.length < 150000) {
        lastError = 'Offline bundle file looks incomplete.';
        continue;
      }
      const blob = new Blob([text], {type: 'text/html;charset=utf-8'});
      triggerBlobDownload(blob, downloadFilename);
      return {ok: true, message: `${downloadFilename} downloaded!`};
    } catch (err) {
      lastError = (err as Error).message;
    }
  }

  return {ok: false, message: lastError};
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 4000);
}
