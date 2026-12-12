import {useCallback, useEffect, useRef, useState} from 'react';
import {AppShell} from './components/AppShell';
import {DashboardView} from './components/DashboardView';
import {LicenseGate} from './components/LicenseGate';
import {LoginScreen} from './components/LoginScreen';
import {
  EmployeesView,
  PartiesView,
  PersonalAccountView,
  ReportsView,
  UsersWorkView,
} from './components/ManagementViews';
import {
  IncomeExpenseView,
  PrescriptionView,
  PurchaseOrderView,
  ReceiptsPaymentsView,
} from './components/OperationsViews';
import {PosSalesView} from './components/PosSalesView';
import {PurchaseView} from './components/PurchaseView';
import {SettingsBackupView} from './components/SettingsBackupView';
import {type SharePayload, SharePrintModal} from './components/SharePrintModal';
import {StockView} from './components/StockView';
import type {Lang} from './lib/i18n';
import {type LicenseStatus, getLicenseState} from './lib/license';
import {
  type BackupMeta,
  getBackupMeta,
  getTailscaleSettings,
  loadDB,
  pullDbFromTailscale,
  pushDbToTailscale,
  recalcParties,
  runAutoBackup,
  saveDB,
} from './lib/storage';
import type {AppSection, PharmacyDB, UserAccount} from './types/pharmacy';

export default function App() {
  const [db, setDb] = useState<PharmacyDB | null>(null);
  const dbRef = useRef<PharmacyDB | null>(null);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [section, setSection] = useState<AppSection>('dashboard');
  const [stockFilter, setStockFilter] = useState<string | undefined>(undefined);
  const [sharePayload, setSharePayload] = useState<SharePayload | null>(null);
  const [backupMeta, setBackupMeta] = useState<BackupMeta>(() => getBackupMeta());
  const [licenseStatus, setLicenseStatus] = useState<LicenseStatus>(() => getLicenseState());

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pc_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem('pc_lang') === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('pc_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('pc_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Initial offline DB boot + optional Tailscale sync pull
  useEffect(() => {
    let mounted = true;
    (async () => {
      const local = await loadDB();
      if (!mounted) return;
      dbRef.current = local;
      setDb(local);

      try {
        const savedUid = sessionStorage.getItem('pc_user_id');
        if (savedUid) {
          const found = local.users.find((u) => u.id === Number(savedUid) && u.active !== false);
          if (found) setUser(found);
        }
      } catch {
        // ignore
      }

      // If connected as a Tailscale client, pull latest if newer
      const ts = getTailscaleSettings();
      if (ts.autoSync && ts.mode === 'client' && ts.serverUrl && navigator.onLine) {
        const remote = await pullDbFromTailscale(ts);
        if (mounted && remote.ok && remote.data && (remote.updatedAt || 0) > local.updatedAt) {
          const saved = await saveDB(remote.data);
          dbRef.current = saved;
          setDb(saved);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // 1-Minute Auto-Backup + 7-Day Auto-Pruning Interval
  useEffect(() => {
    if (!db) return;
    const runTimer = async () => {
      if (!dbRef.current) return;
      const meta = await runAutoBackup(dbRef.current, 'auto');
      setBackupMeta(meta);
    };
    const interval = setInterval(runTimer, 60_000);
    return () => clearInterval(interval);
  }, [Boolean(db)]);

  // Periodic Tailscale background sync (every 15s when configured & online)
  useEffect(() => {
    if (!db) return;
    const syncTimer = setInterval(async () => {
      const ts = getTailscaleSettings();
      if (!ts.autoSync || ts.mode !== 'client' || !ts.serverUrl || !navigator.onLine) return;
      const remote = await pullDbFromTailscale(ts);
      if (remote.ok && remote.data && dbRef.current && (remote.updatedAt || 0) > dbRef.current.updatedAt) {
        const saved = await saveDB(remote.data);
        dbRef.current = saved;
        setDb(saved);
      }
    }, 15_000);
    return () => clearInterval(syncTimer);
  }, [Boolean(db)]);

  const handleUpdateDb = useCallback(
    async (
      updater: (prev: PharmacyDB) => PharmacyDB,
      actionLog?: {module: string; voucherNo: string; amount: number; summary: string},
    ) => {
      const current = dbRef.current;
      if (!current) return;
      let next = recalcParties(updater(current));
      if (actionLog && user) {
        next = {
          ...next,
          activityLogs: [
            {
              id: Date.now(),
              timestamp: new Date().toISOString(),
              userId: user.id,
              userName: user.name,
              role: user.role,
              via: 'Mobile/PWA',
              ...actionLog,
            },
            ...next.activityLogs.slice(0, 299),
          ],
        };
      }
      const saved = await saveDB(next);
      dbRef.current = saved;
      setDb(saved);

      // Update logged-in user copy if modified
      if (user) {
        const updatedSelf = saved.users.find((u) => u.id === user.id);
        if (updatedSelf) setUser(updatedSelf);
      }

      // Trigger backup snapshot & Tailscale push asynchronously
      runAutoBackup(saved, 'auto').then(setBackupMeta).catch(() => {});
      pushDbToTailscale(saved, getTailscaleSettings()).catch(() => {});
    },
    [user],
  );

  const handleReplaceDb = useCallback(async (nextDb: PharmacyDB) => {
    const saved = await saveDB(recalcParties(nextDb));
    dbRef.current = saved;
    setDb(saved);
    const meta = await runAutoBackup(saved, 'manual');
    setBackupMeta(meta);
    pushDbToTailscale(saved, getTailscaleSettings()).catch(() => {});
  }, []);

  const handleResetPassword = async (userId: number, newPassword: string) => {
    if (!dbRef.current) return;
    const next: PharmacyDB = {
      ...dbRef.current,
      users: dbRef.current.users.map((u) => (u.id === userId ? {...u, password: newPassword} : u)),
    };
    const saved = await saveDB(next);
    dbRef.current = saved;
    setDb(saved);
    pushDbToTailscale(saved, getTailscaleSettings()).catch(() => {});
  };

  const handleLicenseActivated = async (nextStatus: LicenseStatus, shopNameFromKey?: string) => {
    setLicenseStatus(nextStatus);
    if (shopNameFromKey && dbRef.current && shopNameFromKey.trim()) {
      const nextDb: PharmacyDB = {
        ...dbRef.current,
        shopInfo: {...dbRef.current.shopInfo, name: shopNameFromKey.trim()},
      };
      const saved = await saveDB(nextDb);
      dbRef.current = saved;
      setDb(saved);
    }
  };

  if (!db) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-sm font-semibold">
        Loading Offline Pharmacy Vault...
      </div>
    );
  }

  if (!licenseStatus.valid) {
    return (
      <LicenseGate
        status={licenseStatus}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        onActivated={handleLicenseActivated}
      />
    );
  }

  if (!user) {
    return (
      <LoginScreen
        shopName={db.shopInfo.name}
        users={db.users}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        onLogin={(loggedUser) => {
          setUser(loggedUser);
          try {
            sessionStorage.setItem('pc_user_id', String(loggedUser.id));
          } catch {
            // ignore
          }
        }}
        onResetPassword={handleResetPassword}
      />
    );
  }

  const navigate = (sec: AppSection, subTab?: string) => {
    setStockFilter(subTab);
    setSection(sec);
  };

  return (
    <AppShell
      section={section}
      onSelectSection={(s) => navigate(s)}
      shopName={db.shopInfo.name}
      user={user}
      lang={lang}
      onToggleLang={() => setLang((l) => (l === 'en' ? 'bn' : 'en'))}
      darkMode={darkMode}
      onToggleDark={() => setDarkMode((d) => !d)}
      onLogout={() => {
        setUser(null);
        try {
          sessionStorage.removeItem('pc_user_id');
        } catch {
          // ignore
        }
      }}
    >
      {section === 'dashboard' && (
        <DashboardView
          db={db}
          lang={lang}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
          backupMeta={backupMeta}
          onNavigate={navigate}
        />
      )}
      {section === 'pos' && (
        <PosSalesView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'purchase' && (
        <PurchaseView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'po' && (
        <PurchaseOrderView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'prescription' && (
        <PrescriptionView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'stock' && (
        <StockView db={db} initialFilter={stockFilter} onUpdateDb={handleUpdateDb} />
      )}
      {section === 'receipts' && (
        <ReceiptsPaymentsView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'income_expense' && (
        <IncomeExpenseView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'parties' && (
        <PartiesView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'employees' && (
        <EmployeesView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'personal' && (
        <PersonalAccountView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'reports' && (
        <ReportsView db={db} user={user} onUpdateDb={handleUpdateDb} onShare={setSharePayload} />
      )}
      {section === 'users_work' && (
        <UsersWorkView
          db={db}
          user={user}
          onUpdateDb={handleUpdateDb}
          onShare={setSharePayload}
          maxUsers={licenseStatus.info?.maxUsers ?? 'UNLIMITED'}
        />
      )}
      {section === 'settings' && (
        <SettingsBackupView
          db={db}
          user={user}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((d) => !d)}
          backupMeta={backupMeta}
          onBackupMetaChange={setBackupMeta}
          licenseStatus={licenseStatus}
          onLicenseActivated={handleLicenseActivated}
          onReplaceDb={handleReplaceDb}
          onUpdateDb={handleUpdateDb}
        />
      )}

      <SharePrintModal payload={sharePayload} onClose={() => setSharePayload(null)} />
    </AppShell>
  );
}
