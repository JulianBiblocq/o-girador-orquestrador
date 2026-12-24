import React from 'react';
import SequenciadorSvgShowcase from './diagrams/SequenciadorSvgShowcase.jsx';
import AfinadorSvgShowcase from './diagrams/AfinadorSvgShowcase.jsx';
import OrganizadorSvgShowcase from './diagrams/OrganizadorSvgShowcase.jsx';
import MostradorSvgShowcase from './diagrams/MostradorSvgShowcase.jsx';

/**
 * Aiguilleur des gravures SVG vitrines des fiches applicatives `/applications/:slug`.
 */
export default function AppGuideSvgShowcase({ slug = 'sequenciador', language = 'fr' }) {
  if (slug === 'afinador') {
    return <AfinadorSvgShowcase language={language} />;
  }
  if (slug === 'sequenciador') {
    return <SequenciadorSvgShowcase language={language} />;
  }
  if (slug === 'organizador') {
    return <OrganizadorSvgShowcase language={language} />;
  }
  if (slug === 'mostrador') {
    return <MostradorSvgShowcase language={language} />;
  }
  return null;
}
