/**
 * Optional personal content slots for coach.eliottbureau.fr.
 *
 * Leave fields as `null` until ready: in production builds (`npm run build`),
 * empty slots stay hidden and zero `TODO(` strings appear in `dist/`.
 * Run `npm run dev:todos` or `npm run build:todos` (`VITE_PREVIEW_TODOS=true`)
 * to preview every remaining TODO slot visually.
 *
 * Real screenshots auto-appear as soon as image files exist in `site/public/screenshots/`:
 *   - `claude-chat.{webp,png,jpg}`
 *   - `intervals-calendar.{webp,png,jpg}` (also used automatically in the Hero)
 *   - `bike-computer.{webp,png,jpg}`
 */

export const SHOW_TODOS = import.meta.env.VITE_PREVIEW_TODOS === 'true'

export interface BilingualText {
  fr: string
  en: string
}

export const SITE_AUTHOR_CONTENT: {
  realExcerpt: BilingualText | null
  aboutText: BilingualText | null
  author: { name: string; url: string } | null
  faqPowerMeter: BilingualText | null
  faqWeeklyTime: BilingualText | null
} = {
  // TODO(Eliott): fournir un extrait d'échange réel anonymisé (fr + en)
  realExcerpt: null,
  // TODO(Eliott): rédiger la section À propos (qui est derrière le projet, pourquoi il existe, usage réel)
  aboutText: null,
  // TODO(Eliott): renseigner le nom et le lien d'auteur pour le pied de page
  author: null,
  // TODO(Eliott): compléter la réponse FAQ « Ça marche sans capteur de puissance ? »
  faqPowerMeter: null,
  // TODO(Eliott): compléter la réponse FAQ « Combien de temps par semaine faut-il y consacrer ? »
  faqWeeklyTime: null,
}
