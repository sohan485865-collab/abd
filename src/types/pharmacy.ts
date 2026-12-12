export type AccountMethod = 'Cash' | 'bKash' | 'Nagad' | 'Rocket' | 'Bank';

export type UserRole = 'Admin' | 'Manager' | 'Salesman' | 'Pharmacist';

export type AppSection =
  | 'dashboard'
  | 'pos'
  | 'purchase'
  | 'po'
  | 'prescription'
  | 'stock'
  | 'receipts'
  | 'income_expense'
  | 'parties'
  | 'employees'
  | 'personal'
  | 'reports'
  | 'users_work'
  | 'settings';

export interface Medicine {
  id: number;
  code: string;
  name: string;
  brand: string;
  generic: string;
  barcode?: string;
  rack?: string;
  pcsPerBox: number;
  buyPrice: number;
  sellPrice: number;
  stockPcs: number;
  lowStockThreshold: number;
  expiry?: string;
  isCatalog?: boolean;
  updatedAt?: string;
}

export interface Customer {
  id: number;
  code: string;
  name: string;
  phone: string;
  address?: string;
  openingDue: number;
  due: number;
  isDefault?: boolean;
  createdAt?: string;
}

export interface Supplier {
  id: number;
  code: string;
  name: string;
  company?: string;
  phone: string;
  address?: string;
  openingDue: number;
  due: number;
  isDefault?: boolean;
  createdAt?: string;
}

export interface SaleItem {
  medId: number;
  code: string;
  name: string;
  brand: string;
  generic?: string;
  unit: 'pc' | 'box';
  pcsPerBox: number;
  qty: number; // qty in chosen unit
  pcsQty: number; // total pieces deducted
  price: number; // unit price (per pc or per box)
  buyPricePerPc: number;
  discPct: number;
  lineTotal: number;
  profit: number;
}

export interface SaleRecord {
  id: string; // INV-xxxx
  date: string;
  customerId: number;
  customerCode: string;
  customerName: string;
  customerPhone?: string;
  items: SaleItem[];
  subtotal: number;
  billDisc: number;
  visitFee: number;
  total: number;
  paid: number;
  due: number;
  method: AccountMethod;
  note?: string;
  locked?: boolean;
  createdById?: number;
  createdByName?: string;
  createdVia?: string;
}

export interface PurchaseItem {
  medId: number;
  code: string;
  name: string;
  brand: string;
  unit: 'box' | 'pc';
  pcsPerBox: number;
  qty: number; // boxes or pcs entered
  pcsQty: number; // total pieces added
  buyPrice: number; // rate per chosen unit (box or pc)
  buyPricePerPc: number;
  sellPrice: number; // MRP per pc
  discPct: number;
  lineTotal: number;
  expiry?: string;
  lowStockThreshold: number;
}

export interface PurchaseRecord {
  id: number;
  voucherNo: string; // PUR-xxxx
  date: string;
  supplierId: number;
  supplierCode: string;
  supplierName: string;
  supplierPhone?: string;
  poId?: number;
  poNo?: string;
  items: PurchaseItem[];
  subtotal: number;
  billDisc: number;
  total: number;
  paid: number;
  due: number;
  method: AccountMethod;
  note?: string;
  locked?: boolean;
  createdById?: number;
  createdByName?: string;
  createdVia?: string;
}

export interface PurchaseOrderItem {
  medId: number;
  code: string;
  name: string;
  brand: string;
  unit: 'box' | 'pc';
  pcsPerBox: number;
  qty: number;
  estPrice: number;
  lineTotal: number;
}

export interface PurchaseOrderRecord {
  id: number;
  poNo: string;
  date: string;
  expectedDate?: string;
  supplierId: number;
  supplierCode: string;
  supplierName: string;
  supplierPhone?: string;
  items: PurchaseOrderItem[];
  total: number;
  status: 'Pending' | 'Sent' | 'Received' | 'Cancelled';
  note?: string;
  createdByName?: string;
}

export interface ReturnRecord {
  id: number;
  voucherNo: string; // SR-xxxx or PR-xxxx
  date: string;
  type: 'sales' | 'purchase';
  partyId: number;
  partyName: string;
  medId: number;
  medName: string;
  qtyPcs: number;
  unitPrice: number;
  amount: number;
  method: AccountMethod;
  reason?: string;
  createdByName?: string;
}

export interface DueReceiptRecord {
  id: number;
  receiptNo: string; // MR-xxxx
  date: string;
  customerId: number;
  customerCode: string;
  customerName: string;
  customerPhone?: string;
  amount: number;
  method: AccountMethod;
  note?: string;
  createdByName?: string;
}

export interface SupplierPaymentRecord {
  id: number;
  voucherNo: string; // SP-xxxx
  date: string;
  supplierId: number;
  supplierCode: string;
  supplierName: string;
  supplierPhone?: string;
  amount: number;
  account: AccountMethod;
  note?: string;
  createdByName?: string;
}

export interface CashTxRecord {
  id: number;
  voucherNo: string; // EXP-xxxx | INC-xxxx | TR-xxxx
  date: string;
  title: string;
  category?: string;
  amount: number;
  account: AccountMethod;
  fromAccount?: AccountMethod;
  toAccount?: AccountMethod;
  note?: string;
  createdByName?: string;
}

export interface OwnerLedgerRecord {
  id: number;
  voucherNo: string; // OWN-xxxx
  date: string;
  type: 'in' | 'out';
  title: string;
  amount: number;
  account: AccountMethod;
  note?: string;
  createdByName?: string;
}

export interface PrescriptionItem {
  medId?: number;
  name: string;
  generic?: string;
  dosage: string; // e.g., 1+0+1
  meal: string; // After Meal / Before Meal
  days: string; // 7 Days
}

export interface PrescriptionRecord {
  id: string; // RX-xxxx
  date: string;
  patientName: string;
  patientAge?: string;
  patientGender?: string;
  patientPhone?: string;
  diagnosis?: string;
  complaints?: string;
  vitals?: string;
  advice?: string;
  followUp?: string;
  doctorName?: string;
  doctorDegree?: string;
  items: PrescriptionItem[];
  createdByName?: string;
}

export interface EmployeeRecord {
  id: number;
  code: string;
  name: string;
  phone: string;
  role: string;
  monthlySalary: number;
  joinDate: string;
  active: boolean;
}

export interface SalaryRecord {
  id: number;
  voucherNo: string; // SAL-xxxx
  date: string;
  employeeId: number;
  employeeName: string;
  month: string; // YYYY-MM
  presentDays: number;
  totalDays: number;
  payableAmount: number;
  paidAmount: number;
  account: AccountMethod;
  note?: string;
  createdByName?: string;
}

export interface UserAccount {
  id: number;
  name: string;
  username: string;
  password: string;
  role: UserRole;
  employeeId?: number | null; // optional! Users can be created without any employee
  recoveryPin: string;
  securityQuestion: string;
  securityAnswer: string;
  active: boolean;
  permissions: string[];
}

export interface ActivityLog {
  id: number;
  timestamp: string;
  userId: number;
  userName: string;
  role: string;
  via: string;
  module: string;
  voucherNo: string;
  amount: number;
  summary: string;
}

export interface ShopInfo {
  name: string;
  tagline: string;
  phone: string;
  address: string;
  licenseNo: string;
  printSize: 'A4' | 'A5' | 'POS80' | 'POS58';
  footerNote: string;
  doctorName: string;
  doctorDegree: string;
}

export interface PharmacyDB {
  version: number;
  updatedAt: number;
  medicines: Medicine[];
  customers: Customer[];
  suppliers: Supplier[];
  sales: SaleRecord[];
  purchases: PurchaseRecord[];
  purchaseOrders: PurchaseOrderRecord[];
  salesReturns: ReturnRecord[];
  purchaseReturns: ReturnRecord[];
  dueHistory: DueReceiptRecord[];
  supplierPayments: SupplierPaymentRecord[];
  expenses: CashTxRecord[];
  incomes: CashTxRecord[];
  transfers: CashTxRecord[];
  ownerLedger: OwnerLedgerRecord[];
  prescriptions: PrescriptionRecord[];
  employees: EmployeeRecord[];
  salaryRecords: SalaryRecord[];
  users: UserAccount[];
  activityLogs: ActivityLog[];
  shopInfo: ShopInfo;
}

export interface BackupEntry {
  dateKey: string; // YYYY-MM-DD
  savedAt: number;
  sizeBytes: number;
  source: 'auto' | 'manual';
  data: PharmacyDB;
}

export interface TailscaleSettings {
  mode: 'standalone' | 'host' | 'client';
  serverUrl: string;
  autoSync: boolean;
  lastSyncedAt: number;
}
