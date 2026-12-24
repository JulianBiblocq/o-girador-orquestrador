import React from 'react';
import {
  AlfaiaCrossingDiagramSvg,
  StarTensionDiagramSvg,
} from './AfinadorDrumDiagramsSvg.jsx';
import {
  BellFilingLipDiagramSvg,
  ZabumbaMalletsDiagramSvg,
} from './AfinadorCraftDiagramsSvg.jsx';
import BulaNotationDiagramSvg from './BulaNotationDiagramSvg.jsx';
import VocalGrammarDiagramSvg from './VocalGrammarDiagramSvg.jsx';
import DancadorStageDiagramSvg from './DancadorStageDiagramSvg.jsx';

/**
 * Aiguilleur unique des schémas techniques d'atelier (Afinador & Bula percussions).
 * Réutilisé dans `/applications/afinador`, `/applications/organizador`, le Carnet `/guides` et l'accordéon Niveau 2.
 */
export default function AfinadorDiagramSwitch({
  diagramId,
  locale = 'fr',
  lugCount = 8,
  compact = false,
}) {
  if (!diagramId) return null;

  let diagram = null;
  if (diagramId === 'alfaia_rope_crossing') {
    diagram = <AlfaiaCrossingDiagramSvg locale={locale} />;
  } else if (diagramId === 'star_tension_pattern') {
    diagram = <StarTensionDiagramSvg locale={locale} lugCount={lugCount} />;
  } else if (diagramId === 'zabumba_mallets_compare') {
    diagram = <ZabumbaMalletsDiagramSvg locale={locale} />;
  } else if (diagramId === 'bell_filing_lip') {
    diagram = <BellFilingLipDiagramSvg locale={locale} />;
  } else if (diagramId === 'bula-percussion-staff') {
    diagram = <BulaNotationDiagramSvg locale={locale} />;
  } else if (diagramId === 'vocal-grammar-v2') {
    diagram = <VocalGrammarDiagramSvg locale={locale} />;
  } else if (diagramId === 'dancador-stage-orientation') {
    diagram = <DancadorStageDiagramSvg locale={locale} />;
  }

  if (!diagram) return null;

  return (
    <div
      className={`rounded-xl bg-[#fdf6e7] border-2 border-[#8b4513]/30 ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      }`}
    >
      {diagram}
    </div>
  );
}
