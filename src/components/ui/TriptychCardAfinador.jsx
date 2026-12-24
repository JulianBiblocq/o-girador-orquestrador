import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { Github } from './SocialIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';
import { getEcosystemUrl } from '../../constants/ecosystemUrls';
import { launchCrossApp } from '../../utils/crossAppAuth';
import { normalizeUniverseKey } from '../../utils/batuqueTuningSummary';
import TriptychCardAfinadorBridges from './TriptychCardAfinadorBridges';
import TriptychGuideLink from './TriptychGuideLink';

export default function TriptychCardAfinador({
  activeUniverse = 'maracatu',
  visible = false,
  onNavigatePath,
}) {
  const { t } = useLanguage();
  const { currentUser } = useAuth();
  const afinadorUrl = getEcosystemUrl('afinador');
  const universeKey = normalizeUniverseKey(activeUniverse);
  const uniPrefix = `triptyque.afinador.universes.${universeKey}`;

  const features = [1, 2, 3, 4]
    .map((num) => t(`${uniPrefix}.feat${num}`))
    .filter((txt) => txt && !txt.includes('triptyque.afinador.'));

  const handleOpen = (e) => {
    if (!currentUser) return;
    e.preventDefault();
    launchCrossApp('afinador', { appKey: 'afinador', appLabel: 'Afinador' });
  };

  return (
    <div className="bg-gradient-to-br from-[#0f766e] via-[#115e59] to-[#134e4a] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group border-4 border-[#0f766e] hover:border-teal-300 transition-all dark:from-[#0b3b37] dark:via-[#0d2f2c] dark:to-[#0a2422] dark:border-teal-700/80">
      <div>
        <div className="flex justify-between items-start gap-2 mb-4">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shadow border border-white/25 overflow-hidden shrink-0">
            <img src="/logos/afinador.png" alt="Afinador" className="w-full h-full object-contain" />
          </div>
          <span className="text-[10px] uppercase font-bold px-2.5 py-1 rounded bg-teal-950/90 text-amber-200 border border-teal-700/70 shadow-sm text-right">
            {t(`${uniPrefix}.badge`)}
          </span>
        </div>

        <div className="mb-4 rounded-lg bg-amber-300/15 border border-amber-200/40 px-3 py-2 text-amber-100 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{t('triptyque.afinador.freeBadge')}</span>
          </div>
          <p className="text-[11px] leading-snug text-teal-50/95">
            {t('triptyque.afinador.freePitch')}
          </p>
        </div>

        <h3 className="text-2xl font-black font-cordel text-white mb-2 group-hover:text-amber-200 transition-colors">
          {t('triptyque.afinador.title')}
        </h3>
        <p className="text-xs text-teal-50/90 mb-5 leading-relaxed">
          {t(`${uniPrefix}.description`)}
        </p>

        <div className="space-y-2.5 mb-5 text-xs">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="w-4 h-4 rounded flex items-center justify-center shrink-0 font-bold bg-teal-400/30 text-amber-200">
                ✓
              </span>
              <span className="text-teal-50/95">{feat}</span>
            </div>
          ))}
        </div>

        <TriptychCardAfinadorBridges />

        <div className="mb-4">
          <a
            href={afinadorUrl}
            onClick={handleOpen}
            target={currentUser ? undefined : '_blank'}
            rel={currentUser ? undefined : 'noopener noreferrer'}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#9a3412] hover:bg-[#b43e18] text-[#fdf6e7] border-2 border-amber-300/60 text-xs sm:text-sm font-extrabold transition-all shadow-lg cursor-pointer"
          >
            <span>{t('triptyque.afinador.tryFreeBtn')}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-90" />
          </a>
        </div>
        <TriptychGuideLink slug="afinador" visible={visible} onNavigatePath={onNavigatePath} />
      </div>

      <div className="border-t border-white/20 pt-4 flex items-center justify-between">
        <a
          href="https://github.com/JulianBiblocq/o-girador-afinador"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-teal-200 hover:text-white flex items-center gap-1 font-semibold"
        >
          <Github className="w-3.5 h-3.5" /> {t('triptyque.afinador.repo')}
        </a>
        <span className="text-[10px] font-mono text-teal-200/70">PWA • Offline</span>
      </div>
    </div>
  );
}
