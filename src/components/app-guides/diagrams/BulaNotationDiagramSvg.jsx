import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const BULA_SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Gravure vectorielle bilingue d’une mesure de Bula percussions : portée à 1 ligne, Main dominante, Main faible (baguette de réponse), ghost note, abafado ou rimshot barré, aro, clic ou palma, rufada et triangles Agbê',
    title: 'Bula Percussions — Lecture d’une mesure & têtes de notes',
    subtitle: 'Portée 1 ligne (hampes bas : Alfaias/Caixa • hampes haut : cloches/hochets) · Timbal 5 lignes',
    zoneAbove: 'Dessus (D / A)',
    zoneLine: 'Ligne (X / C)',
    zoneBelow: 'Dessous (E / G)',
    n1: 'Main dominante (D)',
    n2: 'Main faible (E)',
    n2Sub: 'baguette de réponse',
    n3: 'Ghost note (d)',
    n4: 'Abafado / Rimshot',
    n5: 'Aro (×)',
    n6: 'Clic / Palma (⊗)',
    n7: 'Rufada / Barulho',
    n8: 'Agbê ◀ / ▶',
    n9: 'Fla / Flam',
    handLegend: 'MAJ = accent / frappe ouverte • min = coup faible (sauf Caixa A/F/R : casse = main)',
  },
  pt: {
    ariaLabel:
      'Gravura vetorial bilíngue de um compasso de Bula de percussão: pauta de 1 linha, Mão dominante, Mão fraca (baqueta de resposta), ghost note, abafado ou rimshot cortado, aro, clique ou palma, rufada e triângulos de Agbê',
    title: 'Bula de Percussão — Leitura de compasso & cabeças de nota',
    subtitle: 'Pauta 1 linha (haste abaixo: Alfaias/Caixa • haste acima: campanas/chocalhos) · Timbal 5 linhas',
    zoneAbove: 'Acima (D / A)',
    zoneLine: 'Linha (X / C)',
    zoneBelow: 'Abaixo (E / G)',
    n1: 'Mão dominante (D)',
    n2: 'Mão fraca (E)',
    n2Sub: 'baqueta de resposta',
    n3: 'Ghost note (d)',
    n4: 'Abafado / Rimshot',
    n5: 'Aro (×)',
    n6: 'Clique / Palma (⊗)',
    n7: 'Rufada / Barulho',
    n8: 'Agbê ◀ / ▶',
    n9: 'Fla / Flam',
    handLegend: 'MAI = acento / toque aberto • min = toque fraco (exceto Caixa A/F/R: caixa = mão)',
  },
});

/**
 * Gravure vectorielle Cordel bilingue FR | PT-BR d'une mesure de Bula percussions.
 * Branchée sur `diagramId: 'bula-percussion-staff'` (Carnet `/guides` et fiche `Organizador`).
 */
export default function BulaNotationDiagramSvg({ locale = 'fr' }) {
  const lang = normalizeEcosystemLocale(locale);
  const copy = BULA_SVG_COPY[lang] || BULA_SVG_COPY.fr;

  return (
    <div className="space-y-2">
      <svg
        viewBox="0 0 880 265"
        className="w-full h-auto block rounded-xl bg-[#fffcf5] border border-[#8b4513]/20"
        role="img"
        aria-label={copy.ariaLabel}
      >
        {/* Bandeau titre */}
        <text x="24" y="30" fill="#4a2e1b" fontSize="14.5" fontWeight="900">{copy.title}</text>
        <text x="24" y="48" fill="#8b4513" fontSize="10.5" fontWeight="700">{copy.subtitle}</text>

        {/* Étiquettes de zones */}
        <text x="24" y="101" fill="#6e370f" fontSize="9.5" fontWeight="800">{copy.zoneAbove}</text>
        <text x="24" y="128" fill="#4a2e1b" fontSize="9.5" fontWeight="900">{copy.zoneLine}</text>
        <text x="24" y="154" fill="#6e370f" fontSize="9.5" fontWeight="800">{copy.zoneBelow}</text>

        {/* Ligne de portée percussive & repères fins */}
        <line x1="126" y1="98" x2="852" y2="98" stroke="#d6c3a3" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="126" y1="124" x2="852" y2="124" stroke="#4a2e1b" strokeWidth="2.4" />
        <line x1="126" y1="150" x2="852" y2="150" stroke="#d6c3a3" strokeWidth="1" strokeDasharray="4 4" />

        {/* Clé percussions (||) et barre de mesure finale */}
        <rect x="132" y="104" width="4.5" height="40" fill="#4a2e1b" />
        <rect x="141" y="104" width="4.5" height="40" fill="#4a2e1b" />
        <line x1="846" y1="98" x2="846" y2="150" stroke="#4a2e1b" strokeWidth="2" />
        <line x1="852" y1="98" x2="852" y2="150" stroke="#4a2e1b" strokeWidth="3.5" />

        {/* 1. Frappe ouverte D (au-dessus) */}
        <g transform="translate(192, 0)">
          <ellipse cx="0" cy="98" rx="9" ry="6.5" transform="rotate(-18 0 98)" fill="#4a2e1b" />
          <line x1="-8" y1="99" x2="-8" y2="180" stroke="#4a2e1b" strokeWidth="2" />
          <text x="0" y="79" textAnchor="middle" fill="#c2410c" fontSize="11" fontWeight="900">&gt;</text>
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n1}</text>
        </g>

        {/* 2. Main faible E (en dessous — baguette de réponse) */}
        <g transform="translate(278, 0)">
          <ellipse cx="0" cy="150" rx="9" ry="6.5" transform="rotate(-18 0 150)" fill="#4a2e1b" />
          <line x1="-8" y1="151" x2="-8" y2="180" stroke="#4a2e1b" strokeWidth="2" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n2}</text>
          <text x="0" y="213" textAnchor="middle" fill="#8b4513" fontSize="8.3" fontWeight="700">{copy.n2Sub}</text>
        </g>

        {/* 3. Ghost note (d) entre parenthèses */}
        <g transform="translate(362, 0)">
          <text x="-15" y="102" fill="#6e370f" fontSize="15" fontWeight="700">(</text>
          <ellipse cx="0" cy="98" rx="7.5" ry="5.5" transform="rotate(-18 0 98)" fill="#6e370f" />
          <text x="11" y="102" fill="#6e370f" fontSize="15" fontWeight="700">)</text>
          <line x1="-6.5" y1="99" x2="-6.5" y2="178" stroke="#6e370f" strokeWidth="1.6" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n3}</text>
        </g>

        {/* 4. Abafado / Rimshot / Bacalhau (tête barrée) */}
        <g transform="translate(446, 0)">
          <ellipse cx="0" cy="150" rx="9" ry="6.5" transform="rotate(-18 0 150)" fill="#b45309" />
          <line x1="-11" y1="158" x2="11" y2="142" stroke="#fdf6e7" strokeWidth="3.6" />
          <line x1="-11" y1="158" x2="11" y2="142" stroke="#9a3412" strokeWidth="2.1" />
          <line x1="-8" y1="151" x2="-8" y2="180" stroke="#4a2e1b" strokeWidth="2" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n4}</text>
        </g>

        {/* 5. Aro (croix ×) sur la ligne */}
        <g transform="translate(530, 0)">
          <line x1="-7" y1="117" x2="7" y2="131" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="7" y1="117" x2="-7" y2="131" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="-6" y1="126" x2="-6" y2="180" stroke="#0f766e" strokeWidth="1.8" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n5}</text>
        </g>

        {/* 6. Clic / Palma (⊗) au-dessus */}
        <g transform="translate(604, 0)">
          <circle cx="0" cy="98" r="8.5" fill="#fffcf5" stroke="#4338ca" strokeWidth="2" />
          <line x1="-5.5" y1="92.5" x2="5.5" y2="103.5" stroke="#4338ca" strokeWidth="2" />
          <line x1="5.5" y1="92.5" x2="-5.5" y2="103.5" stroke="#4338ca" strokeWidth="2" />
          <line x1="8" y1="98" x2="8" y2="66" stroke="#4338ca" strokeWidth="1.8" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n6}</text>
        </g>

        {/* 7. Rufada / Barulho (3 traits de trémolo) */}
        <g transform="translate(682, 0)">
          <ellipse cx="0" cy="98" rx="8.5" ry="6" transform="rotate(-18 0 98)" fill="#4a2e1b" />
          <line x1="-8" y1="99" x2="-8" y2="180" stroke="#4a2e1b" strokeWidth="2" />
          <line x1="-15" y1="126" x2="-1" y2="120" stroke="#c2410c" strokeWidth="2.4" />
          <line x1="-15" y1="134" x2="-1" y2="128" stroke="#c2410c" strokeWidth="2.4" />
          <line x1="-15" y1="142" x2="-1" y2="136" stroke="#c2410c" strokeWidth="2.4" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n7}</text>
        </g>

        {/* 8. Agbê (triangles horizontaux ◀ / ▶) */}
        <g transform="translate(758, 0)">
          <polygon points="-14,124 -3,116 -3,132" fill="#0f766e" />
          <polygon points="15,124 4,116 4,132" fill="#fffcf5" stroke="#0f766e" strokeWidth="2" />
          <line x1="4" y1="116" x2="4" y2="68" stroke="#0f766e" strokeWidth="1.8" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n8}</text>
        </g>

        {/* 9. Fla / Flam (petite note d'agrément) */}
        <g transform="translate(822, 0)">
          <ellipse cx="-14" cy="150" rx="5" ry="3.8" transform="rotate(-18 -14 150)" fill="#8b4513" />
          <line x1="-10" y1="150" x2="-10" y2="132" stroke="#8b4513" strokeWidth="1.4" />
          <path d="M -10 136 Q -5 142 -2 135" fill="none" stroke="#8b4513" strokeWidth="1.4" />
          <ellipse cx="0" cy="98" rx="8.5" ry="6" transform="rotate(-18 0 98)" fill="#4a2e1b" />
          <line x1="-8" y1="99" x2="-8" y2="180" stroke="#4a2e1b" strokeWidth="2" />
          <text x="0" y="200" textAnchor="middle" fill="#4a2e1b" fontSize="9.2" fontWeight="800">{copy.n9}</text>
        </g>

        {/* Bandeau règle de casse en bas */}
        <rect x="24" y="226" width="832" height="26" rx="8" fill="#f4e8cf" stroke="#8b4513" strokeOpacity="0.35" />
        <text x="440" y="243" textAnchor="middle" fill="#4a2e1b" fontSize="10" fontWeight="800">
          {copy.handLegend}
        </text>
      </svg>
    </div>
  );
}
