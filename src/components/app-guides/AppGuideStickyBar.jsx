import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getEcosystemUrl } from '../../constants/ecosystemUrls.js';
import { ECOSYSTEM_APP_SLUGS, isModifiedLinkClick } from '../../utils/routeMatcher.js';
import { ECOSYSTEM_NODES_BY_SLUG } from '../../data/ecosystem/index.js';

/**
 * Bandeau de navigation épinglé en haut des fiches `/applications/:slug`,
 * calé juste sous le Header fixe (`h-20` -> `top-20`).
 */
export default function AppGuideStickyBar({ guide, onNavigatePath }) {
  const { t } = useLanguage();
  if (!guide) return null;

  const currentNode = ECOSYSTEM_NODES_BY_SLUG[guide.slug];
  const otherSlugs = ECOSYSTEM_APP_SLUGS.filter((slug) => slug !== guide.slug);
  const appUrl = getEcosystemUrl(guide.ctaUrlKey || guide.slug);
  const openLabel = t('appGuide.openNamedApp').replace('{name}', guide.name);

  const handleSpaNav = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <div
      data-testid="app-guide-sticky-bar"
      className="sticky top-20 z-[90] bg-[#fdf6e7]/95 backdrop-blur border-b-2 border-[#8b4513]/35 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/"
            onClick={handleSpaNav('/')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#f4e8cf] hover:bg-[#ebd8b3] text-[#4a2e1b] border border-[#8b4513]/40 text-xs font-bold transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>{t('appGuide.backHome')}</span>
          </a>

          <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-[#8b4513]/25">
            <img
              src={currentNode?.logoPath || `/logos/${guide.slug}.png`}
              alt={guide.name}
              className="w-6 h-6 rounded-full object-contain bg-white border border-[#8b4513]/40 p-0.5 shrink-0"
            />
            <span className="text-sm font-black font-cordel text-[#4a2e1b] whitespace-nowrap">
              {guide.name}
            </span>
          </div>
        </div>

        <nav
          aria-label={t('appGuide.quickSwitchLabel')}
          className="flex items-center gap-1.5 overflow-x-auto min-w-0 py-0.5"
        >
          {otherSlugs.map((slug) => {
            const node = ECOSYSTEM_NODES_BY_SLUG[slug];
            if (!node) return null;
            const href = `/applications/${slug}`;
            return (
              <a
                key={slug}
                href={href}
                onClick={handleSpaNav(href)}
                title={node.name}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 hover:bg-[#f4e8cf] text-[#4a2e1b] border border-[#8b4513]/25 hover:border-[#8b4513] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <img
                  src={node.logoPath}
                  alt={node.name}
                  className="w-4 h-4 rounded-full object-contain bg-white"
                />
                <span className="hidden md:inline">{node.name}</span>
              </a>
            );
          })}
        </nav>

        <a
          href={appUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4a2e1b] hover:bg-[#2c1d11] text-[#fdf6e7] border border-[#2c1d11] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
        >
          <span>{openLabel}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </div>
  );
}
