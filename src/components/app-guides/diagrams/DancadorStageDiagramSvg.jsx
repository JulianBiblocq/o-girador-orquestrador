import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const DANCADOR_SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Schéma vectoriel scénique de Dançador : grille métrique 1 m², zone Batuque, formations de cortège, repères Pied Gauche / Pied Droit Face, Dos, Miroir et frise calée sur les mesures Sequenciador',
    title: 'Dançador — Repère Scénique 1 m², Orientation & Frise Sequenciador',
    subtitle: 'Formations de cortège, contraintes d’envergure, pastilles PG/PD (Face / Dos / Miroir) & boucles /sections',
    batuqueZone: 'ZONE BATUQUE',
    stageLabel: 'Grille métrique 1 m² (ex. 8 m × 6 m)',
    viewBadge: 'Vue : Face · Dos · Miroir',
    leftFoot: 'Pied Gauche (PG)',
    rightFoot: 'Pied Droit (PD)',
    mirrorNote: 'Face → miroir actif par défaut · Dos → direct sans inversion',
    timelineLabel: 'Timeline calée sur audio_masters (Sequenciador) :',
    secA: 'M1–M4 · Entrée (Boucle /sections)',
    secB: 'M5–M8 · Virada + Signal',
    secC: 'M9–M12 · Sortie cortège',
  },
  pt: {
    ariaLabel:
      'Diagrama vetorial cênico do Dançador: grade métrica 1 m², área do Batuque, formações de cortejo, marcações Pé Esquerdo / Pé Direito Frente, Costas, Espelho e linha do tempo alinhada ao Sequenciador',
    title: 'Dançador — Palco Métrico 1 m², Orientação & Linha Sequenciador',
    subtitle: 'Formações de cortejo, espaçamento físico, selos PE/PD (Frente / Costas / Espelho) e loops /sections',
    batuqueZone: 'ÁREA BATUQUE',
    stageLabel: 'Grade métrica 1 m² (ex.: 8 m × 6 m)',
    viewBadge: 'Visão: Frente · Costas · Espelho',
    leftFoot: 'Pé Esquerdo (PE)',
    rightFoot: 'Pé Direito (PD)',
    mirrorNote: 'Frente → espelho ativo por padrão · Costas → direto sem inversão',
    timelineLabel: 'Timeline alinhada a audio_masters (Sequenciador):',
    secA: 'C1–C4 · Entrada (Loop /sections)',
    secB: 'C5–C8 · Virada + Sinal',
    secC: 'C9–C12 · Saída cortejo',
  },
});

const DANCERS = Object.freeze([
  { cx: 146, cy: 108, label: 'D1' },
  { cx: 236, cy: 108, label: 'D2' },
  { cx: 326, cy: 108, label: 'D3' },
  { cx: 416, cy: 108, label: 'D4' },
  { cx: 191, cy: 158, label: 'D5' },
  { cx: 281, cy: 158, label: 'D6' },
  { cx: 371, cy: 158, label: 'D7' },
]);

/**
 * Gravure SVG vectorielle bilingue FR | PT-BR du plateau scénique de Dançador :
 * grille métrique 1 m², formations, pastilles Pied Gauche / Pied Droit (Face/Dos/Miroir)
 * et synchronisation des mesures / boucles `/sections` depuis Sequenciador.
 */
export default function DancadorStageDiagramSvg({ locale, language }) {
  const lang = normalizeEcosystemLocale(locale || language || 'fr');
  const copy = DANCADOR_SVG_COPY[lang] || DANCADOR_SVG_COPY.fr;

  return (
    <div className="rounded-2xl bg-[#fdf6e7] border-2 border-[#991b1b]/35 p-4 sm:p-5 overflow-hidden shadow-inner">
      <svg
        viewBox="0 0 900 286"
        className="w-full h-auto block rounded-xl bg-[#fffcf5] border border-[#991b1b]/20"
        role="img"
        aria-label={copy.ariaLabel}
      >
        {/* Titre */}
        <text x="24" y="30" fill="#7f1d1d" fontSize="14.5" fontWeight="900">{copy.title}</text>
        <text x="24" y="48" fill="#991b1b" fontSize="10.2" fontWeight="700">{copy.subtitle}</text>

        {/* Grille métrique 1 m² (8x4 carreaux) */}
        <g transform="translate(24, 62)">
          <rect width="510" height="148" rx="10" fill="#fef2f2" stroke="#991b1b" strokeWidth="2" />
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={`v-${i}`} x1={i * 63.75} y1="0" x2={i * 63.75} y2="148" stroke="#fecaca" strokeWidth="1" />
          ))}
          {[1, 2, 3].map((j) => (
            <line key={`h-${j}`} x1="0" y1={j * 37} x2="510" y2={j * 37} stroke="#fecaca" strokeWidth="1" />
          ))}
          {/* Zone Batuque à l'arrière */}
          <rect x="132" y="10" width="246" height="24" rx="6" fill="#4a2e1b" />
          <text x="255" y="26" textAnchor="middle" fill="#fef3c7" fontSize="9.5" fontWeight="900">
            {copy.batuqueZone}
          </text>
          <text x="12" y="138" fill="#7f1d1d" fontSize="9" fontWeight="800">{copy.stageLabel}</text>
        </g>

        {/* Trajectoires + danseurs du cortège */}
        <path d="M 146 108 L 191 158 L 281 158 L 371 158 L 416 108" fill="none" stroke="#b91c1c" strokeWidth="1.5" strokeDasharray="4 4" />
        {DANCERS.map((d) => (
          <g key={d.label}>
            <circle cx={d.cx} cy={d.cy} r="14" fill="#991b1b" stroke="#fffcf5" strokeWidth="2" />
            <text x={d.cx} y={d.cy + 4} textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="900">
              {d.label}
            </text>
          </g>
        ))}

        {/* Panneau Orientation Face / Dos / Miroir + Pied Gauche / Pied Droit */}
        <g transform="translate(556, 62)">
          <rect width="320" height="148" rx="10" fill="#1c1917" stroke="#991b1b" strokeWidth="2" />
          <rect x="16" y="12" width="288" height="26" rx="7" fill="#7f1d1d" />
          <text x="160" y="29" textAnchor="middle" fill="#ffe4e6" fontSize="10.2" fontWeight="900">
            {copy.viewBadge}
          </text>
          {/* Silhouette géométrique simple face / repères */}
          <circle cx="160" cy="64" r="10" fill="#fda4af" />
          <line x1="160" y1="74" x2="160" y2="104" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" />
          <line x1="142" y1="84" x2="178" y2="84" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" />
          <line x1="160" y1="104" x2="146" y2="122" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" />
          <line x1="160" y1="104" x2="174" y2="122" stroke="#fda4af" strokeWidth="3" strokeLinecap="round" />
          {/* Pastilles Pied Gauche / Pied Droit */}
          <rect x="18" y="96" width="114" height="24" rx="12" fill="#0f172a" stroke="#fecdd3" strokeWidth="1.2" />
          <text x="75" y="112" textAnchor="middle" fill="#fff1f2" fontSize="9.2" fontWeight="800">{copy.leftFoot}</text>
          <rect x="188" y="96" width="114" height="24" rx="12" fill="#0f172a" stroke="#fecdd3" strokeWidth="1.2" />
          <text x="245" y="112" textAnchor="middle" fill="#fff1f2" fontSize="9.2" fontWeight="800">{copy.rightFoot}</text>
          <text x="160" y="138" textAnchor="middle" fill="#fecdd3" fontSize="8.8" fontWeight="700">{copy.mirrorNote}</text>
        </g>

        {/* Frise synchronisée mesures & boucles /sections */}
        <rect x="24" y="222" width="852" height="50" rx="10" fill="#f4e8cf" stroke="#8b4513" strokeOpacity="0.35" />
        <text x="38" y="239" fill="#4a2e1b" fontSize="9.5" fontWeight="900">{copy.timelineLabel}</text>
        <rect x="38" y="246" width="268" height="20" rx="6" fill="#991b1b" />
        <text x="172" y="259" textAnchor="middle" fill="#ffe4e6" fontSize="9.2" fontWeight="800">{copy.secA}</text>
        <rect x="316" y="246" width="268" height="20" rx="6" fill="#d97706" />
        <text x="450" y="259" textAnchor="middle" fill="#18181b" fontSize="9.2" fontWeight="900">{copy.secB}</text>
        <rect x="594" y="246" width="268" height="20" rx="6" fill="#4a2e1b" />
        <text x="728" y="259" textAnchor="middle" fill="#fef3c7" fontSize="9.2" fontWeight="800">{copy.secC}</text>
      </svg>
    </div>
  );
}
