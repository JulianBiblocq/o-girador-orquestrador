import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const ORQUESTRADOR_SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Schéma vectoriel Cordel d’O Girador Orquestrador : tour de contrôle SSO 1-clic vers les 6 satellites, pré-écoute légère du Catalogue Cloud, Terreiro et barème des Points d’Axé',
    hubTitle: 'ORQUESTRADOR',
    hubSub: 'Tour de contrôle · SSO 1-clic · SSOT',
    panel1Title: 'Catalogue Cloud',
    panel1Sub: 'Pré-écoute légère & filtres',
    panel2Title: 'Terreiro Partagé',
    panel2Sub: 'Lutherie & fiches culturelles',
    panel3Title: 'Points d’Axé',
    panel3Sub: 'Varal +10 · Luth./Séq. +25 · Combo +40 · Bundle +60',
    satLabel: 'Saut SSO 1-clic vers les 6 applications satellites :',
  },
  pt: {
    ariaLabel:
      'Diagrama vetorial Cordel do O Girador Orquestrador: torre de controle SSO 1-clique para os 6 satélites, pré-escuta leve do Catálogo em Nuvem, Terreiro e tabela de Pontos de Axé',
    hubTitle: 'ORQUESTRADOR',
    hubSub: 'Torre de controle · SSO 1-clique · SSOT',
    panel1Title: 'Catálogo em Nuvem',
    panel1Sub: 'Pré-escuta leve e filtros',
    panel2Title: 'Terreiro Compartilhado',
    panel2Sub: 'Luthieria e fichas culturais',
    panel3Title: 'Pontos de Axé',
    panel3Sub: 'Varal +10 · Luth./Seq. +25 · Combo +40 · Bundle +60',
    satLabel: 'Salto SSO 1-clique para as 6 aplicações satélites:',
  },
});

const SATELLITES = Object.freeze([
  { name: 'Organizador', port: '5175', color: '#8b4513', bg: '#f7edd5', dark: false },
  { name: 'Mostrador', port: '5175', color: '#ea580c', bg: '#fff1e6', dark: false },
  { name: 'Afinador', port: '5178', color: '#b45309', bg: '#fef3c7', dark: false },
  { name: 'Cantador', port: '5177', color: '#4338ca', bg: '#eef2ff', dark: false },
  { name: 'Sequenciador', port: '5174', color: '#d97706', bg: '#18181b', dark: true },
  { name: 'Dançador', port: '5176', color: '#991b1b', bg: '#fef2f2', dark: false },
]);

/**
 * Gravure SVG vectorielle Cordel dédiée à O Girador Orquestrador (FR | PT-BR).
 * Illustre le hub SSO 1-clic, le Catalogue Cloud, le Terreiro et le barème des Points d'Axé.
 */
export default function OrquestradorSvgShowcase({ language = 'fr' }) {
  const locale = normalizeEcosystemLocale(language);
  const copy = ORQUESTRADOR_SVG_COPY[locale] || ORQUESTRADOR_SVG_COPY.fr;

  return (
    <div className="rounded-2xl bg-[#fdf6e7] border-2 border-[#c5631c]/45 p-4 sm:p-5 overflow-hidden shadow-inner">
      <svg viewBox="0 0 920 278" className="w-full h-auto block" role="img" aria-label={copy.ariaLabel}>
        {/* Cœur Orquestrador */}
        <rect x="310" y="16" width="300" height="58" rx="14" fill="#4a2e1b" stroke="#d97706" strokeWidth="2.5" />
        <text x="460" y="42" textAnchor="middle" fill="#fef3c7" fontSize="15.5" fontWeight="900">{copy.hubTitle}</text>
        <text x="460" y="60" textAnchor="middle" fill="#fcd34d" fontSize="10.2" fontWeight="700">{copy.hubSub}</text>

        {/* Connecteurs vers les 3 piliers communautaires */}
        <path d="M 380 74 L 380 92 L 154 92 L 154 104" fill="none" stroke="#8b4513" strokeWidth="2" />
        <path d="M 460 74 L 460 104" fill="none" stroke="#8b4513" strokeWidth="2" />
        <path d="M 540 74 L 540 92 L 766 92 L 766 104" fill="none" stroke="#8b4513" strokeWidth="2" />

        {[
          { x: 14, w: 280, title: copy.panel1Title, sub: copy.panel1Sub, color: '#d97706', tag: '01' },
          { x: 320, w: 280, title: copy.panel2Title, sub: copy.panel2Sub, color: '#0f766e', tag: '02' },
          { x: 626, w: 280, title: copy.panel3Title, sub: copy.panel3Sub, color: '#9a3412', tag: '03' },
        ].map((panel) => (
          <g key={panel.tag} transform={`translate(${panel.x}, 104)`}>
            <rect width={panel.w} height="68" rx="12" fill="#fffcf5" stroke={panel.color} strokeWidth="2" />
            <rect x="12" y="10" width="26" height="18" rx="5" fill={panel.color} />
            <text x="25" y="23" textAnchor="middle" fill="#fffcf5" fontSize="9.5" fontWeight="900">{panel.tag}</text>
            <text x="48" y="23" fill="#2c1d11" fontSize="11.2" fontWeight="900">{panel.title}</text>
            <text x="12" y="49" fill="#5c3a21" fontSize="9.3" fontWeight="700">{panel.sub}</text>
          </g>
        ))}

        {/* Bus SSO vers les 6 satellites */}
        <line x1="88" y1="188" x2="832" y2="188" stroke="#c5631c" strokeWidth="2" strokeDasharray="5 4" />
        <text x="14" y="206" fill="#8b4513" fontSize="9.5" fontWeight="900">{copy.satLabel}</text>

        {SATELLITES.map((sat, idx) => {
          const x = 14 + idx * 150;
          return (
            <g key={sat.name} transform={`translate(${x}, 214)`}>
              <line x1="71" y1="-26" x2="71" y2="0" stroke={sat.color} strokeWidth="1.8" />
              <rect width="142" height="50" rx="10" fill={sat.bg} stroke={sat.color} strokeWidth="1.8" />
              <text x="71" y="21" textAnchor="middle" fill={sat.dark ? '#fef3c7' : '#2c1d11'} fontSize="11" fontWeight="900">
                {sat.name}
              </text>
              <text x="71" y="38" textAnchor="middle" fill={sat.dark ? '#fcd34d' : '#5c3a21'} fontSize="9.2" fontWeight="700">
                {`SSO · :${sat.port}`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
