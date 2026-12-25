import React, { useMemo, useRef } from 'react';
import {
  ECOSYSTEM_BRIDGES_BY_ID,
  ECOSYSTEM_NODES,
  resolveLocalizedField,
} from '../../data/ecosystem/index.js';
import { computeRodaGeometry } from './rodaGeometry.js';
import RodaNodeMedallion from './RodaNodeMedallion.jsx';
import { RodaBridgeHoverPill, RodaSvgDefsAndOrnaments } from './RodaSvgDefs.jsx';

/**
 * Diagramme SVG calme à l'encre façon xilogravura sur papier Cordel.
 * Zéro animation lumineuse ni pointillé mouvant : seuls les liens directs
 * de l'outil survolé ou sélectionné se soulignent sobrement.
 */
export default function EcosystemRodaSvg({
  language,
  highlightState,
  hoveredItem,
  selectedItem,
  onHoverItem,
  onClearHover,
  onActivateBridge,
  onActivateNode,
  ariaLabel,
}) {
  const lastPointerTypeRef = useRef('mouse');
  const geometry = useMemo(() => computeRodaGeometry(), []);
  const { viewBox, radii, nodePositions, businessCurves, hubBridge, hubRays } = geometry;
  const { hasFocus, hubRaysHighlighted, activeBridgeIds, activeNodeSlugs } = highlightState;

  const hoveredBridgeCurve =
    hoveredItem?.kind === 'bridge'
      ? businessCurves.find((curve) => curve.id === hoveredItem.id) || null
      : null;
  const hoveredBridgeData = hoveredBridgeCurve
    ? ECOSYSTEM_BRIDGES_BY_ID[hoveredBridgeCurve.id]
    : null;

  const handleBridgeActivate = (event, bridge) => {
    event.stopPropagation();
    onActivateBridge(bridge, lastPointerTypeRef.current);
  };

  const handleBridgeKeyDown = (event, bridge) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      onActivateBridge(bridge, 'keyboard');
    }
  };

  return (
    <svg
      viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
      role="img"
      aria-label={ariaLabel}
      className="w-full h-auto max-h-[560px] select-none overflow-visible"
    >
      <RodaSvgDefsAndOrnaments viewBox={viewBox} radii={radii} />

      {/* Couche 1 : fins rayons d'encre fixes depuis le moyeu central O Girador */}
      {hubBridge && (
        <g>
          {hubRays.map((ray) => (
            <path
              key={ray.key}
              d={ray.pathD}
              fill="none"
              stroke={hubRaysHighlighted ? '#4a2e1b' : '#8b4513'}
              strokeWidth={hubRaysHighlighted ? 1.8 : 1}
              strokeDasharray="3 6"
              opacity={hubRaysHighlighted ? 0.55 : 0.14}
              style={{ transition: 'opacity 180ms ease, stroke-width 180ms ease' }}
            />
          ))}
        </g>
      )}

      {/* Couche 2 : liens gravés entre les 6 outils (aucune animation) */}
      <g>
        {businessCurves.map((curve) => {
          const bridge = ECOSYSTEM_BRIDGES_BY_ID[curve.id];
          const isActive = activeBridgeIds.has(curve.id);
          const isTwoWay = curve.direction === 'two-way';
          const label = resolveLocalizedField(bridge.shortLabel, language);

          return (
            <g
              key={curve.id}
              style={{
                opacity: isActive ? 0.92 : hasFocus ? 0.16 : 0.28,
                transition: 'opacity 180ms ease',
              }}
            >
              <path
                d={curve.pathD}
                fill="none"
                stroke={isActive ? '#4a2e1b' : '#8b4513'}
                strokeWidth={isActive ? 2.8 : 1.5}
                strokeLinecap="round"
                markerEnd={isActive ? 'url(#roda-arrow-end-active)' : 'url(#roda-arrow-end)'}
                markerStart={
                  isTwoWay
                    ? isActive
                      ? 'url(#roda-arrow-start-active)'
                      : 'url(#roda-arrow-start)'
                    : undefined
                }
              />
              <path
                d={curve.pathD}
                fill="none"
                stroke="transparent"
                strokeWidth={24}
                role="button"
                tabIndex={0}
                aria-label={`${label} (${isTwoWay ? '↔' : '→'})`}
                onPointerDown={(e) => { lastPointerTypeRef.current = e.pointerType || 'mouse'; }}
                onClick={(e) => handleBridgeActivate(e, bridge)}
                onKeyDown={(e) => handleBridgeKeyDown(e, bridge)}
                onMouseEnter={() => onHoverItem({ kind: 'bridge', id: bridge.id })}
                onMouseLeave={onClearHover}
                onFocus={() => onHoverItem({ kind: 'bridge', id: bridge.id })}
                onBlur={onClearHover}
                style={{ cursor: 'pointer', outline: 'none' }}
              />
            </g>
          );
        })}
      </g>

      {/* Couche 3 : emblème central O Girador et 6 médaillons */}
      <g>
        {ECOSYSTEM_NODES.map((node) => {
          const position = nodePositions[node.slug];
          const isSelected = selectedItem?.kind === 'node' && selectedItem.id === node.slug;
          const isHighlighted = activeNodeSlugs.has(node.slug);
          return (
            <RodaNodeMedallion
              key={node.slug}
              node={node}
              position={position}
              language={language}
              isHighlighted={isHighlighted}
              isSelected={isSelected}
              isDimmed={hasFocus && !isHighlighted && !isSelected}
              onHoverNode={(slug) => onHoverItem({ kind: 'node', id: slug })}
              onLeaveNode={onClearHover}
              onActivateNode={onActivateNode}
            />
          );
        })}
      </g>

      <RodaBridgeHoverPill
        curve={hoveredBridgeCurve}
        bridge={hoveredBridgeData}
        viewBox={viewBox}
        language={language}
      />
    </svg>
  );
}
