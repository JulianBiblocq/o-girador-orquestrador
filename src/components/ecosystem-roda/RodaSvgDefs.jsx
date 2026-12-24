import React from 'react';
import { resolveLocalizedField } from '../../data/ecosystem/index.js';

/**
 * Définitions SVG (pointes de flèches → / ↔ et rayons hub) et cercles gravés Cordel
 * de la Roda interactive.
 */
export function RodaSvgDefsAndOrnaments({ viewBox, radii }) {
  return (
    <>
      <defs>
        <marker id="roda-arrow-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#8b4513" />
        </marker>
        <marker id="roda-arrow-start" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="#8b4513" />
        </marker>
        <marker id="roda-arrow-end-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#b45309" />
        </marker>
        <marker id="roda-arrow-start-active" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" fill="#b45309" />
        </marker>
        <marker id="roda-arrow-hub-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill="#d97706" />
        </marker>
      </defs>

      <g pointerEvents="none" opacity={0.55}>
        <circle
          cx={viewBox.cx}
          cy={viewBox.cy}
          r={radii.ring + 32}
          fill="#f7edd5"
          fillOpacity={0.35}
          stroke="#8b4513"
          strokeWidth={1.5}
          strokeDasharray="6 6"
          filter="url(#lino-filter)"
        />
        <circle
          cx={viewBox.cx}
          cy={viewBox.cy}
          r={radii.ring - 32}
          fill="none"
          stroke="#8b4513"
          strokeWidth={1}
          strokeDasharray="2 7"
          opacity={0.6}
        />
        <circle
          cx={viewBox.cx}
          cy={viewBox.cy}
          r={radii.hubNode + 26}
          fill="none"
          stroke="#c5631c"
          strokeWidth={1.2}
          strokeDasharray="3 5"
          opacity={0.65}
        />
      </g>
    </>
  );
}

/** Étiquette volante Cordel affichée au survol souris d'un pont dans le viewBox SVG. */
export function RodaBridgeHoverPill({ curve, bridge, viewBox, language }) {
  if (!curve || !bridge) return null;
  const label = resolveLocalizedField(bridge.shortLabel, language);
  const arrow = bridge.direction === 'two-way' ? '↔' : '→';
  const pillText = `${arrow} ${label}`;
  const pillWidth = Math.min(285, Math.max(150, pillText.length * 7.6 + 24));
  const clampedX = Math.max(
    pillWidth / 2 + 12,
    Math.min(viewBox.width - pillWidth / 2 - 12, curve.labelPoint.x)
  );
  const clampedY = Math.max(24, Math.min(viewBox.height - 24, curve.labelPoint.y - 16));

  return (
    <g pointerEvents="none">
      <rect
        x={clampedX - pillWidth / 2}
        y={clampedY - 14}
        width={pillWidth}
        height={28}
        rx={14}
        fill="#2c1d11"
        stroke="#f59e0b"
        strokeWidth={2}
      />
      <text
        x={clampedX}
        y={clampedY + 4.5}
        textAnchor="middle"
        fontSize={12}
        fontWeight="700"
        fill="#fdf6e7"
      >
        {pillText}
      </text>
    </g>
  );
}
