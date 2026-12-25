import React from 'react';
import { BookOpen, ArrowDown, Library } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { scrollToPilotAccess } from '../utils/pilotNavigation';
import { isModifiedLinkClick } from '../utils/routeMatcher';

/**
 * Introduction courte et aérée de l'accueil pour laisser la Roda des 6 outils
 * immédiatement visible dès le premier écran sur ordinateur.
 */
export default function HeroSection({
  activeUniverse,
  onNavigate,
  hubSettings = { showPricing: false },
  canViewEcosystemGuides = false,
}) {
  const { t, language } = useLanguage();
  const guidesPath = String(language || 'fr').toLowerCase().startsWith('pt') ? '/guides/pt' : '/guides';

  const handleLink = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="relative overflow-hidden py-6 lg:py-8 paper-texture border-b-2 border-[#4a2e1b]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f4e8cf] border border-[#8b4513]/60 text-[#6e370f] text-xs font-bold tracking-wide">
          <span>{t('hero.badge')} :</span>
          <span className="text-[#4a2e1b] font-extrabold">{t(`universes.${activeUniverse}.name`)}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-[#4a2e1b] tracking-tight font-cordel leading-tight">
          {t('hero.title')} <span className="text-[#8b4513]">{t('hero.titleHighlight')}</span>
        </h1>

        <p className="text-sm sm:text-base text-[#5c3a21] font-medium max-w-2xl mx-auto leading-relaxed">
          {t('hero.subtitle')}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <a
            href="/#roda-ecosysteme"
            onClick={handleLink('/#roda-ecosysteme')}
            className="px-5 py-2.5 bg-[#4a2e1b] hover:bg-[#2c1d11] text-[#fdf6e7] font-bold text-sm rounded-lg border-2 border-[#2c1d11] transition-colors inline-flex items-center gap-2"
          >
            <span>{t('hero.exploreTriptyque')}</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => scrollToPilotAccess('home', onNavigate)}
            className="px-5 py-2.5 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-bold text-sm rounded-lg border-2 border-[#4a2e1b] transition-colors cursor-pointer"
          >
            {t('hero.equipGroupCta')}
          </button>

          {canViewEcosystemGuides && (
            <a
              href={guidesPath}
              onClick={handleLink(guidesPath)}
              className="px-4 py-2.5 bg-white/80 hover:bg-white text-[#4a2e1b] font-bold text-sm rounded-lg border-2 border-[#8b4513]/40 transition-colors inline-flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#8b4513]" />
              <span>{t('carnet.badge')}</span>
            </a>
          )}

          <a
            href="/catalogue-public"
            onClick={handleLink('/catalogue-public')}
            className="px-4 py-2.5 bg-white/80 hover:bg-white text-[#4a2e1b] font-bold text-sm rounded-lg border-2 border-[#8b4513]/40 transition-colors inline-flex items-center gap-2"
          >
            <Library className="w-4 h-4 text-[#8b4513]" />
            <span>{t('header.catalogue')}</span>
          </a>

          {hubSettings?.showPricing && (
            <a
              href="/#tarifs"
              onClick={handleLink('/#tarifs')}
              className="px-4 py-2.5 bg-white/75 hover:bg-white text-[#4a2e1b] font-bold text-sm rounded-lg border border-[#8b4513]/40 transition-colors"
            >
              {t('hero.discoverTarifs')}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
