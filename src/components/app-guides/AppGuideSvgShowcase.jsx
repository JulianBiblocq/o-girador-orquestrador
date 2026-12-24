import React from 'react';
import SequenciadorSvgShowcase from './diagrams/SequenciadorSvgShowcase.jsx';
import AfinadorSvgShowcase from './diagrams/AfinadorSvgShowcase.jsx';
import OrganizadorSvgShowcase from './diagrams/OrganizadorSvgShowcase.jsx';
import MostradorSvgShowcase from './diagrams/MostradorSvgShowcase.jsx';
import VocalGrammarDiagramSvg from './diagrams/VocalGrammarDiagramSvg.jsx';
import DancadorStageDiagramSvg from './diagrams/DancadorStageDiagramSvg.jsx';
import OrquestradorSvgShowcase from './diagrams/OrquestradorSvgShowcase.jsx';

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
  if (slug === 'cantador') {
    return <VocalGrammarDiagramSvg language={language} />;
  }
  if (slug === 'dancador') {
    return <DancadorStageDiagramSvg language={language} />;
  }
  if (slug === 'orquestrador') {
    return <OrquestradorSvgShowcase language={language} />;
  }
  return null;
}
