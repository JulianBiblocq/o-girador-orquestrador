import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { PILOT_TOOLS } from './pilotFormConstants';

/**
 * Sélection des outils souhaités, champ message libre et consentement RGPD.
 */
export default function PilotAccessToolsRgpd({
  form,
  loading,
  labelClass,
  inputClass,
  onFieldChange,
  onToggleTool,
}) {
  const { t } = useLanguage();

  return (
    <>
      <div>
        <span className={labelClass}>{t('pilotForm.toolsLabel')}</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {PILOT_TOOLS.map((tool) => {
            const checked = form.desiredTools.includes(tool);
            return (
              <label
                key={tool}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border-2 text-xs font-bold cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#8b4513] text-[#fdf6e7] border-[#4a2e1b]'
                    : 'bg-white text-[#4a2e1b] border-[#8b4513]/25 hover:border-[#8b4513]'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={loading}
                  onChange={() => onToggleTool(tool)}
                  className="accent-amber-500 cursor-pointer"
                />
                <span>{t(`pilotForm.tools.${tool}`)}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="pilot-message" className={labelClass}>
          {t('pilotForm.messageLabel')}
        </label>
        <textarea
          id="pilot-message"
          rows={3}
          disabled={loading}
          value={form.message}
          onChange={(e) => onFieldChange('message', e.target.value)}
          placeholder={t('pilotForm.messagePlaceholder')}
          className={`${inputClass} resize-y`}
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#2c1d11] leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          checked={form.rgpdConsent}
          disabled={loading}
          onChange={(e) => onFieldChange('rgpdConsent', e.target.checked)}
          className="mt-0.5 accent-[#8b4513] cursor-pointer shrink-0"
        />
        <span>{t('pilotForm.rgpdLabel')}</span>
      </label>
    </>
  );
}
