import {
  History,
  MessageCircle,
  Plus,
  RotateCcw,
  ScanBarcode,
  Search,
  Trash2,
  Truck,
  UserPlus,
} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {ACCOUNT_METHODS} from '../lib/analytics';
import {todayIso} from '../lib/storage';
import {formatPurchaseWhatsApp} from '../lib/whatsapp';
import type {
  AccountMethod,
  Medicine,
  PharmacyDB,
  PurchaseItem,
  PurchaseRecord,
  ReturnRecord,
  Supplier,
  UserAccount,
} from '../types/pharmacy';
import {BarcodeLinkModal} from './BarcodeLinkModal';
import {BarcodeScannerModal} from './BarcodeScannerModal';
import {DraggableModal} from './DraggableModal';
import type {SharePayload} from './SharePrintModal';

interface PurchaseViewProps {
  db: PharmacyDB;
  user: UserAccount;
  onUpdateDb: (
    updater: (prev: PharmacyDB) => PharmacyDB,
    actionLog?: {module: string; voucherNo: string; amount: number; summary: string},
  ) => Promise<void>;
  onShare: (payload: SharePayload) => void;
}

export const PurchaseView: React.FC<PurchaseViewProps> = ({db, user, onUpdateDb, onShare}) => {
  const [subTab, setSubTab] = useState<'entry' | 'history' | 'returns'>('entry');
  const [mobilePane, setMobilePane] = useState<'catalog' | 'cart'>('catalog');
  const [query, setQuery] = useState('');
  const [selectedSupId, setSelectedSupId] = useState<number>(() => {
    const def = db.suppliers.find((s) => s.isDefault || s.id === 1);
    return def ? def.id : db.suppliers[0]?.id || 1;
  });
  const [selectedPoId, setSelectedPoId] = useState<number>(0);

  const [cart, setCart] = useState<PurchaseItem[]>([]);
  const [billDisc, setBillDisc] = useState('0');
  const [method, setMethod] = useState<AccountMethod>('Cash');
  const [paidInput, setPaidInput] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Quick add supplier modal
  const [newSupOpen, setNewSupOpen] = useState(false);
  const [nsName, setNsName] = useState('');
  const [nsCompany, setNsCompany] = useState('');
  const [nsPhone, setNsPhone] = useState('');
  const [nsDue, setNsDue] = useState('0');

  // Purchase Return modal
  const [retOpen, setRetOpen] = useState(false);
  const [retMedId, setRetMedId] = useState(0);
  const [retSupId, setRetSupId] = useState(1);
  const [retQty, setRetQty] = useState('1');
  const [retReason, setRetReason] = useState('');

  // Barcode Scanner state
  const [scannerOpen, setScannerOpen] = useState(false);
  const [linkModalCode, setLinkModalCode] = useState('');
  const [scanNotice, setScanNotice] = useState('');

  const selectedSupplier = useMemo(
    () => db.suppliers.find((s) => s.id === selectedSupId) || db.suppliers[0],
    [db.suppliers, selectedSupId],
  );

  const filteredMeds = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? db.medicines.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.generic.toLowerCase().includes(q) ||
            m.brand.toLowerCase().includes(q) ||
            m.code.toLowerCase().includes(q) ||
            (m.barcode && m.barcode.toLowerCase().includes(q)),
        )
      : db.medicines.filter((m) => !m.isCatalog || m.stockPcs > 0);
    return list.slice(0, 48);
  }, [db.medicines, query]);

  const handleBarcodeDetected = (rawCode: string) => {
    const clean = rawCode.trim();
    if (!clean) return;
    setScannerOpen(false);
    const lower = clean.toLowerCase();
    const exact = db.medicines.find(
      (m) =>
        (m.barcode && m.barcode.trim().toLowerCase() === lower) ||
        m.code.trim().toLowerCase() === lower,
    );
    if (exact) {
      addToCart(exact);
      setQuery('');
      setScanNotice(`Added: ${exact.name}`);
      setTimeout(() => setScanNotice(''), 2500);
      return;
    }
    setLinkModalCode(clean);
  };

  const handleLinkBarcodeAndAdd = async (med: Medicine, barcode: string) => {
    await onUpdateDb(
      (prev) => ({
        ...prev,
        medicines: prev.medicines.map((m) => (m.id === med.id ? {...m, barcode} : m)),
      }),
      {
        module: 'Barcode',
        voucherNo: med.code,
        amount: 0,
        summary: `Linked barcode ${barcode} -> ${med.name}`,
      },
    );
    addToCart({...med, barcode});
    setLinkModalCode('');
    setQuery('');
    setScanNotice(`Linked & Added: ${med.name}`);
    setTimeout(() => setScanNotice(''), 2500);
  };

  const recalcLine = (item: PurchaseItem, patch: Partial<PurchaseItem>): PurchaseItem => {
    const next = {...item, ...patch};
    const pcsPerBox = Math.max(1, Number(next.pcsPerBox || 1));
    const qty = Math.max(1, Number(next.qty || 1));
    const pcsQty = next.unit === 'box' ? qty * pcsPerBox : qty;
    const buyPrice = Math.max(0, Number(next.buyPrice || 0));
    const buyPricePerPc = next.unit === 'box' ? Number((buyPrice / pcsPerBox).toFixed(4)) : Number(buyPrice.toFixed(4));
    const discPct = Math.min(100, Math.max(0, Number(next.discPct || 0)));
    const lineTotal = Number((qty * buyPrice * (1 - discPct / 100)).toFixed(2));
    return {...next, pcsPerBox, qty, pcsQty, buyPrice, buyPricePerPc, discPct, lineTotal};
  };

  const addToCart = (med: Medicine) => {
    setErrorMsg('');
    const pcsPerBox = Math.max(1, med.pcsPerBox || 10);
    const defaultUnit: 'box' | 'pc' = pcsPerBox > 1 ? 'box' : 'pc';
    const unitBuy = defaultUnit === 'box' ? Number((med.buyPrice * pcsPerBox).toFixed(2)) : med.buyPrice;

    setCart((prev) => {
      const idx = prev.findIndex((x) => x.medId === med.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = recalcLine(next[idx], {qty: next[idx].qty + 1});
        return next;
      }
      const line = recalcLine(
        {
          medId: med.id,
          code: med.code,
          name: med.name,
          brand: med.brand,
          unit: defaultUnit,
          pcsPerBox,
          qty: 1,
          pcsQty: pcsPerBox,
          buyPrice: unitBuy,
          buyPricePerPc: med.buyPrice,
          sellPrice: med.sellPrice,
          discPct: 0,
          lineTotal: unitBuy,
          expiry: med.expiry || '',
          lowStockThreshold: med.lowStockThreshold ?? 20,
        },
        {},
      );
      return [line, ...prev];
    });
  };

  const switchUnit = (idx: number, nextUnit: 'box' | 'pc') => {
    setCart((prev) => {
      const next = [...prev];
      const item = next[idx];
      if (!item || item.unit === nextUnit) return prev;
      const newRate =
        nextUnit === 'box'
          ? Number((item.buyPricePerPc * item.pcsPerBox).toFixed(2))
          : Number(item.buyPricePerPc.toFixed(2));
      next[idx] = recalcLine(item, {unit: nextUnit, buyPrice: newRate});
      return next;
    });
  };

  const handleLoadPO = (poId: number) => {
    setSelectedPoId(poId);
    if (!poId) return;
    const po = db.purchaseOrders.find((p) => p.id === poId);
    if (!po) return;
    setSelectedSupId(po.supplierId);
    const loaded: PurchaseItem[] = po.items.map((pi) => {
      const med = db.medicines.find((m) => m.id === pi.medId);
      const pcsPerBox = Math.max(1, pi.pcsPerBox || med?.pcsPerBox || 10);
      return recalcLine(
        {
          medId: pi.medId,
          code: pi.code,
          name: pi.name,
          brand: pi.brand,
          unit: pi.unit,
          pcsPerBox,
          qty: pi.qty,
          pcsQty: pi.unit === 'box' ? pi.qty * pcsPerBox : pi.qty,
          buyPrice: pi.estPrice,
          buyPricePerPc: pi.unit === 'box' ? pi.estPrice / pcsPerBox : pi.estPrice,
          sellPrice: med?.sellPrice || 0,
          discPct: 0,
          lineTotal: pi.lineTotal,
          expiry: med?.expiry || '',
          lowStockThreshold: med?.lowStockThreshold ?? 20,
        },
        {},
      );
    });
    setCart(loaded);
  };

  const subtotal = useMemo(() => cart.reduce((s, it) => s + it.lineTotal, 0), [cart]);
  const discAmt = Math.max(0, Number(billDisc || 0));
  const grandTotal = Math.max(0, Number((subtotal - discAmt).toFixed(2)));
  const paidAmt = paidInput === '' ? grandTotal : Math.max(0, Math.min(grandTotal, Number(paidInput || 0)));
  const dueAmt = Math.max(0, Number((grandTotal - paidAmt).toFixed(2)));

  const handleSavePurchase = async () => {
    setErrorMsg('');
    if (cart.length === 0) {
      setErrorMsg('Add at least one medicine to purchase.');
      return;
    }

    const voucherNo = `PUR-${String(Date.now()).slice(-6)}`;
    const poTarget = selectedPoId ? db.purchaseOrders.find((p) => p.id === selectedPoId) : undefined;

    const purRecord: PurchaseRecord = {
      id: Date.now(),
      voucherNo,
      date: new Date().toISOString(),
      supplierId: selectedSupplier?.id || 1,
      supplierCode: selectedSupplier?.code || 'S-0001',
      supplierName: selectedSupplier?.name || 'Default Supplier',
      supplierPhone: selectedSupplier?.phone || '',
      poId: poTarget?.id,
      poNo: poTarget?.poNo,
      items: cart,
      subtotal: Number(subtotal.toFixed(2)),
      billDisc: discAmt,
      total: grandTotal,
      paid: Number(paidAmt.toFixed(2)),
      due: dueAmt,
      method,
      note,
      createdById: user.id,
      createdByName: user.name,
      createdVia: 'Mobile/PWA',
    };

    await onUpdateDb(
      (prev) => {
        const lineMap = new Map<number, PurchaseItem>();
        for (const it of cart) {
          const existing = lineMap.get(it.medId);
          if (existing) {
            lineMap.set(it.medId, {...it, pcsQty: existing.pcsQty + it.pcsQty});
          } else {
            lineMap.set(it.medId, it);
          }
        }
        return {
          ...prev,
          medicines: prev.medicines.map((m) => {
            const up = lineMap.get(m.id);
            if (!up) return m;
            return {
              ...m,
              stockPcs: Number((m.stockPcs + up.pcsQty).toFixed(2)),
              pcsPerBox: up.pcsPerBox,
              buyPrice: Number(up.buyPricePerPc.toFixed(2)),
              sellPrice: up.sellPrice > 0 ? Number(up.sellPrice.toFixed(2)) : m.sellPrice,
              expiry: up.expiry ? up.expiry : m.expiry,
              lowStockThreshold: Math.max(0, Number(up.lowStockThreshold ?? m.lowStockThreshold ?? 20)),
              isCatalog: false,
            };
          }),
          purchases: [purRecord, ...prev.purchases],
          purchaseOrders: poTarget
            ? prev.purchaseOrders.map((po) => (po.id === poTarget.id ? {...po, status: 'Received'} : po))
            : prev.purchaseOrders,
        };
      },
      {
        module: 'Purchase',
        voucherNo,
        amount: grandTotal,
        summary: `${purRecord.supplierName} (${cart.length} items)`,
      },
    );

    setCart([]);
    setBillDisc('0');
    setPaidInput('');
    setNote('');
    setSelectedPoId(0);
    setMobilePane('catalog');

    onShare({
      title: `Purchase ${voucherNo} Saved`,
      subtitle: `${purRecord.supplierName} · ৳${grandTotal.toFixed(2)}`,
      phone: purRecord.supplierPhone,
      text: formatPurchaseWhatsApp(purRecord, db.shopInfo),
    });
  };

  const handleAddSupplier = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nsName.trim()) return;
    const nextId = Math.max(1, ...db.suppliers.map((s) => s.id)) + 1;
    const newSup: Supplier = {
      id: nextId,
      code: `S-${String(nextId).padStart(4, '0')}`,
      name: nsName.trim(),
      company: nsCompany.trim(),
      phone: nsPhone.trim(),
      openingDue: Math.max(0, Number(nsDue || 0)),
      due: Math.max(0, Number(nsDue || 0)),
      createdAt: new Date().toISOString(),
    };
    await onUpdateDb(
      (prev) => ({...prev, suppliers: [...prev.suppliers, newSup]}),
      {module: 'Supplier', voucherNo: newSup.code, amount: newSup.due, summary: `Added supplier ${newSup.name}`},
    );
    setSelectedSupId(nextId);
    setNsName('');
    setNsCompany('');
    setNsPhone('');
    setNsDue('0');
    setNewSupOpen(false);
  };

  const handleSaveReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    const med = db.medicines.find((m) => m.id === retMedId);
    const sup = db.suppliers.find((s) => s.id === retSupId);
    const qtyPcs = Math.max(1, Number(retQty || 1));
    if (!med) return;
    const amount = Number((qtyPcs * med.buyPrice).toFixed(2));
    const voucherNo = `PR-${String(Date.now()).slice(-6)}`;
    const rec: ReturnRecord = {
      id: Date.now(),
      voucherNo,
      date: todayIso(),
      type: 'purchase',
      partyId: sup?.id || 1,
      partyName: sup?.name || 'Default Supplier',
      medId: med.id,
      medName: med.name,
      qtyPcs,
      unitPrice: med.buyPrice,
      amount,
      method: 'Cash',
      reason: retReason,
      createdByName: user.name,
    };

    await onUpdateDb(
      (prev) => ({
        ...prev,
        medicines: prev.medicines.map((m) =>
          m.id === med.id ? {...m, stockPcs: Math.max(0, m.stockPcs - qtyPcs)} : m,
        ),
        purchaseReturns: [rec, ...prev.purchaseReturns],
      }),
      {module: 'Purchase Return', voucherNo, amount, summary: `${med.name} × ${qtyPcs} pcs`},
    );
    setRetOpen(false);
    setRetQty('1');
    setRetReason('');
  };

  const openPOs = db.purchaseOrders.filter((p) => p.status === 'Pending' || p.status === 'Sent');

  return (
    <div className="space-y-4">
      {/* Sub Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
          <button
            type="button"
            onClick={() => setSubTab('entry')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              subTab === 'entry' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>New Purchase</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('history')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              subTab === 'history' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Purchases ({db.purchases.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('returns')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              subTab === 'returns' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Returns ({db.purchaseReturns.length})</span>
          </button>
        </div>

        {subTab === 'entry' && (
          <div className="flex lg:hidden w-full gap-2">
            <button
              type="button"
              onClick={() => setMobilePane('catalog')}
              className={`flex-1 min-h-[44px] rounded-xl text-xs font-bold border ${
                mobilePane === 'catalog'
                  ? 'bg-slate-900 dark:bg-teal-600 text-white border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
              }`}
            >
              1. Pick Medicines
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('cart')}
              className={`flex-1 min-h-[44px] rounded-xl text-xs font-bold border ${
                mobilePane === 'cart'
                  ? 'bg-slate-900 dark:bg-teal-600 text-white border-transparent'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
              }`}
            >
              2. Box/Expiry/Save ({cart.length})
            </button>
          </div>
        )}
      </div>

      {subTab === 'entry' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Medicine Picker */}
          <div className={`lg:col-span-5 space-y-3 ${mobilePane === 'cart' ? 'hidden lg:block' : ''}`}>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && query.trim()) {
                        e.preventDefault();
                        const q = query.trim().toLowerCase();
                        const exact = db.medicines.find(
                          (m) =>
                            (m.barcode && m.barcode.trim().toLowerCase() === q) ||
                            m.code.trim().toLowerCase() === q,
                        );
                        if (exact) {
                          addToCart(exact);
                          setQuery('');
                          setScanNotice(`Added: ${exact.name}`);
                          setTimeout(() => setScanNotice(''), 2500);
                        } else if (filteredMeds.length === 1) {
                          addToCart(filteredMeds[0]);
                          setQuery('');
                        }
                      }
                    }}
                    placeholder="Search catalog or scan barcode..."
                    className="w-full min-h-[46px] pl-10 pr-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setScannerOpen(true)}
                  title="Open Camera Barcode Scanner"
                  className="min-h-[46px] px-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                >
                  <ScanBarcode className="w-4 h-4" />
                  <span>Scan</span>
                </button>
              </div>
              {scanNotice && (
                <div className="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  {scanNotice}
                </div>
              )}

              <div className="max-h-[60dvh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMeds.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => addToCart(m)}
                    className="w-full min-h-[56px] py-2.5 px-2 text-left flex items-center justify-between gap-2 hover:bg-teal-50/70 dark:hover:bg-teal-950/30 rounded-xl"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">{m.name}</div>
                      <div className="text-xs text-slate-500 truncate">
                        {m.brand} · 1 Box = {m.pcsPerBox} pc · Low ≤ {m.lowStockThreshold ?? 20}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono font-bold text-xs text-slate-700 dark:text-slate-300">
                        Buy ৳{m.buyPrice.toFixed(2)}/pc
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-600 dark:text-teal-400">
                        <Plus className="w-3 h-3" /> Add
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Purchase Cart with Box->Pc, Manual Expiry, Manual Low Stock */}
          <div className={`lg:col-span-7 space-y-3 ${mobilePane === 'catalog' ? 'hidden lg:block' : ''}`}>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
              {/* Supplier selector with Default Supplier + New Supplier quick add */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                <div className="sm:col-span-8">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Supplier (Default Pre-selected)
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={selectedSupId}
                      onChange={(e) => setSelectedSupId(Number(e.target.value))}
                      className="flex-1 min-h-[46px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                    >
                      {db.suppliers.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} {s.company ? `(${s.company})` : ''}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setNewSupOpen(true)}
                      className="min-h-[46px] px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>+ New Supplier</span>
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Load PO (Optional)
                  </label>
                  <select
                    value={selectedPoId}
                    onChange={(e) => handleLoadPO(Number(e.target.value))}
                    className="w-full min-h-[46px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value={0}>Direct Purchase</option>
                    {openPOs.map((po) => (
                      <option key={po.id} value={po.id}>
                        {po.poNo} — {po.supplierName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cart Items */}
              <div className="space-y-3 max-h-[42dvh] overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
                    Pick medicines to buy by Box (auto-converted to Pieces) or Piece, and set Expiry &amp; Low Stock.
                  </div>
                ) : (
                  cart.map((it, idx) => (
                    <div
                      key={`${it.medId}-${idx}`}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold">{it.name}</div>
                          <div className="text-[11px] text-teal-700 dark:text-teal-400 font-mono font-semibold">
                            Adds +{it.pcsQty} pcs to stock · Cost/Pc: ৳{it.buyPricePerPc.toFixed(2)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCart((p) => p.filter((_, i) => i !== idx))}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-rose-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Row 1: Buy Unit (Box/Pc), Qty, Pcs/Box, Unit Buy Rate */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">Buy Unit</span>
                          <div className="grid grid-cols-2 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-600">
                            <button
                              type="button"
                              onClick={() => switchUnit(idx, 'box')}
                              className={`min-h-[38px] text-xs font-bold ${
                                it.unit === 'box' ? 'bg-teal-600 text-white' : 'bg-white dark:bg-slate-800'
                              }`}
                            >
                              Box
                            </button>
                            <button
                              type="button"
                              onClick={() => switchUnit(idx, 'pc')}
                              className={`min-h-[38px] text-xs font-bold ${
                                it.unit === 'pc' ? 'bg-teal-600 text-white' : 'bg-white dark:bg-slate-800'
                              }`}
                            >
                              Pc
                            </button>
                          </div>
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                            {it.unit === 'box' ? 'Box Qty' : 'Pc Qty'}
                          </span>
                          <input
                            type="number"
                            min="1"
                            value={it.qty}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) => (i === idx ? recalcLine(row, {qty: Number(e.target.value)}) : row)),
                              )
                            }
                            className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-mono font-bold"
                          />
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">Pcs / Box</span>
                          <input
                            type="number"
                            min="1"
                            value={it.pcsPerBox}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) =>
                                  i === idx ? recalcLine(row, {pcsPerBox: Number(e.target.value)}) : row,
                                ),
                              )
                            }
                            className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-mono font-bold"
                          />
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                            {it.unit === 'box' ? 'Box Rate (৳)' : 'Pc Rate (৳)'}
                          </span>
                          <input
                            type="number"
                            step="0.01"
                            value={it.buyPrice}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) =>
                                  i === idx ? recalcLine(row, {buyPrice: Number(e.target.value)}) : row,
                                ),
                              )
                            }
                            className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-mono font-bold"
                          />
                        </div>
                      </div>

                      {/* Row 2: Sell MRP, Manual Expiry ("Meyad"), Manual Low Stock Alert */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">Sell MRP / Pc</span>
                          <input
                            type="number"
                            step="0.01"
                            value={it.sellPrice}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) =>
                                  i === idx ? recalcLine(row, {sellPrice: Number(e.target.value)}) : row,
                                ),
                              )
                            }
                            className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-mono font-bold"
                          />
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-amber-700 dark:text-amber-400 mb-0.5">
                            Expiry Date (মেয়াদ)
                          </span>
                          <input
                            type="date"
                            value={it.expiry || ''}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) => (i === idx ? recalcLine(row, {expiry: e.target.value}) : row)),
                              )
                            }
                            className="w-full min-h-[38px] px-2 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-xs font-mono"
                          />
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-amber-700 dark:text-amber-400 mb-0.5">
                            Low Stock Alert (Pcs)
                          </span>
                          <input
                            type="number"
                            min="0"
                            value={it.lowStockThreshold}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) =>
                                  i === idx
                                    ? recalcLine(row, {lowStockThreshold: Math.max(0, Number(e.target.value))})
                                    : row,
                                ),
                              )
                            }
                            className="w-full min-h-[38px] px-2.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-800 text-xs font-mono font-bold"
                          />
                        </div>

                        <div className="flex flex-col justify-end text-right">
                          <span className="text-[10px] text-slate-500">Line Subtotal</span>
                          <span className="text-sm font-mono font-extrabold text-teal-700 dark:text-teal-400">
                            ৳{it.lineTotal.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Payment Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Bill Discount (৳)</label>
                  <input
                    type="number"
                    min="0"
                    value={billDisc}
                    onChange={(e) => setBillDisc(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Account</label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value as AccountMethod)}
                    className="w-full min-h-[42px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                  >
                    {ACCOUNT_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Paid Amount</label>
                  <input
                    type="number"
                    min="0"
                    placeholder={grandTotal.toFixed(2)}
                    value={paidInput}
                    onChange={(e) => setPaidInput(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-bold">
                <div>
                  <span>Total: </span>
                  <span className="font-mono text-lg text-teal-700 dark:text-teal-400">৳{grandTotal.toFixed(2)}</span>
                </div>
                {dueAmt > 0 && (
                  <div className="font-mono text-rose-600 dark:text-rose-400">Payable Due: ৳{dueAmt.toFixed(2)}</div>
                )}
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleSavePurchase}
                className="w-full min-h-[50px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-teal-600/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Save Purchase &amp; WhatsApp Share</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {subTab === 'history' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {db.purchases.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No purchases saved yet.</div>
          ) : (
            db.purchases.map((p) => (
              <div key={p.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-sm">
                    {p.voucherNo} · {p.supplierName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {p.date.slice(0, 10)} · {p.items.length} items · {p.method}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-mono font-bold text-sm">৳{p.total.toFixed(2)}</div>
                    {p.due > 0 && <div className="font-mono text-xs text-rose-600">Due ৳{p.due.toFixed(2)}</div>}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onShare({
                        title: `Purchase ${p.voucherNo}`,
                        phone: p.supplierPhone,
                        text: formatPurchaseWhatsApp(p, db.shopInfo),
                      })
                    }
                    className="min-h-[42px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {subTab === 'returns' && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setRetMedId(db.medicines[0]?.id || 1);
                setRetSupId(selectedSupId);
                setRetOpen(true);
              }}
              className="min-h-[44px] px-4 rounded-xl bg-teal-600 text-white text-sm font-bold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>+ New Purchase Return</span>
            </button>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            {db.purchaseReturns.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No purchase returns recorded.</div>
            ) : (
              db.purchaseReturns.map((r) => (
                <div key={r.id} className="p-4 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-bold">
                      {r.voucherNo} · {r.medName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {r.date} · {r.partyName} · {r.qtyPcs} pcs
                    </div>
                  </div>
                  <div className="font-mono font-bold text-emerald-600">+৳{r.amount.toFixed(2)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Draggable Quick-Add Supplier Popup */}
      <DraggableModal
        open={newSupOpen}
        onClose={() => setNewSupOpen(false)}
        title="Add New Supplier"
        subtitle="Quickly add supplier right from Purchase"
        size="sm"
      >
        <form onSubmit={handleAddSupplier} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Supplier Name *</label>
            <input
              type="text"
              required
              value={nsName}
              onChange={(e) => setNsName(e.target.value)}
              placeholder="e.g. Square Depot"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Company</label>
            <input
              type="text"
              value={nsCompany}
              onChange={(e) => setNsCompany(e.target.value)}
              placeholder="Company name"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Phone / WhatsApp</label>
            <input
              type="tel"
              value={nsPhone}
              onChange={(e) => setNsPhone(e.target.value)}
              placeholder="017xxxxxxxx"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Opening Payable Due (৳)</label>
            <input
              type="number"
              min="0"
              value={nsDue}
              onChange={(e) => setNsDue(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
          >
            Save &amp; Select Supplier
          </button>
        </form>
      </DraggableModal>

      {/* Draggable Purchase Return Modal */}
      <DraggableModal open={retOpen} onClose={() => setRetOpen(false)} title="New Purchase Return" size="sm">
        <form onSubmit={handleSaveReturn} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Supplier</label>
            <select
              value={retSupId}
              onChange={(e) => setRetSupId(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              {db.suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Medicine</label>
            <select
              value={retMedId}
              onChange={(e) => setRetMedId(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              {db.medicines.filter((m) => !m.isCatalog || m.stockPcs > 0).slice(0, 200).map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} (Stk: {m.stockPcs})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Return Quantity (Pcs)</label>
            <input
              type="number"
              min="1"
              value={retQty}
              onChange={(e) => setRetQty(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Reason</label>
            <input
              type="text"
              value={retReason}
              onChange={(e) => setRetReason(e.target.value)}
              placeholder="Damaged / Near expiry"
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
          >
            Confirm Purchase Return
          </button>
        </form>
      </DraggableModal>

      <BarcodeScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onDetected={handleBarcodeDetected}
        title="Scan Medicine Barcode (Purchase)"
      />

      <BarcodeLinkModal
        open={Boolean(linkModalCode)}
        scannedCode={linkModalCode}
        medicines={db.medicines}
        onClose={() => setLinkModalCode('')}
        onLinkMedicine={handleLinkBarcodeAndAdd}
      />
    </div>
  );
};
