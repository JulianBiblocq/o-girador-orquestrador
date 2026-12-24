import React from 'react';
import EcosystemBridgesPage from './EcosystemBridgesPage.jsx';
import AppGuidePage from './AppGuidePage.jsx';
import EcosystemRoutePlaceholder from './EcosystemRoutePlaceholder.jsx';

/**
 * Aiguilleur des vues Écosystème :
 * - `/ecosysteme` -> 8e panneau d'interconnexions (Lot C)
 * - `/applications/:slug` connu & autorisé -> gabarit Atelier Interactif `AppGuidePage` (Lot D)
 * - Slug inconnu ou accès public masqué -> écran Cordel 404 / « Guide en préparation ».
 */
export default function EcosystemViewRouter({
  view,
  appSlug,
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

  return (
    <EcosystemRoutePlaceholder
      view={view}
      appSlug={appSlug}
      isKnownAppSlug={isKnownAppSlug}
      sectionHash={sectionHash}
      canViewEcosystemGuides={canViewEcosystemGuides}
      isAdminPreviewMode={isAdminPreviewMode}
      onNavigateHome={onNavigateHome}
    />
  );
}
