import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

/**
 * Schéma SVG comparatif des baguettes de Zabumba : pirulito (grave) et bacalhau (résonance).
 */
export function ZabumbaMalletsDiagramSvg({ locale = 'fr' }) {
  const isPt = normalizeEcosystemLocale(locale) === 'pt';
  const aria = isPt
    ? 'Comparação geométrica entre pirulito e bacalhau'
    : 'Comparaison géométrique entre pirulito et bacalhau';

  return (
    <svg viewBox="0 0 320 135" className="w-full max-w-md mx-auto h-auto block text-[#4a2e1b]" role="img" aria-label={aria}>
      <line x1="34" y1="42" x2="188" y2="42" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <circle cx="198" cy="42" r="18" fill="#c2410c" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="198" cy="42" r="9" fill="none" stroke="#fdf6e7" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="34" y="20" fontSize="10" fontWeight="900" fill="currentColor">
        {isPt ? 'Pirulito (pele grave)' : 'Pirulito (peau grave)'}
      </text>
      <text x="224" y="45" fontSize="9" fontWeight="800" fill="#c2410c">
        {isPt ? 'Cabeça macia acolchoada' : 'Tête ronde rembourrée'}
      </text>

      <path d="M 34 102 Q 130 92 214 104" fill="none" stroke="#0f766e" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M 34 102 L 214 102" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.55" />
      <text x="34" y="84" fontSize="10" fontWeight="900" fill="currentColor">
        {isPt ? 'Bacalhau (pele resposta)' : 'Bacalhau (peau résonance)'}
      </text>
      <text x="224" y="106" fontSize="9" fontWeight="800" fill="#0f766e">
        {isPt ? 'Vareta fina e flexível' : 'Baguette fine et flexible'}
      </text>
    </svg>
  );
}

/**
 * Schéma SVG de retouche à la lime d'une cloche (Gonguê / Agogô) :
 * lèvre libre uniquement (monte la note), pli / dôme strictement interdit.
 */
export function BellFilingLipDiagramSvg({ locale = 'fr' }) {
  const isPt = normalizeEcosystemLocale(locale) === 'pt';
  const aria = isPt
    ? 'Esquema da boca do sino: limar apenas a borda livre'
    : 'Schéma de la bouche de cloche : limer uniquement la lèvre libre';

  return (
    <svg viewBox="0 0 320 175" className="w-full max-w-md mx-auto h-auto block text-[#4a2e1b]" role="img" aria-label={aria}>
      <path
        d="M 134 32 L 186 32 L 214 128 L 106 128 Z"
        fill="#f4e8cf"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <line x1="134" y1="32" x2="186" y2="32" stroke="#b91c1c" strokeWidth="6" strokeLinecap="round" />
      <line x1="146" y1="22" x2="174" y2="42" stroke="#b91c1c" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="174" y1="22" x2="146" y2="42" stroke="#b91c1c" strokeWidth="2.8" strokeLinecap="round" />
      <text x="160" y="16" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#b91c1c">
        {isPt ? 'Dobra / topo: PROIBIDO' : 'Pli / dôme : INTERDIT'}
      </text>

      <line x1="104" y1="128" x2="216" y2="128" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" />
      <path d="M 118 144 L 136 144 M 184 144 L 202 144" stroke="#0f766e" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 160 144 L 160 133" stroke="#0f766e" strokeWidth="2.2" />
      <text x="160" y="164" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0f766e">
        {isPt ? 'Borda livre: LIMAR AQUI (sobe a nota)' : 'Lèvre libre : LIMER ICI (monte la note)'}
      </text>
    </svg>
  );
}
