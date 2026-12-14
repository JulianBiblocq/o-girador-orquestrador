import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { subscribeFeedback } from '../../utils/feedbackBus';
import { useLanguage } from '../../hooks/useLanguage';

const VARIANT_STYLES = {
  success: 'bg-emerald-50 border-emerald-500 text-emerald-950',
  error: 'bg-red-50 border-red-500 text-red-950',
  warning: 'bg-amber-50 border-amber-500 text-amber-950',
  info: 'bg-[#fdf6e7] border-[#8b4513] text-[#4a2e1b]',
};

function renderVariantIcon(variant) {
  if (variant === 'success') return <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
  if (variant === 'error') return <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />;
  if (variant === 'warning') return <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />;
  return <Info className="w-5 h-5 text-[#8b4513] shrink-0" />;
}

/**
 * Hôte visuel global pour les notifications toast et confirmations modales.
 */
export default function FeedbackHost() {
  const { t } = useLanguage();
  const [toasts, setToasts] = useState([]);
  const [confirmQueue, setConfirmQueue] = useState([]);

  const activeConfirm = confirmQueue[0] || null;

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resolveConfirm = useCallback((accepted) => {
    setConfirmQueue((prev) => {
      if (prev.length === 0) return prev;
      const [current, ...rest] = prev;
      current.resolve(accepted);
      return rest;
    });
  }, []);

  useEffect(() => {
    return subscribeFeedback((event) => {
      if (event.kind === 'toast') {
        setToasts((prev) => [...prev.slice(-3), event]);
        setTimeout(() => {
          dismissToast(event.id);
        }, 4500);
      } else if (event.kind === 'confirm') {
        setConfirmQueue((prev) => [...prev, event]);
      }
    });
  }, [dismissToast]);

  useEffect(() => {
    if (!activeConfirm) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') resolveConfirm(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeConfirm, resolveConfirm]);

  return (
    <>
      {toasts.length > 0 && (
        <div
          className="fixed bottom-4 right-4 z-[300] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
          aria-live="polite"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border-2 shadow-xl ${
                VARIANT_STYLES[toast.variant] || VARIANT_STYLES.info
              }`}
            >
              {renderVariantIcon(toast.variant)}
              <p className="text-xs sm:text-sm font-semibold flex-1 leading-snug">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label={t('feedback.closeBtn', 'Fermer')}
                className="p-0.5 opacity-60 hover:opacity-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {activeConfirm && (
        <div
          className="fixed inset-0 z-[310] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => resolveConfirm(false)}
        >
          <div
            className="bg-[#fdf6e7] border-2 border-[#4a2e1b] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#d2691e] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-base font-black font-cordel text-[#4a2e1b]">
                  {activeConfirm.title || t('feedback.confirmTitle', 'Confirmation')}
                </h3>
                <p className="text-sm text-[#2c1d11] leading-relaxed">{activeConfirm.message}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => resolveConfirm(false)}
                className="px-4 py-2 rounded-lg text-xs font-bold border border-[#8b4513]/40 text-[#4a2e1b] bg-white hover:bg-[#f4e8cf] cursor-pointer"
              >
                {activeConfirm.cancelLabel || t('feedback.cancelBtn', 'Annuler')}
              </button>
              <button
                type="button"
                onClick={() => resolveConfirm(true)}
                className="px-4 py-2 rounded-lg text-xs font-bold bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] shadow cursor-pointer"
              >
                {activeConfirm.confirmLabel || t('feedback.confirmBtn', 'Confirmer')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
