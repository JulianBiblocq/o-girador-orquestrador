import React from 'react';
import { normalizeEcosystemLocale } from '../../data/ecosystem/index.js';

const SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Schéma vectoriel Cordel de Sequenciador : Roda 360° des pupitres, Balanço micro-temporel et Double Bounce Cloud',
    panel1Title: '1. Roda 360° & Pupitres',
    panel1Sub: 'Temps 1 à 12h · Balai M+1',
    panel2Title: '2. Balanço 16 pas',
    panel2Sub: 'Micro-timing & 48 kHz',
    panel3Title: '3. Double Bounce Cloud',
    panel3Sub: 'WAV -14 LUFS & /sections',
    timeOne: 'T1 · 12h',
    ringsLabel: 'Gonguê · Caixa · Alfaias · Agbê',
    gridStraight: 'Grille rigide',
    gridSwing: 'Balanço vivant',
    exportTargets: 'Organizador · Cantador · Dançador',
    bounceWav: 'Master WAV -14 LUFS',
    cloudSections: 'Boucles /sections',
  },
  pt: {
    ariaLabel:
      'Diagrama vetorial Cordel do Sequenciador: Roda 360° dos naipes, Balanço microtemporal e Double Bounce em Nuvem',
    panel1Title: '1. Roda 360° & Naipes',
    panel1Sub: 'Tempo 1 às 12h · Vassoura M+1',
    panel2Title: '2. Balanço 16 passos',
    panel2Sub: 'Micro-timing & 48 kHz',
    panel3Title: '3. Double Bounce Nuvem',
    panel3Sub: 'WAV -14 LUFS & /sections',
    timeOne: 'T1 · 12h',
    ringsLabel: 'Gonguê · Caixa · Alfaias · Agbê',
    gridStraight: 'Grade rígida',
    gridSwing: 'Balanço vivo',
    exportTargets: 'Organizador · Cantador · Dançador',
    bounceWav: 'Master WAV -14 LUFS',
    cloudSections: 'Loops /sections',
  },
});

const RODA_DOTS = [
  { angle: -90, r: 62, color: '#f59e0b' },
  { angle: -22, r: 62, color: '#f59e0b' },
  { angle: 45, r: 62, color: '#f59e0b' },
  { angle: 135, r: 62, color: '#f59e0b' },
  { angle: -90, r: 44, color: '#38bdf8' },
  { angle: 0, r: 44, color: '#38bdf8' },
  { angle: 90, r: 44, color: '#38bdf8' },
  { angle: 180, r: 44, color: '#38bdf8' },
  { angle: -90, r: 27, color: '#fb7185' },
  { angle: 60, r: 27, color: '#fb7185' },
  { angle: 180, r: 27, color: '#fb7185' },
];

const BALANCO_STEPS = [
  { x: 356, swingOffset: 0, h: 36, accent: true },
  { x: 388, swingOffset: 6, h: 20, accent: false },
  { x: 420, swingOffset: 3, h: 26, accent: false },
  { x: 452, swingOffset: -5, h: 22, accent: false },
  { x: 484, swingOffset: 0, h: 34, accent: true },
  { x: 516, swingOffset: 7, h: 20, accent: false },
  { x: 548, swingOffset: 4, h: 28, accent: false },
  { x: 580, swingOffset: -4, h: 18, accent: false },
];

/**
 * Gravure SVG vectorielle Cordel dédiée à Sequenciador (FR | PT-BR).
 * Illustre la Roda concentrique, le Balanço micro-temporel et l'export Cloud /sections.
 */
export default function AppGuideSvgShowcase({ language }) {
  const locale = normalizeEcosystemLocale(language);
  const copy = SVG_COPY[locale] || SVG_COPY.fr;

  return (
    <div className="rounded-2xl bg-[#18181b] border-2 border-[#d97706]/70 p-4 sm:p-5 overflow-hidden shadow-inner">
      <svg
        viewBox="0 0 920 260"
        className="w-full h-auto block"
        role="img"
        aria-label={copy.ariaLabel}
      >
        <defs>
          <marker
            id="seqArrowGold"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
        </defs>

        {/* Panneau 1 : Roda concentrique des pupitres */}
        <rect x="14" y="14" width="276" height="232" rx="16" fill="#23201e" stroke="#d97706" strokeWidth="1.5" strokeOpacity="0.55" />
        <text x="152" y="38" textAnchor="middle" fill="#fef3c7" fontSize="13" fontWeight="800">
          {copy.panel1Title}
        </text>
        <text x="152" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10.5" opacity="0.85">
          {copy.panel1Sub}
        </text>

        <g transform="translate(152, 138)">
          <circle r="62" fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeOpacity="0.45" />
          <circle r="44" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeOpacity="0.45" />
          <circle r="27" fill="none" stroke="#fb7185" strokeWidth="1.6" strokeOpacity="0.5" />
          <circle r="11" fill="#4a2e1b" stroke="#f59e0b" strokeWidth="1.5" />
          {/* Aiguille de lecture à 12h + balai anticipé à 6h */}
          <line x1="0" y1="0" x2="0" y2="-68" stroke="#fef3c7" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="0" y1="0" x2="0" y2="66" stroke="#d97706" strokeWidth="1.8" strokeDasharray="4 4" />
          <text x="0" y="-73" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
            {copy.timeOne}
          </text>
          {RODA_DOTS.map((dot, idx) => {
            const rad = (dot.angle * Math.PI) / 180;
            const cx = Math.cos(rad) * dot.r;
            const cy = Math.sin(rad) * dot.r;
            return <circle key={idx} cx={cx} cy={cy} r="4.5" fill={dot.color} stroke="#18181b" strokeWidth="1.2" />;
          })}
        </g>
        <text x="152" y="232" textAnchor="middle" fill="#e7e5e4" fontSize="10" fontWeight="600">
          {copy.ringsLabel}
        </text>

        {/* Flèche 1 -> 2 */}
        <line x1="294" y1="130" x2="322" y2="130" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#seqArrowGold)" />

        {/* Panneau 2 : Balanço micro-temporel */}
        <rect x="328" y="14" width="276" height="232" rx="16" fill="#23201e" stroke="#d97706" strokeWidth="1.5" strokeOpacity="0.55" />
        <text x="466" y="38" textAnchor="middle" fill="#fef3c7" fontSize="13" fontWeight="800">
          {copy.panel2Title}
        </text>
        <text x="466" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10.5" opacity="0.85">
          {copy.panel2Sub}
        </text>

        <text x="348" y="88" fill="#a8a29e" fontSize="9.5" fontWeight="700">
          {copy.gridStraight}
        </text>
        <line x1="348" y1="104" x2="588" y2="104" stroke="#57534e" strokeWidth="1.5" />
        {BALANCO_STEPS.map((step, idx) => (
          <g key={`straight-${idx}`}>
            <line x1={step.x} y1="95" x2={step.x} y2="112" stroke="#78716c" strokeWidth="1.4" strokeDasharray="2 2" />
            <circle cx={step.x} cy="104" r="3.2" fill="#a8a29e" />
          </g>
        ))}

        <text x="348" y="148" fill="#fbbf24" fontSize="9.5" fontWeight="700">
          {copy.gridSwing}
        </text>
        <line x1="348" y1="192" x2="588" y2="192" stroke="#d97706" strokeWidth="1.8" />
        {BALANCO_STEPS.map((step, idx) => {
          const shiftedX = step.x + step.swingOffset;
          return (
            <g key={`swing-${idx}`}>
              <line x1={step.x} y1="160" x2={step.x} y2="192" stroke="#57534e" strokeWidth="1" strokeDasharray="2 3" />
              <rect
                x={shiftedX - 5}
                y={192 - step.h}
                width="10"
                height={step.h}
                rx="3"
                fill={step.accent ? '#f59e0b' : '#38bdf8'}
              />
              {step.swingOffset !== 0 && (
                <path
                  d={`M ${step.x} 204 L ${shiftedX} 204`}
                  stroke="#fbbf24"
                  strokeWidth="1.6"
                />
              )}
            </g>
          );
        })}
        <text x="466" y="232" textAnchor="middle" fill="#e7e5e4" fontSize="10" fontWeight="600">
          ±ms · 70 % Nominal · Decay
        </text>

        {/* Flèche 2 -> 3 */}
        <line x1="608" y1="130" x2="636" y2="130" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#seqArrowGold)" />

        {/* Panneau 3 : Double Bounce & Boucles /sections */}
        <rect x="642" y="14" width="264" height="232" rx="16" fill="#23201e" stroke="#d97706" strokeWidth="1.5" strokeOpacity="0.55" />
        <text x="774" y="38" textAnchor="middle" fill="#fef3c7" fontSize="13" fontWeight="800">
          {copy.panel3Title}
        </text>
        <text x="774" y="54" textAnchor="middle" fill="#fcd34d" fontSize="10.5" opacity="0.85">
          {copy.panel3Sub}
        </text>

        <rect x="664" y="76" width="220" height="44" rx="10" fill="#292524" stroke="#f59e0b" strokeWidth="1.4" />
        <text x="774" y="96" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="800">
          {copy.bounceWav}
        </text>
        <text x="774" y="111" textAnchor="middle" fill="#fbbf24" fontSize="9.5">
          Audio Mix + Stem _baque
        </text>

        <rect x="664" y="134" width="220" height="44" rx="10" fill="#292524" stroke="#38bdf8" strokeWidth="1.4" />
        <text x="774" y="154" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="800">
          {copy.cloudSections}
        </text>
        <text x="774" y="169" textAnchor="middle" fill="#7dd3fc" fontSize="9.5">
          10 &lt;-&gt; 6 · Speed Trainer · Varal
        </text>

        <rect x="664" y="194" width="220" height="34" rx="10" fill="#4a2e1b" stroke="#d97706" strokeWidth="1.2" />
        <text x="774" y="215" textAnchor="middle" fill="#fdf6e7" fontSize="10.5" fontWeight="800">
          {copy.exportTargets}
        </text>
      </svg>
    </div>
  );
}
