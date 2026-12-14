import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Écran de confirmation affiché après enregistrement réel de la demande pilote dans Firestore.
 */
export default function PilotAccessConfirmation({ groupName, onReset }) {
  const { t } = useLanguage();

  return (
    <div
      data-testid="pilot-confirmation"
      className="bg-[#fdf6e7] border-2 border-emerald-600 rounded-2xl p-6 sm:p-10 shadow-xl text-left space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-600 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-8 h-8 text-emerald-700" />
        </div>
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[11px] font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            {t('pilotForm.confirmation.badge')}
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-cordel text-[#4a2e1b]">
            {t('pilotForm.confirmation.title')}
          </h3>
        </div>
      </div>

      <p className="text-sm sm:text-base text-[#2c1d11] leading-relaxed">
        {groupName ? <strong>{groupName} — </strong> : null}
        {t('pilotForm.confirmation.body')}
      </p>

      <div className="bg-white/90 border border-[#8b4513]/25 rounded-xl p-5 space-y-3">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#8b4513]">
          {t('pilotForm.confirmation.nextStepsTitle')}
        </h4>
        <ul className="space-y-2 text-xs sm:text-sm text-[#4a2e1b]">
          <li className="flex items-start gap-2">
            <span className="font-black text-[#d2691e]">1.</span>
            <span>{t('pilotForm.confirmation.step1')}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-black text-[#d2691e]">2.</span>
            <span>{t('pilotForm.confirmation.step2')}</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-black text-[#d2691e]">3.</span>
            <span>{t('pilotForm.confirmation.step3')}</span>
          </li>
        </ul>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="text-xs font-bold text-[#8b4513] hover:underline cursor-pointer"
      >
        {t('pilotForm.confirmation.anotherBtn')}
      </button>
    </div>
  );
}
