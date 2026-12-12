import {Check, Copy, Download, KeyRound, MessageCircle, Moon, ShieldCheck, Sparkles, Sun, WifiOff} from 'lucide-react';
import React, {useState} from 'react';
import {downloadOfflineAsset, isWebDownloadEnvironment} from '../lib/downloadAssets';
import {APP_ICON_DATA_URI} from '../lib/iconAsset';
import {type LicenseStatus, activateLicenseKey, startThreeDayTrial} from '../lib/license';
import {buildWhatsAppUrl, triggerExternalUrl} from '../lib/whatsapp';
import {PWAInstallButton} from './PWAInstallButton';

interface LicenseGateProps {
  status: LicenseStatus;
  darkMode: boolean;
  onToggleDark: () => void;
  onActivated: (next: LicenseStatus, shopNameFromKey?: string) => void;
}

export const LicenseGate: React.FC<LicenseGateProps> = ({
  status,
  darkMode,
  onToggleDark,
  onActivated,
}) => {
  const [keyInput, setKeyInput] = useState('');
  const [error, setError] = useState(status.expired ? status.reason : '');
  const [copiedMid, setCopiedMid] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  const handleDownloadFile = async (urlPath: string, filename: string) => {
    setDownloadNote(`Preparing ${filename}...`);
    const res = await downloadOfflineAsset(urlPath, filename);
    setDownloadNote(res.message);
  };

  const handleCopyMid = async () => {
    try {
      await navigator.clipboard.writeText(status.deviceId);
      setCopiedMid(true);
      setTimeout(() => setCopiedMid(false), 1600);
    } catch {
      // ignore
    }
  };

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const next = activateLicenseKey(keyInput);
    if (!next.valid) {
      setError(next.reason);
      return;
    }
    onActivated(next, next.info?.shop);
  };

  const handleStartTrial = () => {
    const next = startThreeDayTrial();
    if (next.valid) {
      onActivated(next);
    }
  };

  const handleRequestWhatsApp = () => {
    const msg = `Hello, I want to activate PharmaCare Pro.\nMy Device ID: ${status.deviceId}`;
    triggerExternalUrl(buildWhatsAppUrl(msg));
  };

  return (
    <div className="min-h-[100dvh] flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="w-full max-w-lg mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300">
          <WifiOff className="w-4 h-4" />
          <span>Offline Ready</span>
        </div>
        <div className="flex items-center gap-2">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="w-full max-w-lg mx-auto my-auto py-5 space-y-4">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3.5">
            <img src={APP_ICON_DATA_URI} alt="PharmaCare Pro" className="w-12 h-12 rounded-2xl shadow-sm shrink-0" />
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">License Activation</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Activate this device offline with your PharmaCare Pro License Key
              </p>
            </div>
          </div>

          {/* Device ID Box */}
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Your Device ID (MID)
              </span>
              <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Device Locked
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 flex items-center font-mono text-sm sm:text-base font-extrabold tracking-wider select-all">
                {status.deviceId}
              </div>
              <button
                type="button"
                onClick={handleCopyMid}
                className="min-h-[44px] px-3.5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
              >
                {copiedMid ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedMid ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={handleRequestWhatsApp}
              className="w-full min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Device ID on WhatsApp to Get License Key</span>
            </button>
          </div>

          <form onSubmit={handleActivate} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                Paste License Key *
              </label>
              <textarea
                rows={3}
                required
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Paste SK2 license key here..."
                className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-teal-600/20"
            >
              <KeyRound className="w-4 h-4" />
              <span>Activate License</span>
            </button>
          </form>

          {!status.trialUsed && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">Want to preview first?</span>
              <button
                type="button"
                onClick={handleStartTrial}
                className="min-h-[40px] px-3.5 rounded-xl border border-teal-600 text-teal-700 dark:text-teal-300 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-teal-50 dark:hover:bg-teal-950/40"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start 3-Day Free Trial</span>
              </button>
            </div>
          )}
        </div>

        {/* Direct Offline App Download Card (Client App Only) */}
        {isWebDownloadEnvironment() && (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
              Download Offline App for Android / PC
            </div>
            <button
              type="button"
              onClick={() =>
                handleDownloadFile('/downloads/PharmaCare-Offline.html', 'PharmaCare-Pro-Offline.html')
              }
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Offline App (.html)</span>
            </button>
            {downloadNote && (
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">{downloadNote}</p>
            )}
          </div>
        )}
      </div>

      <div className="text-center text-xs text-slate-400 dark:text-slate-500">
        100% Offline Activation · All menus unlocked after activation
      </div>
    </div>
  );
};
