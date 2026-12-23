import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Info, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Tiroir du panier d'options et packs O Girador.
 * Aucun déblocage côté client dans Firestore : la commande est orientée vers
 * l'accès pilote accompagné / HelloAsso (`#equiper-mon-groupe`).
 */
export default function CartDrawer() {
  const { cartItems, cartTotal, removeFromCart, isCartOpen, setIsCartOpen } = useCart();
  const { currency, symbol } = useCurrency();
  const { t } = useLanguage();
  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);

  if (!isCartOpen) return null;

  const handleClose = () => {
    setShowCheckoutNotice(false);
    setIsCartOpen(false);
  };

  const handleProceedToPilot = () => {
    setShowCheckoutNotice(true);
  };

  const handleGoToPilotSection = () => {
    handleClose();
    window.location.hash = 'equiper-mon-groupe';
    setTimeout(() => {
      document.getElementById('equiper-mon-groupe')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={handleClose}
      />

      <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-[#fdf6e7] shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out border-l border-[#e8c39e]">
        <div className="flex items-center justify-between p-4 border-b border-[#e8c39e] bg-white">
          <div className="flex items-center gap-2 text-[#8b4513]">
            <ShoppingBag className="w-5 h-5" />
            <h2 className="font-black uppercase tracking-wider">{t('cart.title')}</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 hover:bg-[#f5e6d3] rounded-full text-[#5c4033] transition-colors cursor-pointer"
            aria-label={t('feedback.closeBtn')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-[#5c4033] space-y-4">
              <ShoppingBag className="w-12 h-12 opacity-20" />
              <p className="font-medium text-sm text-center">{t('cart.empty')}</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="bg-white p-3 rounded-lg border border-[#e8c39e] flex justify-between items-center shadow-sm">
                <div>
                  <h4 className="font-bold text-[#2c1d11] text-sm leading-tight">{item.name}</h4>
                  <p className="text-xs text-[#8b4513] uppercase tracking-wider font-bold mt-1">{item.type}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-black text-[#2c1d11]">
                    {symbol === 'R$' ? 'R$' : ''}{item.prices?.[currency] || 0}{symbol === '€' ? '€' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-[#ef4444] hover:bg-red-50 p-1.5 rounded transition-colors cursor-pointer"
                    title={t('cart.removeItem')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-white border-t border-[#e8c39e] space-y-3">
          {showCheckoutNotice && (
            <div className="p-3 bg-amber-50 border border-amber-300 rounded-lg space-y-2 text-amber-950 text-xs">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">{t('cart.pilotNoticeTitle')}</p>
                  <p className="mt-1 text-amber-900/90">{t('cart.pilotNoticeBody')}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleGoToPilotSection}
                className="w-full py-2 px-3 bg-[#8b4513] hover:bg-[#6e370f] text-white font-bold rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{t('cart.goToPilotCta')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="font-bold text-[#5c4033] uppercase tracking-wider text-sm">{t('cart.total')}</span>
            <span className="font-black text-2xl text-[#8b4513]">
              {symbol === 'R$' ? 'R$' : ''}{cartTotal.toFixed(2)}{symbol === '€' ? '€' : ''}
            </span>
          </div>

          <button
            type="button"
            disabled={cartItems.length === 0}
            onClick={handleProceedToPilot}
            className="w-full bg-[#8b4513] text-white font-black uppercase tracking-wider py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-[#5c2e0b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow cursor-pointer"
          >
            {t('cart.checkoutCta')}
          </button>
        </div>
      </div>
    </>
  );
}
