import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const VOCAL_SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Schéma vectoriel bilingue de la Grammaire Vocale v2 et du Piano Roll de Cantador : pistes Mestre/Puxador et Coro calées sur le diapason La 415 à 466 Hz',
    title: 'Cantador — Piano Roll Vocal & Grammaire Vocale v2',
    subtitle: 'Appel Mestre / Puxador + Réponse Coro · Diapason La [415–466 Hz] (synchronisé Afinador)',
    pitchBadge: 'La = 415–466 Hz (déf. 440)',
    puxadorLane: 'Mestre / Puxador',
    coroLane: 'Coro (Chœur)',
    beatPrefix: 'T',
    legendTitle: 'Symboles Grammaire Vocale v2 (sans collision entre Organizador, Cantador & Sequenciador) :',
    sym0: '0 / 𝄽 : silence explicite',
    symUnder: '_ : tenue / mélisme legato',
    symDash: '- : coupe syllabique (1:1 avec <u>)',
    symElision: "' : élision vocalique",
    symSlash: '/ : soudure de durée',
  },
  pt: {
    ariaLabel:
      'Diagrama vetorial bilíngue da Gramática Vocal v2 e do Piano Roll do Cantador: faixas Mestre/Puxador e Coro alinhadas ao diapasão Lá 415 a 466 Hz',
    title: 'Cantador — Piano Roll Vocal & Gramática Vocal v2',
    subtitle: 'Chamada Mestre / Puxador + Resposta Coro · Diapasão Lá [415–466 Hz] (sincronizado Afinador)',
    pitchBadge: 'Lá = 415–466 Hz (padrão 440)',
    puxadorLane: 'Mestre / Puxador',
    coroLane: 'Coro',
    beatPrefix: 'T',
    legendTitle: 'Símbolos da Gramática Vocal v2 (sem colisão entre Organizador, Cantador e Sequenciador):',
    sym0: '0 / 𝄽: silêncio explícito',
    symUnder: '_: sustentação / melisma legato',
    symDash: '-: divisão silábica (1:1 com <u>)',
    symElision: "': elisão vocálica",
    symSlash: '/: ligadura de duração',
  },
});

/**
 * Gravure SVG vectorielle bilingue FR | PT-BR illustrant le Piano Roll vocal de Cantador
 * et les 5 symboles structurants de la Grammaire Vocale v2 (`_`, `-`, `'`, `/`, `0`).
 */
export default function VocalGrammarDiagramSvg({ locale, language }) {
  const lang = normalizeEcosystemLocale(locale || language || 'fr');
  const copy = VOCAL_SVG_COPY[lang] || VOCAL_SVG_COPY.fr;

  return (
    <div className="rounded-2xl bg-[#fdf6e7] border-2 border-[#4338ca]/35 p-4 sm:p-5 overflow-hidden shadow-inner">
      <svg
        viewBox="0 0 900 280"
        className="w-full h-auto block rounded-xl bg-[#fffcf5] border border-[#4338ca]/20"
        role="img"
        aria-label={copy.ariaLabel}
      >
        {/* En-tête */}
        <text x="24" y="30" fill="#1e1b4b" fontSize="14.5" fontWeight="900">{copy.title}</text>
        <text x="24" y="48" fill="#4338ca" fontSize="10.2" fontWeight="700">{copy.subtitle}</text>
        <rect x="652" y="16" width="224" height="32" rx="10" fill="#eef2ff" stroke="#4338ca" strokeWidth="1.8" />
        <text x="764" y="36" textAnchor="middle" fill="#312e81" fontSize="10.5" fontWeight="900">
          {copy.pitchBadge}
        </text>

        {/* Grille des 8 temps / 2 mesures */}
        <rect x="164" y="68" width="712" height="132" rx="10" fill="#faf8ff" stroke="#4338ca" strokeOpacity="0.3" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((beat) => {
          const x = 164 + beat * 89;
          const isBar = beat === 4;
          return (
            <g key={beat}>
              {beat > 0 && (
                <line
                  x1={x}
                  y1="68"
                  x2={x}
                  y2="200"
                  stroke={isBar ? '#312e81' : '#c7d2fe'}
                  strokeWidth={isBar ? 2.2 : 1}
                  strokeDasharray={isBar ? undefined : '4 3'}
                />
              )}
              <text x={x + 44} y="84" textAnchor="middle" fill="#4338ca" fontSize="9.5" fontWeight="900">
                {`${copy.beatPrefix}${(beat % 4) + 1}`}
              </text>
            </g>
          );
        })}

        {/* Ligne horizontale séparant Puxador et Coro */}
        <line x1="24" y1="142" x2="876" y2="142" stroke="#c7d2fe" strokeWidth="1.5" />
        <text x="26" y="114" fill="#312e81" fontSize="11" fontWeight="900">{copy.puxadorLane}</text>
        <text x="26" y="176" fill="#6e370f" fontSize="11" fontWeight="900">{copy.coroLane}</text>

        {/* Piste Mestre / Puxador : notes Piano Roll + mélisme + élision + soudure + silence */}
        {/* T1 : Na- (C4) */}
        <rect x="172" y="96" width="74" height="32" rx="7" fill="#4338ca" />
        <text x="209" y="116" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">NA-</text>
        {/* T2 : -ção (E4) + tenue _ */}
        <rect x="261" y="92" width="164" height="32" rx="7" fill="#4f46e5" />
        <text x="302" y="112" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">-ÇÃO</text>
        <line x1="336" y1="108" x2="366" y2="108" stroke="#fde68a" strokeWidth="2.5" strokeDasharray="5 3" />
        <text x="386" y="112" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="900">_</text>
        {/* T4 : E'O (élision) */}
        <rect x="439" y="96" width="74" height="32" rx="7" fill="#6366f1" />
        <text x="476" y="116" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900">E'O</text>
        {/* Bar 2 T1 -> T2 : soudure / */}
        <rect x="528" y="94" width="164" height="32" rx="7" fill="#312e81" />
        <text x="610" y="114" textAnchor="middle" fill="#fef3c7" fontSize="10.5" fontWeight="900">A-XÉ 1/4/3</text>
        {/* T7 : silence 0 / 𝄽 */}
        <rect x="706" y="96" width="74" height="32" rx="7" fill="#f4e8cf" stroke="#8b4513" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="743" y="116" textAnchor="middle" fill="#6e370f" fontSize="12" fontWeight="900">0 · 𝄽</text>

        {/* Piste Coro : réponse + tenue legato */}
        <rect x="172" y="156" width="340" height="32" rx="7" fill="#f4e8cf" stroke="#8b4513" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="342" y="176" textAnchor="middle" fill="#6e370f" fontSize="10.5" fontWeight="800">0 · 𝄽</text>
        <rect x="528" y="156" width="74" height="32" rx="7" fill="#b45309" />
        <text x="565" y="176" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="900">XA-</text>
        <rect x="617" y="152" width="248" height="32" rx="7" fill="#8b4513" />
        <text x="670" y="172" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="900">-NGÔ</text>
        <path d="M 702 168 Q 748 158 794 170" fill="none" stroke="#fde68a" strokeWidth="2.4" />
        <text x="820" y="172" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="900">_</text>

        {/* Légende Grammaire Vocale v2 */}
        <rect x="24" y="214" width="852" height="52" rx="10" fill="#eef2ff" stroke="#4338ca" strokeOpacity="0.3" />
        <text x="38" y="233" fill="#1e1b4b" fontSize="9.8" fontWeight="900">{copy.legendTitle}</text>
        <text x="38" y="253" fill="#312e81" fontSize="9.5" fontWeight="800">{copy.sym0}</text>
        <text x="195" y="253" fill="#312e81" fontSize="9.5" fontWeight="800">{copy.symUnder}</text>
        <text x="378" y="253" fill="#312e81" fontSize="9.5" fontWeight="800">{copy.symDash}</text>
        <text x="595" y="253" fill="#312e81" fontSize="9.5" fontWeight="800">{copy.symElision}</text>
        <text x="738" y="253" fill="#312e81" fontSize="9.5" fontWeight="800">{copy.symSlash}</text>
      </svg>
    </div>
  );
}
