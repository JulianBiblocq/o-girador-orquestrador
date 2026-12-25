/**
 * Helpers d'étanchéité SaaS Multi-Tenant pour la résolution des variantes de groupId.
 * Produit les variantes de casse nécessaires sans aucune adhérence à un groupe pilote.
 */

export function buildGroupQueryVariants(rawGroupId) {
  const trimmed = String(rawGroupId || '').trim();
  if (!trimmed) return [];
  const lower = trimmed.toLowerCase();
  const capitalized = lower.charAt(0).toUpperCase() + lower.slice(1);
  const upper = trimmed.toUpperCase();
  return Array.from(new Set([trimmed, lower, capitalized, upper])).filter(Boolean);
}
