import {
  AlertTriangle,
  ArrowUpRight,
  Clock,
  CreditCard,
  Moon,
  Package,
  ShoppingCart,
  Stethoscope,
  Sun,
  TrendingUp,
  Truck,
  Users,
  Wallet,
} from 'lucide-react';
import React from 'react';
import {ACCOUNT_METHODS, computeDashboardMetrics} from '../lib/analytics';
import {type Lang, tr} from '../lib/i18n';
import type {BackupMeta} from '../lib/storage';
import type {AppSection, PharmacyDB} from '../types/pharmacy';

interface DashboardViewProps {
  db: PharmacyDB;
  lang: Lang;
  darkMode: boolean;
  onToggleDark: () => void;
  backupMeta: BackupMeta;
  onNavigate: (sec: AppSection, subTab?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  db,
  lang,
  darkMode,
  onToggleDark,
  backupMeta,
  onNavigate,
}) => {
  const m = computeDashboardMetrics(db);

  const cards = [
    {
      label: tr('todaySales', lang),
      value: `৳${m.salesTotal.toFixed(0)}`,
      sub: `${m.salesCount} invoices today`,
      icon: ShoppingCart,
      tone: 'text-teal-600 dark:text-teal-400',
      onClick: () => onNavigate('pos'),
    },
    {
      label: tr('todayProfit', lang),
      value: `৳${m.netProfit.toFixed(0)}`,
      sub: 'After today expenses',
      icon: TrendingUp,
      tone: m.netProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400',
      onClick: () => onNavigate('reports'),
    },
    {
      label: tr('todayPurchase', lang),
      value: `৳${m.purchaseTotal.toFixed(0)}`,
      sub: `${m.purchaseCount} purchases today`,
      icon: Truck,
      tone: 'text-sky-600 dark:text-sky-400',
      onClick: () => onNavigate('purchase'),
    },
    {
      label: tr('cashInHand', lang),
      value: `৳${m.totalCash.toFixed(0)}`,
      sub: 'All payment accounts',
      icon: Wallet,
      tone: 'text-indigo-600 dark:text-indigo-400',
      onClick: () => onNavigate('income_expense'),
    },
    {
      label: tr('stockValue', lang),
      value: `৳${m.stockValueSell.toFixed(0)}`,
      sub: `${m.activeSkuCount} stocked items · Buy ৳${m.stockValueBuy.toFixed(0)}`,
      icon: Package,
      tone: 'text-slate-700 dark:text-slate-200',
      onClick: () => onNavigate('stock', 'current'),
    },
    {
      label: tr('clientDue', lang),
      value: `৳${m.clientDue.toFixed(0)}`,
      sub: 'Receivable balance',
      icon: Users,
      tone: 'text-amber-600 dark:text-amber-400',
      onClick: () => onNavigate('receipts'),
    },
    {
      label: tr('lowStock', lang),
      value: String(m.lowStockCount),
      sub: 'At/below custom threshold',
      icon: AlertTriangle,
      tone: m.lowStockCount > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400',
      onClick: () => onNavigate('stock', 'low'),
    },
    {
      label: tr('expiringSoon', lang),
      value: String(m.expiringCount),
      sub: 'Expired or ≤ 30 days',
      icon: Clock,
      tone: m.expiringCount > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400',
      onClick: () => onNavigate('stock', 'expiry'),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Top Quick Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white truncate">{db.shopInfo.name}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Supplier Payable: <span className="font-mono font-bold">৳{m.supplierDue.toFixed(0)}</span> · Auto-backup:{' '}
            <span className="font-medium">
              {backupMeta.lastBackupAt ? new Date(backupMeta.lastBackupAt).toLocaleTimeString() : 'Active (1 min)'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleDark}
            className="min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold inline-flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            <span>{darkMode ? tr('lightMode', lang) : tr('darkMode', lang)}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('pos')}
            className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold inline-flex items-center gap-2 shadow-xs"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>New Sale</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('purchase')}
            className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center gap-2"
          >
            <Truck className="w-4 h-4" />
            <span>New Purchase</span>
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.label}
              type="button"
              onClick={c.onClick}
              className="text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 hover:border-teal-500/60 transition-colors flex flex-col justify-between min-h-[112px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{c.label}</span>
                <Icon className={`w-4 h-4 shrink-0 ${c.tone}`} />
              </div>
              <div className="mt-2">
                <div className="text-xl sm:text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
                  {c.value}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">{c.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Accounts Breakdown + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Account Balances</h3>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="text-xs font-semibold text-teal-600 dark:text-teal-400 inline-flex items-center gap-1 hover:underline"
            >
              <span>Ledgers</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {ACCOUNT_METHODS.map((acc) => (
              <div
                key={acc}
                className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 p-3"
              >
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{acc}</div>
                <div className="text-sm font-extrabold font-mono text-slate-900 dark:text-white mt-1">
                  ৳{Number(m.balances[acc] || 0).toFixed(0)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Quick Shortcuts</h3>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onNavigate('po')}
              className="min-h-[44px] px-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/40 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-2"
            >
              <Truck className="w-4 h-4 text-teal-600" />
              <span>PO Order</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('prescription')}
              className="min-h-[44px] px-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/40 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-2"
            >
              <Stethoscope className="w-4 h-4 text-teal-600" />
              <span>Rx Pad</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('receipts')}
              className="min-h-[44px] px-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/40 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-2"
            >
              <CreditCard className="w-4 h-4 text-teal-600" />
              <span>Client Receipt</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="min-h-[44px] px-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/40 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-2"
            >
              <Wallet className="w-4 h-4 text-teal-600" />
              <span>Backup &amp; Sync</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Sales */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Invoices</h3>
          <button
            type="button"
            onClick={() => onNavigate('pos')}
            className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
          >
            Open POS
          </button>
        </div>
        {db.sales.length === 0 ? (
          <div className="p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No sales yet. Tap <span className="font-semibold text-teal-600">New Sale</span> to create your first invoice.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {db.sales.slice(0, 6).map((s) => (
              <div key={s.id} className="px-4 py-3 flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 dark:text-white truncate">
                    {s.id} · {s.customerName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {s.date.slice(0, 10)} · {s.items.length} items · {s.method}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono font-bold text-slate-900 dark:text-white">৳{s.total.toFixed(2)}</div>
                  {s.due > 0 && <div className="text-[11px] font-mono text-rose-600">Due ৳{s.due.toFixed(2)}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
