import { Compass, CreditCard, PlayCircle, ShoppingBag } from 'lucide-react';
import { ECOSYSTEM_APP_LABELS, ECOSYSTEM_APP_SLUGS } from '../../../utils/routeMatcher';

/**
 * Configuration déclarative bilingue des 4 interrupteurs de visibilité vitrine (`settings/hub_display`).
 */
export const HUB_DISPLAY_TOGGLES_CONFIG = Object.freeze([
  {
    id: 'showPricing',
    titleKey: 'admin.hubDisplay.toggles.showPricing.title',
    descriptionKey: 'admin.hubDisplay.toggles.showPricing.description',
    componentName: '<PricingSynergySection />',
    icon: CreditCard,
    color: 'amber',
  },
  {
    id: 'showAddons',
    titleKey: 'admin.hubDisplay.toggles.showAddons.title',
    descriptionKey: 'admin.hubDisplay.toggles.showAddons.description',
    componentName: '<AddonsStore />',
    icon: ShoppingBag,
    color: 'emerald',
  },
  {
    id: 'showTutorials',
    titleKey: 'admin.hubDisplay.toggles.showTutorials.title',
    descriptionKey: 'admin.hubDisplay.toggles.showTutorials.description',
    componentName: '<TutorialsSection />',
    icon: PlayCircle,
    color: 'blue',
  },
  {
    id: 'showEcosystemGuides',
    titleKey: 'admin.hubDisplay.toggles.showEcosystemGuides.title',
    descriptionKey: 'admin.hubDisplay.toggles.showEcosystemGuides.description',
    componentName: '/applications/:slug + /ecosysteme',
    icon: Compass,
    color: 'amber',
  },
]);

/**
 * Liens rapides d'aperçu Administrateur vers la future Roda d'accueil,
 * le 8e panneau d'interconnexions et les 7 fiches applicatives.
 */
export const ADMIN_PREVIEW_MAIN_LINKS = Object.freeze([
  {
    id: 'roda-home',
    path: '/#roda-ecosysteme',
    labelKey: 'admin.hubDisplay.preview.rodaHome',
  },
  {
    id: 'ecosysteme',
    path: '/ecosysteme',
    labelKey: 'admin.hubDisplay.preview.ecosysteme',
  },
  {
    id: 'carnet-guides',
    path: '/guides',
    labelKey: 'admin.hubDisplay.preview.carnetGuides',
  },
]);

export const ADMIN_PREVIEW_APP_LINKS = Object.freeze(
  ECOSYSTEM_APP_SLUGS.map((slug) => ({
    slug,
    path: `/applications/${slug}`,
    label: ECOSYSTEM_APP_LABELS[slug],
  }))
);
