import {CheckCircle2, Download, FileArchive, KeyRound, Smartphone} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {
  downloadOfflineAsset,
  downloadZipAsset,
  isCapacitorNativeApp,
  isDeveloperPreviewHost,
} from '../lib/downloadAssets';
import {DraggableModal} from './DraggableModal';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'}>;
}

export const PWAInstallButton: React.FC<{compact?: boolean}> = ({compact = false}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ok: boolean; text: string} | null>(null);
  const showOwnerTools = isDeveloperPreviewHost();

  useEffect(() => {
    const standalone =
      isCapacitorNativeApp() ||
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as {standalone?: boolean}).standalone === true;
    setIsInstalled(standalone);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (isCapacitorNativeApp()) {
    return null;
  }

  const handleDownloadOfflineApp = async () => {
    setBusy(true);
    setStatusMsg(null);
    const res = await downloadOfflineAsset(
      '/downloads/PharmaCare-Offline.html',
      'PharmaCare-Pro-Offline.html',
    );
    setBusy(false);
    setStatusMsg({ok: res.ok, text: res.message});
  };

  const handleDownloadZip = async () => {
    setBusy(true);
    setStatusMsg(null);
    const res = await downloadZipAsset(
      '/api/download/github-source',
      'PharmaCare-Pro-GitHub-Source.zip',
    );
    setBusy(false);
    setStatusMsg({ok: res.ok, text: res.message});
  };

  const handleDownloadKeygen = async () => {
    setBusy(true);
    setStatusMsg(null);
    const res = await downloadOfflineAsset('/api/download/keygen', 'PharmaCare-Keygen.html');
    setBusy(false);
    setStatusMsg({ok: res.ok, text: res.message});
  };

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setStatusMsg(null);
          setShowModal(true);
        }}
        className={
          compact
            ? 'min-h-[42px] px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-colors shrink-0'
            : 'min-h-[44px] w-full px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors'
        }
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{compact ? 'Download App' : 'Download / Install App'}</span>
      </button>

      <DraggableModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title="Download & Install PharmaCare Pro"
        subtitle="Use 100% offline on Android phone or PC"
        size="sm"
        zIndex={120}
      >
        <div className="space-y-4 text-sm">
          {/* Direct Offline App File Download Only (No Keygen exposed to client) */}
          <div className="p-3.5 rounded-2xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 space-y-3">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Download className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>1. Download Offline App File</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Save the standalone offline app file to your phone or PC and open it in Chrome anytime—no internet required.
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={handleDownloadOfflineApp}
              className="w-full min-h-[46px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{busy ? 'Preparing Download...' : 'Download Offline App (.html)'}</span>
            </button>
            {statusMsg && (
              <div
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                  statusMsg.ok
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700'
                    : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMsg.text}</span>
              </div>
            )}
          </div>

          {/* Owner / Seller Only Section — Visible strictly in AI Studio Dev Preview */}
          {showOwnerTools && (
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2.5">
              <div className="text-xs font-extrabold text-amber-900 dark:text-amber-200">
                Owner Only (Hidden from Clients) — GitHub APK &amp; Keygen
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDownloadZip}
                  className="min-h-[42px] px-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <FileArchive className="w-4 h-4 shrink-0" />
                  <span>GitHub Source (.zip)</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDownloadKeygen}
                  className="min-h-[42px] px-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <KeyRound className="w-4 h-4 shrink-0" />
                  <span>Seller Keygen (.html)</span>
                </button>
              </div>
            </div>
          )}

          {/* Native PWA Install Option */}
          {!isInstalled && (
            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <Smartphone className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-xs text-slate-900 dark:text-white">
                    2. Install on Android Home Screen (PWA)
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Open this app link in Chrome, tap menu (<span className="font-mono font-bold">⋮</span>) →{' '}
                    <span className="font-semibold">Install app</span>.
                  </p>
                </div>
              </div>
              {deferredPrompt && (
                <button
                  type="button"
                  onClick={handleInstallPwa}
                  className="w-full min-h-[42px] rounded-xl border border-teal-600 text-teal-700 dark:text-teal-300 text-xs font-bold hover:bg-teal-50 dark:hover:bg-teal-950/40"
                >
                  Install PWA on This Device Now
                </button>
              )}
            </div>
          )}
        </div>
      </DraggableModal>
    </>
  );
};
