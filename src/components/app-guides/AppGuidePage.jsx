import React, { useEffect } from 'react';
import { getAppGuideBySlug } from '../../data/ecosystem/guides/index.js';
import AppGuideHero from './AppGuideHero.jsx';
import AppGuideHighlightsAndSvg from './AppGuideHighlightsAndSvg.jsx';
import AppGuideInteractiveWorkshop from './AppGuideInteractiveWorkshop.jsx';
import AppGuideDeepAccordion from './AppGuideDeepAccordion.jsx';
import AppGuideBridgesStrip from './AppGuideBridgesStrip.jsx';

/**
 * Gabarit complet d'une fiche applicative `/applications/:slug` en Vue « Atelier Interactif ».
 * Combine Hero identitaire, Panorama / schéma SVG Cordel, Atelier interactif et ponts actifs.
 */
export default function AppGuidePage({
  appSlug,
  sectionHash = '',
  isAdminPreviewMode = false,
  onNavigatePath,
}) {
  const guide = getAppGuideBySlug(appSlug);

  useEffect(() => {
    const cleanAnchor = String(sectionHash || '').replace(/^#/, '').trim();
    if (!cleanAnchor) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return undefined;
    }
    const timer = setTimeout(() => {
      const target = document.getElementById(cleanAnchor);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);
    return () => clearTimeout(timer);
  }, [appSlug, sectionHash]);

  if (!guide) return null;

  return (
    <section className="paper-texture py-8 sm:py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <AppGuideHero
          guide={guide}
          isAdminPreviewMode={isAdminPreviewMode}
          onNavigatePath={onNavigatePath}
        />

        <AppGuideHighlightsAndSvg guide={guide} />

        <AppGuideInteractiveWorkshop guide={guide} />

        <AppGuideDeepAccordion guide={guide} onNavigatePath={onNavigatePath} />

        <AppGuideBridgesStrip slug={guide.slug} onNavigatePath={onNavigatePath} />
      </div>
    </section>
  );
}
