import React from 'react';
import EcosystemBridgesPage from './EcosystemBridgesPage.jsx';
import AppGuidePage from './AppGuidePage.jsx';
import EcosystemRoutePlaceholder from './EcosystemRoutePlaceholder.jsx';
import CarnetGuidesIndexPage from '../carnet-guides/CarnetGuidesIndexPage.jsx';
import CarnetGuideArticlePage from '../carnet-guides/CarnetGuideArticlePage.jsx';
import { findCarnetArticleBySlug } from '../../data/ecosystem/carnet/carnetRegistry.js';

/**
 * Aiguilleur des vues Écosystème & Carnet d'Atelier :
 * - `/ecosysteme` -> 8e panneau d'interconnexions (Lot C)
 * - `/applications/:slug` connu & autorisé -> gabarit Atelier Interactif `AppGuidePage` (Lot D/E1)
 * - `/guides`, `/guides/pt`, `/guides/:slug`, `/guides/pt/:slug` -> Carnet bilingue (Lot E1)
 * - Slug inconnu ou accès public masqué -> écran Cordel 404 / « Guide en préparation ».
 */
export default function EcosystemViewRouter({
  view,
  appSlug,
  articleSlug,
  routeLocale,
  isKnownAppSlug,
  sectionHash,
  canViewEcosystemGuides,
  isAdminPreviewMode,
  onNavigateHome,
  onNavigatePath,
}) {
  if (view === 'ecosysteme' && canViewEcosystemGuides) {
    return (
      <EcosystemBridgesPage
        sectionHash={sectionHash}
        isAdminPreviewMode={isAdminPreviewMode}
        onNavigatePath={onNavigatePath}
      />
    );
  }

  if (view === 'app-guide' && canViewEcosystemGuides && isKnownAppSlug) {
    return (
      <AppGuidePage
        appSlug={appSlug}
        sectionHash={sectionHash}
        isAdminPreviewMode={isAdminPreviewMode}
        onNavigatePath={onNavigatePath}
      />
    );
  }

  if (view === 'carnet-index' && canViewEcosystemGuides) {
    return (
      <CarnetGuidesIndexPage
        routeLocale={routeLocale}
        isAdminPreviewMode={isAdminPreviewMode}
        onNavigatePath={onNavigatePath}
      />
    );
  }

  if (view === 'carnet-article' && canViewEcosystemGuides) {
    const article = findCarnetArticleBySlug(articleSlug, routeLocale);
    if (article) {
      return (
        <CarnetGuideArticlePage
          article={article}
          routeLocale={routeLocale}
          isAdminPreviewMode={isAdminPreviewMode}
          onNavigatePath={onNavigatePath}
        />
      );
    }
  }

  return (
    <EcosystemRoutePlaceholder
      view={view}
      appSlug={appSlug}
      articleSlug={articleSlug}
      isKnownAppSlug={isKnownAppSlug}
      sectionHash={sectionHash}
      canViewEcosystemGuides={canViewEcosystemGuides}
      isAdminPreviewMode={isAdminPreviewMode}
      onNavigateHome={onNavigateHome}
    />
  );
}
