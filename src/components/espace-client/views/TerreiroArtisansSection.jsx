import React from 'react';
import { Store, Tag } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';

/**
 * Section Marché des Artisans extraite de TerreiroView (Mode Cliquet).
 */
export default function TerreiroArtisansSection({ artisans = [] }) {
  const { t } = useLanguage();

  return (
    <section className="bg-white rounded-xl border border-[#e6d5c3] shadow-sm p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
        <div>
          <h3 className="font-bold text-xl text-[#4a2e1b] flex items-center gap-2 mb-1">
            <Store className="w-5 h-5 text-[#8b4513]" />
            {t('cockpit.terreiro.artisansTitle')}
          </h3>
          <p className="text-sm text-gray-500">
            {t('cockpit.terreiro.artisansSubtitle')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {artisans.map((artisan) => (
          <div key={artisan.id} className="flex flex-col border border-gray-200 rounded-xl overflow-hidden hover:border-[#8b4513]/30 transition-colors">
            <div className="bg-gray-50 p-5 flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                {artisan.tags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] font-bold uppercase tracking-wider bg-white text-gray-500 border border-gray-200 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
                {artisan.isUniversal && (
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700 px-2 py-1 rounded">
                    {t('cockpit.terreiro.universalBadge')}
                  </span>
                )}
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">{artisan.name}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{artisan.description}</p>
            </div>

            <div className="border-t border-gray-100 bg-[#fdf6e7] p-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-[#8b4513] font-bold uppercase tracking-widest mb-0.5">
                  {t('cockpit.terreiro.memberAdvantage')}
                </p>
                <p className="font-black text-amber-700">{artisan.discount}</p>
              </div>
              <div className="flex flex-col items-end">
                <p className="text-[10px] text-gray-500 mb-1">{t('cockpit.terreiro.promoCode')}</p>
                <span className="flex items-center gap-1.5 bg-white border border-[#d4b895] text-[#8b4513] px-3 py-1.5 rounded font-mono font-bold text-sm select-all">
                  <Tag className="w-3.5 h-3.5" />
                  {artisan.promoCode}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
