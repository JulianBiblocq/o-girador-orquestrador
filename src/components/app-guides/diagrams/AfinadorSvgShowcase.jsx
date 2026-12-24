import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const AFINADOR_SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Schéma vectoriel Cordel d’Afinador : cadran stroboscopique, diapason de cloche 415 à 466 Hz et ponts Organizador, Sequenciador et Cantador',
    panel1Title: '1. Cadran Stroboscopique',
    panel1Sub: 'StrikeGate · Couronne tirants',
    panel2Title: '2. Diapason de Cloche',
    panel2Sub: 'Auto 427–453 · Manuel 415–466 Hz',
    panel3Title: '3. Ponts Cloud Troupe',
    panel3Sub: 'referencePitchHz & roleTargetsHz',
    centerNote: 'Ré2 · 73,4 Hz',
    centerCents: '+0,4 cents · Stable',
    bellLabel: 'Campane Gonguê / Agogô',
    bellPitch: 'La = 438,2 Hz',
    fromOrg: 'Organizador -> Parc & Séries',
    toSeq: 'Sequenciador -> Banc 48 kHz',
    toCant: 'Cantador -> Voix & Ambitus',
  },
  pt: {
    ariaLabel:
      'Diagrama vetorial Cordel do Afinador: mostrador estroboscópico, diapasão de campana 415 a 466 Hz e pontes Organizador, Sequenciador e Cantador',
    panel1Title: '1. Mostrador Estroboscópico',
    panel1Sub: 'StrikeGate · Coroa de tirantes',
    panel2Title: '2. Diapasão de Campana',
    panel2Sub: 'Auto 427–453 · Manual 415–466 Hz',
    panel3Title: '3. Pontes em Nuvem',
    panel3Sub: 'referencePitchHz & roleTargetsHz',
    centerNote: 'Ré2 · 73,4 Hz',
    centerCents: '+0,4 cents · Estável',
    bellLabel: 'Campana Gonguê / Agogô',
    bellPitch: 'Lá = 438,2 Hz',
    fromOrg: 'Organizador -> Acervo & Séries',
    toSeq: 'Sequenciador -> Bancada 48 kHz',
    toCant: 'Cantador -> Voz & Âmbito',
  },
});

const STROBE_TICKS = Array.from({ length: 12 }, (_, idx) => {
  const angle = (-150 + idx * (300 / 11)) * (Math.PI / 180);
  return {
    x1: Number((Math.cos(angle) * 50).toFixed(1)),
    y1: Number((Math.sin(angle) * 50).toFixed(1)),
    x2: Number((Math.cos(angle) * 60).toFixed(1)),
    y2: Number((Math.sin(angle) * 60).toFixed(1)),
    center: idx === 5 || idx === 6,
  };
});

/**
 * Gravure SVG vectorielle Cordel dédiée à O Girador Afinador (FR | PT-BR).
 * Illustre le cadran stroboscopique, le diapason sur cloche et les ponts Cloud.
 */
export default function AfinadorSvgShowcase({ language = 'fr' }) {
  const locale = normalizeEcosystemLocale(language);
  const copy = AFINADOR_SVG_COPY[locale] || AFINADOR_SVG_COPY.fr;

  return (
    <div className="rounded-2xl bg-[#1c1410] border-2 border-[#d97706]/75 p-4 sm:p-5 overflow-hidden shadow-inner">
      <svg viewBox="0 0 920 260" className="w-full h-auto block" role="img" aria-label={copy.ariaLabel}>
        <defs>
          <marker id="afinArrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
          </marker>
        </defs>

        {/* Panneau 1 : Cadran stroboscopique Cordel */}
        <rect x="14" y="14" width="276" height="232" rx="16" fill="#2a1d14" stroke="#d97706" strokeWidth="1.5" strokeOpacity="0.65" />
        <text x="152" y="38" textAnchor="middle" fill="#fef3c7" fontSize="13" fontWeight="800">{copy.panel1Title}</text>
        <text x="152" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10.5" opacity="0.88">{copy.panel1Sub}</text>

        <g transform="translate(152, 140)">
          <circle r="63" fill="#1c1410" stroke="#f59e0b" strokeWidth="2" strokeOpacity="0.6" />
          <circle r="44" fill="none" stroke="#14b8a6" strokeWidth="3.5" strokeDasharray="9 7" />
          {STROBE_TICKS.map((tk, i) => (
            <line
              key={i}
              x1={tk.x1}
              y1={tk.y1}
              x2={tk.x2}
              y2={tk.y2}
              stroke={tk.center ? '#34d399' : '#fbbf24'}
              strokeWidth={tk.center ? '2.6' : '1.6'}
              strokeLinecap="round"
            />
          ))}
          <text x="0" y="-4" textAnchor="middle" fill="#fef3c7" fontSize="12" fontWeight="900">{copy.centerNote}</text>
          <text x="0" y="14" textAnchor="middle" fill="#34d399" fontSize="9.5" fontWeight="800">{copy.centerCents}</text>
        </g>

        <line x1="294" y1="130" x2="322" y2="130" stroke="#fbbf24" strokeWidth="2.2" markerEnd="url(#afinArrowAmber)" />

        {/* Panneau 2 : Diapason de cloche [415 - 466 Hz] */}
        <rect x="328" y="14" width="276" height="232" rx="16" fill="#2a1d14" stroke="#d97706" strokeWidth="1.5" strokeOpacity="0.65" />
        <text x="466" y="38" textAnchor="middle" fill="#fef3c7" fontSize="13" fontWeight="800">{copy.panel2Title}</text>
        <text x="466" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10.5" opacity="0.88">{copy.panel2Sub}</text>

        <path d="M 442 74 L 490 74 L 512 138 L 420 138 Z" fill="#451a03" stroke="#fbbf24" strokeWidth="2" strokeLinejoin="round" />
        <line x1="418" y1="138" x2="514" y2="138" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
        <text x="466" y="112" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="800">{copy.bellPitch}</text>
        <text x="466" y="158" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">{copy.bellLabel}</text>

        <line x1="354" y1="196" x2="578" y2="196" stroke="#78716c" strokeWidth="4" strokeLinecap="round" />
        <line x1="410" y1="196" x2="522" y2="196" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
        <circle cx="460" cy="196" r="7" fill="#fbbf24" stroke="#1c1410" strokeWidth="2" />
        <text x="354" y="218" fill="#d6d3d1" fontSize="9.5" fontWeight="700">415 Hz</text>
        <text x="466" y="218" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="800">427–453 Hz (auto)</text>
        <text x="578" y="218" textAnchor="end" fill="#d6d3d1" fontSize="9.5" fontWeight="700">466 Hz</text>

        <line x1="608" y1="130" x2="636" y2="130" stroke="#fbbf24" strokeWidth="2.2" markerEnd="url(#afinArrowAmber)" />

        {/* Panneau 3 : Ponts Cloud Organizador -> Afinador -> Sequenciador / Cantador */}
        <rect x="642" y="14" width="264" height="232" rx="16" fill="#2a1d14" stroke="#d97706" strokeWidth="1.5" strokeOpacity="0.65" />
        <text x="774" y="38" textAnchor="middle" fill="#fef3c7" fontSize="13" fontWeight="800">{copy.panel3Title}</text>
        <text x="774" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10.5" opacity="0.88">{copy.panel3Sub}</text>

        <rect x="664" y="74" width="220" height="42" rx="10" fill="#3b2214" stroke="#fbbf24" strokeWidth="1.4" />
        <text x="774" y="99" textAnchor="middle" fill="#fef3c7" fontSize="10.5" fontWeight="800">{copy.fromOrg}</text>

        <rect x="664" y="130" width="220" height="42" rx="10" fill="#292524" stroke="#34d399" strokeWidth="1.4" />
        <text x="774" y="155" textAnchor="middle" fill="#d1fae5" fontSize="10.5" fontWeight="800">{copy.toSeq}</text>

        <rect x="664" y="186" width="220" height="42" rx="10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.4" />
        <text x="774" y="211" textAnchor="middle" fill="#e0e7ff" fontSize="10.5" fontWeight="800">{copy.toCant}</text>
      </svg>
    </div>
  );
}
