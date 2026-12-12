import {
  Check,
  Copy,
  Download,
  FolderOpen,
  HardDrive,
  KeyRound,
  Moon,
  Network,
  RefreshCw,
  Save,
  ShieldCheck,
  Smartphone,
  Sun,
  Upload,
} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {downloadOfflineAsset, isWebDownloadEnvironment} from '../lib/downloadAssets';
import {type LicenseStatus, activateLicenseKey} from '../lib/license';
import {
  type BackupMeta,
  clearCustomBackupTarget,
  downloadBackupJson,
  extractImportedDB,
  getTailscaleSettings,
  listBackups,
  pickBackupDirectory,
  pickBackupFile,
  pullDbFromTailscale,
  pushDbToTailscale,
  runAutoBackup,
  saveTailscaleSettings,
} from '../lib/storage';
import type {BackupEntry, PharmacyDB, TailscaleSettings, UserAccount} from '../types/pharmacy';
import {PWAInstallButton} from './PWAInstallButton';

interface SettingsBackupViewProps {
  db: PharmacyDB;
  user: UserAccount;
  darkMode: boolean;
  onToggleDark: () => void;
  backupMeta: BackupMeta;
  onBackupMetaChange: (meta: BackupMeta) => void;
  licenseStatus: LicenseStatus;
  onLicenseActivated: (next: LicenseStatus, shopNameFromKey?: string) => void;
  onReplaceDb: (nextDb: PharmacyDB) => Promise<void>;
  onUpdateDb: (updater: (prev: PharmacyDB) => PharmacyDB) => Promise<void>;
}

interface NetworkInfo {
  hostname: string;
  port: number;
  tailscaleIps: Array<{name: string; address: string; url: string}>;
  lanIps: Array<{name: string; address: string; url: string}>;
}

export const SettingsBackupView: React.FC<SettingsBackupViewProps> = ({
  db,
  user,
  darkMode,
  onToggleDark,
  backupMeta,
  onBackupMetaChange,
  licenseStatus,
  onLicenseActivated,
  onReplaceDb,
  onUpdateDb,
}) => {
  const [shopName, setShopName] = useState(db.shopInfo.name);
  const [shopPhone, setShopPhone] = useState(db.shopInfo.phone);
  const [shopAddress, setShopAddress] = useState(db.shopInfo.address);
  const [doctorName, setDoctorName] = useState(db.shopInfo.doctorName);
  const [printSize, setPrintSize] = useState(db.shopInfo.printSize);
  const [statusBanner, setStatusBanner] = useState('');
  const [renewKeyInput, setRenewKeyInput] = useState('');
  const [copiedDeviceId, setCopiedDeviceId] = useState(false);

  // Password & Recovery PIN
  const [newPassword, setNewPassword] = useState('');
  const [recoveryPin, setRecoveryPin] = useState(user.recoveryPin || '9999');

  // Backups
  const [backups, setBackups] = useState<BackupEntry[]>([]);

  // Tailscale
  const [tsSettings, setTsSettings] = useState<TailscaleSettings>(() => getTailscaleSettings());
  const [netInfo, setNetInfo] = useState<NetworkInfo | null>(null);
  const [copiedUrl, setCopiedUrl] = useState('');

  const refreshBackups = async () => {
    setBackups(await listBackups());
  };

  useEffect(() => {
    refreshBackups();
    if (window.location.protocol.startsWith('http')) {
      fetch('/api/network-info')
        .then((r) => (r.ok ? r.json() : null))
        .then((info) => {
          if (info) setNetInfo(info as NetworkInfo);
        })
        .catch(() => {});
    }
  }, [backupMeta.lastBackupAt]);

  const handleSaveShop = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateDb((prev) => ({
      ...prev,
      shopInfo: {
        ...prev.shopInfo,
        name: shopName.trim() || prev.shopInfo.name,
        phone: shopPhone.trim(),
        address: shopAddress.trim(),
        doctorName: doctorName.trim(),
        printSize,
      },
    }));
    setStatusBanner('Shop settings saved.');
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateDb((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === user.id
          ? {
              ...u,
              password: newPassword.trim() ? newPassword.trim() : u.password,
              recoveryPin: recoveryPin.trim() || u.recoveryPin,
              securityAnswer: recoveryPin.trim() || u.securityAnswer,
            }
          : u,
      ),
    }));
    setNewPassword('');
    setStatusBanner('Login password & Forgot-Password PIN updated.');
  };

  const handlePickFolder = async () => {
    const res = await pickBackupDirectory();
    if (!res.ok) {
      setStatusBanner(res.msg || 'Could not select folder');
      return;
    }
    const meta = await runAutoBackup(db, 'manual');
    onBackupMetaChange(meta);
    await refreshBackups();
    setStatusBanner(`Auto-backup linked to folder "${res.name}" (every 1 min, 7-day retention).`);
  };

  const handlePickFile = async () => {
    const res = await pickBackupFile();
    if (!res.ok) {
      setStatusBanner(res.msg || 'Could not select file');
      return;
    }
    const meta = await runAutoBackup(db, 'manual');
    onBackupMetaChange(meta);
    await refreshBackups();
    setStatusBanner(`Auto-backup linked to file "${res.name}" (every 1 min, 7-day retention).`);
  };

  const handleManualBackup = async () => {
    const meta = await runAutoBackup(db, 'manual');
    onBackupMetaChange(meta);
    await refreshBackups();
    setStatusBanner(`Backup saved (${meta.retainedCount}/7 days retained).`);
  };

  const handleRestoreUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const extracted = extractImportedDB(parsed);
      if (!extracted) {
        setStatusBanner('Invalid backup JSON file.');
        return;
      }
      await onReplaceDb(extracted);
      setStatusBanner(`Restored backup from "${file.name}" successfully.`);
    } catch {
      setStatusBanner('Failed to read backup file.');
    }
    e.target.value = '';
  };

  const handleTailscaleSave = (patch: Partial<TailscaleSettings>) => {
    const next = {...tsSettings, ...patch};
    setTsSettings(next);
    saveTailscaleSettings(next);
  };

  const handlePushSync = async () => {
    const ok = await pushDbToTailscale(db, tsSettings);
    setStatusBanner(ok ? 'Pushed live database to Tailscale host.' : 'Could not reach Tailscale host URL.');
  };

  const handlePullSync = async () => {
    const res = await pullDbFromTailscale(tsSettings);
    if (res.ok && res.data) {
      await onReplaceDb(res.data);
      setStatusBanner('Synced latest database from Tailscale host.');
    } else {
      setStatusBanner('No remote database found or Tailscale host unreachable.');
    }
  };

  const handleRenewLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const res = activateLicenseKey(renewKeyInput);
    if (!res.valid) {
      setStatusBanner(res.reason);
      return;
    }
    setRenewKeyInput('');
    onLicenseActivated(res, res.info?.shop);
    setStatusBanner(`License activated: ${res.info?.shop} (${res.info?.exp})`);
  };

  const isHttp = isWebDownloadEnvironment();

  return (
    <div className="space-y-5">
      {statusBanner && (
        <div className="p-3.5 rounded-2xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-200">
          {statusBanner}
        </div>
      )}

      {/* 0. LICENSE STATUS & OFFLINE SHAREABLE INSTALLER DOWNLOADS */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-600" />
              <span>License Status &amp; Offline Distribution</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Status:{' '}
              <span className="font-bold text-teal-700 dark:text-teal-300">{licenseStatus.reason}</span> · Expiry:{' '}
              <span className="font-mono font-bold">{licenseStatus.info?.exp || 'Trial'}</span> · Max Users:{' '}
              <span className="font-mono font-bold">
                {licenseStatus.info?.maxUsers === 'UNLIMITED' ? 'Unlimited' : licenseStatus.info?.maxUsers ?? 2}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(licenseStatus.deviceId);
                setCopiedDeviceId(true);
                setTimeout(() => setCopiedDeviceId(false), 1500);
              } catch {
                // ignore
              }
            }}
            className="min-h-[40px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold inline-flex items-center gap-1.5"
          >
            {copiedDeviceId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>MID: {licenseStatus.deviceId}</span>
          </button>
        </div>

        <form onSubmit={handleRenewLicense} className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={renewKeyInput}
            onChange={(e) => setRenewKeyInput(e.target.value)}
            placeholder="Paste new / renewal SK2 License Key here..."
            className="flex-1 min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
          />
          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shrink-0"
          >
            Activate / Renew Key
          </button>
        </form>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2.5">
          <div className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-teal-600" />
            <span>Save Offline App File</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Save a standalone offline copy of this app (.html) to use on your phone or computer anytime without internet.
          </p>
          {isHttp ? (
            <button
              type="button"
              onClick={async () => {
                const res = await downloadOfflineAsset(
                  '/downloads/PharmaCare-Offline.html',
                  'PharmaCare-Pro-Offline.html',
                );
                setStatusBanner(res.message);
              }}
              className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Offline App (.html)</span>
            </button>
          ) : (
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
              You are running from the offline .html app — all records stay stored locally on this device.
            </p>
          )}
        </div>
      </div>

      {/* 1. AUTO-BACKUP (1-MIN + 7-DAY RETENTION + FILE/FOLDER PICKER) */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-teal-600" />
              <span>1-Minute Auto-Backup (Last 7 Days Auto-Retained)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Target: <span className="font-semibold text-slate-800 dark:text-slate-200">{backupMeta.targetName}</span> ·{' '}
              Last run:{' '}
              <span className="font-mono">
                {backupMeta.lastBackupAt ? new Date(backupMeta.lastBackupAt).toLocaleTimeString() : 'Running'}
              </span>
            </p>
            <p className="text-xs text-teal-700 dark:text-teal-400 font-medium mt-0.5">{backupMeta.lastBackupStatus}</p>
          </div>
          <button
            type="button"
            onClick={handleManualBackup}
            className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Backup Now</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handlePickFolder}
            className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-2 hover:border-teal-500"
          >
            <FolderOpen className="w-4 h-4 text-amber-600" />
            <span>Choose Backup Folder</span>
          </button>
          <button
            type="button"
            onClick={handlePickFile}
            className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-2 hover:border-teal-500"
          >
            <Save className="w-4 h-4 text-teal-600" />
            <span>Choose Backup File</span>
          </button>
          {backupMeta.targetType !== 'internal' && (
            <button
              type="button"
              onClick={async () => {
                await clearCustomBackupTarget();
                const meta = await runAutoBackup(db, 'manual');
                onBackupMetaChange(meta);
              }}
              className="min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
            >
              Reset Target
            </button>
          )}
          <button
            type="button"
            onClick={() => downloadBackupJson(db)}
            className="min-h-[44px] px-3.5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download JSON</span>
          </button>
          <label className="min-h-[44px] px-3.5 rounded-xl border border-teal-600 text-teal-700 dark:text-teal-300 text-xs font-bold inline-flex items-center gap-2 cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Restore JSON File</span>
            <input type="file" accept=".json,application/json" onChange={handleRestoreUpload} className="hidden" />
          </label>
        </div>

        {/* Last 7 Days Retained Snapshots */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          <div className="px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800/60 text-xs font-bold flex justify-between">
            <span>Last 7 Days Auto-Backup Vault ({backups.length} days)</span>
            <span className="text-slate-500">Older than 7 days auto-deleted</span>
          </div>
          {backups.length === 0 ? (
            <div className="p-4 text-xs text-slate-500">Waiting for first snapshot...</div>
          ) : (
            backups.map((b) => (
              <div key={b.dateKey} className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-mono font-bold">{b.dateKey}</span>
                  <span className="text-slate-500 ml-2">
                    Updated {new Date(b.savedAt).toLocaleTimeString()} · {(b.sizeBytes / 1024).toFixed(1)} KB
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => downloadBackupJson(b.data, b.dateKey)}
                    className="min-h-[34px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 font-semibold"
                  >
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await onReplaceDb(b.data);
                      setStatusBanner(`Restored snapshot from ${b.dateKey}`);
                    }}
                    className="min-h-[34px] px-2.5 rounded-lg bg-teal-600 text-white font-semibold"
                  >
                    Restore
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 2. TAILSCALE MULTI-PHONE SYNC */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        <div>
          <h3 className="text-base font-extrabold flex items-center gap-2">
            <Network className="w-5 h-5 text-sky-600" />
            <span>Tailscale Multi-Phone Sync</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Use this app across multiple phones securely over Tailscale private VPN. Other phones can open the Tailscale URL below or connect as a Client.
          </p>
        </div>

        {netInfo && (netInfo.tailscaleIps.length > 0 || netInfo.lanIps.length > 0) && (
          <div className="space-y-2 p-3 rounded-xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-xs">
            <div className="font-bold text-sky-900 dark:text-sky-200">Detected Host URLs for Other Phones:</div>
            {[...netInfo.tailscaleIps, ...netInfo.lanIps].map((ep) => (
              <div key={ep.url} className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold">
                  {ep.url} <span className="text-slate-500 font-sans">({ep.name})</span>
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(ep.url);
                      setCopiedUrl(ep.url);
                      setTimeout(() => setCopiedUrl(''), 1500);
                    } catch {
                      // ignore
                    }
                  }}
                  className="min-h-[32px] px-2.5 rounded-lg bg-white dark:bg-slate-800 border border-sky-300 dark:border-sky-700 font-bold inline-flex items-center gap-1"
                >
                  {copiedUrl === ep.url ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUrl === ep.url ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Device Mode</label>
            <select
              value={tsSettings.mode}
              onChange={(e) => handleTailscaleSave({mode: e.target.value as TailscaleSettings['mode']})}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
            >
              <option value="host">Host (Primary Device)</option>
              <option value="client">Client Phone (Connect to Tailscale Host)</option>
              <option value="standalone">Standalone Offline Only</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold mb-1">Tailscale Host URL (For Client Phones)</label>
            <input
              type="url"
              value={tsSettings.serverUrl}
              onChange={(e) => handleTailscaleSave({serverUrl: e.target.value})}
              placeholder="e.g. http://100.80.12.5:3000"
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePushSync}
            className="min-h-[42px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Push Local DB to Tailscale</span>
          </button>
          <button
            type="button"
            onClick={handlePullSync}
            className="min-h-[42px] px-4 rounded-xl border border-sky-600 text-sky-700 dark:text-sky-300 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Pull DB from Tailscale Host</span>
          </button>
        </div>
      </div>

      {/* 3. SHOP INFO, DARK MODE & SECURITY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <form
          onSubmit={handleSaveShop}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
        >
          <h3 className="text-sm font-bold">Pharmacy Info &amp; Print Size</h3>
          <input
            type="text"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            placeholder="Pharmacy Name"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={shopPhone}
              onChange={(e) => setShopPhone(e.target.value)}
              placeholder="Phone"
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
            />
            <select
              value={printSize}
              onChange={(e) => setPrintSize(e.target.value as PharmacyDB['shopInfo']['printSize'])}
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="POS80">POS 80mm</option>
              <option value="POS58">POS 58mm</option>
              <option value="A5">A5</option>
              <option value="A4">A4</option>
            </select>
          </div>
          <input
            type="text"
            value={shopAddress}
            onChange={(e) => setShopAddress(e.target.value)}
            placeholder="Address"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
          <input
            type="text"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            placeholder="Default Doctor Name (Rx)"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />
          <button type="submit" className="w-full min-h-[44px] rounded-xl bg-teal-600 text-white font-bold text-sm">
            Save Shop Settings
          </button>
        </form>

        <div className="space-y-4">
          <form
            onSubmit={handleUpdateCredentials}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
          >
            <h3 className="text-sm font-bold flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-teal-600" />
              <span>Password &amp; Forgot-Password PIN ({user.username})</span>
            </h3>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Login Password (leave blank to keep current)"
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
            <input
              type="text"
              value={recoveryPin}
              onChange={(e) => setRecoveryPin(e.target.value)}
              placeholder="Recovery PIN for Forgot Password"
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
            />
            <button type="submit" className="w-full min-h-[44px] rounded-xl bg-slate-900 dark:bg-slate-700 text-white font-bold text-sm">
              Update Security Settings
            </button>
          </form>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">Display Theme</span>
              <button
                type="button"
                onClick={onToggleDark}
                className="min-h-[42px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold inline-flex items-center gap-2"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                <span>{darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
              </button>
            </div>
            <PWAInstallButton />
          </div>
        </div>
      </div>
    </div>
  );
};
