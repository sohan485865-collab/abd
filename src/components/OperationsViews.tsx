import {
  ArrowLeftRight,
  ClipboardList,
  CreditCard,
  MessageCircle,
  Plus,
  Search,
  Stethoscope,
  Trash2,
  Wallet,
} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {ACCOUNT_METHODS, computeAccountBalances} from '../lib/analytics';
import {todayIso} from '../lib/storage';
import {
  formatPOWhatsApp,
  formatPrescriptionWhatsApp,
  formatReceiptWhatsApp,
  formatSupplierPayWhatsApp,
} from '../lib/whatsapp';
import type {
  AccountMethod,
  CashTxRecord,
  DueReceiptRecord,
  PharmacyDB,
  PrescriptionItem,
  PrescriptionRecord,
  PurchaseOrderItem,
  PurchaseOrderRecord,
  SupplierPaymentRecord,
  UserAccount,
} from '../types/pharmacy';
import {DraggableModal} from './DraggableModal';
import type {SharePayload} from './SharePrintModal';

interface CommonProps {
  db: PharmacyDB;
  user: UserAccount;
  onUpdateDb: (
    updater: (prev: PharmacyDB) => PharmacyDB,
    actionLog?: {module: string; voucherNo: string; amount: number; summary: string},
  ) => Promise<void>;
  onShare: (payload: SharePayload) => void;
}

// ==========================================
// PURCHASE ORDERS VIEW
// ==========================================
export const PurchaseOrderView: React.FC<CommonProps> = ({db, user, onUpdateDb, onShare}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [supId, setSupId] = useState<number>(db.suppliers[0]?.id || 1);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<PurchaseOrderItem[]>([]);
  const [expectedDate, setExpectedDate] = useState('');
  const [note, setNote] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return db.medicines.filter((m) => !m.isCatalog || m.stockPcs > 0).slice(0, 20);
    return db.medicines
      .filter((m) => m.name.toLowerCase().includes(q) || m.brand.toLowerCase().includes(q))
      .slice(0, 25);
  }, [db.medicines, query]);

  const addPoItem = (medId: number) => {
    const med = db.medicines.find((m) => m.id === medId);
    if (!med) return;
    const unit: 'box' | 'pc' = med.pcsPerBox > 1 ? 'box' : 'pc';
    const estPrice = unit === 'box' ? Number((med.buyPrice * med.pcsPerBox).toFixed(2)) : med.buyPrice;
    setItems((prev) => [
      ...prev,
      {
        medId: med.id,
        code: med.code,
        name: med.name,
        brand: med.brand,
        unit,
        pcsPerBox: med.pcsPerBox || 10,
        qty: 1,
        estPrice,
        lineTotal: estPrice,
      },
    ]);
  };

  const handleSavePO = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const sup = db.suppliers.find((s) => s.id === supId) || db.suppliers[0];
    const poNo = `PO-${String(Date.now()).slice(-6)}`;
    const total = Number(items.reduce((s, x) => s + x.lineTotal, 0).toFixed(2));
    const record: PurchaseOrderRecord = {
      id: Date.now(),
      poNo,
      date: todayIso(),
      expectedDate,
      supplierId: sup?.id || 1,
      supplierCode: sup?.code || 'S-0001',
      supplierName: sup?.name || 'Default Supplier',
      supplierPhone: sup?.phone || '',
      items,
      total,
      status: 'Pending',
      note,
      createdByName: user.name,
    };
    await onUpdateDb(
      (prev) => ({...prev, purchaseOrders: [record, ...prev.purchaseOrders]}),
      {module: 'Purchase Order', voucherNo: poNo, amount: total, summary: `${record.supplierName} (${items.length} items)`},
    );
    setModalOpen(false);
    setItems([]);
    setNote('');
    onShare({
      title: `Purchase Order ${poNo}`,
      phone: record.supplierPhone,
      text: formatPOWhatsApp(record, db.shopInfo),
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold">Purchase Orders ({db.purchaseOrders.length})</h3>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Purchase Order</span>
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
        {db.purchaseOrders.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No purchase orders yet.</div>
        ) : (
          db.purchaseOrders.map((po) => (
            <div key={po.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm">
                  {po.poNo} · {po.supplierName}
                </div>
                <div className="text-xs text-slate-500">
                  {po.date} · {po.items.length} items · Status: <span className="font-bold">{po.status}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-sm mr-2">৳{po.total.toFixed(2)}</span>
                <select
                  value={po.status}
                  onChange={(e) =>
                    onUpdateDb((prev) => ({
                      ...prev,
                      purchaseOrders: prev.purchaseOrders.map((x) =>
                        x.id === po.id ? {...x, status: e.target.value as PurchaseOrderRecord['status']} : x,
                      ),
                    }))
                  }
                  className="min-h-[38px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                >
                  <option value="Pending">Pending</option>
                  <option value="Sent">Sent</option>
                  <option value="Received">Received</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
                <button
                  type="button"
                  onClick={() =>
                    onShare({
                      title: `PO ${po.poNo}`,
                      phone: po.supplierPhone,
                      text: formatPOWhatsApp(po, db.shopInfo),
                    })
                  }
                  className="min-h-[38px] px-3 rounded-lg bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <DraggableModal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Purchase Order" size="lg">
        <form onSubmit={handleSavePO} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Supplier</label>
              <select
                value={supId}
                onChange={(e) => setSupId(Number(e.target.value))}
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
              <label className="block text-xs font-semibold mb-1">Expected Date</label>
              <input
                type="date"
                value={expectedDate}
                onChange={(e) => setExpectedDate(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
              />
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicine to add to PO..."
              className="w-full min-h-[42px] pl-9 pr-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>

          <div className="max-h-36 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
            {matches.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => addPoItem(m.id)}
                className="w-full px-3 py-2 text-left text-xs flex justify-between hover:bg-teal-50 dark:hover:bg-teal-950/30"
              >
                <span className="font-semibold">{m.name}</span>
                <span className="font-mono text-teal-600">+ Add</span>
              </button>
            ))}
          </div>

          {items.length > 0 && (
            <div className="space-y-2">
              {items.map((it, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold flex-1 min-w-[140px]">{it.name}</span>
                  <input
                    type="number"
                    min="1"
                    value={it.qty}
                    onChange={(e) => {
                      const qty = Math.max(1, Number(e.target.value));
                      setItems((prev) =>
                        prev.map((row, i) => (i === idx ? {...row, qty, lineTotal: Number((qty * row.estPrice).toFixed(2))} : row)),
                      );
                    }}
                    className="w-20 min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono"
                  />
                  <span>{it.unit}</span>
                  <span className="font-mono font-bold">৳{it.lineTotal.toFixed(2)}</span>
                  <button
                    type="button"
                    onClick={() => setItems((p) => p.filter((_, i) => i !== idx))}
                    className="p-1.5 text-rose-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Order note (optional)"
            className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />

          <button
            type="submit"
            disabled={items.length === 0}
            className="w-full min-h-[46px] rounded-xl bg-teal-600 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center justify-center gap-2"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Save PO &amp; Share on WhatsApp</span>
          </button>
        </form>
      </DraggableModal>
    </div>
  );
};

// ==========================================
// PRESCRIPTION PAD VIEW
// ==========================================
export const PrescriptionView: React.FC<CommonProps> = ({db, user, onUpdateDb, onShare}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [advice, setAdvice] = useState('');
  const [medQuery, setMedQuery] = useState('');
  const [rxItems, setRxItems] = useState<PrescriptionItem[]>([]);

  const medMatches = useMemo(() => {
    const q = medQuery.trim().toLowerCase();
    if (!q) return [];
    return db.medicines
      .filter((m) => m.name.toLowerCase().includes(q) || m.generic.toLowerCase().includes(q))
      .slice(0, 15);
  }, [db.medicines, medQuery]);

  const handleSaveRx = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || rxItems.length === 0) return;
    const rxId = `RX-${String(Date.now()).slice(-6)}`;
    const record: PrescriptionRecord = {
      id: rxId,
      date: todayIso(),
      patientName: patientName.trim(),
      patientAge,
      patientPhone,
      diagnosis,
      advice,
      doctorName: db.shopInfo.doctorName,
      doctorDegree: db.shopInfo.doctorDegree,
      items: rxItems,
      createdByName: user.name,
    };
    await onUpdateDb(
      (prev) => ({...prev, prescriptions: [record, ...prev.prescriptions]}),
      {module: 'Prescription', voucherNo: rxId, amount: 0, summary: `${record.patientName} (${rxItems.length} meds)`},
    );
    setModalOpen(false);
    setPatientName('');
    setPatientAge('');
    setPatientPhone('');
    setDiagnosis('');
    setAdvice('');
    setRxItems([]);
    onShare({
      title: `Prescription ${rxId}`,
      phone: record.patientPhone,
      text: formatPrescriptionWhatsApp(record, db.shopInfo),
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold">Prescriptions ({db.prescriptions.length})</h3>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <Stethoscope className="w-4 h-4" />
          <span>New Prescription</span>
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
        {db.prescriptions.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No prescriptions created yet.</div>
        ) : (
          db.prescriptions.map((rx) => (
            <div key={rx.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-bold text-sm">
                  {rx.id} · {rx.patientName} {rx.patientAge ? `(${rx.patientAge}y)` : ''}
                </div>
                <div className="text-xs text-slate-500">
                  {rx.date} · {rx.diagnosis || 'General'} · {rx.items.length} medicines
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onShare({
                    title: `Prescription ${rx.id}`,
                    phone: rx.patientPhone,
                    text: formatPrescriptionWhatsApp(rx, db.shopInfo),
                  })
                }
                className="min-h-[40px] px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>
            </div>
          ))
        )}
      </div>

      <DraggableModal open={modalOpen} onClose={() => setModalOpen(false)} title="Doctor Prescription Pad (Rx)" size="lg">
        <form onSubmit={handleSaveRx} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Patient Name *"
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
            <input
              type="text"
              value={patientAge}
              onChange={(e) => setPatientAge(e.target.value)}
              placeholder="Age (e.g. 32)"
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
            <input
              type="tel"
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              placeholder="Phone / WhatsApp"
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>

          <input
            type="text"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            placeholder="Chief Complaints / Diagnosis"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={medQuery}
              onChange={(e) => setMedQuery(e.target.value)}
              placeholder="Search medicine to prescribe..."
              className="w-full min-h-[44px] pl-9 pr-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>

          {medMatches.length > 0 && (
            <div className="max-h-32 overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
              {medMatches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setRxItems((p) => [
                      ...p,
                      {medId: m.id, name: m.name, generic: m.generic, dosage: '1+0+1', meal: 'After Meal', days: '7 Days'},
                    ]);
                    setMedQuery('');
                  }}
                  className="w-full px-3 py-2 text-left text-xs flex justify-between hover:bg-teal-50 dark:hover:bg-teal-950/30"
                >
                  <span className="font-semibold">{m.name}</span>
                  <span className="text-teal-600 font-bold">+ Add Rx</span>
                </button>
              ))}
            </div>
          )}

          <div className="space-y-2">
            {rxItems.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{it.name}</span>
                  <button type="button" onClick={() => setRxItems((p) => p.filter((_, i) => i !== idx))} className="text-rose-500">
                    Remove
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={it.dosage}
                    onChange={(e) => setRxItems((p) => p.map((r, i) => (i === idx ? {...r, dosage: e.target.value} : r)))}
                    placeholder="1+0+1"
                    className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs font-mono"
                  />
                  <select
                    value={it.meal}
                    onChange={(e) => setRxItems((p) => p.map((r, i) => (i === idx ? {...r, meal: e.target.value} : r)))}
                    className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs"
                  >
                    <option value="After Meal">After Meal</option>
                    <option value="Before Meal">Before Meal</option>
                    <option value="Any Time">Any Time</option>
                  </select>
                  <input
                    type="text"
                    value={it.days}
                    onChange={(e) => setRxItems((p) => p.map((r, i) => (i === idx ? {...r, days: e.target.value} : r)))}
                    placeholder="7 Days"
                    className="min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          <input
            type="text"
            value={advice}
            onChange={(e) => setAdvice(e.target.value)}
            placeholder="Advice / Follow-up instructions"
            className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />

          <button
            type="submit"
            disabled={!patientName.trim() || rxItems.length === 0}
            className="w-full min-h-[46px] rounded-xl bg-teal-600 disabled:opacity-50 text-white font-bold text-sm"
          >
            Save Rx &amp; Share on WhatsApp
          </button>
        </form>
      </DraggableModal>
    </div>
  );
};

// ==========================================
// RECEIPTS & SUPPLIER PAYMENTS VIEW
// ==========================================
export const ReceiptsPaymentsView: React.FC<CommonProps> = ({db, user, onUpdateDb, onShare}) => {
  const [tab, setTab] = useState<'receipt' | 'suppay'>('receipt');
  const [custId, setCustId] = useState<number>(db.customers[0]?.id || 1);
  const [supId, setSupId] = useState<number>(db.suppliers[0]?.id || 1);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<AccountMethod>('Cash');
  const [note, setNote] = useState('');

  const handleSaveReceipt = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount || 0);
    if (amt <= 0) return;
    const c = db.customers.find((x) => x.id === custId) || db.customers[0];
    const receiptNo = `MR-${String(Date.now()).slice(-6)}`;
    const rec: DueReceiptRecord = {
      id: Date.now(),
      receiptNo,
      date: todayIso(),
      customerId: c.id,
      customerCode: c.code,
      customerName: c.name,
      customerPhone: c.phone,
      amount: amt,
      method,
      note,
      createdByName: user.name,
    };
    await onUpdateDb(
      (prev) => ({...prev, dueHistory: [rec, ...prev.dueHistory]}),
      {module: 'Receipt', voucherNo: receiptNo, amount: amt, summary: `${c.name} (${method})`},
    );
    setAmount('');
    setNote('');
    onShare({
      title: `Receipt ${receiptNo}`,
      phone: c.phone,
      text: formatReceiptWhatsApp(rec, db.shopInfo),
    });
  };

  const handleSaveSupPay = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount || 0);
    if (amt <= 0) return;
    const s = db.suppliers.find((x) => x.id === supId) || db.suppliers[0];
    const voucherNo = `SP-${String(Date.now()).slice(-6)}`;
    const rec: SupplierPaymentRecord = {
      id: Date.now(),
      voucherNo,
      date: todayIso(),
      supplierId: s.id,
      supplierCode: s.code,
      supplierName: s.name,
      supplierPhone: s.phone,
      amount: amt,
      account: method,
      note,
      createdByName: user.name,
    };
    await onUpdateDb(
      (prev) => ({...prev, supplierPayments: [rec, ...prev.supplierPayments]}),
      {module: 'Supplier Pay', voucherNo, amount: amt, summary: `${s.name} (${method})`},
    );
    setAmount('');
    setNote('');
    onShare({
      title: `Supplier Payment ${voucherNo}`,
      phone: s.phone,
      text: formatSupplierPayWhatsApp(rec, db.shopInfo),
    });
  };

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
        <button
          type="button"
          onClick={() => setTab('receipt')}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-bold ${
            tab === 'receipt' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Client Due Receipt ({db.dueHistory.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('suppay')}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-bold ${
            tab === 'suppay' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Supplier Payment ({db.supplierPayments.length})
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <form
          onSubmit={tab === 'receipt' ? handleSaveReceipt : handleSaveSupPay}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
        >
          <h3 className="text-sm font-bold flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-teal-600" />
            <span>{tab === 'receipt' ? 'Receive Client Due' : 'Pay Supplier Due'}</span>
          </h3>

          {tab === 'receipt' ? (
            <select
              value={custId}
              onChange={(e) => setCustId(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              {db.customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} (Due: ৳{c.due.toFixed(0)})
                </option>
              ))}
            </select>
          ) : (
            <select
              value={supId}
              onChange={(e) => setSupId(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              {db.suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (Due: ৳{s.due.toFixed(0)})
                </option>
              ))}
            </select>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="number"
              min="1"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount (৳)"
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
            />
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as AccountMethod)}
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
            >
              {ACCOUNT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Note / Reference"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm"
          >
            Save &amp; WhatsApp Share
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {(tab === 'receipt' ? db.dueHistory : db.supplierPayments).length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No transactions yet.</div>
          ) : tab === 'receipt' ? (
            db.dueHistory.map((r) => (
              <div key={r.id} className="p-3.5 flex items-center justify-between gap-3 text-sm">
                <div>
                  <div className="font-bold">
                    {r.receiptNo} · {r.customerName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {r.date} · {r.method}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-emerald-600">+৳{r.amount.toFixed(2)}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onShare({
                        title: `Receipt ${r.receiptNo}`,
                        phone: r.customerPhone,
                        text: formatReceiptWhatsApp(r, db.shopInfo),
                      })
                    }
                    className="min-h-[36px] px-2.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                  >
                    Share
                  </button>
                </div>
              </div>
            ))
          ) : (
            db.supplierPayments.map((sp) => (
              <div key={sp.id} className="p-3.5 flex items-center justify-between gap-3 text-sm">
                <div>
                  <div className="font-bold">
                    {sp.voucherNo} · {sp.supplierName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {sp.date} · {sp.account}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-rose-600">-৳{sp.amount.toFixed(2)}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onShare({
                        title: `Payment ${sp.voucherNo}`,
                        phone: sp.supplierPhone,
                        text: formatSupplierPayWhatsApp(sp, db.shopInfo),
                      })
                    }
                    className="min-h-[36px] px-2.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                  >
                    Share
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// INCOME, EXPENSE & ACCOUNT TRANSFER VIEW
// ==========================================
export const IncomeExpenseView: React.FC<CommonProps> = ({db, user, onUpdateDb}) => {
  const [kind, setKind] = useState<'expense' | 'income' | 'transfer'>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState<AccountMethod>('Cash');
  const [toAccount, setToAccount] = useState<AccountMethod>('bKash');
  const balances = computeAccountBalances(db);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount || 0);
    if (amt <= 0) return;

    if (kind === 'transfer') {
      if (account === toAccount) return;
      const voucherNo = `TR-${String(Date.now()).slice(-6)}`;
      const rec: CashTxRecord = {
        id: Date.now(),
        voucherNo,
        date: todayIso(),
        title: title.trim() || `${account} -> ${toAccount}`,
        amount: amt,
        account,
        fromAccount: account,
        toAccount,
        createdByName: user.name,
      };
      await onUpdateDb(
        (prev) => ({...prev, transfers: [rec, ...prev.transfers]}),
        {module: 'Transfer', voucherNo, amount: amt, summary: `${account} -> ${toAccount}`},
      );
    } else if (kind === 'income') {
      const voucherNo = `INC-${String(Date.now()).slice(-6)}`;
      const rec: CashTxRecord = {
        id: Date.now(),
        voucherNo,
        date: todayIso(),
        title: title.trim() || 'Extra Income',
        amount: amt,
        account,
        createdByName: user.name,
      };
      await onUpdateDb(
        (prev) => ({...prev, incomes: [rec, ...prev.incomes]}),
        {module: 'Extra Income', voucherNo, amount: amt, summary: rec.title},
      );
    } else {
      const voucherNo = `EXP-${String(Date.now()).slice(-6)}`;
      const rec: CashTxRecord = {
        id: Date.now(),
        voucherNo,
        date: todayIso(),
        title: title.trim() || 'Shop Expense',
        amount: amt,
        account,
        createdByName: user.name,
      };
      await onUpdateDb(
        (prev) => ({...prev, expenses: [rec, ...prev.expenses]}),
        {module: 'Expense', voucherNo, amount: amt, summary: rec.title},
      );
    }

    setTitle('');
    setAmount('');
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {ACCOUNT_METHODS.map((m) => (
          <div key={m} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
            <div className="text-xs text-slate-500">{m}</div>
            <div className="text-base font-mono font-extrabold">৳{balances[m].toFixed(0)}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
        >
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            {(
              [
                {id: 'expense', label: 'Expense'},
                {id: 'income', label: 'Income'},
                {id: 'transfer', label: 'Transfer'},
              ] as const
            ).map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setKind(k.id)}
                className={`min-h-[38px] rounded-lg text-xs font-bold ${
                  kind === k.id ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={kind === 'transfer' ? 'Transfer note (optional)' : 'Description (Rent, Tea, Electricity...)'}
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          />

          <input
            type="number"
            min="1"
            step="0.01"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (৳)"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
          />

          <div className={`grid ${kind === 'transfer' ? 'grid-cols-2' : 'grid-cols-1'} gap-2`}>
            <select
              value={account}
              onChange={(e) => setAccount(e.target.value as AccountMethod)}
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
            >
              {ACCOUNT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {kind === 'transfer' ? `From: ${m}` : m}
                </option>
              ))}
            </select>
            {kind === 'transfer' && (
              <select
                value={toAccount}
                onChange={(e) => setToAccount(e.target.value as AccountMethod)}
                className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
              >
                {ACCOUNT_METHODS.map((m) => (
                  <option key={m} value={m}>
                    To: {m}
                  </option>
                ))}
              </select>
            )}
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2"
          >
            {kind === 'transfer' ? <ArrowLeftRight className="w-4 h-4" /> : <Wallet className="w-4 h-4" />}
            <span>Save {kind === 'transfer' ? 'Transfer' : kind === 'income' ? 'Income' : 'Expense'}</span>
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {db.expenses.length + db.incomes.length + db.transfers.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No entries yet.</div>
          ) : (
            [
              ...db.expenses.map((x) => ({...x, kind: 'Expense'})),
              ...db.incomes.map((x) => ({...x, kind: 'Income'})),
              ...db.transfers.map((x) => ({...x, kind: 'Transfer'})),
            ]
              .sort((a, b) => b.id - a.id)
              .slice(0, 40)
              .map((tx) => (
                <div key={`${tx.kind}-${tx.id}`} className="p-3.5 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-bold">
                      {tx.voucherNo} · {tx.title}
                    </div>
                    <div className="text-xs text-slate-500">
                      {tx.date} · {tx.kind} · {tx.account}
                      {tx.toAccount ? ` -> ${tx.toAccount}` : ''}
                    </div>
                  </div>
                  <div
                    className={`font-mono font-bold ${
                      tx.kind === 'Income'
                        ? 'text-emerald-600'
                        : tx.kind === 'Expense'
                          ? 'text-rose-600'
                          : 'text-sky-600'
                    }`}
                  >
                    {tx.kind === 'Income' ? '+' : tx.kind === 'Expense' ? '-' : ''}৳{tx.amount.toFixed(2)}
                  </div>
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
};
