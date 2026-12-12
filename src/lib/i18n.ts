export type Lang = 'en' | 'bn';

const DICT: Record<string, {en: string; bn: string}> = {
  appTitle: {en: 'PharmaCare Pro', bn: 'ফার্মাকেয়ার প্রো'},
  dashboard: {en: 'Dashboard', bn: 'ড্যাশবোর্ড'},
  pos: {en: 'POS Sale', bn: 'বিক্রয় (POS)'},
  purchase: {en: 'Purchase', bn: 'ক্রয় (Purchase)'},
  po: {en: 'Purchase Order', bn: 'পারচেজ অর্ডার'},
  prescription: {en: 'Rx Pad', bn: 'প্রেসক্রিপশন'},
  stock: {en: 'Stock & Meds', bn: 'স্টক ও ওষুধ'},
  receipts: {en: 'Receipts & Pay', bn: 'রিসিট ও পেমেন্ট'},
  income_expense: {en: 'Income & Expense', bn: 'আয় ও ব্যয়'},
  parties: {en: 'Clients & Suppliers', bn: 'ক্লায়েন্ট ও সাপ্লায়ার'},
  employees: {en: 'Staff & Salary', bn: 'কর্মচারী ও বেতন'},
  personal: {en: 'Personal A/C', bn: 'পার্সোনাল হিসাব'},
  reports: {en: 'Reports & Ledgers', bn: 'রিপোর্ট ও লেজার'},
  users_work: {en: 'Users & Activity', bn: 'ইউজার ও কাজ'},
  settings: {en: 'Settings & Sync', bn: 'সেটিংস ও ব্যাকআপ'},
  todaySales: {en: "Today's Sales", bn: 'আজকের বিক্রয়'},
  todayProfit: {en: 'Net Profit', bn: 'নিট লাভ'},
  todayPurchase: {en: "Today's Purchase", bn: 'আজকের ক্রয়'},
  todayExpense: {en: "Today's Expense", bn: 'আজকের খরচ'},
  cashInHand: {en: 'Cash & Accounts', bn: 'নগদ ও অ্যাকাউন্ট'},
  stockValue: {en: 'Stock Value', bn: 'মজুদ মূল্য'},
  clientDue: {en: 'Client Due', bn: 'কাস্টমার বাকি'},
  supplierDue: {en: 'Supplier Due', bn: 'সাপ্লায়ার বাকি'},
  lowStock: {en: 'Low Stock', bn: 'লো স্টক'},
  expiringSoon: {en: 'Expiring ≤30d', bn: 'মেয়াদোত্তীর্ণ শীঘ্রই'},
  walkInCustomer: {en: 'Walk-in Customer', bn: 'ওয়াক-ইন কাস্টমার'},
  defaultSupplier: {en: 'Default Supplier', bn: 'ডিফল্ট সাপ্লায়ার'},
  newClient: {en: '+ New Client', bn: '+ নতুন ক্লায়েন্ট'},
  newSupplier: {en: '+ New Supplier', bn: '+ নতুন সাপ্লায়ার'},
  saveAndShare: {en: 'Save & Share', bn: 'সেভ ও শেয়ার'},
  shareWhatsApp: {en: 'Share on WhatsApp', bn: 'হোয়াটসঅ্যাপে পাঠান'},
  logout: {en: 'Logout', bn: 'লগ আউট'},
  offlineReady: {en: 'Offline Ready', bn: 'অফলাইন প্রস্তুত'},
  darkMode: {en: 'Dark Mode', bn: 'ডার্ক মোড'},
  lightMode: {en: 'Light Mode', bn: 'লাইট মোড'},
};

export function tr(key: string, lang: Lang): string {
  return DICT[key]?.[lang] ?? DICT[key]?.en ?? key;
}
