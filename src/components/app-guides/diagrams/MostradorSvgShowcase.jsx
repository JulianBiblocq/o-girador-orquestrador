import React from 'react';
import { normalizeEcosystemLocale } from '../../../data/ecosystem/index.js';

const MOSTRADOR_SVG_COPY = Object.freeze({
  fr: {
    ariaLabel:
      'Schéma vectoriel Cordel d’O Girador Mostrador : vitrine SSR multi-groupe depuis Organizador vers Agenda Live, Dossier Pro et pipeline concerts',
    p1Title: '1. Organizador (SSOT)',
    p1Sub: 'Dates publiques · Médias · Thème',
    p1ItemA: 'Événements internes filtrés',
    p1ItemB: 'Zéro double saisie',
    p2Title: '2. Portail SSR Multi-Groupe',
    p2Sub: '/nom-du-groupe · SEO & OG',
    p2ItemA: 'Agenda Live & Galerie',
    p2ItemB: 'Dossier Pro & Fiche technique',
    p3Title: '3. Retour Automatique',
    p3Sub: 'Programmateurs & Bénévoles',
    p3ItemA: 'Devis → gigs_pipeline',
    p3ItemB: 'Appel Bénévoles & Infos',
  },
  pt: {
    ariaLabel:
      'Diagrama vetorial Cordel do O Girador Mostrador: vitrine SSR multigrupo a partir do Organizador para Agenda ao Vivo, Portfólio Pro e funil de shows',
    p1Title: '1. Organizador (SSOT)',
    p1Sub: 'Datas públicas · Mídias · Tema',
    p1ItemA: 'Eventos internos protegidos',
    p1ItemB: 'Zero redigitação',
    p2Title: '2. Portal SSR Multigrupo',
    p2Sub: '/nome-do-grupo · SEO & OG',
    p2ItemA: 'Agenda ao Vivo & Galeria',
    p2ItemB: 'Portfólio Pro & Mapa técnico',
    p3Title: '3. Retorno Automático',
    p3Sub: 'Contratantes & Voluntários',
    p3ItemA: 'Orçamento → gigs_pipeline',
    p3ItemB: 'Voluntários & Inscrições',
  },
});

/**
 * Gravure SVG vectorielle Cordel dédiée à O Girador Mostrador (FR | PT-BR).
 * Illustre le flux Organizador -> Vitrine publique SSR -> Pipeline concerts & Bénévoles.
 */
export default function MostradorSvgShowcase({ language = 'fr' }) {
  const locale = normalizeEcosystemLocale(language);
  const copy = MOSTRADOR_SVG_COPY[locale] || MOSTRADOR_SVG_COPY.fr;

  return (
    <div className="rounded-2xl bg-[#431407] border-2 border-[#fb923c]/75 p-4 sm:p-5 overflow-hidden shadow-inner">
      <svg viewBox="0 0 920 245" className="w-full h-auto block" role="img" aria-label={copy.ariaLabel}>
        <defs>
          <marker id="mostArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fdba74" />
          </marker>
        </defs>

        {/* Panneau 1 : Source unique Organizador */}
        <rect x="14" y="20" width="268" height="205" rx="16" fill="#7c2d12" stroke="#fb923c" strokeWidth="1.6" />
        <text x="148" y="48" textAnchor="middle" fill="#fff7ed" fontSize="13.5" fontWeight="900">{copy.p1Title}</text>
        <text x="148" y="66" textAnchor="middle" fill="#fed7aa" fontSize="10.2" fontWeight="700">{copy.p1Sub}</text>
        <rect x="34" y="88" width="228" height="46" rx="10" fill="#431407" stroke="#fdba74" strokeWidth="1.2" />
        <text x="148" y="116" textAnchor="middle" fill="#ffedd5" fontSize="11" fontWeight="800">{copy.p1ItemA}</text>
        <rect x="34" y="148" width="228" height="46" rx="10" fill="#431407" stroke="#fdba74" strokeWidth="1.2" />
        <text x="148" y="176" textAnchor="middle" fill="#ffedd5" fontSize="11" fontWeight="800">{copy.p1ItemB}</text>

        <line x1="286" y1="122" x2="318" y2="122" stroke="#fdba74" strokeWidth="2.4" markerEnd="url(#mostArrow)" />

        {/* Panneau 2 : Portail public SSR Mostrador */}
        <rect x="326" y="20" width="268" height="205" rx="16" fill="#9a3412" stroke="#fed7aa" strokeWidth="2" />
        <text x="460" y="48" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="900">{copy.p2Title}</text>
        <text x="460" y="66" textAnchor="middle" fill="#ffedd5" fontSize="10.2" fontWeight="700">{copy.p2Sub}</text>
        <rect x="346" y="88" width="228" height="46" rx="10" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.4" />
        <text x="460" y="116" textAnchor="middle" fill="#7c2d12" fontSize="11" fontWeight="900">{copy.p2ItemA}</text>
        <rect x="346" y="148" width="228" height="46" rx="10" fill="#fff7ed" stroke="#ea580c" strokeWidth="1.4" />
        <text x="460" y="176" textAnchor="middle" fill="#7c2d12" fontSize="11" fontWeight="900">{copy.p2ItemB}</text>

        <line x1="598" y1="122" x2="630" y2="122" stroke="#fdba74" strokeWidth="2.4" markerEnd="url(#mostArrow)" />

        {/* Panneau 3 : Retour Booking / Bénévoles */}
        <rect x="638" y="20" width="268" height="205" rx="16" fill="#7c2d12" stroke="#fb923c" strokeWidth="1.6" />
        <text x="772" y="48" textAnchor="middle" fill="#fff7ed" fontSize="13.5" fontWeight="900">{copy.p3Title}</text>
        <text x="772" y="66" textAnchor="middle" fill="#fed7aa" fontSize="10.2" fontWeight="700">{copy.p3Sub}</text>
        <rect x="658" y="88" width="228" height="46" rx="10" fill="#1c1917" stroke="#34d399" strokeWidth="1.4" />
        <text x="772" y="116" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="800">{copy.p3ItemA}</text>
        <rect x="658" y="148" width="228" height="46" rx="10" fill="#1c1917" stroke="#fcd34d" strokeWidth="1.4" />
        <text x="772" y="176" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="800">{copy.p3ItemB}</text>
      </svg>
    </div>
  );
}
