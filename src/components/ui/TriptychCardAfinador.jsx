import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Github } from './SocialIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { getEcosystemUrl } from '../../constants/ecosystemUrls';
import { launchCrossApp } from '../../utils/crossAppAuth';

export default function TriptychCardAfinador() {
  const { t } = useLanguage();
  const afinadorUrl = getEcosystemUrl('afinador');

  const features = [1, 2, 3, 4, 5]
    .map((num) => t(`triptyque.afinador.feat${num}`))
    .filter((txt) => txt && !txt.includes('triptyque.afinador.'));

  const handleOpen = (e) => {
    e.preventDefault();
    launchCrossApp('afinador', { appKey: 'afinador', appLabel: 'Afinador' });
  };

  return (
    <div className="bg-gradient-to-br from-[#0f766e] via-[#115e59] to-[#134e4a] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group border-4 border-[#0f766e] hover:border-teal-300 transition-all">
      <div>
        <div className="flex justify-between items-start gap-2 mb-4">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shadow border border-white/25 overflow-hidden shrink-0">
            <img src="/logos/afinador.png" alt="Afinador" className="w-full h-full object-contain" />
          </div>
          <span className="text-[10px] uppercase font-bold px-2.5 py-1 rounded bg-teal-950/90 text-amber-200 border border-teal-700/70 shadow-sm text-right">
            {t('triptyque.afinador.badge') || 'Empreinte & Accordage du Batuque'}
          </span>
        </div>

        <h3 className="text-2xl font-black font-cordel text-white mb-2 group-hover:text-amber-200 transition-colors">
          {t('triptyque.afinador.title') || 'O Girador Afinador'}
        </h3>
        <p className="text-xs text-teal-50/90 mb-6 leading-relaxed">
          {t('triptyque.afinador.description')}
        </p>

        <div className="space-y-3 mb-8 text-xs">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="w-4 h-4 rounded flex items-center justify-center shrink-0 font-bold bg-teal-400/30 text-amber-200">✓</span>
              <span className="text-teal-50/95">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/20 pt-4 flex items-center justify-between">
        <a
          href="https://github.com/JulianBiblocq/o-girador-afinador"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-teal-200 hover:text-white flex items-center gap-1 font-semibold"
        >
          <Github className="w-3.5 h-3.5" /> {t('triptyque.afinador.repo') || 'Code Source'}
        </a>
        <a
          href={afinadorUrl}
          onClick={handleOpen}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#9a3412] hover:bg-[#b43e18] text-[#fdf6e7] border border-amber-300/40 text-xs font-bold transition-all shadow-sm cursor-pointer"
        >
          <span>{t('triptyque.afinador.openBtn') || 'Ouvrir'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
