import React, { useRef } from 'react';
import { resolveLocalizedField } from '../../data/ecosystem/index.js';

/**
 * Médaillon SVG façon gravure sur bois représentant O Girador (moyeu central)
 * ou l'un des 6 outils autour de la Roda.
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
  const displayName = isHub ? 'O Girador' : node.name;
  const roleLabel = resolveLocalizedField(node.roleTag, language);
  const clipId = `roda-clip-${node.slug}`;
  const bannerWidth = isHub ? 124 : kind === 'satellite' ? 104 : 118;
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
      aria-label={isHub ? `O Girador — ${roleLabel}` : `O Girador ${node.name} — ${roleLabel}`}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => onHoverNode(node.slug)}
      onMouseLeave={onLeaveNode}
      onFocus={() => onHoverNode(node.slug)}
      onBlur={onLeaveNode}
      style={{
        cursor: 'pointer',
        opacity: isDimmed ? 0.5 : 1,
        transition: 'opacity 180ms ease',
        outline: 'none',
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx={x} cy={y} r={r - 7} />
        </clipPath>
      </defs>

      {isSelected && (
        <circle
          cx={x}
          cy={y}
          r={r + 8}
          fill="none"
          stroke="#4a2e1b"
          strokeWidth={2.4}
          opacity={0.9}
        />
      )}

      {!isSelected && isHighlighted && (
        <circle
          cx={x}
          cy={y}
          r={r + 6}
          fill="none"
          stroke="#8b4513"
          strokeWidth={1.6}
          opacity={0.55}
        />
      )}

      <circle
        cx={x}
        cy={y}
        r={r + 2}
        fill={isHub ? '#fdf6e7' : node.palette.bg}
        stroke={isSelected ? '#2c1d11' : node.palette.border}
        strokeWidth={isHub ? 3.2 : isSelected ? 3 : 2.2}
      />

      <circle
        cx={x}
        cy={y}
        r={r - 4}
        fill={isHub ? '#f4e8cf' : node.palette.bg}
        stroke={node.palette.border}
        strokeWidth={1}
        opacity={0.65}
      />

      <image
        href={node.logoPath}
        x={x - (r - 8)}
        y={y - (r - 8)}
        width={(r - 8) * 2}
        height={(r - 8) * 2}
        preserveAspectRatio="xMidYMid meet"
        clipPath={`url(#${clipId})`}
      />

      <g>
        <rect
          x={x - bannerWidth / 2}
          y={bannerY - 12}
          width={bannerWidth}
          height={24}
          rx={12}
          fill={isSelected ? '#4a2e1b' : '#fdf6e7'}
          stroke={isSelected ? '#2c1d11' : '#8b4513'}
          strokeWidth={1.6}
        />
        <text
          x={x}
          y={bannerY + 4}
          textAnchor="middle"
          fontSize={isHub ? 12 : 11.2}
          fontWeight="800"
          fontFamily="'Cinzel', serif"
          fill={isSelected ? '#fdf6e7' : '#2c1d11'}
          style={{ pointerEvents: 'none', userSelect: 'none' }}
        >
          {displayName}
        </text>
      </g>
    </g>
  );
}
