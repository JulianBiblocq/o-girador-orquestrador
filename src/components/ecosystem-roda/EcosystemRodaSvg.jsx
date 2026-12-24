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
 * Diagramme SVG Cordel / Xilogravura de la Roda interactive O Girador.
 * - Piste A : 9 ponts métier au premier plan (flux lumineux + flèches → / ↔),
 *   6 rayons centraux d'Orquestrador en pointillés discrets illuminés au survol/sélection.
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
  onClearSelection,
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
      onClick={onClearSelection}
      className="w-full h-auto max-h-[650px] select-none overflow-visible"
    >
      <RodaSvgDefsAndOrnaments viewBox={viewBox} radii={radii} />

      {/* Couche 1 : 6 rayons centraux SSO / Axé depuis Orquestrador */}
      {hubBridge && (
        <g>
          {hubRays.map((ray) => (
            <g key={ray.key}>
              <path
                d={ray.pathD}
                fill="none"
                stroke={hubRaysHighlighted ? '#d97706' : '#8b4513'}
                strokeWidth={hubRaysHighlighted ? 3 : 1.4}
                strokeDasharray={hubRaysHighlighted ? '7 5' : '4 6'}
                opacity={hubRaysHighlighted ? 0.95 : hasFocus ? 0.14 : 0.34}
                markerEnd={hubRaysHighlighted ? 'url(#roda-arrow-hub-active)' : undefined}
                className={hubRaysHighlighted ? 'roda-flow-path' : undefined}
                style={{ transition: 'opacity 180ms ease, stroke-width 180ms ease' }}
              />
              <path
                d={ray.pathD}
                fill="none"
                stroke="transparent"
                strokeWidth={18}
                role="button"
                tabIndex={0}
                aria-label={resolveLocalizedField(hubBridge.shortLabel, language)}
                onPointerDown={(e) => { lastPointerTypeRef.current = e.pointerType || 'mouse'; }}
                onClick={(e) => handleBridgeActivate(e, hubBridge)}
                onKeyDown={(e) => handleBridgeKeyDown(e, hubBridge)}
                onMouseEnter={() => onHoverItem({ kind: 'bridge', id: hubBridge.id })}
                onMouseLeave={onClearHover}
                style={{ cursor: 'pointer', outline: 'none' }}
              />
            </g>
          ))}
        </g>
      )}

      {/* Couche 2 : 9 ponts métier (cordes internes, arcs périphériques, lien satellite) */}
      <g>
        {businessCurves.map((curve) => {
          const bridge = ECOSYSTEM_BRIDGES_BY_ID[curve.id];
          const isActive = activeBridgeIds.has(curve.id);
          const isDimmed = hasFocus && !isActive;
          const isTwoWay = curve.direction === 'two-way';
          const isChord = curve.layer === 'chord';
          const label = resolveLocalizedField(bridge.shortLabel, language);

          return (
            <g key={curve.id} style={{ opacity: isDimmed ? 0.16 : 1, transition: 'opacity 180ms ease' }}>
              <path
                d={curve.pathD}
                fill="none"
                stroke={isActive ? '#b45309' : isChord ? '#9a3412' : '#7c3a14'}
                strokeWidth={isActive ? 4.4 : isChord ? 2.6 : 3.2}
                strokeLinecap="round"
                markerEnd={isActive ? 'url(#roda-arrow-end-active)' : 'url(#roda-arrow-end)'}
                markerStart={isTwoWay ? (isActive ? 'url(#roda-arrow-start-active)' : 'url(#roda-arrow-start)') : undefined}
              />
              <path
                d={curve.pathD}
                fill="none"
                stroke={isActive ? '#fde68a' : '#f59e0b'}
                strokeWidth={isActive ? 2.4 : 1.6}
                strokeDasharray="6 18"
                strokeLinecap="round"
                opacity={isActive ? 0.95 : 0.65}
                className="roda-flow-path"
                pointerEvents="none"
              />
              <path
                d={curve.pathD}
                fill="none"
                stroke="transparent"
                strokeWidth={26}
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

      {/* Couche 3 : Les 7 médaillons applicatifs */}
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
              isDimmed={hasFocus && !isHighlighted}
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
