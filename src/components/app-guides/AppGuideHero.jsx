import React from 'react';
import { ArrowLeft, Compass, ExternalLink, Eye, Sparkles } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getEcosystemUrl } from '../../constants/ecosystemUrls.js';
import { ECOSYSTEM_NODES, ECOSYSTEM_NODES_BY_SLUG } from '../../data/ecosystem/index.js';
import { getGuideLocalizedText } from '../../data/ecosystem/guides/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';

const APP_HERO_STYLES = Object.freeze({
  organizador: {
    surface: 'bg-gradient-to-br from-[#fdf6e7] via-[#f7edd5] to-[#efe0bd] text-[#2c1d11] border-[#8b4513]',
    subtle: 'text-[#5c3a21]',
    badge: 'bg-[#f4e8cf] text-[#6e370f] border-[#8b4513]/35',
    primaryBtn: 'bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] border-[#4a2e1b]',
    secondaryBtn: 'bg-white/90 hover:bg-white text-[#4a2e1b] border-[#8b4513]/40',
  },
  mostrador: {
    surface: 'bg-gradient-to-br from-[#ea580c] via-[#d9480f] to-[#b45309] text-white border-[#7c2d12]',
    subtle: 'text-orange-100',
    badge: 'bg-white/15 text-white border-white/30',
    primaryBtn: 'bg-white hover:bg-orange-50 text-[#9a3412] border-[#7c2d12]',
    secondaryBtn: 'bg-[#7c2d12]/40 hover:bg-[#7c2d12]/60 text-white border-white/35',
  },
  afinador: {
    surface: 'bg-gradient-to-br from-[#78350f] via-[#92400e] to-[#b45309] text-[#fef3c7] border-[#451a03]',
    subtle: 'text-amber-100',
    badge: 'bg-amber-950/45 text-amber-200 border-amber-300/40',
    primaryBtn: 'bg-amber-300 hover:bg-amber-200 text-[#451a03] border-amber-100',
    secondaryBtn: 'bg-amber-950/40 hover:bg-amber-950/65 text-amber-100 border-amber-300/40',
  },
  cantador: {
    surface: 'bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4338ca] text-indigo-50 border-[#1e1b4b]',
    subtle: 'text-indigo-200',
    badge: 'bg-indigo-950/50 text-indigo-100 border-indigo-300/35',
    primaryBtn: 'bg-indigo-200 hover:bg-white text-[#1e1b4b] border-indigo-100',
    secondaryBtn: 'bg-indigo-950/45 hover:bg-indigo-950/70 text-indigo-100 border-indigo-300/35',
  },
  sequenciador: {
    surface: 'bg-gradient-to-br from-[#111114] via-[#1c1917] to-[#292524] text-[#fef3c7] border-[#d97706]',
    subtle: 'text-amber-100/85',
    badge: 'bg-amber-500/15 text-amber-200 border-amber-400/40',
    primaryBtn: 'bg-amber-500 hover:bg-amber-400 text-[#18181b] border-amber-300',
    secondaryBtn: 'bg-white/10 hover:bg-white/15 text-[#fef3c7] border-amber-400/40',
  },
  dancador: {
    surface: 'bg-gradient-to-br from-[#7f1d1d] via-[#991b1b] to-[#b91c1c] text-rose-50 border-[#450a0a]',
    subtle: 'text-rose-100',
    badge: 'bg-rose-950/45 text-rose-100 border-rose-300/35',
    primaryBtn: 'bg-rose-100 hover:bg-white text-[#7f1d1d] border-rose-50',
    secondaryBtn: 'bg-rose-950/40 hover:bg-rose-950/65 text-rose-100 border-rose-300/35',
  },
  orquestrador: {
    surface: 'bg-gradient-to-br from-[#3b2214] via-[#4a2e1b] to-[#6e370f] text-[#fdf6e7] border-[#c5631c]',
    subtle: 'text-amber-100/90',
    badge: 'bg-[#2c1d11]/55 text-amber-200 border-amber-400/35',
    primaryBtn: 'bg-[#fdf6e7] hover:bg-white text-[#4a2e1b] border-amber-300',
    secondaryBtn: 'bg-[#2c1d11]/45 hover:bg-[#2c1d11]/70 text-[#fdf6e7] border-amber-300/35',
  },
});

/**
 * En-tête identitaire d'une fiche `/applications/:slug` :
 * bandeau aperçu admin, barre de navigation rapide des 7 médaillons et Hero coloré.
 */
export default function AppGuideHero({
  guide,
  isAdminPreviewMode = false,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  const node = ECOSYSTEM_NODES_BY_SLUG[guide.slug];
  const style = APP_HERO_STYLES[guide.slug] || APP_HERO_STYLES.orquestrador;
  const appUrl = getEcosystemUrl(guide.ctaUrlKey || guide.slug);

  const handleSpaNav = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <div className="space-y-4">
      {isAdminPreviewMode && (
        <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100/95 border border-amber-400 text-amber-950 text-xs font-bold shadow-xs">
          <Eye className="w-4 h-4 text-amber-800 shrink-0" />
          <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
        </div>
      )}

      {/* Barre supérieure : Retour Roda + 7 médaillons + raccourci /ecosysteme */}
      <nav
        aria-label={t('appGuide.quickSwitchLabel')}
        className="bg-white/95 xilo-border rounded-2xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3"
      >
        <a
          href="/#roda-ecosysteme"
          onClick={handleSpaNav('/#roda-ecosysteme')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-bold text-xs border-2 border-[#4a2e1b] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('appGuide.backToRoda')}</span>
        </a>

        <div className="flex flex-wrap items-center gap-1.5">
          {ECOSYSTEM_NODES.map((item) => {
            const isActive = item.slug === guide.slug;
            const href = `/applications/${item.slug}`;
            return (
              <a
                key={item.slug}
                href={href}
                onClick={handleSpaNav(href)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                  isActive
                    ? 'bg-[#4a2e1b] text-[#fdf6e7] border-[#c5631c] shadow-sm'
                    : 'bg-[#fdf6e7] text-[#4a2e1b] border-[#8b4513]/25 hover:border-[#8b4513]'
                }`}
              >
                <img
                  src={item.logoPath}
                  alt={`O Girador ${item.name}`}
                  className="w-5 h-5 rounded-full object-contain bg-white p-0.5"
                />
                <span className="hidden sm:inline">{item.name}</span>
              </a>
            );
          })}
        </div>

        <a
          href="/ecosysteme"
          onClick={handleSpaNav('/ecosysteme')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f4e8cf] hover:bg-[#ebdab6] text-[#4a2e1b] font-extrabold text-xs border-2 border-[#8b4513]/40 transition-colors"
        >
          <Compass className="w-4 h-4 text-[#8b4513]" />
          <span>{t('appGuide.openEcosystemBridges')}</span>
        </a>
      </nav>

      {/* En-tête identitaire aux couleurs de l'application */}
      <header className={`rounded-2xl border-3 p-6 sm:p-8 shadow-lg ${style.surface}`}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/95 border-2 border-[#8b4513]/40 p-2 shadow-md shrink-0 flex items-center justify-center">
              <img
                src={node?.logoPath || `/logos/${guide.slug}.png`}
                alt={`Logo O Girador ${guide.name}`}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {(guide.audienceTags || []).map((tag, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${style.badge}`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{getGuideLocalizedText(tag, language)}</span>
                  </span>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl font-black font-cordel tracking-tight">
                O Girador {guide.name}
              </h1>

              <p className={`text-sm sm:text-base font-bold ${style.subtle}`}>
                {getGuideLocalizedText(guide.tagline, language)}
              </p>

              <p className={`text-xs sm:text-sm leading-relaxed max-w-3xl ${style.subtle}`}>
                {getGuideLocalizedText(guide.intro, language)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
            <a
              href={appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-black text-xs uppercase tracking-wider border-2 shadow-md transition-colors ${style.primaryBtn}`}
            >
              <span>{t('appGuide.openAppCta')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href="/#equiper-mon-groupe"
              onClick={handleSpaNav('/#equiper-mon-groupe')}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs border-2 transition-colors ${style.secondaryBtn}`}
            >
              <span>{t('appGuide.equipGroupCta')}</span>
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}
