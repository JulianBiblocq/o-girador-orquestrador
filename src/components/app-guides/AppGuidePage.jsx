import React, { useEffect } from 'react';
import { getAppGuideBySlug } from '../../data/ecosystem/guides/index.js';
import AppGuideStickyBar from './AppGuideStickyBar.jsx';
import AppGuideHero from './AppGuideHero.jsx';
import AppGuideHighlightsAndSvg from './AppGuideHighlightsAndSvg.jsx';
import AppGuideInteractiveWorkshop from './AppGuideInteractiveWorkshop.jsx';
import AppGuideDeepAccordion from './AppGuideDeepAccordion.jsx';
import AppGuideBridgesStrip from './AppGuideBridgesStrip.jsx';

/**
 * Gabarit d'une fiche applicative `/applications/:slug` :
 * bandeau épinglé, en-tête compact, atelier interactif dès le haut d'écran,
 * puis panorama, bibliothèque d'atelier et liens entre outils.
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
    <div className="paper-texture">
      <AppGuideStickyBar guide={guide} onNavigatePath={onNavigatePath} />

      <section className="py-5 sm:py-7 px-4">
        <div className="max-w-7xl mx-auto space-y-7">
          <AppGuideHero
            guide={guide}
            isAdminPreviewMode={isAdminPreviewMode}
            onNavigatePath={onNavigatePath}
          />

          <AppGuideInteractiveWorkshop guide={guide} />

          <AppGuideHighlightsAndSvg guide={guide} />

          <AppGuideDeepAccordion guide={guide} onNavigatePath={onNavigatePath} />

          <AppGuideBridgesStrip slug={guide.slug} onNavigatePath={onNavigatePath} />
        </div>
      </section>
    </div>
  );
}
