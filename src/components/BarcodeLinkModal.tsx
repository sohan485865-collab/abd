import {Link2, Search} from 'lucide-react';
import React, {useEffect, useMemo, useState} from 'react';
import type {Medicine} from '../types/pharmacy';
import {DraggableModal} from './DraggableModal';

interface BarcodeLinkModalProps {
  open: boolean;
  scannedCode: string;
  medicines: Medicine[];
  onClose: () => void;
  onLinkMedicine: (med: Medicine, barcode: string) => Promise<void> | void;
}

export const BarcodeLinkModal: React.FC<BarcodeLinkModalProps> = ({
  open,
  scannedCode,
  medicines,
  onClose,
  onLinkMedicine,
}) => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (open) setSearch('');
  }, [open, scannedCode]);

  const matches = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? medicines.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.generic.toLowerCase().includes(q) ||
            m.brand.toLowerCase().includes(q) ||
            m.code.toLowerCase().includes(q),
        )
      : medicines.filter((m) => !m.isCatalog || m.stockPcs > 0);
    return [...list].sort((a, b) => (b.stockPcs > 0 ? 1 : 0) - (a.stockPcs > 0 ? 1 : 0)).slice(0, 40);
  }, [medicines, search]);

  return (
    <DraggableModal
      open={open}
      onClose={onClose}
      title="Link Barcode to Medicine"
      subtitle={`Scanned Code: ${scannedCode} — select a medicine once to save permanently`}
      size="md"
      zIndex={135}
    >
      <div className="space-y-3">
        <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 font-semibold">
          Barcode <span className="font-mono font-bold">{scannedCode}</span> is not assigned yet. Tap a medicine below
          to link it and add to cart automatically.
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medicine name, generic, company..."
            className="w-full min-h-[44px] pl-9 pr-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="max-h-[45dvh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl">
          {matches.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onLinkMedicine(m, scannedCode)}
              className="w-full min-h-[52px] px-3 py-2 text-left flex items-center justify-between gap-2 hover:bg-teal-50 dark:hover:bg-teal-950/30"
            >
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">{m.name}</div>
                <div className="text-xs text-slate-500 truncate">
                  {m.generic} · {m.brand} · Stk: {m.stockPcs} pc
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600 text-white text-xs font-bold">
                <Link2 className="w-3.5 h-3.5" /> Link &amp; Add
              </span>
            </button>
          ))}
        </div>
      </div>
    </DraggableModal>
  );
};
