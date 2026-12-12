import {Maximize2, Minimize2, Move, X} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';

interface DraggableModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  zIndex?: number;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

const SIZE_WIDTH: Record<NonNullable<DraggableModalProps['size']>, number> = {
  sm: 420,
  md: 620,
  lg: 860,
  xl: 1080,
};

export const DraggableModal: React.FC<DraggableModalProps> = ({
  open,
  onClose,
  title,
  subtitle,
  size = 'md',
  zIndex = 80,
  footer,
  children,
}) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [maximized, setMaximized] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [pos, setPos] = useState<{x: number; y: number} | null>(null);
  const dragState = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({active: false, startX: 0, startY: 0, origX: 0, origY: 0});

  // Reset position cleanly whenever modal opens so it is always 100% visible
  useEffect(() => {
    if (open) {
      setPos(null);
      setMinimized(false);
      setMaximized(false);
    }
  }, [open]);

  // Clamp position on viewport resize so popup never escapes mobile/desktop edges
  useEffect(() => {
    if (!open || !pos) return;
    const handleResize = () => {
      const box = boxRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const maxX = Math.max(8, window.innerWidth - rect.width - 8);
      const maxY = Math.max(8, window.innerHeight - rect.height - 8);
      setPos((prev) =>
        prev
          ? {
              x: Math.min(Math.max(8, prev.x), maxX),
              y: Math.min(Math.max(8, prev.y), maxY),
            }
          : null,
      );
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [open, pos]);

  if (!open) return null;

  const onHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (maximized) return;
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;

    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();

    dragState.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
    };

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if unsupported
    }
  };

  const onHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || maximized) return;
    const box = boxRef.current;
    if (!box) return;

    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const rect = box.getBoundingClientRect();
    const maxX = Math.max(8, window.innerWidth - rect.width - 8);
    const maxY = Math.max(8, window.innerHeight - 60);

    setPos({
      x: Math.min(Math.max(8, dragState.current.origX + dx), maxX),
      y: Math.min(Math.max(8, dragState.current.origY + dy), maxY),
    });
  };

  const onHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragState.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  if (minimized) {
    return (
      <div
        style={{zIndex: zIndex + 10}}
        className="fixed bottom-20 right-3 md:bottom-5 md:right-5 flex items-center gap-2 rounded-2xl bg-slate-900 text-white dark:bg-teal-600 px-4 py-2.5 shadow-xl border border-slate-700 dark:border-teal-500"
      >
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="text-sm font-semibold flex items-center gap-2 min-h-[36px]"
        >
          <Maximize2 className="w-4 h-4" />
          <span className="max-w-[180px] truncate">{title}</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="p-1.5 rounded-lg hover:bg-white/15"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const targetWidth = SIZE_WIDTH[size];
  const boxStyle: React.CSSProperties = maximized
    ? {
        position: 'fixed',
        inset: '8px',
        width: 'calc(100vw - 16px)',
        height: 'calc(100dvh - 16px)',
        maxWidth: 'none',
        maxHeight: 'none',
      }
    : pos
      ? {
          position: 'fixed',
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          width: `min(${targetWidth}px, calc(100vw - 16px))`,
          maxHeight: 'calc(100dvh - 20px)',
        }
      : {
          width: `min(${targetWidth}px, calc(100vw - 16px))`,
          maxHeight: 'calc(100dvh - 20px)',
        };

  return (
    <div
      style={{zIndex}}
      className="fixed inset-0 flex items-center justify-center p-2 sm:p-4 bg-slate-950/55 backdrop-blur-xs no-print"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !pos) onClose();
      }}
    >
      <div
        ref={boxRef}
        style={boxStyle}
        role="dialog"
        aria-modal="true"
        className="flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 shadow-2xl overflow-hidden"
      >
        {/* Draggable Handle Header */}
        <div
          onPointerDown={onHeaderPointerDown}
          onPointerMove={onHeaderPointerMove}
          onPointerUp={onHeaderPointerUp}
          onPointerCancel={onHeaderPointerUp}
          style={{touchAction: 'none'}}
          className="flex items-center justify-between gap-2 px-4 py-3 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 cursor-grab active:cursor-grabbing select-none shrink-0"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="p-1.5 rounded-lg bg-teal-600/10 text-teal-700 dark:text-teal-300 shrink-0" title="Drag popup">
              <Move className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">{title}</h3>
              {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setMinimized(true)}
              title="Minimize"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMaximized((m) => !m);
                setPos(null);
              }}
              title={maximized ? 'Restore' : 'Maximize'}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              title="Close"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-5 text-slate-800 dark:text-slate-100">
          {children}
        </div>

        {/* Sticky Footer */}
        {footer && (
          <div className="px-4 py-3 bg-slate-50 dark:bg-slate-800/70 border-t border-slate-200 dark:border-slate-700 shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
