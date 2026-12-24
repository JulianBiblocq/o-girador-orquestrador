import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const ORGANIZADOR_SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Schéma vectoriel Cordel d’O Girador Organizador : 4 piliers associatifs reliés aux 6 ponts de la suite O Girador',
    hubTitle: 'ORGANIZADOR',
    hubSub: 'SSOT Association · 12 pôles',
    p1Title: 'Vie de troupe & Agenda',
    p1Sub: 'Convocations · Sondages · Covoit.',
    p2Title: 'Direction & Répertoire Bula',
    p2Sub: 'Varal · Partitions · Quiz Mestre',
    p3Title: 'Lutherie, Logistique & Costumes',
    p3Sub: 'Fûts en pouces · Chaulage · Prêts',
    p4Title: 'Gouvernance & Trésorerie',
    p4Sub: 'CA/AG · Cotisations · Contrats',
    bLabel: '6 ponts temps réel :',
  },
  pt: {
    ariaLabel:
      'Diagrama vetorial Cordel do O Girador Organizador: 4 pilares associativos conectados às 6 pontes da suíte O Girador',
    hubTitle: 'ORGANIZADOR',
    hubSub: 'SSOT Associação · 12 polos',
    p1Title: 'Vida do grupo & Agenda',
    p1Sub: 'Chamadas · Enquetes · Caronas',
    p2Title: 'Direção & Repertório Bula',
    p2Sub: 'Varal · Partituras · Desafios',
    p3Title: 'Luthieria, Logística & Figurino',
    p3Sub: 'Polegadas · Cal · Empréstimos',
    p4Title: 'Governança & Tesouraria',
    p4Sub: 'Conselho/AG · Cotas · Contratos',
    bLabel: '6 pontes em tempo real:',
  },
});

const ECOSYSTEM_BRIDGES_ROW = Object.freeze([
  { name: 'Mostrador', color: '#ea580c', bg: '#fff1e6', role: { fr: 'Vitrine & Devis', pt: 'Vitrine & Shows' } },
  { name: 'Afinador', color: '#b45309', bg: '#fef3c7', role: { fr: 'Parc en pouces', pt: 'Acervo polegadas' } },
  { name: 'Sequenciador', color: '#d97706', bg: '#27272a', dark: true, role: { fr: 'Paliers tempo', pt: 'Andamento' } },
  { name: 'Cantador', color: '#4338ca', bg: '#eef2ff', role: { fr: 'Toadas & Voix', pt: 'Toadas & Voz' } },
  { name: 'Dançador', color: '#991b1b', bg: '#fef2f2', role: { fr: 'Chorégraphies', pt: 'Coreografias' } },
  { name: 'Orquestrador', color: '#6e370f', bg: '#f4e8cf', role: { fr: 'SSO & Réseau', pt: 'SSO & Rede' } },
]);

/**
 * Gravure SVG vectorielle Cordel dédiée à O Girador Organizador (FR | PT-BR).
 * Illustre les 4 piliers associatifs et les 6 ponts écosystème actifs.
 */
export default function OrganizadorSvgShowcase({ language = 'fr' }) {
  const locale = normalizeEcosystemLocale(language);
  const copy = ORGANIZADOR_SVG_COPY[locale] || ORGANIZADOR_SVG_COPY.fr;

  return (
    <div className="rounded-2xl bg-[#fdf6e7] border-2 border-[#8b4513]/50 p-4 sm:p-5 overflow-hidden shadow-inner">
      <svg viewBox="0 0 920 278" className="w-full h-auto block" role="img" aria-label={copy.ariaLabel}>
        {/* Cœur SSOT Organizador */}
        <rect x="330" y="16" width="260" height="58" rx="14" fill="#4a2e1b" stroke="#c5631c" strokeWidth="2.5" />
        <text x="460" y="42" textAnchor="middle" fill="#fef3c7" fontSize="15" fontWeight="900">{copy.hubTitle}</text>
        <text x="460" y="60" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontWeight="700">{copy.hubSub}</text>

        {/* Connecteurs verticaux vers les 4 piliers */}
        <path d="M 390 74 L 390 92 L 116 92 L 116 104" fill="none" stroke="#8b4513" strokeWidth="2" />
        <path d="M 435 74 L 435 92 L 345 92 L 345 104" fill="none" stroke="#8b4513" strokeWidth="2" />
        <path d="M 485 74 L 485 92 L 575 92 L 575 104" fill="none" stroke="#8b4513" strokeWidth="2" />
        <path d="M 530 74 L 530 92 L 804 92 L 804 104" fill="none" stroke="#8b4513" strokeWidth="2" />

        {/* Les 4 grands piliers associatifs */}
        {[
          { x: 14, title: copy.p1Title, sub: copy.p1Sub, border: '#0f766e', num: '01' },
          { x: 243, title: copy.p2Title, sub: copy.p2Sub, border: '#b45309', num: '02' },
          { x: 472, title: copy.p3Title, sub: copy.p3Sub, border: '#8b4513', num: '03' },
          { x: 701, title: copy.p4Title, sub: copy.p4Sub, border: '#6e370f', num: '04' },
        ].map((pil) => (
          <g key={pil.num} transform={`translate(${pil.x}, 104)`}>
            <rect width="205" height="68" rx="12" fill="#fffcf5" stroke={pil.border} strokeWidth="2" />
            <rect x="10" y="10" width="26" height="18" rx="5" fill={pil.border} />
            <text x="23" y="23" textAnchor="middle" fill="#fffcf5" fontSize="9.5" fontWeight="900">{pil.num}</text>
            <text x="44" y="23" fill="#2c1d11" fontSize="10.4" fontWeight="900">{pil.title}</text>
            <text x="10" y="48" fill="#5c3a21" fontSize="9.5" fontWeight="700">{pil.sub}</text>
          </g>
        ))}

        {/* Ligne de bus des 6 ponts */}
        <line x1="88" y1="188" x2="832" y2="188" stroke="#c5631c" strokeWidth="2" strokeDasharray="5 4" />
        <text x="14" y="206" fill="#8b4513" fontSize="9.5" fontWeight="900">{copy.bLabel}</text>

        {ECOSYSTEM_BRIDGES_ROW.map((bridge, idx) => {
          const x = 14 + idx * 150;
          return (
            <g key={bridge.name} transform={`translate(${x}, 214)`}>
              <line x1="71" y1="-26" x2="71" y2="0" stroke={bridge.color} strokeWidth="1.8" />
              <rect width="142" height="50" rx="10" fill={bridge.bg} stroke={bridge.color} strokeWidth="1.8" />
              <text x="71" y="21" textAnchor="middle" fill={bridge.dark ? '#fef3c7' : '#2c1d11'} fontSize="11" fontWeight="900">
                {bridge.name}
              </text>
              <text x="71" y="38" textAnchor="middle" fill={bridge.dark ? '#fcd34d' : '#5c3a21'} fontSize="9.2" fontWeight="700">
                {bridge.role[locale]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
