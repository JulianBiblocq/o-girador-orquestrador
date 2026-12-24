import React from 'react';
import { ArrowLeft, Compass, Eye, Hammer, HelpCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { ECOSYSTEM_APP_LABELS, isModifiedLinkClick } from '../../utils/routeMatcher';

/**
 * Composant de transition Cordel pour `/applications/:slug` et `/ecosysteme`
 * en attendant le rendu complet des guides aux Lots C et D.
 */
export default function EcosystemRoutePlaceholder({
  view,
  appSlug,
  articleSlug,
  isKnownAppSlug,
  sectionHash,
  canViewEcosystemGuides,
  isAdminPreviewMode,
  onNavigateHome,
}) {
  const { t } = useLanguage();

  const handleBackHome = (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigateHome();
  };

  const backHomeLink = (
    <a
      href="/"
      onClick={handleBackHome}
      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-bold text-xs rounded-xl shadow-md transition-colors"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>{t('app.backHome')}</span>
    </a>
  );

  const isCarnetNotFound = view === 'carnet-article' && canViewEcosystemGuides;
  const isNotFound = (view === 'app-guide' && !isKnownAppSlug) || isCarnetNotFound;
  if (isNotFound || !canViewEcosystemGuides) {
    const NoticeIcon = isNotFound ? HelpCircle : Hammer;
    const titleKey = isCarnetNotFound
      ? 'carnet.notFoundTitle'
      : isNotFound
        ? 'ecosystemPlaceholder.notFoundTitle'
        : 'ecosystemPlaceholder.comingSoonTitle';
    const bodyKey = isCarnetNotFound
      ? 'carnet.notFoundBody'
      : isNotFound
        ? 'ecosystemPlaceholder.notFoundBody'
        : 'ecosystemPlaceholder.comingSoonBody';
    return (
      <section className="paper-texture py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white/85 xilo-border rounded-2xl p-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#f4e8cf] border-2 border-[#8b4513] flex items-center justify-center">
            <NoticeIcon className="w-7 h-7 text-[#8b4513]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-cordel text-[#4a2e1b]">{t(titleKey)}</h1>
          <p className="text-sm text-[#6e370f] leading-relaxed">{t(bodyKey)}</p>
          {isNotFound && (appSlug || articleSlug) && (
            <p className="text-xs font-mono bg-[#f4e8cf] text-[#4a2e1b] inline-block px-3 py-1 rounded border border-[#8b4513]/30">
              {isCarnetNotFound ? `/guides/${articleSlug}` : `/applications/${appSlug}`}
            </p>
          )}
          <div className="pt-2">{backHomeLink}</div>
        </div>
      </section>
    );
  }

  const appLabel = appSlug ? ECOSYSTEM_APP_LABELS[appSlug] : null;
  const routePath = view === 'ecosysteme' ? '/ecosysteme' : `/applications/${appSlug}`;
  const isAppGuide = view === 'app-guide' && Boolean(appSlug);

  return (
    <section className="paper-texture py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-5">
        {isAdminPreviewMode && (
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-amber-100/90 border border-amber-400 text-amber-950 text-xs font-bold shadow-xs">
            <Eye className="w-4 h-4 text-amber-800 shrink-0" />
            <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
          </div>
        )}
        <div className="bg-white/90 xilo-border rounded-2xl p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {isAppGuide ? (
                <img src={`/logos/${appSlug}.png`} alt={`Logo O Girador ${appLabel}`} className="w-14 h-14 rounded-xl object-contain border border-[#8b4513]/30 bg-[#fdf6e7] p-1.5" />
              ) : (
                <div className="w-14 h-14 rounded-xl bg-[#f4e8cf] border border-[#8b4513]/40 flex items-center justify-center">
                  <Compass className="w-7 h-7 text-[#8b4513]" />
                </div>
              )}
              <div>
                <span className="text-[11px] font-mono font-bold text-[#8b4513] bg-[#f4e8cf] px-2.5 py-0.5 rounded">
                  {routePath}{sectionHash || ''}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black font-cordel text-[#4a2e1b] mt-1">
                  {isAppGuide ? `O Girador ${appLabel}` : t('ecosystemPlaceholder.ecosystemTitle')}
                </h1>
              </div>
            </div>
            {backHomeLink}
          </div>
          <p className="text-sm text-[#4a2e1b] leading-relaxed">
            {isAppGuide ? t('ecosystemPlaceholder.appGuideBody') : t('ecosystemPlaceholder.ecosystemBody')}
          </p>
          {sectionHash && (
            <div className="p-3.5 rounded-xl bg-[#fdf6e7] border border-[#8b4513]/25 text-xs text-[#6e370f] flex items-center gap-2">
              <span className="font-bold">{t('ecosystemPlaceholder.activeAnchorLabel')}</span>
              <code className="font-mono bg-white px-2 py-0.5 rounded border border-[#8b4513]/20">{sectionHash}</code>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
