import React from 'react';
import { Loader2, RotateCcw, Save, Sliders } from 'lucide-react';

/**
 * En-tête du panneau d'affichage vitrine avec boutons de réinitialisation et d'enregistrement.
 */
export default function HubDisplayHeader({ saving, hasChanges, onReset, onSave, t }) {
  return (
    <div className="bg-[#fdf6e7] border-2 border-[#8b4513] rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-[#8b4513] text-[#fdf6e7] rounded-xl shadow-xs">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black font-cordel text-[#4a2e1b]">
              {t('admin.hubDisplay.title')}
            </h2>
            <span className="text-xs font-mono bg-[#8b4513]/10 text-[#8b4513] px-2 py-0.5 rounded font-bold">
              Firestore: settings/hub_display
            </span>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#8b4513] mt-2 max-w-2xl leading-relaxed">
          {t('admin.hubDisplay.subtitle')}
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onReset}
          disabled={saving}
          className="px-3.5 py-2.5 rounded-xl border border-[#8b4513]/30 text-[#4a2e1b] hover:bg-[#f4e8cf] font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          title={t('admin.hubDisplay.resetTooltip')}
        >
          <RotateCcw className="w-4 h-4 text-[#8b4513]" />
          <span>{t('admin.hubDisplay.resetBtn')}</span>
        </button>

        <button
          type="button"
          onClick={onSave}
          disabled={saving || !hasChanges}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer ${
            hasChanges
              ? 'bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] scale-102 ring-2 ring-[#8b4513]/40'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
          }`}
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>
            {saving
              ? t('admin.hubDisplay.saving')
              : hasChanges
                ? t('admin.hubDisplay.saveBtn')
                : t('admin.hubDisplay.upToDate')}
          </span>
        </button>
      </div>
    </div>
  );
}
