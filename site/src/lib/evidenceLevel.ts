/**
 * Synthèse du niveau de preuve d'une entrée de science-watch.md.
 *
 * Le texte « Evidence level » du dépôt est en anglais et souvent nuancé
 * (« strong up to 90 g/h; > 90 g/h debated… »). On en tire un badge court,
 * traduisible, sans réécrire le texte source : il reste affiché tel quel
 * en détail.
 */
export type EvidenceLevel = 'strong' | 'moderate-to-strong' | 'moderate' | 'low-to-moderate' | 'low' | 'mixed'

const LEVEL_PATTERN = /\b(low-to-moderate|moderate-to-strong|strong|moderate|low)\b/gi

export function classifyEvidence(evidence: string): EvidenceLevel {
  const found = new Set(Array.from(evidence.matchAll(LEVEL_PATTERN), (m) => m[1].toLowerCase()))
  if (found.size === 1) {
    return [...found][0] as EvidenceLevel
  }
  // Plusieurs niveaux distincts (ex. « strong for X; low for Y ») ou aucun niveau reconnu.
  return 'mixed'
}
