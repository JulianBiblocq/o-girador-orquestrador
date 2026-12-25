/**
 * Logique pure d'interaction Piste 1 (Souris Desktop vs Tactile 2-temps & Clavier)
 * et calcul des états de surbrillance de la Roda (Piste A).
 */

import { ECOSYSTEM_NODES, ECOSYSTEM_BRIDGES } from '../../data/ecosystem/index.js';

/**
 * Résout l'action à exécuter lors de l'activation d'un pont ou d'un médaillon :
 * - Souris (`mouse`) : navigation immédiate vers la cible.
 * - Tactile / Stylet / Clavier : 1er appui = sélection & cartouche ; 2e appui = navigation.
 */
export function resolveRodaInteraction({
  kind,
  id,
  anchorId,
  pointerType = 'mouse',
  selectedItem = null,
}) {
  const targetPath =
    kind === 'bridge'
      ? `/ecosysteme#${anchorId || `pont-${id}`}`
      : id === 'orquestrador'
        ? '/'
        : `/applications/${id}`;

  const nextSelected = { kind, id };

  if (pointerType === 'mouse') {
    return { action: 'navigate', nextSelected, targetPath };
  }

  const isSameSelected =
    Boolean(selectedItem) && selectedItem.kind === kind && selectedItem.id === id;

  if (isSameSelected) {
    return { action: 'navigate', nextSelected: selectedItem, targetPath };
  }

  return { action: 'select', nextSelected, targetPath: null };
}

/**
 * Calcule quels ponts, nœuds et rayons centraux doivent être mis en valeur
 * selon l'élément actuellement survolé ou sélectionné.
 */
export function computeRodaHighlightState(activeItem, bridges = ECOSYSTEM_BRIDGES) {
  const activeBridgeIds = new Set();
  const activeNodeSlugs = new Set();

  if (!activeItem) {
    return {
      hasFocus: false,
      hubRaysHighlighted: false,
      activeBridgeIds,
      activeNodeSlugs,
    };
  }

  if (activeItem.kind === 'bridge') {
    const bridge = bridges.find((item) => item.id === activeItem.id);
    if (bridge) {
      activeBridgeIds.add(bridge.id);
      if (bridge.layer === 'hub') {
        activeNodeSlugs.add('orquestrador');
        for (const slug of bridge.connectedSlugs || []) {
          activeNodeSlugs.add(slug);
        }
        return {
          hasFocus: true,
          hubRaysHighlighted: true,
          activeBridgeIds,
          activeNodeSlugs,
        };
      }
      activeNodeSlugs.add(bridge.from);
      activeNodeSlugs.add(bridge.to);
    }
    return {
      hasFocus: true,
      hubRaysHighlighted: false,
      activeBridgeIds,
      activeNodeSlugs,
    };
  }

  if (activeItem.kind === 'node') {
    if (activeItem.id === 'orquestrador') {
      const hubBridge = bridges.find((item) => item.layer === 'hub');
      if (hubBridge) activeBridgeIds.add(hubBridge.id);
      for (const node of ECOSYSTEM_NODES) {
        activeNodeSlugs.add(node.slug);
      }
      return {
        hasFocus: true,
        hubRaysHighlighted: true,
        activeBridgeIds,
        activeNodeSlugs,
      };
    }

    activeNodeSlugs.add(activeItem.id);
    for (const bridge of bridges) {
      if (bridge.layer === 'hub') continue;
      if (bridge.from === activeItem.id || bridge.to === activeItem.id) {
        activeBridgeIds.add(bridge.id);
        activeNodeSlugs.add(bridge.from);
        activeNodeSlugs.add(bridge.to);
      }
    }
    return {
      hasFocus: true,
      hubRaysHighlighted: false,
      activeBridgeIds,
      activeNodeSlugs,
    };
  }

  return {
    hasFocus: false,
    hubRaysHighlighted: false,
    activeBridgeIds,
    activeNodeSlugs,
  };
}
