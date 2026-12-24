import React from 'react';
import { ArrowRight } from 'lucide-react';
import TriptychCard from './ui/TriptychCard';
import { useLanguage } from '../hooks/useLanguage';
import { SHOW_AFINADOR, SHOW_DANCADOR, SHOW_TERREIRO } from '../constants/featureFlags';
import { scrollToPilotAccess } from '../utils/pilotNavigation';

export default function TriptychSection({
  activeUniverse = 'maracatu',
  canViewEcosystemGuides = false,
  onNavigatePath,
}) {
  const { t } = useLanguage();
  const guideProps = { canViewEcosystemGuides, onNavigatePath };

  return (
    <section id="triptyque" className="py-16 sm:py-20 bg-white/50 border-b-2 border-[#4a2e1b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-block px-3 py-1 bg-[#8b4513] text-[#fdf6e7] text-xs font-bold uppercase tracking-wider rounded">
            {t('triptyque.badge')}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#4a2e1b] font-cordel">
            {t('triptyque.title')}
          </h2>
          <p className="text-xs sm:text-base text-[#8b4513] font-medium">
            {t('triptyque.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          <TriptychCard type="manager" {...guideProps} />
          <TriptychCard type="vitrine" {...guideProps} />
          <TriptychCard type="sequenceur" {...guideProps} />
          <TriptychCard type="cantador" {...guideProps} />
          {SHOW_AFINADOR && <TriptychCard type="afinador" activeUniverse={activeUniverse} {...guideProps} />}
          {SHOW_DANCADOR && <TriptychCard type="dancador" {...guideProps} />}
          {SHOW_TERREIRO && <TriptychCard type="terreiro" {...guideProps} />}
        </div>

        <div className="bg-[#f4e8cf] border-2 border-[#8b4513] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-md">
          <div className="text-center md:text-left space-y-1">
            <h3 className="text-lg sm:text-xl font-black font-cordel text-[#4a2e1b]">
              {t('triptyque.ctaTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-[#8b4513] font-medium">
              {t('triptyque.ctaSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToPilotAccess('home')}
            className="px-6 py-3 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-extrabold text-sm rounded-xl border-2 border-[#4a2e1b] shadow-md transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span>{t('triptyque.ctaButton')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
