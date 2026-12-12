import type {
  DueReceiptRecord,
  PrescriptionRecord,
  PurchaseOrderRecord,
  PurchaseRecord,
  SaleRecord,
  ShopInfo,
  SupplierPaymentRecord,
} from '../types/pharmacy';

export function normalizeBdPhone(phone?: string): string {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('880')) return digits;
  if (digits.startsWith('01') && digits.length === 11) return `88${digits}`;
  if (digits.startsWith('1') && digits.length === 10) return `880${digits}`;
  return digits;
}

export function buildWhatsAppUrl(text: string, phone?: string): string {
  const cleanPhone = normalizeBdPhone(phone);
  const encoded = encodeURIComponent(text);
  return cleanPhone ? `https://wa.me/${cleanPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export function triggerExternalUrl(url: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function formatSaleWhatsApp(sale: SaleRecord, shop: ShopInfo): string {
  const lines = [
    `*${shop.name}*`,
    shop.address ? shop.address : '',
    shop.phone ? `Tel: ${shop.phone}` : '',
    `--------------------------------`,
    `*INVOICE: ${sale.id}*`,
    `Date: ${sale.date.slice(0, 10)}`,
    `Client: ${sale.customerName}${sale.customerPhone ? ` (${sale.customerPhone})` : ''}`,
    `--------------------------------`,
    ...sale.items.map(
      (it, idx) =>
        `${idx + 1}. ${it.name} (${it.qty} ${it.unit === 'box' ? `Box×${it.pcsPerBox}` : 'Pc'}) — ৳${it.lineTotal.toFixed(2)}`,
    ),
    `--------------------------------`,
    `Subtotal: ৳${sale.subtotal.toFixed(2)}`,
    sale.billDisc > 0 ? `Discount: -৳${sale.billDisc.toFixed(2)}` : '',
    sale.visitFee > 0 ? `Visit Fee: +৳${sale.visitFee.toFixed(2)}` : '',
    `*Grand Total: ৳${sale.total.toFixed(2)}*`,
    `Paid (${sale.method}): ৳${sale.paid.toFixed(2)}`,
    sale.due > 0 ? `*Due: ৳${sale.due.toFixed(2)}*` : 'Status: Paid in Full',
    shop.footerNote ? `\n${shop.footerNote}` : '',
  ];
  return lines.filter(Boolean).join('\n');
}

export function formatPurchaseWhatsApp(pur: PurchaseRecord, shop: ShopInfo): string {
  const lines = [
    `*${shop.name} — PURCHASE VOUCHER*`,
    `Voucher: ${pur.voucherNo}`,
    `Date: ${pur.date.slice(0, 10)}`,
    `Supplier: ${pur.supplierName}${pur.supplierPhone ? ` (${pur.supplierPhone})` : ''}`,
    `--------------------------------`,
    ...pur.items.map(
      (it, idx) =>
        `${idx + 1}. ${it.name} | ${it.qty} ${it.unit.toUpperCase()} (${it.pcsQty} pcs)${it.expiry ? ` | Exp:${it.expiry}` : ''} — ৳${it.lineTotal.toFixed(2)}`,
    ),
    `--------------------------------`,
    `*Total: ৳${pur.total.toFixed(2)}*`,
    `Paid (${pur.method}): ৳${pur.paid.toFixed(2)}`,
    pur.due > 0 ? `Due Payable: ৳${pur.due.toFixed(2)}` : 'Fully Paid',
  ];
  return lines.filter(Boolean).join('\n');
}

export function formatPOWhatsApp(po: PurchaseOrderRecord, shop: ShopInfo): string {
  const lines = [
    `*${shop.name} — PURCHASE ORDER*`,
    `PO No: ${po.poNo} | Status: ${po.status}`,
    `Date: ${po.date.slice(0, 10)}`,
    `Supplier: ${po.supplierName}`,
    `--------------------------------`,
    ...po.items.map(
      (it, idx) =>
        `${idx + 1}. ${it.name} — ${it.qty} ${it.unit.toUpperCase()} (Est: ৳${it.lineTotal.toFixed(2)})`,
    ),
    `--------------------------------`,
    `*Estimated Total: ৳${po.total.toFixed(2)}*`,
  ];
  return lines.filter(Boolean).join('\n');
}

export function formatReceiptWhatsApp(rec: DueReceiptRecord, shop: ShopInfo): string {
  return [
    `*${shop.name} — MONEY RECEIPT*`,
    `Receipt: ${rec.receiptNo}`,
    `Date: ${rec.date.slice(0, 10)}`,
    `Received From: ${rec.customerName}`,
    `*Amount Received: ৳${rec.amount.toFixed(2)}* (${rec.method})`,
    rec.note ? `Note: ${rec.note}` : '',
    `Thank you!`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatSupplierPayWhatsApp(pay: SupplierPaymentRecord, shop: ShopInfo): string {
  return [
    `*${shop.name} — SUPPLIER PAYMENT*`,
    `Voucher: ${pay.voucherNo}`,
    `Date: ${pay.date.slice(0, 10)}`,
    `Paid To: ${pay.supplierName}`,
    `*Paid Amount: ৳${pay.amount.toFixed(2)}* (${pay.account})`,
    pay.note ? `Note: ${pay.note}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatPrescriptionWhatsApp(rx: PrescriptionRecord, shop: ShopInfo): string {
  return [
    `*${shop.name}*`,
    rx.doctorName ? `${rx.doctorName} (${rx.doctorDegree || ''})` : '',
    `--------------------------------`,
    `*Rx: ${rx.id}* | Date: ${rx.date.slice(0, 10)}`,
    `Patient: ${rx.patientName}${rx.patientAge ? ` (${rx.patientAge}y)` : ''}`,
    rx.diagnosis ? `Dx: ${rx.diagnosis}` : '',
    `--------------------------------`,
    ...rx.items.map(
      (it, i) => `${i + 1}. ${it.name} — ${it.dosage} (${it.meal}) × ${it.days}`,
    ),
    `--------------------------------`,
    rx.advice ? `Advice: ${rx.advice}` : '',
    rx.followUp ? `Follow-up: ${rx.followUp}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
