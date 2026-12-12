import {Check, Copy, MessageCircle, Printer, Share2} from 'lucide-react';
import React, {useState} from 'react';
import {buildWhatsAppUrl, triggerExternalUrl} from '../lib/whatsapp';
import {DraggableModal} from './DraggableModal';

export interface SharePayload {
  title: string;
  subtitle?: string;
  phone?: string;
  text: string;
  printHtmlTitle?: string;
}

interface SharePrintModalProps {
  payload: SharePayload | null;
  onClose: () => void;
}

export const SharePrintModal: React.FC<SharePrintModalProps> = ({payload, onClose}) => {
  const [phoneInput, setPhoneInput] = useState('');
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    setPhoneInput(payload?.phone || '');
    setCopied(false);
  }, [payload]);

  if (!payload) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payload.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: payload.title,
          text: payload.text,
        });
      } catch {
        // cancelled
      }
    } else {
      triggerExternalUrl(buildWhatsAppUrl(payload.text, phoneInput));
    }
  };

  return (
    <DraggableModal
      open={Boolean(payload)}
      onClose={onClose}
      title={payload.title}
      subtitle={payload.subtitle || 'Saved successfully — share via WhatsApp or print'}
      size="md"
      zIndex={110}
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 font-semibold text-sm inline-flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] px-4 rounded-xl bg-slate-800 dark:bg-slate-700 text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-slate-900"
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={handleNativeShare}
            className="min-h-[44px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm inline-flex items-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={() => triggerExternalUrl(buildWhatsAppUrl(payload.text, phoneInput))}
            className="min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Share</span>
          </button>
        </div>
      }
    >
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            WhatsApp Phone Number (Optional — leave blank to pick contact in WhatsApp)
          </label>
          <input
            type="tel"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            placeholder="e.g. 01712345678"
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="print-only-area rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 font-mono text-xs sm:text-sm whitespace-pre-wrap leading-relaxed text-slate-800 dark:text-slate-200 max-h-[46vh] overflow-y-auto">
          {payload.text}
        </div>
      </div>
    </DraggableModal>
  );
};
