import {getBdMedicines} from '../data/bdMedicines';
import type {
  BackupEntry,
  Customer,
  Medicine,
  PharmacyDB,
  ShopInfo,
  Supplier,
  TailscaleSettings,
  UserAccount,
} from '../types/pharmacy';

export const ALL_MODULES = [
  'dashboard',
  'pos',
  'purchase',
  'po',
  'prescription',
  'stock',
  'receipts',
  'income_expense',
  'parties',
  'employees',
  'personal',
  'reports',
  'users_work',
  'settings',
];

const IDB_NAME = 'PharmaCareOfflineDB';
const IDB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_BACKUPS = 'backups';
const DB_KEY = 'main_db';
const DIR_HANDLE_KEY = 'backup_dir_handle';
const FILE_HANDLE_KEY = 'backup_file_handle';
const TAILSCALE_LS_KEY = 'pc_tailscale_settings';
const BACKUP_META_LS_KEY = 'pc_backup_meta';

export interface BackupMeta {
  lastBackupAt: number;
  lastBackupStatus: string;
  targetType: 'internal' | 'directory' | 'file';
  targetName: string;
  retainedCount: number;
}

function openIDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KV)) {
        db.createObjectStore(STORE_KV);
      }
      if (!db.objectStoreNames.contains(STORE_BACKUPS)) {
        db.createObjectStore(STORE_BACKUPS, {keyPath: 'dateKey'});
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet<T>(storeName: string, key: IDBValidKey): Promise<T | undefined> {
  const db = await openIDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut(storeName: string, value: unknown, key?: IDBValidKey): Promise<void> {
  const db = await openIDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = key !== undefined ? store.put(value, key) : store.put(value);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function idbDelete(storeName: string, key: IDBValidKey): Promise<void> {
  const db = await openIDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    const req = store.delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function idbGetAll<T>(storeName: string): Promise<T[]> {
  const db = await openIDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result || []) as T[]);
    req.onerror = () => reject(req.error);
  });
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createInitialShopInfo(): ShopInfo {
  return {
    name: 'PharmaCare Pro Pharmacy',
    tagline: 'Trusted Care & Genuine Medicine',
    phone: '01700-000000',
    address: 'Main Road, Dhaka',
    licenseNo: 'DL-00001',
    printSize: 'POS80',
    footerNote: 'Thank you for visiting. Get well soon!',
    doctorName: 'Dr. M. Rahman',
    doctorDegree: 'MBBS, BCS (Health)',
  };
}

function buildStarterMedicines(): Medicine[] {
  const catalog = getBdMedicines();
  const futureExp = (months: number) => {
    const d = new Date();
    d.setMonth(d.getMonth() + months);
    return d.toISOString().slice(0, 10);
  };
  const starterStocks: Record<string, {stock: number; threshold: number; expiry: string; rack: string}> = {
    'Napa 500mg Tablet': {stock: 240, threshold: 50, expiry: futureExp(14), rack: 'A-1'},
    'Napa Extend 665mg Tablet': {stock: 120, threshold: 30, expiry: futureExp(10), rack: 'A-1'},
    'Seclo 20mg Capsule': {stock: 180, threshold: 40, expiry: futureExp(12), rack: 'B-2'},
    'Sergel 20mg Capsule': {stock: 150, threshold: 40, expiry: futureExp(8), rack: 'B-3'},
    'Monas 10mg Tablet': {stock: 14, threshold: 20, expiry: futureExp(6), rack: 'C-1'},
    'Zimax 500mg Tablet': {stock: 18, threshold: 20, expiry: futureExp(1), rack: 'C-4'},
    'Orsaline-N Sachet': {stock: 100, threshold: 30, expiry: futureExp(18), rack: 'D-1'},
    'Fexo 120mg Tablet': {stock: 80, threshold: 20, expiry: futureExp(11), rack: 'C-2'},
  };

  return catalog.map((item, idx) => {
    const starter = starterStocks[item.name];
    return {
      id: idx + 1,
      code: `MED-${String(idx + 1).padStart(5, '0')}`,
      name: item.name,
      brand: item.brand,
      generic: item.generic,
      pcsPerBox: item.pcsPerBox,
      buyPrice: item.buyPrice,
      sellPrice: item.sellPrice,
      stockPcs: starter ? starter.stock : 0,
      lowStockThreshold: starter ? starter.threshold : 20,
      expiry: starter ? starter.expiry : '',
      rack: starter ? starter.rack : '',
      isCatalog: !starter,
    };
  });
}

export function createInitialDB(): PharmacyDB {
  const defaultCustomer: Customer = {
    id: 1,
    code: 'C-0001',
    name: 'Walk-in Customer',
    phone: '',
    address: 'Cash Counter',
    openingDue: 0,
    due: 0,
    isDefault: true,
    createdAt: new Date().toISOString(),
  };

  const defaultSupplier: Supplier = {
    id: 1,
    code: 'S-0001',
    name: 'Default Supplier',
    company: 'General Pharma Depot',
    phone: '',
    address: 'Local Market',
    openingDue: 0,
    due: 0,
    isDefault: true,
    createdAt: new Date().toISOString(),
  };

  const defaultAdmin: UserAccount = {
    id: 1,
    name: 'Administrator',
    username: 'admin',
    password: '123',
    role: 'Admin',
    employeeId: null,
    recoveryPin: '9999',
    securityQuestion: 'Default Pharmacy Recovery PIN?',
    securityAnswer: '9999',
    active: true,
    permissions: [...ALL_MODULES],
  };

  return {
    version: 1,
    updatedAt: Date.now(),
    medicines: buildStarterMedicines(),
    customers: [defaultCustomer],
    suppliers: [defaultSupplier],
    sales: [],
    purchases: [],
    purchaseOrders: [],
    salesReturns: [],
    purchaseReturns: [],
    dueHistory: [],
    supplierPayments: [],
    expenses: [],
    incomes: [],
    transfers: [],
    ownerLedger: [],
    prescriptions: [],
    employees: [],
    salaryRecords: [],
    users: [defaultAdmin],
    activityLogs: [],
    shopInfo: createInitialShopInfo(),
  };
}

export function normalizeDB(raw: Partial<PharmacyDB> | null | undefined): PharmacyDB {
  const base = createInitialDB();
  if (!raw || typeof raw !== 'object') return base;

  const customers = Array.isArray(raw.customers) && raw.customers.length ? raw.customers : base.customers;
  if (!customers.some((c) => c.id === 1 || c.isDefault)) {
    customers.unshift(base.customers[0]);
  }

  const suppliers = Array.isArray(raw.suppliers) && raw.suppliers.length ? raw.suppliers : base.suppliers;
  if (!suppliers.some((s) => s.id === 1 || s.isDefault)) {
    suppliers.unshift(base.suppliers[0]);
  }

  const users =
    Array.isArray(raw.users) && raw.users.length
      ? raw.users.map((u) => ({
          ...u,
          employeeId: u.employeeId ?? null,
          recoveryPin: u.recoveryPin || '9999',
          securityQuestion: u.securityQuestion || 'Recovery PIN?',
          securityAnswer: u.securityAnswer || u.recoveryPin || '9999',
          active: u.active !== false,
          permissions: Array.isArray(u.permissions) && u.permissions.length ? u.permissions : [...ALL_MODULES],
        }))
      : base.users;

  // Ensure medicines keep lowStockThreshold
  const medicines =
    Array.isArray(raw.medicines) && raw.medicines.length > 0
      ? raw.medicines.map((m) => ({
          ...m,
          pcsPerBox: Number(m.pcsPerBox) > 0 ? Number(m.pcsPerBox) : 10,
          lowStockThreshold: Number(m.lowStockThreshold) >= 0 && m.lowStockThreshold !== undefined ? Number(m.lowStockThreshold) : 20,
          stockPcs: Number(m.stockPcs || 0),
          buyPrice: Number(m.buyPrice || 0),
          sellPrice: Number(m.sellPrice || 0),
        }))
      : base.medicines;

  return {
    ...base,
    ...raw,
    medicines,
    customers,
    suppliers,
    users,
    sales: Array.isArray(raw.sales) ? raw.sales : [],
    purchases: Array.isArray(raw.purchases) ? raw.purchases : [],
    purchaseOrders: Array.isArray(raw.purchaseOrders) ? raw.purchaseOrders : [],
    salesReturns: Array.isArray(raw.salesReturns) ? raw.salesReturns : [],
    purchaseReturns: Array.isArray(raw.purchaseReturns) ? raw.purchaseReturns : [],
    dueHistory: Array.isArray(raw.dueHistory) ? raw.dueHistory : [],
    supplierPayments: Array.isArray(raw.supplierPayments) ? raw.supplierPayments : [],
    expenses: Array.isArray(raw.expenses) ? raw.expenses : [],
    incomes: Array.isArray(raw.incomes) ? raw.incomes : [],
    transfers: Array.isArray(raw.transfers) ? raw.transfers : [],
    ownerLedger: Array.isArray(raw.ownerLedger) ? raw.ownerLedger : [],
    prescriptions: Array.isArray(raw.prescriptions) ? raw.prescriptions : [],
    employees: Array.isArray(raw.employees) ? raw.employees : [],
    salaryRecords: Array.isArray(raw.salaryRecords) ? raw.salaryRecords : [],
    activityLogs: Array.isArray(raw.activityLogs) ? raw.activityLogs : [],
    shopInfo: {...base.shopInfo, ...(raw.shopInfo || {})},
  };
}

export function recalcParties(db: PharmacyDB): PharmacyDB {
  const custDueMap = new Map<number, number>();
  for (const c of db.customers) {
    custDueMap.set(c.id, Number(c.openingDue || 0));
  }
  for (const s of db.sales) {
    if (s.customerId) {
      custDueMap.set(s.customerId, (custDueMap.get(s.customerId) || 0) + Number(s.due || 0));
    }
  }
  for (const r of db.dueHistory) {
    if (r.customerId) {
      custDueMap.set(r.customerId, (custDueMap.get(r.customerId) || 0) - Number(r.amount || 0));
    }
  }

  const supDueMap = new Map<number, number>();
  for (const s of db.suppliers) {
    supDueMap.set(s.id, Number(s.openingDue || 0));
  }
  for (const p of db.purchases) {
    if (p.supplierId) {
      supDueMap.set(p.supplierId, (supDueMap.get(p.supplierId) || 0) + Number(p.due || 0));
    }
  }
  for (const sp of db.supplierPayments) {
    if (sp.supplierId) {
      supDueMap.set(sp.supplierId, (supDueMap.get(sp.supplierId) || 0) - Number(sp.amount || 0));
    }
  }

  return {
    ...db,
    customers: db.customers.map((c) => ({
      ...c,
      due: Math.max(0, Number((custDueMap.get(c.id) || 0).toFixed(2))),
    })),
    suppliers: db.suppliers.map((s) => ({
      ...s,
      due: Math.max(0, Number((supDueMap.get(s.id) || 0).toFixed(2))),
    })),
  };
}

export async function loadDB(): Promise<PharmacyDB> {
  try {
    const stored = await idbGet<PharmacyDB>(STORE_KV, DB_KEY);
    if (stored) {
      return normalizeDB(stored);
    }
  } catch {
    // Fallback to localStorage if IDB is unavailable
  }

  try {
    const lsRaw = localStorage.getItem('pc_fallback_db');
    if (lsRaw) {
      return normalizeDB(JSON.parse(lsRaw) as PharmacyDB);
    }
  } catch {
    // ignore
  }

  const initial = createInitialDB();
  await saveDB(initial);
  return initial;
}

export async function saveDB(db: PharmacyDB): Promise<PharmacyDB> {
  const stamped: PharmacyDB = {
    ...db,
    updatedAt: Date.now(),
  };
  try {
    await idbPut(STORE_KV, stamped, DB_KEY);
  } catch {
    try {
      localStorage.setItem('pc_fallback_db', JSON.stringify(stamped));
    } catch {
      // ignore quota error
    }
  }
  return stamped;
}

// ==========================================
// 7-DAY RETENTION AUTO-BACKUP SYSTEM
// ==========================================
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function getBackupMeta(): BackupMeta {
  try {
    const raw = localStorage.getItem(BACKUP_META_LS_KEY);
    if (raw) return JSON.parse(raw) as BackupMeta;
  } catch {
    // ignore
  }
  return {
    lastBackupAt: 0,
    lastBackupStatus: 'Ready',
    targetType: 'internal',
    targetName: 'Device Offline Vault (7-Day Auto-Prune)',
    retainedCount: 0,
  };
}

function setBackupMeta(meta: BackupMeta): void {
  try {
    localStorage.setItem(BACKUP_META_LS_KEY, JSON.stringify(meta));
  } catch {
    // ignore
  }
}

export async function listBackups(): Promise<BackupEntry[]> {
  try {
    const all = await idbGetAll<BackupEntry>(STORE_BACKUPS);
    return all.sort((a, b) => b.dateKey.localeCompare(a.dateKey));
  } catch {
    return [];
  }
}

export async function pruneSevenDayBackups(): Promise<number> {
  const entries = await listBackups();
  const cutoff = Date.now() - SEVEN_DAYS_MS;
  let pruned = 0;
  for (const entry of entries) {
    const parsedDay = Date.parse(`${entry.dateKey}T23:59:59Z`);
    const effectiveMs = Number.isNaN(parsedDay) ? entry.savedAt : Math.max(parsedDay, entry.savedAt);
    if (effectiveMs < cutoff) {
      await idbDelete(STORE_BACKUPS, entry.dateKey);
      pruned++;
    }
  }
  return pruned;
}

export async function pickBackupDirectory(): Promise<{ok: boolean; name?: string; msg?: string}> {
  const w = window as unknown as {
    showDirectoryPicker?: (opts?: {mode?: 'read' | 'readwrite'}) => Promise<FileSystemDirectoryHandle>;
  };
  if (!w.showDirectoryPicker) {
    return {
      ok: false,
      msg: 'Directory picker is not supported in this browser; try choosing a Backup File instead or using Chrome on Android/Desktop.',
    };
  }
  try {
    const handle = await w.showDirectoryPicker({mode: 'readwrite'});
    await idbPut(STORE_KV, handle, DIR_HANDLE_KEY);
    await idbDelete(STORE_KV, FILE_HANDLE_KEY);
    const prev = getBackupMeta();
    setBackupMeta({...prev, targetType: 'directory', targetName: handle.name});
    return {ok: true, name: handle.name};
  } catch (err) {
    return {ok: false, msg: (err as Error).message};
  }
}

export async function pickBackupFile(): Promise<{ok: boolean; name?: string; msg?: string}> {
  const w = window as unknown as {
    showSaveFilePicker?: (opts?: unknown) => Promise<FileSystemFileHandle>;
  };
  if (!w.showSaveFilePicker) {
    return {
      ok: false,
      msg: 'Direct file picker is not supported in this browser. Offline 7-day auto-backups still run safely inside the app & you can download JSON anytime.',
    };
  }
  try {
    const handle = await w.showSaveFilePicker({
      suggestedName: 'pharmacare-auto-backup.json',
      types: [{description: 'PharmaCare Backup JSON', accept: {'application/json': ['.json']}}],
    });
    await idbPut(STORE_KV, handle, FILE_HANDLE_KEY);
    await idbDelete(STORE_KV, DIR_HANDLE_KEY);
    const prev = getBackupMeta();
    setBackupMeta({...prev, targetType: 'file', targetName: handle.name});
    return {ok: true, name: handle.name};
  } catch (err) {
    return {ok: false, msg: (err as Error).message};
  }
}

export async function clearCustomBackupTarget(): Promise<void> {
  await idbDelete(STORE_KV, DIR_HANDLE_KEY);
  await idbDelete(STORE_KV, FILE_HANDLE_KEY);
  const prev = getBackupMeta();
  setBackupMeta({...prev, targetType: 'internal', targetName: 'Device Offline Vault (7-Day Auto-Prune)'});
}

async function ensureFsPermission(
  handle: FileSystemHandle & {
    queryPermission?: (opts: {mode: 'readwrite'}) => Promise<PermissionState>;
    requestPermission?: (opts: {mode: 'readwrite'}) => Promise<PermissionState>;
  },
): Promise<boolean> {
  if (!handle.queryPermission) return true;
  const current = await handle.queryPermission({mode: 'readwrite'});
  if (current === 'granted') return true;
  return false;
}

export async function runAutoBackup(db: PharmacyDB, source: 'auto' | 'manual' = 'auto'): Promise<BackupMeta> {
  const dateKey = todayIso();
  const compactJson = JSON.stringify(db);
  const entry: BackupEntry = {
    dateKey,
    savedAt: Date.now(),
    sizeBytes: compactJson.length,
    source,
    data: db,
  };

  await idbPut(STORE_BACKUPS, entry);
  await pruneSevenDayBackups();
  const retained = await listBackups();

  let targetType: BackupMeta['targetType'] = 'internal';
  let targetName = 'Device Offline Vault (7-Day Auto-Prune)';
  let statusNote = `Saved ${dateKey} (${retained.length}/7 days kept)`;

  try {
    const dirHandle = await idbGet<
      FileSystemDirectoryHandle & {
        queryPermission?: (o: {mode: 'readwrite'}) => Promise<PermissionState>;
        values?: () => AsyncIterableIterator<FileSystemHandle>;
      }
    >(STORE_KV, DIR_HANDLE_KEY);

    if (dirHandle && (await ensureFsPermission(dirHandle))) {
      targetType = 'directory';
      targetName = dirHandle.name;
      const dailyName = `pharmacare-backup-${dateKey}.json`;
      const fh = await dirHandle.getFileHandle(dailyName, {create: true});
      const writable = await fh.createWritable();
      await writable.write(JSON.stringify(db, null, 2));
      await writable.close();

      const latestFh = await dirHandle.getFileHandle('pharmacare-latest.json', {create: true});
      const latestW = await latestFh.createWritable();
      await latestW.write(JSON.stringify(db, null, 2));
      await latestW.close();

      // Auto-remove files older than 7 days in user-picked directory
      if (dirHandle.values) {
        const cutoff = Date.now() - SEVEN_DAYS_MS;
        for await (const item of dirHandle.values()) {
          if (item.kind === 'file' && item.name.startsWith('pharmacare-backup-') && item.name.endsWith('.json')) {
            const dStr = item.name.replace('pharmacare-backup-', '').replace('.json', '');
            const ms = Date.parse(`${dStr}T23:59:59Z`);
            if (!Number.isNaN(ms) && ms < cutoff) {
              await dirHandle.removeEntry(item.name);
            }
          }
        }
      }
      statusNote = `Synced to folder "${dirHandle.name}" (${dateKey})`;
    } else {
      const fileHandle = await idbGet<
        FileSystemFileHandle & {queryPermission?: (o: {mode: 'readwrite'}) => Promise<PermissionState>}
      >(STORE_KV, FILE_HANDLE_KEY);
      if (fileHandle && (await ensureFsPermission(fileHandle))) {
        targetType = 'file';
        targetName = fileHandle.name;
        const writable = await fileHandle.createWritable();
        const bundle = {
          updatedAt: Date.now(),
          retentionDays: 7,
          latest: db,
          dailyKeys: retained.map((r) => ({dateKey: r.dateKey, savedAt: r.savedAt})),
          snapshots: retained.map((r) => ({dateKey: r.dateKey, savedAt: r.savedAt, data: r.data})),
        };
        await writable.write(JSON.stringify(bundle));
        await writable.close();
        statusNote = `Written to "${fileHandle.name}" (${retained.length}d history)`;
      }
    }
  } catch (err) {
    statusNote = `Saved locally (file write skipped: ${(err as Error).message})`;
  }

  // Also mirror to local host /api/backup if available & online
  try {
    const ts = getTailscaleSettings();
    const isHttpOrigin = typeof window !== 'undefined' && window.location.protocol.startsWith('http');
    const baseUrl = ts.mode === 'client' && ts.serverUrl ? ts.serverUrl.replace(/\/$/, '') : '';
    if (navigator.onLine && (baseUrl || isHttpOrigin)) {
      await fetch(`${baseUrl}/api/backup`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({data: db}),
      }).catch(() => {});
    }
  } catch {
    // ignore offline errors
  }

  const meta: BackupMeta = {
    lastBackupAt: Date.now(),
    lastBackupStatus: statusNote,
    targetType,
    targetName,
    retainedCount: retained.length,
  };
  setBackupMeta(meta);
  return meta;
}

export function downloadBackupJson(db: PharmacyDB, label = todayIso()): void {
  const blob = new Blob([JSON.stringify(db, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pharmacare-backup-${label}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function extractImportedDB(parsed: unknown): PharmacyDB | null {
  if (!parsed || typeof parsed !== 'object') return null;
  const obj = parsed as Record<string, unknown>;
  if (obj.latest && typeof obj.latest === 'object') {
    return normalizeDB(obj.latest as Partial<PharmacyDB>);
  }
  if (obj.data && typeof obj.data === 'object') {
    return normalizeDB(obj.data as Partial<PharmacyDB>);
  }
  return normalizeDB(obj as Partial<PharmacyDB>);
}

// ==========================================
// TAILSCALE MULTI-PHONE SYNC SETTINGS
// ==========================================
export function getTailscaleSettings(): TailscaleSettings {
  try {
    const raw = localStorage.getItem(TAILSCALE_LS_KEY);
    if (raw) return JSON.parse(raw) as TailscaleSettings;
  } catch {
    // ignore
  }
  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  const isTailscaleHost = /^100\.(6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\./.test(host);
  return {
    mode: isTailscaleHost ? 'client' : 'host',
    serverUrl: isTailscaleHost ? window.location.origin : '',
    autoSync: true,
    lastSyncedAt: 0,
  };
}

export function saveTailscaleSettings(settings: TailscaleSettings): void {
  try {
    localStorage.setItem(TAILSCALE_LS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export async function pushDbToTailscale(db: PharmacyDB, settings: TailscaleSettings): Promise<boolean> {
  if (!settings.autoSync || settings.mode === 'standalone') return false;
  const isHttpOrigin = typeof window !== 'undefined' && window.location.protocol.startsWith('http');
  const baseUrl = settings.mode === 'client' && settings.serverUrl ? settings.serverUrl.replace(/\/$/, '') : '';
  if (!baseUrl && !isHttpOrigin) return false;
  try {
    const res = await fetch(`${baseUrl}/api/db`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({data: db, updatedAt: db.updatedAt}),
    });
    if (res.ok) {
      saveTailscaleSettings({...settings, lastSyncedAt: Date.now()});
      return true;
    }
  } catch {
    // offline
  }
  return false;
}

export async function pullDbFromTailscale(
  settings: TailscaleSettings,
): Promise<{ok: boolean; data?: PharmacyDB; updatedAt?: number}> {
  if (settings.mode === 'standalone') return {ok: false};
  const isHttpOrigin = typeof window !== 'undefined' && window.location.protocol.startsWith('http');
  const baseUrl = settings.mode === 'client' && settings.serverUrl ? settings.serverUrl.replace(/\/$/, '') : '';
  if (!baseUrl && !isHttpOrigin) return {ok: false};
  try {
    const res = await fetch(`${baseUrl}/api/db`);
    if (!res.ok) return {ok: false};
    const json = (await res.json()) as {exists?: boolean; data?: Partial<PharmacyDB>; updatedAt?: number};
    if (json.exists && json.data) {
      saveTailscaleSettings({...settings, lastSyncedAt: Date.now()});
      return {ok: true, data: normalizeDB(json.data), updatedAt: json.updatedAt || 0};
    }
  } catch {
    // offline
  }
  return {ok: false};
}
