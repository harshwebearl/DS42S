import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

const DialogContext = createContext(null);

const VARIANT_CONFIG = {
  info: {
    icon: Info,
    iconBg: 'bg-indigo-100 text-indigo-600',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white'
  },
  success: {
    icon: CheckCircle2,
    iconBg: 'bg-emerald-100 text-emerald-600',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white'
  },
  warning: {
    icon: AlertTriangle,
    iconBg: 'bg-amber-100 text-amber-600',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white'
  },
  danger: {
    icon: AlertCircle,
    iconBg: 'bg-rose-100 text-rose-600',
    button: 'bg-rose-600 hover:bg-rose-700 text-white'
  }
};

function normalizeOptions(input, mode) {
  if (typeof input === 'string') {
    return {
      mode,
      title: mode === 'confirm' ? 'Confirm Action' : 'Notice',
      message: input,
      variant: mode === 'confirm' ? 'warning' : 'info',
      confirmText: mode === 'confirm' ? 'OK' : 'OK',
      cancelText: 'Cancel'
    };
  }
  return {
    mode,
    title: input?.title || (mode === 'confirm' ? 'Confirm Action' : 'Notice'),
    message: input?.message || '',
    variant: input?.variant || (mode === 'confirm' ? 'warning' : 'info'),
    confirmText: input?.confirmText || 'OK',
    cancelText: input?.cancelText || 'Cancel'
  };
}

export function DialogProvider({ children }) {
  const [dialog, setDialog] = useState(null);
  const queueRef = useRef([]);
  const resolverRef = useRef(null);

  const openNext = useCallback(() => {
    if (queueRef.current.length === 0) {
      setDialog(null);
      resolverRef.current = null;
      return;
    }
    const next = queueRef.current.shift();
    resolverRef.current = next.resolve;
    setDialog(next.options);
  }, []);

  const enqueueDialog = useCallback((options) => {
    return new Promise((resolve) => {
      if (!resolverRef.current) {
        resolverRef.current = resolve;
        setDialog(options);
      } else {
        queueRef.current.push({ options, resolve });
      }
    });
  }, []);

  const showAlert = useCallback((input) => {
    return enqueueDialog(normalizeOptions(input, 'alert'));
  }, [enqueueDialog]);

  const showConfirm = useCallback((input) => {
    return enqueueDialog(normalizeOptions(input, 'confirm'));
  }, [enqueueDialog]);

  const closeWith = useCallback((result) => {
    const resolve = resolverRef.current;
    resolverRef.current = null;
    openNext();
    if (resolve) {
      resolve(result);
    }
  }, [openNext]);

  useEffect(() => {
    if (!dialog) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeWith(dialog.mode === 'confirm' ? false : undefined);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dialog, closeWith]);

  const variant = dialog ? (VARIANT_CONFIG[dialog.variant] || VARIANT_CONFIG.info) : VARIANT_CONFIG.info;
  const Icon = variant.icon;

  return (
    <DialogContext.Provider value={{ showAlert, showConfirm }}>
      {children}

      {dialog && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto no-print print:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-dialog-title"
        >
          <div
            className="fixed inset-0 bg-slate-900/55 backdrop-blur-xs transition-opacity"
            onClick={() => closeWith(dialog.mode === 'confirm' ? false : undefined)}
          />

          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <div
              className="relative w-full max-w-md transform overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xl transition-all"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${variant.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 id="app-dialog-title" className="text-sm font-bold text-slate-900 leading-snug">
                    {dialog.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => closeWith(dialog.mode === 'confirm' ? false : undefined)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600 transition cursor-pointer"
                  aria-label="Close dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="px-5 py-4">
                <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                  {dialog.message}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3">
                {dialog.mode === 'confirm' && (
                  <button
                    type="button"
                    onClick={() => closeWith(false)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                  >
                    {dialog.cancelText}
                  </button>
                )}
                <button
                  type="button"
                  autoFocus
                  onClick={() => closeWith(dialog.mode === 'confirm' ? true : undefined)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold shadow-xs transition cursor-pointer ${variant.button}`}
                >
                  {dialog.confirmText}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DialogContext.Provider>
  );
}

export function useDialog() {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error('useDialog must be used within a DialogProvider');
  }
  return ctx;
}
