import {
  History,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ScanBarcode,
  Search,
  ShoppingCart,
  Trash2,
  UserPlus,
} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {ACCOUNT_METHODS} from '../lib/analytics';
import {todayIso} from '../lib/storage';
import {formatSaleWhatsApp} from '../lib/whatsapp';
import type {
  AccountMethod,
  Customer,
  Medicine,
  PharmacyDB,
  ReturnRecord,
  SaleItem,
  SaleRecord,
  UserAccount,
} from '../types/pharmacy';
import {BarcodeLinkModal} from './BarcodeLinkModal';
import {BarcodeScannerModal} from './BarcodeScannerModal';
import {DraggableModal} from './DraggableModal';
import type {SharePayload} from './SharePrintModal';

interface PosSalesViewProps {
  db: PharmacyDB;
  user: UserAccount;
  onUpdateDb: (updater: (prev: PharmacyDB) => PharmacyDB, actionLog?: {module: string; voucherNo: string; amount: number; summary: string}) => Promise<void>;
  onShare: (payload: SharePayload) => void;
}

export const PosSalesView: React.FC<PosSalesViewProps> = ({db, user, onUpdateDb, onShare}) => {
  const [subTab, setSubTab] = useState<'pos' | 'history' | 'returns'>('pos');
  const [mobilePane, setMobilePane] = useState<'catalog' | 'cart'>('catalog');
  const [query, setQuery] = useState('');
  const [selectedCustId, setSelectedCustId] = useState<number>(() => {
    const walkin = db.customers.find((c) => c.isDefault || c.id === 1);
    return walkin ? walkin.id : db.customers[0]?.id || 1;
  });

  const [cart, setCart] = useState<SaleItem[]>([]);
  const [billDisc, setBillDisc] = useState<string>('0');
  const [visitFee, setVisitFee] = useState<string>('0');
  const [method, setMethod] = useState<AccountMethod>('Cash');
  const [paidInput, setPaidInput] = useState<string>('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Quick Add Client draggable modal
  const [newClientOpen, setNewClientOpen] = useState(false);
  const [ncName, setNcName] = useState('');
  const [ncPhone, setNcPhone] = useState('');
  const [ncAddress, setNcAddress] = useState('');
  const [ncDue, setNcDue] = useState('0');

  // Sales Return modal
  const [retOpen, setRetOpen] = useState(false);
  const [retMedId, setRetMedId] = useState<number>(0);
  const [retCustId, setRetCustId] = useState<number>(1);
  const [retQty, setRetQty] = useState('1');
  const [retReason, setRetReason] = useState('');

  // Barcode Scanner state
  const [scannerOpen, setScannerOpen] = useState(false);
  const [linkModalCode, setLinkModalCode] = useState('');
  const [scanNotice, setScanNotice] = useState('');

  const selectedCustomer = useMemo(
    () => db.customers.find((c) => c.id === selectedCustId) || db.customers[0],
    [db.customers, selectedCustId],
  );

  // Prioritize stocked items first, then catalog matches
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

    return [...list].sort((a, b) => (b.stockPcs > 0 ? 1 : 0) - (a.stockPcs > 0 ? 1 : 0)).slice(0, 48);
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

  const recalcLine = (item: SaleItem, patch: Partial<SaleItem>): SaleItem => {
    const next = {...item, ...patch};
    const pcsPerBox = Math.max(1, Number(next.pcsPerBox || 1));
    const qty = Math.max(0.01, Number(next.qty || 1));
    const pcsQty = next.unit === 'box' ? qty * pcsPerBox : qty;
    const price = Math.max(0, Number(next.price || 0));
    const discPct = Math.min(100, Math.max(0, Number(next.discPct || 0)));
    const gross = qty * price;
    const lineTotal = Number((gross * (1 - discPct / 100)).toFixed(2));
    const profit = Number((lineTotal - next.buyPricePerPc * pcsQty).toFixed(2));
    return {...next, pcsPerBox, qty, pcsQty, price, discPct, lineTotal, profit};
  };

  const addToCart = (med: Medicine) => {
    setErrorMsg('');
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.medId === med.id && x.unit === 'pc');
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = recalcLine(updated[idx], {qty: updated[idx].qty + 1});
        return updated;
      }
      const item = recalcLine(
        {
          medId: med.id,
          code: med.code,
          name: med.name,
          brand: med.brand,
          generic: med.generic,
          unit: 'pc',
          pcsPerBox: Math.max(1, med.pcsPerBox || 10),
          qty: 1,
          pcsQty: 1,
          price: med.sellPrice,
          buyPricePerPc: med.buyPrice,
          discPct: 0,
          lineTotal: med.sellPrice,
          profit: Number((med.sellPrice - med.buyPrice).toFixed(2)),
        },
        {},
      );
      return [item, ...prev];
    });
  };

  const switchUnit = (idx: number, nextUnit: 'pc' | 'box') => {
    setCart((prev) => {
      const next = [...prev];
      const item = next[idx];
      if (!item || item.unit === nextUnit) return prev;
      const med = db.medicines.find((m) => m.id === item.medId);
      const basePcPrice = med ? med.sellPrice : item.unit === 'box' ? item.price / item.pcsPerBox : item.price;
      const newUnitPrice = nextUnit === 'box' ? Number((basePcPrice * item.pcsPerBox).toFixed(2)) : Number(basePcPrice.toFixed(2));
      next[idx] = recalcLine(item, {unit: nextUnit, price: newUnitPrice});
      return next;
    });
  };

  const subtotal = useMemo(() => cart.reduce((s, it) => s + it.lineTotal, 0), [cart]);
  const discAmt = Math.max(0, Number(billDisc || 0));
  const visitAmt = Math.max(0, Number(visitFee || 0));
  const grandTotal = Math.max(0, Number((subtotal - discAmt + visitAmt).toFixed(2)));
  const paidAmt = paidInput === '' ? grandTotal : Math.max(0, Math.min(grandTotal, Number(paidInput || 0)));
  const dueAmt = Math.max(0, Number((grandTotal - paidAmt).toFixed(2)));

  const handleSaveSale = async () => {
    setErrorMsg('');
    if (cart.length === 0) {
      setErrorMsg('Add at least one medicine to cart.');
      return;
    }
    const isWalkIn = selectedCustomer?.isDefault || selectedCustomer?.name === 'Walk-in Customer';
    if (dueAmt > 0 && isWalkIn) {
      setErrorMsg('To keep a Due balance, select a client or add one with + New Client.');
      return;
    }

    const invId = `INV-${String(Date.now()).slice(-6)}`;
    const saleRecord: SaleRecord = {
      id: invId,
      date: new Date().toISOString(),
      customerId: selectedCustomer?.id || 1,
      customerCode: selectedCustomer?.code || 'C-0001',
      customerName: selectedCustomer?.name || 'Walk-in Customer',
      customerPhone: selectedCustomer?.phone || '',
      items: cart,
      subtotal: Number(subtotal.toFixed(2)),
      billDisc: discAmt,
      visitFee: visitAmt,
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
        const qtyMap = new Map<number, number>();
        for (const it of cart) {
          qtyMap.set(it.medId, (qtyMap.get(it.medId) || 0) + it.pcsQty);
        }
        return {
          ...prev,
          medicines: prev.medicines.map((m) => {
            const deduct = qtyMap.get(m.id);
            if (!deduct) return m;
            return {
              ...m,
              stockPcs: Math.max(0, Number((m.stockPcs - deduct).toFixed(2))),
              isCatalog: false,
            };
          }),
          sales: [saleRecord, ...prev.sales],
        };
      },
      {
        module: 'Sale',
        voucherNo: invId,
        amount: grandTotal,
        summary: `${saleRecord.customerName} (${cart.length} items)`,
      },
    );

    setCart([]);
    setBillDisc('0');
    setVisitFee('0');
    setPaidInput('');
    setNote('');
    setMobilePane('catalog');

    onShare({
      title: `Invoice ${invId} Saved`,
      subtitle: `${saleRecord.customerName} · ৳${grandTotal.toFixed(2)}`,
      phone: saleRecord.customerPhone,
      text: formatSaleWhatsApp(saleRecord, db.shopInfo),
    });
  };

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ncName.trim()) return;
    const nextId = Math.max(1, ...db.customers.map((c) => c.id)) + 1;
    const newCust: Customer = {
      id: nextId,
      code: `C-${String(nextId).padStart(4, '0')}`,
      name: ncName.trim(),
      phone: ncPhone.trim(),
      address: ncAddress.trim(),
      openingDue: Math.max(0, Number(ncDue || 0)),
      due: Math.max(0, Number(ncDue || 0)),
      createdAt: new Date().toISOString(),
    };
    await onUpdateDb(
      (prev) => ({...prev, customers: [...prev.customers, newCust]}),
      {module: 'Client', voucherNo: newCust.code, amount: newCust.due, summary: `Added client ${newCust.name}`},
    );
    setSelectedCustId(nextId);
    setNcName('');
    setNcPhone('');
    setNcAddress('');
    setNcDue('0');
    setNewClientOpen(false);
  };

  const handleSaveReturn = async (e: React.FormEvent) => {
    e.preventDefault();
    const med = db.medicines.find((m) => m.id === retMedId);
    const cust = db.customers.find((c) => c.id === retCustId);
    const qtyPcs = Math.max(1, Number(retQty || 1));
    if (!med) return;
    const amount = Number((qtyPcs * med.sellPrice).toFixed(2));
    const voucherNo = `SR-${String(Date.now()).slice(-6)}`;
    const rec: ReturnRecord = {
      id: Date.now(),
      voucherNo,
      date: todayIso(),
      type: 'sales',
      partyId: cust?.id || 1,
      partyName: cust?.name || 'Walk-in Customer',
      medId: med.id,
      medName: med.name,
      qtyPcs,
      unitPrice: med.sellPrice,
      amount,
      method: 'Cash',
      reason: retReason,
      createdByName: user.name,
    };

    await onUpdateDb(
      (prev) => ({
        ...prev,
        medicines: prev.medicines.map((m) =>
          m.id === med.id ? {...m, stockPcs: m.stockPcs + qtyPcs, isCatalog: false} : m,
        ),
        salesReturns: [rec, ...prev.salesReturns],
      }),
      {module: 'Sales Return', voucherNo, amount, summary: `${med.name} × ${qtyPcs} pcs`},
    );
    setRetOpen(false);
    setRetQty('1');
    setRetReason('');
  };

  return (
    <div className="space-y-4">
      {/* Sub-navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
          <button
            type="button"
            onClick={() => setSubTab('pos')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              subTab === 'pos' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>POS Billing</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('history')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              subTab === 'history' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Sales ({db.sales.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('returns')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
              subTab === 'returns' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Returns ({db.salesReturns.length})</span>
          </button>
        </div>

        {subTab === 'pos' && (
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
              2. Cart &amp; Pay ({cart.length}) · ৳{grandTotal.toFixed(0)}
            </button>
          </div>
        )}
      </div>

      {subTab === 'pos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Medicine Search & Quick Pick */}
          <div className={`lg:col-span-6 space-y-3 ${mobilePane === 'cart' ? 'hidden lg:block' : ''}`}>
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
                    placeholder="Search name, generic, or scan barcode..."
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

              <div className="max-h-[58dvh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {filteredMeds.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => addToCart(m)}
                    className="w-full min-h-[56px] py-2.5 px-2 text-left flex items-center justify-between gap-2 hover:bg-teal-50/70 dark:hover:bg-teal-950/30 rounded-xl transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{m.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {m.generic} · {m.brand} · Box={m.pcsPerBox}pc
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono font-bold text-sm text-teal-700 dark:text-teal-400">
                        ৳{m.sellPrice.toFixed(2)}
                      </div>
                      <div
                        className={`text-[11px] font-mono ${
                          m.stockPcs <= (m.lowStockThreshold ?? 20)
                            ? 'text-amber-600 dark:text-amber-400 font-bold'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Stk: {m.stockPcs} pc
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Cart & Customer Checkout */}
          <div className={`lg:col-span-6 space-y-3 ${mobilePane === 'catalog' ? 'hidden lg:block' : ''}`}>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-4">
              {/* Customer Default Walk-in + New Client Button */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                  Customer (Default: Walk-in Customer)
                </label>
                <div className="flex items-stretch gap-2">
                  <select
                    value={selectedCustId}
                    onChange={(e) => setSelectedCustId(Number(e.target.value))}
                    className="flex-1 min-h-[46px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                  >
                    {db.customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} {c.phone ? `(${c.phone})` : ''} {c.due > 0 ? `— Due ৳${c.due}` : ''}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setNewClientOpen(true)}
                    className="min-h-[46px] px-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>+ New Client</span>
                  </button>
                </div>
              </div>

              {/* Cart Items */}
              <div className="space-y-2 max-h-[36dvh] overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
                    Tap any medicine on the left to add to POS cart.
                  </div>
                ) : (
                  cart.map((it, idx) => (
                    <div
                      key={`${it.medId}-${it.unit}-${idx}`}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">{it.name}</div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {it.pcsQty} pcs · Profit ৳{it.profit.toFixed(2)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCart((p) => p.filter((_, i) => i !== idx))}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-4 gap-2 items-center">
                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">Unit</span>
                          <div className="grid grid-cols-2 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-600">
                            <button
                              type="button"
                              onClick={() => switchUnit(idx, 'pc')}
                              className={`min-h-[36px] text-xs font-bold ${
                                it.unit === 'pc' ? 'bg-teal-600 text-white' : 'bg-white dark:bg-slate-800'
                              }`}
                            >
                              Pc
                            </button>
                            <button
                              type="button"
                              onClick={() => switchUnit(idx, 'box')}
                              className={`min-h-[36px] text-xs font-bold ${
                                it.unit === 'box' ? 'bg-teal-600 text-white' : 'bg-white dark:bg-slate-800'
                              }`}
                            >
                              Box
                            </button>
                          </div>
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">Qty</span>
                          <div className="flex items-center border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800">
                            <button
                              type="button"
                              onClick={() =>
                                setCart((p) =>
                                  p.map((row, i) =>
                                    i === idx ? recalcLine(row, {qty: Math.max(1, row.qty - 1)}) : row,
                                  ),
                                )
                              }
                              className="w-8 h-9 flex items-center justify-center"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min="1"
                              value={it.qty}
                              onChange={(e) =>
                                setCart((p) =>
                                  p.map((row, i) => (i === idx ? recalcLine(row, {qty: Number(e.target.value)}) : row)),
                                )
                              }
                              className="w-full text-center text-xs font-mono font-bold bg-transparent focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setCart((p) =>
                                  p.map((row, i) => (i === idx ? recalcLine(row, {qty: row.qty + 1}) : row)),
                                )
                              }
                              className="w-8 h-9 flex items-center justify-center"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">Rate (৳)</span>
                          <input
                            type="number"
                            step="0.01"
                            value={it.price}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) => (i === idx ? recalcLine(row, {price: Number(e.target.value)}) : row)),
                              )
                            }
                            className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-mono font-bold"
                          />
                        </div>

                        <div>
                          <span className="block text-[10px] font-semibold text-slate-500 mb-0.5">Disc %</span>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={it.discPct}
                            onChange={(e) =>
                              setCart((p) =>
                                p.map((row, i) => (i === idx ? recalcLine(row, {discPct: Number(e.target.value)}) : row)),
                              )
                            }
                            className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-mono font-bold"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end text-xs font-mono font-extrabold text-teal-700 dark:text-teal-400">
                        Line Total: ৳{it.lineTotal.toFixed(2)}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Totals & Payment */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Bill Disc (৳)</label>
                  <input
                    type="number"
                    min="0"
                    value={billDisc}
                    onChange={(e) => setBillDisc(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Visit Fee (৳)</label>
                  <input
                    type="number"
                    min="0"
                    value={visitFee}
                    onChange={(e) => setVisitFee(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Payment Method</label>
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
                <div>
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
                  <span>Grand Total: </span>
                  <span className="font-mono text-lg text-teal-700 dark:text-teal-400">৳{grandTotal.toFixed(2)}</span>
                </div>
                {dueAmt > 0 && (
                  <div className="font-mono text-rose-600 dark:text-rose-400">Due: ৳{dueAmt.toFixed(2)}</div>
                )}
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
                  {errorMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleSaveSale}
                className="w-full min-h-[50px] rounded-xl bg-teal-600 hover:bg-teal-700 active:scale-[0.99] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md shadow-teal-600/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Save Sale &amp; WhatsApp Share</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {subTab === 'history' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          {db.sales.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No sales recorded yet.</div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {db.sales.map((s) => (
                <div key={s.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm">
                      {s.id} · {s.customerName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {s.date.slice(0, 10)} · {s.items.length} items · {s.method} · By {s.createdByName || 'Staff'}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="font-mono font-bold text-sm">৳{s.total.toFixed(2)}</div>
                      {s.due > 0 && <div className="font-mono text-xs text-rose-600">Due ৳{s.due.toFixed(2)}</div>}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onShare({
                          title: `Invoice ${s.id}`,
                          phone: s.customerPhone,
                          text: formatSaleWhatsApp(s, db.shopInfo),
                        })
                      }
                      className="min-h-[42px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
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
                setRetCustId(selectedCustId);
                setRetOpen(true);
              }}
              className="min-h-[44px] px-4 rounded-xl bg-teal-600 text-white text-sm font-bold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>+ New Sales Return</span>
            </button>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            {db.salesReturns.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No sales returns recorded.</div>
            ) : (
              db.salesReturns.map((r) => (
                <div key={r.id} className="p-4 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-bold">
                      {r.voucherNo} · {r.medName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {r.date} · {r.partyName} · {r.qtyPcs} pcs
                    </div>
                  </div>
                  <div className="font-mono font-bold text-rose-600">-৳{r.amount.toFixed(2)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Draggable Quick-Add Client Popup */}
      <DraggableModal
        open={newClientOpen}
        onClose={() => setNewClientOpen(false)}
        title="Add New Client"
        subtitle="Quickly add client right from Sales POS"
        size="sm"
      >
        <form onSubmit={handleAddClient} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Client Name *</label>
            <input
              type="text"
              required
              value={ncName}
              onChange={(e) => setNcName(e.target.value)}
              placeholder="e.g. Md. Karim"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Mobile / WhatsApp Number</label>
            <input
              type="tel"
              value={ncPhone}
              onChange={(e) => setNcPhone(e.target.value)}
              placeholder="017xxxxxxxx"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Address</label>
            <input
              type="text"
              value={ncAddress}
              onChange={(e) => setNcAddress(e.target.value)}
              placeholder="Village / Area"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Opening Due (৳)</label>
            <input
              type="number"
              min="0"
              value={ncDue}
              onChange={(e) => setNcDue(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
          >
            Save &amp; Select Client
          </button>
        </form>
      </DraggableModal>

      {/* Draggable Sales Return Modal */}
      <DraggableModal
        open={retOpen}
        onClose={() => setRetOpen(false)}
        title="New Sales Return"
        size="sm"
      >
        <form onSubmit={handleSaveReturn} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold mb-1">Client</label>
            <select
              value={retCustId}
              onChange={(e) => setRetCustId(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              {db.customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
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
                  {m.name} (৳{m.sellPrice})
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
              placeholder="Optional note"
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
          >
            Confirm Sales Return
          </button>
        </form>
      </DraggableModal>

      <BarcodeScannerModal
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onDetected={handleBarcodeDetected}
        title="Scan Medicine Barcode (Sales)"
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
