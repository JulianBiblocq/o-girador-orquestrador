/**
 * Normaliseur strict Règle 0 appliqué aux textes extraits des dépôts frères
 * (`o-girador-organizador` et `o-girador-afinador`) lors de `npm run sync:guides`.
 * Garantit l'orthographe brésilienne pure des 8 applications O Girador et l'absence
 * d'anciens noms français (`Séquenceur`, `Manager`, `Site Vitrine`, `la Vitrine`).
 */

const RULE0_REPLACEMENTS = Object.freeze([
  // Suppression des apostrophes / majuscules internes interdites avant `-or`
  [/\bOrganizad['’`ʼ][Oo]r\b/g, 'Organizador'],
  [/\bS[eé]quenciad['’`ʼ][Oo]r\b/g, 'Sequenciador'],
  [/\bOr(?:qu|ch)estrad['’`ʼ][Oo]r\b/g, 'Orquestrador'],
  [/\bMostrad['’`ʼ][Oo]r\b/g, 'Mostrador'],
  [/\bAfinad['’`ʼ][Oo]r\b/g, 'Afinador'],
  [/\bCantad['’`ʼ][Oo]r\b/g, 'Cantador'],
  [/\bDan[cç]ad['’`ʼ][Oo]r\b/g, 'Dançador'],
  [/\bGirad['’`ʼ][Oo]r\b/g, 'Girador'],
  // Correction des francisations résiduelles
  [/\bSéquenciador\b/g, 'Sequenciador'],
  [/\bséquenciador\b/g, 'Sequenciador'],
  [/\bOrchestrador\b/g, 'Orquestrador'],
  [/\bSéquenceur\b/g, 'Sequenciador'],
  [/\bséquenceur\b/g, 'Sequenciador'],
  // Ancien nom français d'Organizador (uniquement en texte lisible, pas en clé technique)
  [/\ble\s+Manager\b/g, 'Organizador'],
  [/\bO\s+Girador\s+Manager\b/g, 'O Girador Organizador'],
  [/(?<![-_])\bManager\b(?![-_])/g, 'Organizador'],
  // Anciens libellés français de Mostrador
  [/\bdu\s+site\s+vitrine\s+public\b/gi, 'du portail public Mostrador'],
  [/\bsite\s+vitrine\s+public\b/gi, 'portail public Mostrador'],
  [/\bSite\s+Vitrine\b/g, 'Mostrador'],
  [/\bsite\s+vitrine\b/gi, 'Mostrador'],
  [/\bla\s+Vitrine\b/g, 'Mostrador'],
  [/\bPôle\s+Vitrine\s+Publique\s*\(Mostrador\)/g, 'Pôle Mostrador (Portail public)'],
  [/\bPolo\s+Vitrine\s+Pública\s*\(Mostrador\)/g, 'Polo Mostrador (Portal público)'],
  [/,\s*Vitrine\s+et\b/g, ', Mostrador et'],
  // Déduplication de sécurité si une formulation avait déjà la parenthèse
  [/\bMostrador\s*\(Mostrador\)/g, 'Mostrador'],
]);

/**
 * Normalise une chaîne de texte FR ou PT-BR selon la Règle 0.
 */
export function normalizeRule0Text(text) {
  if (typeof text !== 'string') return text;
  let result = text;
  for (const [pattern, replacement] of RULE0_REPLACEMENTS) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

/**
 * Applique récursivement `normalizeRule0Text` à toutes les valeurs textuelles
 * d'une structure JSON (tableaux et objets), sans modifier les clés techniques.
 */
export function normalizeRule0Deep(value, skipKeys = new Set(['id', 'key', 'slug', 'url', 'diagramId', 'targets'])) {
  if (typeof value === 'string') {
    return normalizeRule0Text(value);
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeRule0Deep(item, skipKeys));
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = skipKeys.has(k) ? v : normalizeRule0Deep(v, skipKeys);
    }
    return out;
  }
  return value;
}
