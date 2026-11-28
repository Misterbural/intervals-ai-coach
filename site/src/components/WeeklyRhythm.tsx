import { MessageCircle } from 'lucide-react'
import type { SiteContent } from '../i18n/content'

interface WeeklyRhythmProps {
  content: SiteContent['weeklyRhythm']
}

export function WeeklyRhythm({ content }: WeeklyRhythmProps) {
  return (
    <section id="daily" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[var(--signal-teal)]">
            {content.kicker}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {content.title}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)]">
            {content.subtitle}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.rituals.map((ritual) => (
            <article key={ritual.title} className="instrument-panel rounded-xl p-5">
              <div className="text-sm font-semibold text-[var(--signal-teal)]">
                {ritual.cadence}
              </div>
              <h3 className="font-display mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
                {ritual.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {ritual.desc}
              </p>
            </article>
          ))}
        </div>

        {/* Real anonymized conversation excerpt placeholder */}
        <div className="instrument-inset mt-8 rounded-xl border-dashed p-5">
          <div className="flex items-start gap-3">
            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-teal)]" />
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {content.excerptTitle}
              </h3>
              <p className="font-code mt-1.5 text-sm text-[var(--signal-amber)]">
                {content.excerptTodo}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-base font-medium text-[var(--text-primary)]">
          {content.readinessBridge}
        </p>
      </div>
    </section>
  )
}
