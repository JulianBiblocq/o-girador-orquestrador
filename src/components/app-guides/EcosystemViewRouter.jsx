import React from 'react';
import EcosystemBridgesPage from './EcosystemBridgesPage.jsx';
import EcosystemRoutePlaceholder from './EcosystemRoutePlaceholder.jsx';

/**
 * Aiguilleur léger entre le 8e panneau `/ecosysteme` complet (Lot C)
 * et le composant de transition / garde public `EcosystemRoutePlaceholder`.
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
