import React from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight, ExternalLink, Eye, Globe, UserCheck } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getEcosystemUrl } from '../../constants/ecosystemUrls.js';
import { ECOSYSTEM_NODES_BY_SLUG } from '../../data/ecosystem/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import {
  getArticleDisplayLocale,
  isCarnetArticleMonolingual,
  resolveCarnetText,
} from '../../data/ecosystem/carnet/carnetRegistry.js';
import AfinadorDiagramSwitch from '../app-guides/diagrams/AfinadorDiagramSwitch.jsx';
import CarnetExamplesTable from './CarnetExamplesTable.jsx';
import CarnetArticleStepsList from './CarnetArticleStepsList.jsx';

/**
 * Page de lecture complète d'un article du Carnet d'Atelier (`/guides/:slug` & `/guides/pt/:slug`).
 */
export default function CarnetGuideArticlePage({
  article,
  routeLocale = 'fr',
  isAdminPreviewMode = false,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  if (!article) return null;

  const displayLocale = getArticleDisplayLocale(article, routeLocale || language);
  const isMonolingual = isCarnetArticleMonolingual(article);
  const indexPath = displayLocale === 'pt' ? '/guides/pt' : '/guides';
  const primarySlug = ECOSYSTEM_NODES_BY_SLUG[article.relatedAppSlug]
    ? article.relatedAppSlug
    : 'afinador';
  const secondarySlug =
    article.secondaryAppSlug && ECOSYSTEM_NODES_BY_SLUG[article.secondaryAppSlug]
      ? article.secondaryAppSlug
      : null;
  const primaryUrl = getEcosystemUrl(primarySlug);
  const primaryGuidePath = `/applications/${primarySlug}`;
  const secondaryGuidePath = secondarySlug ? `/applications/${secondarySlug}` : null;
  const ctaBaseKey = ['afinador', 'organizador', 'sequenciador', 'cantador'].includes(primarySlug)
    ? `carnet.appCta.${primarySlug}`
    : 'carnet.appCta.afinador';

  const handleSpaNav = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <section className="paper-texture py-8 sm:py-12 px-4">
      <article className="max-w-5xl mx-auto space-y-6">
        {isAdminPreviewMode && (
          <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100/95 border border-amber-400 text-amber-950 text-xs font-bold shadow-xs">
            <Eye className="w-4 h-4 text-amber-800 shrink-0" />
            <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
          </div>
        )}

        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#6e370f]">
          <a href="/" onClick={handleSpaNav('/')} className="hover:underline">
            {t('carnet.breadcrumbHome')}
          </a>
          <span>/</span>
          <a href={indexPath} onClick={handleSpaNav(indexPath)} className="inline-flex items-center gap-1 hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('carnet.badge')}</span>
          </a>
        </nav>

        <header className="bg-white/95 xilo-border rounded-2xl p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#4a2e1b] text-[#fdf6e7] text-[11px] font-extrabold uppercase tracking-wider">
              {t(`carnet.categories.${article.category}`)}
            </span>
            {isMonolingual && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-400 text-[11px] font-bold">
                <Globe className="w-3 h-3" />
                <span>
                  {t('carnet.originalLanguageBadge')} ({article.locales[0]})
                </span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-cordel text-[#4a2e1b] leading-tight">
            {resolveCarnetText(article.title, article, displayLocale)}
          </h1>
          <p className="text-sm sm:text-base font-bold text-[#8b4513]">
            {resolveCarnetText(article.subtitle, article, displayLocale)}
          </p>
          <p className="text-sm text-[#4a2e1b] leading-relaxed">
            {resolveCarnetText(article.summary, article, displayLocale)}
          </p>
        </header>

        {article.safetyWarning && (
          <div className="rounded-2xl bg-amber-50 border-2 border-red-600/60 p-4 sm:p-5 flex items-start gap-3 shadow-xs">
            <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-bold text-red-950 leading-relaxed">
              {resolveCarnetText(article.safetyWarning, article, displayLocale)}
            </p>
          </div>
        )}

        {article.diagramId && (
          <div className="bg-white/95 xilo-border rounded-2xl p-5 sm:p-6">
            <AfinadorDiagramSwitch diagramId={article.diagramId} locale={displayLocale} />
          </div>
        )}

        <CarnetExamplesTable table={article.examplesTable} article={article} displayLocale={displayLocale} />

        <CarnetArticleStepsList article={article} displayLocale={displayLocale} />

        {article.authorAttribution && (
          <div className="rounded-2xl bg-[#fdf6e7] border-2 border-[#8b4513]/30 p-4 flex items-center gap-3 text-xs text-[#4a2e1b]">
            <UserCheck className="w-5 h-5 text-[#8b4513] shrink-0" />
            <p className="font-semibold">
              {t('carnet.authorAttributionPrefix')} <strong>{article.authorAttribution.authorName}</strong>
              {article.authorAttribution.groupName ? ` — ${article.authorAttribution.groupName}` : ''}
            </p>
          </div>
        )}

        <footer className="rounded-2xl bg-gradient-to-br from-[#78350f] via-[#92400e] to-[#b45309] text-[#fef3c7] border-2 border-[#451a03] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-md">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-black font-cordel">{t(`${ctaBaseKey}.title`)}</h2>
            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed max-w-xl">
              {t(`${ctaBaseKey}.body`)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#451a03] font-black text-xs uppercase tracking-wider border-2 border-amber-100 shadow-sm transition-colors"
            >
              <span>{t(`${ctaBaseKey}.openButton`)}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={primaryGuidePath}
              onClick={handleSpaNav(primaryGuidePath)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-950/45 hover:bg-amber-950/65 text-amber-100 font-bold text-xs border-2 border-amber-300/40 transition-colors"
            >
              <span>{t(`${ctaBaseKey}.guideButton`)}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            {secondarySlug && secondaryGuidePath && (
              <a
                href={secondaryGuidePath}
                onClick={handleSpaNav(secondaryGuidePath)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#2c1d11]/60 hover:bg-[#2c1d11]/85 text-amber-100 font-bold text-xs border-2 border-amber-300/35 transition-colors"
              >
                <span>
                  {t('carnet.openSecondaryAppGuide')} {ECOSYSTEM_NODES_BY_SLUG[secondarySlug].name}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </footer>
      </article>
    </section>
  );
}
