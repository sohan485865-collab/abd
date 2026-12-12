import {AlertTriangle, Clock, Edit3, Package, Plus, ScanBarcode, Search} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {daysUntilExpiry, isExpiringMed, isLowStockMed} from '../lib/analytics';
import type {Medicine, PharmacyDB} from '../types/pharmacy';
import {BarcodeScannerModal} from './BarcodeScannerModal';
import {DraggableModal} from './DraggableModal';

interface StockViewProps {
  db: PharmacyDB;
  initialFilter?: string;
  onUpdateDb: (
    updater: (prev: PharmacyDB) => PharmacyDB,
    actionLog?: {module: string; voucherNo: string; amount: number; summary: string},
  ) => Promise<void>;
}

export const StockView: React.FC<StockViewProps> = ({db, initialFilter, onUpdateDb}) => {
  const [tab, setTab] = useState<'current' | 'low' | 'expiry' | 'catalog'>(
    initialFilter === 'low' ? 'low' : initialFilter === 'expiry' ? 'expiry' : 'current',
  );
  const [query, setQuery] = useState('');

  // Add / Edit Medicine Draggable Popup
  const [editOpen, setEditOpen] = useState(false);
  const [editingMed, setEditingMed] = useState<Partial<Medicine>>({});
  const [scannerOpen, setScannerOpen] = useState(false);

  const openEditor = (med?: Medicine) => {
    if (med) {
      setEditingMed({...med});
    } else {
      const nextId = Math.max(0, ...db.medicines.map((m) => m.id)) + 1;
      setEditingMed({
        id: 0,
        code: `MED-${String(nextId).padStart(5, '0')}`,
        name: '',
        brand: '',
        generic: '',
        rack: '',
        pcsPerBox: 10,
        buyPrice: 0,
        sellPrice: 0,
        stockPcs: 0,
        lowStockThreshold: 20,
        expiry: '',
        isCatalog: false,
      });
    }
    setEditOpen(true);
  };

  const handleSaveMed = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMed.name?.trim()) return;

    const isNew = !editingMed.id;
    const nextId = isNew ? Math.max(0, ...db.medicines.map((m) => m.id)) + 1 : Number(editingMed.id);
    const savedMed: Medicine = {
      id: nextId,
      code: editingMed.code || `MED-${String(nextId).padStart(5, '0')}`,
      name: editingMed.name.trim(),
      brand: editingMed.brand?.trim() || 'Generic',
      generic: editingMed.generic?.trim() || '',
      barcode: editingMed.barcode?.trim() || '',
      rack: editingMed.rack?.trim() || '',
      pcsPerBox: Math.max(1, Number(editingMed.pcsPerBox || 10)),
      buyPrice: Math.max(0, Number(editingMed.buyPrice || 0)),
      sellPrice: Math.max(0, Number(editingMed.sellPrice || 0)),
      stockPcs: Math.max(0, Number(editingMed.stockPcs || 0)),
      lowStockThreshold: Math.max(0, Number(editingMed.lowStockThreshold ?? 20)),
      expiry: editingMed.expiry || '',
      isCatalog: false,
      updatedAt: new Date().toISOString(),
    };

    await onUpdateDb(
      (prev) => ({
        ...prev,
        medicines: isNew
          ? [savedMed, ...prev.medicines]
          : prev.medicines.map((m) => (m.id === savedMed.id ? savedMed : m)),
      }),
      {
        module: 'Stock / Medicine',
        voucherNo: savedMed.code,
        amount: 0,
        summary: `${savedMed.name} (Stk: ${savedMed.stockPcs}, Low≤${savedMed.lowStockThreshold})`,
      },
    );
    setEditOpen(false);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = db.medicines;
    if (tab === 'current') list = list.filter((m) => !m.isCatalog || m.stockPcs > 0);
    else if (tab === 'low') list = list.filter(isLowStockMed);
    else if (tab === 'expiry') list = list.filter((m) => isExpiringMed(m, 90)).sort((a, b) => daysUntilExpiry(a.expiry) - daysUntilExpiry(b.expiry));

    if (q) {
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.generic.toLowerCase().includes(q) ||
          m.brand.toLowerCase().includes(q) ||
          m.code.toLowerCase().includes(q) ||
          (m.barcode && m.barcode.toLowerCase().includes(q)),
      );
    }
    return list.slice(0, 120);
  }, [db.medicines, tab, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
          {(
            [
              {id: 'current', label: 'Current Stock', icon: Package},
              {id: 'low', label: 'Low Stock', icon: AlertTriangle},
              {id: 'expiry', label: 'Expiry (≤90d)', icon: Clock},
              {id: 'catalog', label: `BD Catalog (${db.medicines.length})`, icon: Search},
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`min-h-[40px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
                  tab === t.id ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => openEditor()}
          className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Medicine</span>
        </button>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search stock by medicine name, generic, brand, or code..."
          className="w-full min-h-[46px] pl-10 pr-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No medicines match this filter.</div>
        ) : (
          filtered.map((m) => {
            const dExp = daysUntilExpiry(m.expiry);
            const low = isLowStockMed(m);
            return (
              <div key={m.id} className="p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{m.name}</span>
                    {m.rack && (
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Rack {m.rack}</span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {m.generic} · {m.brand} · 1 Box={m.pcsPerBox}pc · Low≤{m.lowStockThreshold ?? 20}
                    {m.expiry ? ` · Exp: ${m.expiry} (${dExp <= 0 ? 'Expired' : `${dExp}d`})` : ''}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div
                      className={`font-mono font-extrabold text-sm ${
                        low ? 'text-amber-600 dark:text-amber-400' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {m.stockPcs} pcs
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      Buy ৳{m.buyPrice} · MRP ৳{m.sellPrice}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openEditor(m)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                    title="Edit stock, expiry & low-stock alert"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <DraggableModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title={editingMed.id ? 'Edit Medicine & Thresholds' : 'Add New Medicine'}
        subtitle="Set stock pieces, box conversion, expiry date & low stock alert"
        size="md"
      >
        <form onSubmit={handleSaveMed} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Medicine Name *</label>
              <input
                type="text"
                required
                value={editingMed.name || ''}
                onChange={(e) => setEditingMed((p) => ({...p, name: e.target.value}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Generic Name</label>
              <input
                type="text"
                value={editingMed.generic || ''}
                onChange={(e) => setEditingMed((p) => ({...p, generic: e.target.value}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Company / Brand</label>
              <input
                type="text"
                value={editingMed.brand || ''}
                onChange={(e) => setEditingMed((p) => ({...p, brand: e.target.value}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Rack / Shelf</label>
              <input
                type="text"
                value={editingMed.rack || ''}
                onChange={(e) => setEditingMed((p) => ({...p, rack: e.target.value}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Pcs Per Box</label>
              <input
                type="number"
                min="1"
                value={editingMed.pcsPerBox ?? 10}
                onChange={(e) => setEditingMed((p) => ({...p, pcsPerBox: Number(e.target.value)}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Stock (Pieces)</label>
              <input
                type="number"
                min="0"
                value={editingMed.stockPcs ?? 0}
                onChange={(e) => setEditingMed((p) => ({...p, stockPcs: Number(e.target.value)}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Buy Price / Pc (৳)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={editingMed.buyPrice ?? 0}
                onChange={(e) => setEditingMed((p) => ({...p, buyPrice: Number(e.target.value)}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Sell MRP / Pc (৳)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={editingMed.sellPrice ?? 0}
                onChange={(e) => setEditingMed((p) => ({...p, sellPrice: Number(e.target.value)}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">
                Manual Expiry Date (মেয়াদ)
              </label>
              <input
                type="date"
                value={editingMed.expiry || ''}
                onChange={(e) => setEditingMed((p) => ({...p, expiry: e.target.value}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">
                Low Stock Alert (Pieces)
              </label>
              <input
                type="number"
                min="0"
                value={editingMed.lowStockThreshold ?? 20}
                onChange={(e) => setEditingMed((p) => ({...p, lowStockThreshold: Number(e.target.value)}))}
                className="w-full min-h-[44px] px-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-sm font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Barcode / QR (Optional)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editingMed.barcode || ''}
                  onChange={(e) => setEditingMed((p) => ({...p, barcode: e.target.value}))}
                  placeholder="Scan or type box/strip barcode..."
                  className="flex-1 min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={() => setScannerOpen(true)}
                  className="min-h-[44px] px-3.5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                >
                  <ScanBarcode className="w-4 h-4" />
                  <span>Scan</span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
          >
            Save Medicine Details
          </button>
        </form>
      </DraggableModal>

      <BarcodeScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onDetected={(code) => {
          setEditingMed((p) => ({...p, barcode: code}));
          setScannerOpen(false);
        }}
        title="Scan Medicine Barcode"
      />
    </div>
  );
};
