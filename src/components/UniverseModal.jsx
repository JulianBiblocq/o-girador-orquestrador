import React from 'react';
import { X, Sparkles, CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export default function UniverseModal({ universe, onClose }) {
  const { t } = useLanguage();
  if (!universe) return null;

  const badge = t(`universes.${universe.id}.badge`);
  const name = t(`universes.${universe.id}.name`);
  const subtitle = t(`universes.${universe.id}.subtitle`);
  const teaserTitle = t(`universes.${universe.id}.teaser.title`, t('universeModal.teaserTitleFallback'));
  const teaserDesc = t(`universes.${universe.id}.teaser.description`, universe.teaser?.description || '');
  const feats = [1, 2, 3]
    .map((i) => {
      const key = `universes.${universe.id}.teaser.feat${i}`;
      const val = t(key, '');
      return val && val !== key ? val : null;
    })
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#fdf6e7] xilo-border rounded-xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl space-y-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8b4513] hover:text-[#4a2e1b] p-1 rounded-full bg-[#f4e8cf] border border-[#8b4513]/30 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-700 text-white text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            <span>
              {universe.teaser?.plannedRelease
                ? `${badge} • ${t('universeModal.plannedRelease')} ${universe.teaser.plannedRelease}`
                : badge}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#4a2e1b] font-cordel">{name}</h2>
          <p className="text-sm font-medium text-[#8b4513]">{subtitle}</p>
        </div>

        <div className="bg-white/80 p-4 sm:p-5 rounded-lg border-2 border-[#8b4513]/30 space-y-3">
          <h3 className="font-bold text-[#4a2e1b] text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>{teaserTitle}</span>
          </h3>
          <p className="text-xs text-gray-700 leading-relaxed">{teaserDesc}</p>
        </div>

        {feats.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#8b4513] uppercase tracking-wider">
              {t('universeModal.devFeaturesTitle')}
            </h4>
            <ul className="space-y-2">
              {feats.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs font-medium text-[#2c1d11]">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-2 border-t border-[#8b4513]/20 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-xs text-gray-500 italic">{t('universeModal.newsletterHint')}</span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#8b4513] text-[#fdf6e7] rounded-lg font-bold text-xs hover:bg-[#6e370f] transition-all shadow cursor-pointer"
          >
            {t('universeModal.closeBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
