import { BookOpen, ExternalLink, ShieldAlert } from 'lucide-react'
import { SCIENCE_WATCH_URL, type SiteContent } from '../i18n/content'

interface MethodologyAndLimitsProps {
  methodology: SiteContent['methodology']
  limits: SiteContent['limits']
}

export function MethodologyAndLimits({ methodology, limits }: MethodologyAndLimitsProps) {
  return (
    <>
      {/* § 4.8 Methodology & Sources */}
      <section id="methodology" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[var(--signal-teal)]">
                {methodology.kicker}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                {methodology.title}
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)]">
                {methodology.subtitle}
              </p>
            </div>

            <a
              href={SCIENCE_WATCH_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
            >
              <BookOpen className="h-4 w-4 text-[var(--signal-teal)]" />
              <span>{methodology.scienceWatchLink}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {methodology.items.map((item) => (
              <article key={item.topic} className="instrument-panel rounded-xl p-5">
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {item.topic}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.rule}
                </p>
                <p className="mt-2.5 border-t border-[var(--border-subtle)] pt-2.5 text-sm text-[var(--text-muted)]">
                  {item.sources}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* § 4.9 Limits & Disclaimers */}
      <section id="limits" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[var(--signal-amber)]">
              {limits.kicker}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {limits.title}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {limits.items.map((item) => (
              <div key={item.title} className="instrument-panel rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-amber)]" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.body}
                    </p>
                    {item.todo && (
                      <p className="font-code mt-2 text-sm text-[var(--signal-amber)]">
                        {item.todo}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-4">
            {limits.privacyLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--signal-teal)] transition-opacity hover:opacity-80"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
