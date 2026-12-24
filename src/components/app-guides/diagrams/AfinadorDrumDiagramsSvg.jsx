import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const CANONICAL_STAR = Object.freeze({
  4: [0, 2, 1, 3],
  5: [0, 2, 4, 1, 3],
  6: [0, 3, 1, 4, 2, 5],
  7: [0, 3, 6, 2, 5, 1, 4],
  8: [0, 4, 2, 6, 1, 5, 3, 7],
  9: [0, 4, 8, 3, 7, 2, 6, 1, 5],
  10: [0, 5, 2, 7, 4, 9, 1, 6, 3, 8],
  12: [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11],
  14: [0, 7, 3, 10, 6, 13, 2, 9, 5, 12, 1, 8, 4, 11],
  16: [0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15],
});

function buildStarSequence(lugCount) {
  const n = Math.max(4, Math.min(16, Math.round(lugCount || 8)));
  if (CANONICAL_STAR[n]) return CANONICAL_STAR[n];
  if (n % 2 === 1) {
    const step = Math.floor((n - 1) * 0.5);
    return Array.from({ length: n }, (_, i) => (i * step) % n);
  }
  const half = Math.floor(n * 0.5);
  const halfOrder = buildStarSequence(half);
  const seq = [];
  for (const p of halfOrder) seq.push(p, (p + half) % n);
  return seq;
}

/**
 * Schéma SVG du croisement de corde au ras du cerclage en bois d'une Alfaia.
 */
export function AlfaiaCrossingDiagramSvg({ locale = 'fr' }) {
  const isPt = normalizeEcosystemLocale(locale) === 'pt';
  const aria = isPt
    ? 'Esquema do cruzamento da corda no aro de madeira da Alfaia'
    : 'Schéma du croisement de corde au ras du cerclage en bois d’Alfaia';

  return (
    <svg viewBox="0 0 320 175" className="w-full max-w-md mx-auto h-auto block text-[#4a2e1b]" role="img" aria-label={aria}>
      <rect x="26" y="42" width="268" height="24" rx="5" fill="#f4e8cf" stroke="currentColor" strokeWidth="2" />
      <circle cx="114" cy="54" r="6" fill="#fdf6e7" stroke="currentColor" strokeWidth="2" />
      <circle cx="206" cy="54" r="6" fill="#fdf6e7" stroke="currentColor" strokeWidth="2" />
      <path d="M 114 54 L 114 14 L 160 118 L 206 140" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 160 14 L 160 132" fill="none" stroke="#fdf6e7" strokeWidth="10" strokeLinecap="round" opacity="0.92" />
      <path d="M 160 14 C 160 40 160 68 160 132" fill="none" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
      <path d="M 148 122 L 160 136 L 172 122" fill="none" stroke="#c2410c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="34" y="58" fontSize="9.5" fontWeight="800" fill="currentColor">
        {isPt ? 'Aro de madeira' : 'Cerclage (Aro)'}
      </text>
      <text x="170" y="25" fontSize="9.5" fontWeight="900" fill="#c2410c">
        {isPt ? 'Passa por fora (cruza por cima)' : 'Extérieur du cerclage (passe dessus)'}
      </text>
      <text x="20" y="132" fontSize="9.5" fontWeight="800" fill="currentColor">
        {isPt ? 'Sai do furo (passa por baixo)' : 'Sort du trou (passe dessous)'}
      </text>
      <text x="160" y="162" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f766e">
        {isPt ? 'Sem torcer nem travar' : 'Sans coincer ni vriller'}
      </text>
    </svg>
  );
}

/**
 * Schéma SVG d'équilibrage et de serrage en étoile des tirants (pair ou impair).
 */
export function StarTensionDiagramSvg({ locale = 'fr', lugCount = 8 }) {
  const isPt = normalizeEcosystemLocale(locale) === 'pt';
  const safeCount = Math.max(4, Math.min(16, Math.round(lugCount || 8)));
  const isOdd = safeCount % 2 === 1;
  const cx = 110;
  const cy = 88;
  const radius = 56;
  const seq = buildStarSequence(safeCount);
  const pts = Array.from({ length: safeCount }, (_, i) => {
    const rad = Math.PI * 0.5 + (2 * Math.PI * i) / safeCount;
    return {
      x: Number((cx + radius * Math.cos(rad)).toFixed(1)),
      y: Number((cy + radius * Math.sin(rad)).toFixed(1)),
    };
  });

  const seqLabel = seq.map((idx) => idx + 1).join(' → ');
  const aria = isPt
    ? `Esquema de aperto em estrela (${safeCount} tirantes): ${seqLabel}`
    : `Schéma de serrage en étoile (${safeCount} tirants) : ${seqLabel}`;
  const title = isOdd
    ? `${isPt ? 'Estrela ímpar' : 'Étoile impaire'} (${safeCount}) : ${seqLabel}`
    : isPt
      ? `Ordem em estrela (${safeCount} tirantes)`
      : `Ordre en étoile (${safeCount} tirants)`;

  const polyPoints = seq.map((idx) => `${pts[idx].x},${pts[idx].y}`).join(' ');
  const closeStart = pts[seq[seq.length - 1]];
  const closeEnd = pts[seq[0]];

  return (
    <svg viewBox="0 0 220 190" className="w-full max-w-[260px] mx-auto h-auto block text-[#4a2e1b]" role="img" aria-label={aria}>
      <circle cx={cx} cy={cy} r={radius} fill="#f4e8cf" stroke="currentColor" strokeWidth="2.2" />
      {isOdd ? (
        <>
          <polyline points={polyPoints} fill="none" stroke="#0f766e" strokeWidth="2.1" strokeLinejoin="round" />
          <line x1={closeStart.x} y1={closeStart.y} x2={closeEnd.x} y2={closeEnd.y} stroke="#c2410c" strokeWidth="1.6" strokeDasharray="4 3" />
        </>
      ) : (
        Array.from({ length: Math.floor(safeCount / 2) }, (_, pairIdx) => {
          const a = pts[seq[pairIdx * 2]];
          const b = pts[seq[pairIdx * 2 + 1]];
          const isEvenPair = pairIdx % 2 === 0;
          return (
            <line
              key={pairIdx}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={isEvenPair ? '#0f766e' : '#c2410c'}
              strokeWidth={isEvenPair ? '2' : '1.8'}
              strokeDasharray={isEvenPair ? undefined : '4 3'}
            />
          );
        })
      )}
      {pts.map((pt, idx) => (
        <g key={idx}>
          <circle
            cx={pt.x}
            cy={pt.y}
            r={safeCount > 10 ? '8.5' : '10'}
            fill={idx === 0 ? '#0f766e' : '#fdf6e7'}
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x={pt.x}
            y={pt.y + 3.2}
            textAnchor="middle"
            fontSize={safeCount > 10 ? '8' : '9'}
            fontWeight="900"
            fill={idx === 0 ? '#fdf6e7' : 'currentColor'}
          >
            {idx + 1}
          </text>
        </g>
      ))}
      <text x={cx} y="176" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="currentColor">
        {title}
      </text>
    </svg>
  );
}
