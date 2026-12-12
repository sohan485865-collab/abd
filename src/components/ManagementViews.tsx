import {
  Activity,
  BarChart3,
  Briefcase,
  MessageCircle,
  Plus,
  Shield,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {ACCOUNT_METHODS, computeAccountBalances} from '../lib/analytics';
import {ALL_MODULES, todayIso} from '../lib/storage';
import type {
  AccountMethod,
  Customer,
  EmployeeRecord,
  OwnerLedgerRecord,
  PharmacyDB,
  SalaryRecord,
  Supplier,
  UserAccount,
  UserRole,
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
// CLIENTS & SUPPLIERS DIRECTORY
// ==========================================
export const PartiesView: React.FC<CommonProps> = ({db, onUpdateDb}) => {
  const [tab, setTab] = useState<'clients' | 'suppliers'>('clients');
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [openingDue, setOpeningDue] = useState('0');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (tab === 'clients') {
      const nextId = Math.max(1, ...db.customers.map((c) => c.id)) + 1;
      const c: Customer = {
        id: nextId,
        code: `C-${String(nextId).padStart(4, '0')}`,
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        openingDue: Math.max(0, Number(openingDue || 0)),
        due: Math.max(0, Number(openingDue || 0)),
        createdAt: new Date().toISOString(),
      };
      await onUpdateDb(
        (prev) => ({...prev, customers: [...prev.customers, c]}),
        {module: 'Client', voucherNo: c.code, amount: c.due, summary: c.name},
      );
    } else {
      const nextId = Math.max(1, ...db.suppliers.map((s) => s.id)) + 1;
      const s: Supplier = {
        id: nextId,
        code: `S-${String(nextId).padStart(4, '0')}`,
        name: name.trim(),
        company: company.trim(),
        phone: phone.trim(),
        address: address.trim(),
        openingDue: Math.max(0, Number(openingDue || 0)),
        due: Math.max(0, Number(openingDue || 0)),
        createdAt: new Date().toISOString(),
      };
      await onUpdateDb(
        (prev) => ({...prev, suppliers: [...prev.suppliers, s]}),
        {module: 'Supplier', voucherNo: s.code, amount: s.due, summary: s.name},
      );
    }
    setModalOpen(false);
    setName('');
    setCompany('');
    setPhone('');
    setAddress('');
    setOpeningDue('0');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1">
          <button
            type="button"
            onClick={() => setTab('clients')}
            className={`min-h-[40px] px-4 rounded-lg text-xs font-bold ${
              tab === 'clients' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Clients ({db.customers.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('suppliers')}
            className={`min-h-[40px] px-4 rounded-lg text-xs font-bold ${
              tab === 'suppliers' ? 'bg-teal-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Suppliers ({db.suppliers.length})
          </button>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="min-h-[44px] px-4 rounded-xl bg-teal-600 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>{tab === 'clients' ? '+ New Client' : '+ New Supplier'}</span>
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
        {tab === 'clients'
          ? db.customers.map((c) => (
              <div key={c.id} className="p-4 flex items-center justify-between gap-3 text-sm">
                <div>
                  <div className="font-bold">
                    {c.code} · {c.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {c.phone || 'No phone'} {c.address ? `· ${c.address}` : ''}
                  </div>
                </div>
                <div className="text-right font-mono font-bold text-amber-600">Due ৳{c.due.toFixed(2)}</div>
              </div>
            ))
          : db.suppliers.map((s) => (
              <div key={s.id} className="p-4 flex items-center justify-between gap-3 text-sm">
                <div>
                  <div className="font-bold">
                    {s.code} · {s.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {s.company ? `${s.company} · ` : ''}
                    {s.phone || 'No phone'}
                  </div>
                </div>
                <div className="text-right font-mono font-bold text-rose-600">Payable ৳{s.due.toFixed(2)}</div>
              </div>
            ))}
      </div>

      <DraggableModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={tab === 'clients' ? 'Add Client' : 'Add Supplier'}
        size="sm"
      >
        <form onSubmit={handleSave} className="space-y-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name *"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          {tab === 'suppliers' && (
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company"
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          )}
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
          />
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Address"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          <input
            type="number"
            min="0"
            value={openingDue}
            onChange={(e) => setOpeningDue(e.target.value)}
            placeholder="Opening Due (৳)"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
          />
          <button type="submit" className="w-full min-h-[46px] rounded-xl bg-teal-600 text-white font-bold text-sm">
            Save
          </button>
        </form>
      </DraggableModal>
    </div>
  );
};

// ==========================================
// EMPLOYEES & SALARY VIEW
// ==========================================
export const EmployeesView: React.FC<CommonProps> = ({db, user, onUpdateDb, onShare}) => {
  const [empOpen, setEmpOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Salesman');
  const [monthlySalary, setMonthlySalary] = useState('12000');

  const [salEmpId, setSalEmpId] = useState<number>(db.employees[0]?.id || 0);
  const [presentDays, setPresentDays] = useState('30');
  const [totalDays, setTotalDays] = useState('30');
  const [payAmount, setPayAmount] = useState('');
  const [account, setAccount] = useState<AccountMethod>('Cash');

  const handleAddEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const nextId = Math.max(0, ...db.employees.map((x) => x.id)) + 1;
    const emp: EmployeeRecord = {
      id: nextId,
      code: `EMP-${String(nextId).padStart(3, '0')}`,
      name: name.trim(),
      phone: phone.trim(),
      role: role.trim() || 'Staff',
      monthlySalary: Math.max(0, Number(monthlySalary || 0)),
      joinDate: todayIso(),
      active: true,
    };
    await onUpdateDb(
      (prev) => ({...prev, employees: [...prev.employees, emp]}),
      {module: 'Employee', voucherNo: emp.code, amount: emp.monthlySalary, summary: emp.name},
    );
    setSalEmpId(nextId);
    setEmpOpen(false);
    setName('');
    setPhone('');
  };

  const handlePaySalary = async (e: React.FormEvent) => {
    e.preventDefault();
    const emp = db.employees.find((x) => x.id === salEmpId);
    if (!emp) return;
    const pDays = Math.max(0, Number(presentDays || 0));
    const tDays = Math.max(1, Number(totalDays || 30));
    const payable = Number(((emp.monthlySalary / tDays) * pDays).toFixed(2));
    const paid = Number(payAmount || payable);
    const voucherNo = `SAL-${String(Date.now()).slice(-6)}`;
    const month = todayIso().slice(0, 7);

    const sal: SalaryRecord = {
      id: Date.now(),
      voucherNo,
      date: todayIso(),
      employeeId: emp.id,
      employeeName: emp.name,
      month,
      presentDays: pDays,
      totalDays: tDays,
      payableAmount: payable,
      paidAmount: paid,
      account,
      createdByName: user.name,
    };

    await onUpdateDb(
      (prev) => ({
        ...prev,
        salaryRecords: [sal, ...prev.salaryRecords],
        expenses: [
          {
            id: Date.now() + 1,
            voucherNo,
            date: todayIso(),
            title: `Salary: ${emp.name} (${month})`,
            amount: paid,
            account,
            createdByName: user.name,
          },
          ...prev.expenses,
        ],
      }),
      {module: 'Salary', voucherNo, amount: paid, summary: `${emp.name} (${month})`},
    );

    setPayAmount('');
    onShare({
      title: `Salary Voucher ${voucherNo}`,
      phone: emp.phone,
      text: `*${db.shopInfo.name} — SALARY SLIP*\nVoucher: ${voucherNo}\nStaff: ${emp.name}\nMonth: ${month}\nHazira: ${pDays}/${tDays} days\n*Paid: ৳${paid.toFixed(2)}* (${account})`,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold">Staff &amp; Salary ({db.employees.length})</h3>
        <button
          type="button"
          onClick={() => setEmpOpen(true)}
          className="min-h-[44px] px-4 rounded-xl bg-teal-600 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Employee</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <form
          onSubmit={handlePaySalary}
          className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
        >
          <h4 className="text-sm font-bold flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-teal-600" />
            <span>Pay Monthly Salary</span>
          </h4>
          <select
            value={salEmpId}
            onChange={(e) => setSalEmpId(Number(e.target.value))}
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          >
            <option value={0}>Select Employee...</option>
            {db.employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.name} — ৳{e.monthlySalary}/mo
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={presentDays}
              onChange={(e) => setPresentDays(e.target.value)}
              placeholder="Present Days"
              className="min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
            />
            <input
              type="number"
              value={totalDays}
              onChange={(e) => setTotalDays(e.target.value)}
              placeholder="Month Days"
              className="min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={payAmount}
              onChange={(e) => setPayAmount(e.target.value)}
              placeholder="Paid Amount (৳)"
              className="min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-mono font-bold"
            />
            <select
              value={account}
              onChange={(e) => setAccount(e.target.value as AccountMethod)}
              className="min-h-[42px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              {ACCOUNT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={!salEmpId}
            className="w-full min-h-[46px] rounded-xl bg-teal-600 disabled:opacity-50 text-white font-bold text-sm"
          >
            Pay Salary &amp; Share
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {db.salaryRecords.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">No salary payments yet.</div>
          ) : (
            db.salaryRecords.map((sr) => (
              <div key={sr.id} className="p-3.5 flex items-center justify-between text-sm">
                <div>
                  <div className="font-bold">
                    {sr.voucherNo} · {sr.employeeName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {sr.month} · {sr.presentDays}/{sr.totalDays} days · {sr.account}
                  </div>
                </div>
                <div className="font-mono font-bold text-rose-600">৳{sr.paidAmount.toFixed(2)}</div>
              </div>
            ))
          )}
        </div>
      </div>

      <DraggableModal open={empOpen} onClose={() => setEmpOpen(false)} title="Add Employee" size="sm">
        <form onSubmit={handleAddEmployee} className="space-y-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Staff Name *"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
          />
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Designation"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          <input
            type="number"
            min="0"
            value={monthlySalary}
            onChange={(e) => setMonthlySalary(e.target.value)}
            placeholder="Monthly Salary (৳)"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
          />
          <button type="submit" className="w-full min-h-[46px] rounded-xl bg-teal-600 text-white font-bold text-sm">
            Save Employee
          </button>
        </form>
      </DraggableModal>
    </div>
  );
};

// ==========================================
// PERSONAL OWNER ACCOUNT VIEW
// ==========================================
export const PersonalAccountView: React.FC<CommonProps> = ({db, user, onUpdateDb}) => {
  const [type, setType] = useState<'in' | 'out'>('in');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState<AccountMethod>('Cash');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount || 0);
    if (amt <= 0) return;
    const voucherNo = `OWN-${String(Date.now()).slice(-6)}`;
    const rec: OwnerLedgerRecord = {
      id: Date.now(),
      voucherNo,
      date: todayIso(),
      type,
      title: title.trim() || (type === 'in' ? 'Owner Cash In' : 'Owner Withdraw'),
      amount: amt,
      account,
      createdByName: user.name,
    };
    await onUpdateDb(
      (prev) => ({...prev, ownerLedger: [rec, ...prev.ownerLedger]}),
      {module: 'Personal Account', voucherNo, amount: amt, summary: rec.title},
    );
    setTitle('');
    setAmount('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
      >
        <h3 className="text-sm font-bold flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-teal-600" />
          <span>Owner Personal Ledger</span>
        </h3>
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setType('in')}
            className={`min-h-[38px] rounded-lg text-xs font-bold ${
              type === 'in' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Cash In (+)
          </button>
          <button
            type="button"
            onClick={() => setType('out')}
            className={`min-h-[38px] rounded-lg text-xs font-bold ${
              type === 'out' ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Withdraw (-)
          </button>
        </div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note / Purpose"
          className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
        />
        <div className="grid grid-cols-2 gap-2">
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
            value={account}
            onChange={(e) => setAccount(e.target.value as AccountMethod)}
            className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
          >
            {ACCOUNT_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="w-full min-h-[46px] rounded-xl bg-teal-600 text-white font-bold text-sm">
          Save Entry
        </button>
      </form>

      <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
        {db.ownerLedger.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No owner entries yet.</div>
        ) : (
          db.ownerLedger.map((o) => (
            <div key={o.id} className="p-3.5 flex items-center justify-between text-sm">
              <div>
                <div className="font-bold">
                  {o.voucherNo} · {o.title}
                </div>
                <div className="text-xs text-slate-500">
                  {o.date} · {o.account}
                </div>
              </div>
              <div className={`font-mono font-bold ${o.type === 'in' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {o.type === 'in' ? '+' : '-'}৳{o.amount.toFixed(2)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// ==========================================
// REPORTS & LEDGERS VIEW
// ==========================================
export const ReportsView: React.FC<CommonProps> = ({db, onShare}) => {
  const [repTab, setRepTab] = useState<'sales' | 'purchase' | 'cash' | 'ledgers'>('sales');
  const [fromDate, setFromDate] = useState(todayIso());
  const [toDate, setToDate] = useState(todayIso());

  const inRange = (d: string) => {
    const day = d.slice(0, 10);
    return (!fromDate || day >= fromDate) && (!toDate || day <= toDate);
  };

  const salesInRange = useMemo(() => db.sales.filter((s) => inRange(s.date)), [db.sales, fromDate, toDate]);
  const purchasesInRange = useMemo(() => db.purchases.filter((p) => inRange(p.date)), [db.purchases, fromDate, toDate]);
  const balances = computeAccountBalances(db);

  const shareSummary = () => {
    const sTot = salesInRange.reduce((a, b) => a + b.total, 0);
    const pTot = purchasesInRange.reduce((a, b) => a + b.total, 0);
    const text = [
      `*${db.shopInfo.name} — SUMMARY REPORT*`,
      `Range: ${fromDate} to ${toDate}`,
      `Sales (${salesInRange.length}): ৳${sTot.toFixed(2)}`,
      `Purchases (${purchasesInRange.length}): ৳${pTot.toFixed(2)}`,
      `Cash & Accounts Total: ৳${Object.values(balances).reduce((a, b) => a + b, 0).toFixed(2)}`,
    ].join('\n');
    onShare({title: 'Business Report', text});
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              {id: 'sales', label: 'Sales Report'},
              {id: 'purchase', label: 'Purchase Report'},
              {id: 'cash', label: 'Day Cash & Accounts'},
              {id: 'ledgers', label: 'Party Ledgers'},
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setRepTab(t.id)}
              className={`min-h-[40px] px-3 rounded-xl text-xs font-bold ${
                repTab === t.id ? 'bg-teal-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="min-h-[40px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="min-h-[40px] px-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
          />
          <button
            type="button"
            onClick={shareSummary}
            className="min-h-[40px] px-3.5 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share Report</span>
          </button>
        </div>
      </div>

      {repTab === 'sales' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-sm font-bold">
            <span className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-teal-600" />
              Sales ({salesInRange.length})
            </span>
            <span className="font-mono text-teal-600">
              Total: ৳{salesInRange.reduce((s, x) => s + x.total, 0).toFixed(2)}
            </span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {salesInRange.length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-500">No sales in selected date range.</div>
            ) : (
              salesInRange.map((s) => (
                <div key={s.id} className="p-3.5 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-bold">
                      {s.id} · {s.customerName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {s.date.slice(0, 10)} · {s.method}
                    </div>
                  </div>
                  <div className="font-mono font-bold">৳{s.total.toFixed(2)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {repTab === 'purchase' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-sm font-bold">
            <span>Purchases ({purchasesInRange.length})</span>
            <span className="font-mono text-sky-600">
              Total: ৳{purchasesInRange.reduce((s, x) => s + x.total, 0).toFixed(2)}
            </span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {purchasesInRange.length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-500">No purchases in selected date range.</div>
            ) : (
              purchasesInRange.map((p) => (
                <div key={p.id} className="p-3.5 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-bold">
                      {p.voucherNo} · {p.supplierName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {p.date.slice(0, 10)} · {p.method}
                    </div>
                  </div>
                  <div className="font-mono font-bold">৳{p.total.toFixed(2)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {repTab === 'cash' && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {ACCOUNT_METHODS.map((acc) => (
            <div key={acc} className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs text-slate-500">{acc}</div>
              <div className="text-lg font-mono font-extrabold mt-1">৳{balances[acc].toFixed(2)}</div>
            </div>
          ))}
        </div>
      )}

      {repTab === 'ledgers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            <div className="p-3.5 font-bold text-sm">Client Receivables</div>
            {db.customers.map((c) => (
              <div key={c.id} className="p-3 flex justify-between text-xs">
                <span className="font-semibold">{c.name}</span>
                <span className="font-mono font-bold text-amber-600">৳{c.due.toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            <div className="p-3.5 font-bold text-sm">Supplier Payables</div>
            {db.suppliers.map((s) => (
              <div key={s.id} className="p-3 flex justify-between text-xs">
                <span className="font-semibold">{s.name}</span>
                <span className="font-mono font-bold text-rose-600">৳{s.due.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// USERS (NO EMPLOYEE REQUIRED) & WORK MONITOR
// ==========================================
export const UsersWorkView: React.FC<CommonProps & {maxUsers?: number | 'UNLIMITED'}> = ({
  db,
  onUpdateDb,
  maxUsers = 'UNLIMITED',
}) => {
  const [userModal, setUserModal] = useState(false);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('Salesman');
  const [employeeId, setEmployeeId] = useState<string>(''); // optional!
  const [recoveryPin, setRecoveryPin] = useState('9999');
  const [limitErr, setLimitErr] = useState('');

  const atLimit = typeof maxUsers === 'number' && db.users.length >= maxUsers;

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setLimitErr('');
    if (atLimit) {
      setLimitErr(`User limit reached (${maxUsers} users allowed by current license).`);
      return;
    }
    if (!name.trim() || !username.trim() || !password.trim()) return;
    if (db.users.some((u) => u.username.toLowerCase() === username.trim().toLowerCase())) {
      setLimitErr('Username already exists.');
      return;
    }
    const nextId = Math.max(1, ...db.users.map((u) => u.id)) + 1;
    const newUser: UserAccount = {
      id: nextId,
      name: name.trim(),
      username: username.trim(),
      password: password.trim(),
      role,
      employeeId: employeeId ? Number(employeeId) : null, // Works with or without employee!
      recoveryPin: recoveryPin.trim() || '9999',
      securityQuestion: 'Recovery PIN?',
      securityAnswer: recoveryPin.trim() || '9999',
      active: true,
      permissions: [...ALL_MODULES],
    };

    await onUpdateDb(
      (prev) => ({...prev, users: [...prev.users, newUser]}),
      {module: 'User Management', voucherNo: newUser.username, amount: 0, summary: `Created user ${newUser.name} (${newUser.role})`},
    );
    setUserModal(false);
    setName('');
    setUsername('');
    setPassword('');
    setEmployeeId('');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold flex items-center gap-2">
            <Users className="w-4 h-4 text-teal-600" />
            <span>Users ({db.users.length}) &amp; Activity Logs</span>
          </h3>
          <p className="text-xs text-slate-500">Users can be added directly without creating an employee first.</p>
        </div>
        <button
          type="button"
          onClick={() => setUserModal(true)}
          className="min-h-[44px] px-4 rounded-xl bg-teal-600 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ New User</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {db.users.map((u) => (
            <div key={u.id} className="p-3.5 flex items-center justify-between gap-2 text-sm">
              <div>
                <div className="font-bold flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-teal-600" />
                  <span>{u.name}</span>
                </div>
                <div className="text-xs text-slate-500">
                  @{u.username} · {u.role} · PIN: <span className="font-mono">{u.recoveryPin}</span>
                </div>
              </div>
              {u.id !== 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateDb((prev) => ({
                      ...prev,
                      users: prev.users.filter((x) => x.id !== u.id),
                    }))
                  }
                  className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          <div className="p-3.5 font-bold text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-600" />
            <span>Recent Work Activity</span>
          </div>
          {db.activityLogs.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500">No activity recorded yet.</div>
          ) : (
            db.activityLogs.slice(0, 30).map((log) => (
              <div key={log.id} className="p-3 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    {log.module} · {log.voucherNo}
                  </div>
                  <div className="text-slate-500">
                    {log.userName} ({log.via}) · {log.summary}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {log.amount > 0 && <div className="font-mono font-bold">৳{log.amount.toFixed(2)}</div>}
                  <div className="text-[11px] text-slate-400">{log.timestamp.slice(11, 19)}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <DraggableModal
        open={userModal}
        onClose={() => setUserModal(false)}
        title="Add New User (No Employee Required)"
        subtitle="Create a login account independently or optionally link an employee"
        size="sm"
      >
        <form onSubmit={handleAddUser} className="space-y-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name *"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Login Username *"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password *"
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              <option value="Salesman">Salesman</option>
              <option value="Manager">Manager</option>
              <option value="Pharmacist">Pharmacist</option>
              <option value="Admin">Admin</option>
            </select>
            <input
              type="text"
              value={recoveryPin}
              onChange={(e) => setRecoveryPin(e.target.value)}
              placeholder="Forgot-Pass PIN"
              className="min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-mono"
            />
          </div>
          <select
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="w-full min-h-[44px] px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
          >
            <option value="">No Employee Linked (Independent User)</option>
            {db.employees.map((e) => (
              <option key={e.id} value={e.id}>
                Link Employee: {e.name}
              </option>
            ))}
          </select>
          {limitErr && (
            <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
              {limitErr}
            </div>
          )}
          <button type="submit" className="w-full min-h-[46px] rounded-xl bg-teal-600 text-white font-bold text-sm">
            Create User Account
          </button>
        </form>
      </DraggableModal>
    </div>
  );
};
