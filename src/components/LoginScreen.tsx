import {ArrowRight, Download, KeyRound, Moon, ShieldCheck, Sun, WifiOff} from 'lucide-react';
import React, {useState} from 'react';
import {downloadOfflineAsset, isWebDownloadEnvironment} from '../lib/downloadAssets';
import {APP_ICON_DATA_URI} from '../lib/iconAsset';
import type {UserAccount} from '../types/pharmacy';
import {DraggableModal} from './DraggableModal';
import {PWAInstallButton} from './PWAInstallButton';

interface LoginScreenProps {
  shopName: string;
  users: UserAccount[];
  darkMode: boolean;
  onToggleDark: () => void;
  onLogin: (user: UserAccount) => void;
  onResetPassword: (userId: number, newPassword: string) => Promise<void>;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  shopName,
  users,
  darkMode,
  onToggleDark,
  onLogin,
  onResetPassword,
}) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null);

  // Forgot password modal state
  const [forgotOpen, setForgotOpen] = useState(false);
  const [fpUser, setFpUser] = useState('admin');
  const [fpPin, setFpPin] = useState('');
  const [fpNewPass, setFpNewPass] = useState('');
  const [fpMsg, setFpMsg] = useState<{ok: boolean; text: string} | null>(null);

  const matchedFpUser = users.find((u) => u.username.toLowerCase() === fpUser.trim().toLowerCase());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const found = users.find(
      (u) =>
        u.active !== false &&
        u.username.trim().toLowerCase() === username.trim().toLowerCase() &&
        u.password === password,
    );
    if (!found) {
      setError('Invalid username or password. Default admin: admin / 123');
      return;
    }
    onLogin(found);
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFpMsg(null);
    if (!matchedFpUser) {
      setFpMsg({ok: false, text: 'Username not found.'});
      return;
    }
    const pinOk =
      fpPin.trim() === String(matchedFpUser.recoveryPin || '9999').trim() ||
      fpPin.trim().toLowerCase() === String(matchedFpUser.securityAnswer || '').trim().toLowerCase();
    if (!pinOk) {
      setFpMsg({ok: false, text: 'Recovery PIN or security answer does not match.'});
      return;
    }
    if (fpNewPass.trim().length < 2) {
      setFpMsg({ok: false, text: 'Enter a new password (minimum 2 characters).'});
      return;
    }
    await onResetPassword(matchedFpUser.id, fpNewPass.trim());
    setFpMsg({ok: true, text: 'Password updated! You can log in now.'});
    setUsername(matchedFpUser.username);
    setPassword('');
    setTimeout(() => setForgotOpen(false), 1200);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      {/* Top Bar */}
      <div className="w-full max-w-md mx-auto flex items-center justify-between gap-2">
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
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Fresh Login Card */}
      <div className="w-full max-w-md mx-auto my-auto py-6">
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-8">
          <div className="flex items-center gap-3.5 mb-6">
            <img src={APP_ICON_DATA_URI} alt="PharmaCare Pro" className="w-12 h-12 rounded-2xl shadow-sm shrink-0" />
            <div className="min-w-0">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white truncate">
                {shopName || 'PharmaCare Pro'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Offline Pharmacy POS &amp; Inventory</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Username
              </label>
              <input
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Password</label>
                <button
                  type="button"
                  onClick={() => {
                    setFpUser(username || 'admin');
                    setFpPin('');
                    setFpNewPass('');
                    setFpMsg(null);
                    setForgotOpen(true);
                  }}
                  className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline py-1"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-700 dark:text-rose-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-teal-600/20 transition-all"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
            Default Admin: <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">admin</span> /{' '}
            <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">123</span>
          </p>
        </div>

        {isWebDownloadEnvironment() && (
          <div className="mt-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 shadow-sm space-y-2">
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
              Download Offline App (.html)
            </div>
            <button
              type="button"
              onClick={async () => {
                const res = await downloadOfflineAsset(
                  '/downloads/PharmaCare-Offline.html',
                  'PharmaCare-Pro-Offline.html',
                );
                setDownloadMsg(res.message);
              }}
              className="w-full min-h-[42px] px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Offline App (.html)</span>
            </button>
            {downloadMsg && (
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">{downloadMsg}</p>
            )}
          </div>
        )}
      </div>

      <div className="text-center text-xs text-slate-400 dark:text-slate-500">
        All records saved locally offline · Auto-backup every 1 min
      </div>

      {/* Offline Forgot Password Popup */}
      <DraggableModal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Forgot Password — Offline Recovery"
        subtitle="Reset your password without internet using your Recovery PIN"
        size="sm"
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-xs text-teal-800 dark:text-teal-200">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Enter your username and Recovery PIN (default admin PIN is <strong className="font-mono">9999</strong> unless changed in Settings).
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Username</label>
            <input
              type="text"
              value={fpUser}
              onChange={(e) => setFpUser(e.target.value)}
              required
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>

          {matchedFpUser && (
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Security Prompt: <span className="font-medium text-slate-700 dark:text-slate-200">{matchedFpUser.securityQuestion}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1">Recovery PIN / Security Answer</label>
            <input
              type="text"
              value={fpPin}
              onChange={(e) => setFpPin(e.target.value)}
              placeholder="e.g. 9999"
              required
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">New Password</label>
            <input
              type="password"
              value={fpNewPass}
              onChange={(e) => setFpNewPass(e.target.value)}
              placeholder="Enter new password"
              required
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>

          {fpMsg && (
            <div
              className={`p-3 rounded-xl text-xs font-semibold ${
                fpMsg.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
              }`}
            >
              {fpMsg.text}
            </div>
          )}

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>Reset Password</span>
          </button>
        </form>
      </DraggableModal>
    </div>
  );
};
