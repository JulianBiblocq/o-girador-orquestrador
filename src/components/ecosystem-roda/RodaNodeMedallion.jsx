import React, { useRef } from 'react';
import { resolveLocalizedField } from '../../data/ecosystem/index.js';

/**
 * Médaillon SVG Cordel représentant une des 7 applications O Girador sur la Roda.
 * Gère le survol souris, l'appui tactile 2-temps et l'activation clavier (Entrée/Espace).
 */
export default function RodaNodeMedallion({
  node,
  position,
  language,
  isHighlighted,
  isSelected,
  isDimmed,
  onHoverNode,
  onLeaveNode,
  onActivateNode,
}) {
  const lastPointerTypeRef = useRef('mouse');
  const { x, y, r, kind } = position;
  const isHub = kind === 'hub';
  const roleLabel = resolveLocalizedField(node.roleTag, language);
  const clipId = `roda-clip-${node.slug}`;
  const bannerWidth = isHub ? 132 : kind === 'satellite' ? 104 : 118;
  const bannerY = y + r + 14;

  const handlePointerDown = (event) => {
    lastPointerTypeRef.current = event.pointerType || 'mouse';
  };

  const handleClick = (event) => {
    event.stopPropagation();
    onActivateNode(node.slug, lastPointerTypeRef.current);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      onActivateNode(node.slug, 'keyboard');
    }
  };

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`O Girador ${node.name} — ${roleLabel}`}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => onHoverNode(node.slug)}
      onMouseLeave={onLeaveNode}
      onFocus={() => onHoverNode(node.slug)}
      onBlur={onLeaveNode}
      style={{
        cursor: 'pointer',
        opacity: isDimmed ? 0.3 : 1,
        transition: 'opacity 180ms ease, transform 180ms ease',
        outline: 'none',
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx={x} cy={y} r={r - 7} />
        </clipPath>
      </defs>

      {(isHighlighted || isSelected) && (
        <circle
          cx={x}
          cy={y}
          r={r + 8}
          fill="none"
          stroke={isHub ? '#d97706' : node.palette.accent}
          strokeWidth={isSelected ? 4 : 3}
          strokeDasharray={isSelected ? undefined : '5 4'}
          opacity={0.9}
        />
      )}

      {/* Halo bois gravé extérieur */}
      <circle
        cx={x}
        cy={y}
        r={r + 2}
        fill={node.palette.bg}
        stroke={isSelected || isHighlighted ? node.palette.accent : node.palette.border}
        strokeWidth={isHub ? 4 : 3}
      />

      {/* Liseré intérieur xilogravura */}
      <circle
        cx={x}
        cy={y}
        r={r - 4}
        fill={node.palette.bg}
        stroke={node.palette.border}
        strokeWidth={1.2}
        strokeDasharray="3 2"
        opacity={0.75}
      />

      {/* Logo circulaire net de l'application */}
      <image
        href={node.logoPath}
        x={x - (r - 8)}
        y={y - (r - 8)}
        width={(r - 8) * 2}
        height={(r - 8) * 2}
        preserveAspectRatio="xMidYMid meet"
        clipPath={`url(#${clipId})`}
      />

      {/* Cartouche de nom Cordel sous le médaillon */}
      <g>
        <rect
          x={x - bannerWidth / 2}
          y={bannerY - 12}
          width={bannerWidth}
          height={24}
          rx={12}
          fill={isSelected || isHighlighted ? node.palette.border : '#fdf6e7'}
          stroke={node.palette.border}
          strokeWidth={2}
        />
        <text
          x={x}
          y={bannerY + 4}
          textAnchor="middle"
          fontSize={isHub ? 12.5 : 11.5}
          fontWeight="800"
          fontFamily="'Cinzel', serif"
          fill={isSelected || isHighlighted ? '#fdf6e7' : '#2c1d11'}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {node.name}
        </text>
      </g>
    </g>
  );
}
