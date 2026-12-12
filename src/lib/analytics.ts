import type {AccountMethod, Medicine, PharmacyDB} from '../types/pharmacy';

export const ACCOUNT_METHODS: AccountMethod[] = ['Cash', 'bKash', 'Nagad', 'Rocket', 'Bank'];

export function daysUntilExpiry(expiry?: string): number {
  if (!expiry) return 99999;
  const target = Date.parse(expiry);
  if (Number.isNaN(target)) return 99999;
  const now = new Date();
  const todayStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.ceil((target - todayStart) / 86400000);
}

export function computeAccountBalances(db: PharmacyDB): Record<AccountMethod, number> {
  const balances: Record<AccountMethod, number> = {
    Cash: 0,
    bKash: 0,
    Nagad: 0,
    Rocket: 0,
    Bank: 0,
  };

  for (const s of db.sales) {
    const m = s.method || 'Cash';
    balances[m] = (balances[m] || 0) + Number(s.paid || 0);
  }
  for (const r of db.dueHistory) {
    const m = r.method || 'Cash';
    balances[m] = (balances[m] || 0) + Number(r.amount || 0);
  }
  for (const inc of db.incomes) {
    const m = inc.account || 'Cash';
    balances[m] = (balances[m] || 0) + Number(inc.amount || 0);
  }
  for (const p of db.purchases) {
    const m = p.method || 'Cash';
    balances[m] = (balances[m] || 0) - Number(p.paid || 0);
  }
  for (const sp of db.supplierPayments) {
    const m = sp.account || 'Cash';
    balances[m] = (balances[m] || 0) - Number(sp.amount || 0);
  }
  for (const exp of db.expenses) {
    const m = exp.account || 'Cash';
    balances[m] = (balances[m] || 0) - Number(exp.amount || 0);
  }
  for (const sr of db.salesReturns) {
    const m = sr.method || 'Cash';
    balances[m] = (balances[m] || 0) - Number(sr.amount || 0);
  }
  for (const pr of db.purchaseReturns) {
    const m = pr.method || 'Cash';
    balances[m] = (balances[m] || 0) + Number(pr.amount || 0);
  }
  for (const tr of db.transfers) {
    if (tr.fromAccount) balances[tr.fromAccount] = (balances[tr.fromAccount] || 0) - Number(tr.amount || 0);
    if (tr.toAccount) balances[tr.toAccount] = (balances[tr.toAccount] || 0) + Number(tr.amount || 0);
  }
  for (const own of db.ownerLedger) {
    const m = own.account || 'Cash';
    if (own.type === 'in') balances[m] = (balances[m] || 0) + Number(own.amount || 0);
    else balances[m] = (balances[m] || 0) - Number(own.amount || 0);
  }

  return balances;
}

export function isLowStockMed(m: Medicine): boolean {
  const threshold = Number(m.lowStockThreshold ?? 20);
  const tracked = !m.isCatalog || m.stockPcs > 0;
  return tracked && m.stockPcs <= threshold;
}

export function isExpiringMed(m: Medicine, withinDays = 30): boolean {
  if (!m.expiry) return false;
  const tracked = !m.isCatalog || m.stockPcs > 0;
  if (!tracked) return false;
  return daysUntilExpiry(m.expiry) <= withinDays;
}

export function computeDashboardMetrics(db: PharmacyDB, dateStr = new Date().toISOString().slice(0, 10)) {
  const todaySales = db.sales.filter((s) => s.date.slice(0, 10) === dateStr);
  const todayPurchases = db.purchases.filter((p) => p.date.slice(0, 10) === dateStr);
  const todayExpenses = db.expenses.filter((e) => e.date.slice(0, 10) === dateStr);

  const salesTotal = todaySales.reduce((sum, s) => sum + Number(s.total || 0), 0);
  const salesProfit = todaySales.reduce(
    (sum, s) => sum + s.items.reduce((p, it) => p + Number(it.profit || 0), 0) - Number(s.billDisc || 0),
    0,
  );
  const purchaseTotal = todayPurchases.reduce((sum, p) => sum + Number(p.total || 0), 0);
  const expenseTotal = todayExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const balances = computeAccountBalances(db);
  const totalCash = Object.values(balances).reduce((a, b) => a + b, 0);

  const stockedMeds = db.medicines.filter((m) => !m.isCatalog || m.stockPcs > 0);
  const stockValueBuy = stockedMeds.reduce((sum, m) => sum + Math.max(0, m.stockPcs) * Number(m.buyPrice || 0), 0);
  const stockValueSell = stockedMeds.reduce((sum, m) => sum + Math.max(0, m.stockPcs) * Number(m.sellPrice || 0), 0);

  const clientDue = db.customers.reduce((sum, c) => sum + Number(c.due || 0), 0);
  const supplierDue = db.suppliers.reduce((sum, s) => sum + Number(s.due || 0), 0);

  const lowStockList = db.medicines.filter(isLowStockMed);
  const expiringList = db.medicines.filter((m) => isExpiringMed(m, 30));

  return {
    salesTotal,
    salesCount: todaySales.length,
    netProfit: salesProfit - expenseTotal,
    purchaseTotal,
    purchaseCount: todayPurchases.length,
    expenseTotal,
    balances,
    totalCash,
    stockValueBuy,
    stockValueSell,
    activeSkuCount: stockedMeds.length,
    clientDue,
    supplierDue,
    lowStockCount: lowStockList.length,
    expiringCount: expiringList.length,
  };
}
