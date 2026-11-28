import { BookOpen, ExternalLink, ShieldAlert } from 'lucide-react'
import { BUILD_META } from '../generated/buildMeta'
import { SCIENCE_WATCH_URL, type SiteContent } from '../i18n/content'
import { classifyEvidence } from '../lib/evidenceLevel'

interface MethodologyAndLimitsProps {
  methodology: SiteContent['methodology']
  limits: SiteContent['limits']
}

export function MethodologyAndLimits({ methodology, limits }: MethodologyAndLimitsProps) {
  return (
    <>
      {/* § 4.8 Methodology & Sources — generated verbatim at build time from science-watch.md */}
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

          <p className="mt-3 text-sm text-[var(--text-muted)]">{methodology.generatedNote}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {BUILD_META.scienceWatchEntries.map((entry) => {
              const displayTitle = methodology.topicLabels[entry.id] ?? entry.title
              return (
                <article key={entry.id} className="instrument-panel flex flex-col justify-between rounded-xl p-5">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {displayTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-medium text-[var(--text-primary)]">
                        {methodology.evidenceLabel} :{' '}
                      </span>
                      <span className="font-medium text-[var(--signal-teal)]">
                        {methodology.evidenceLevels[classifyEvidence(entry.evidence)]}
                      </span>
                    </p>
                    {methodology.evidenceDetailLabel ? (
                      <details className="mt-2 text-sm text-[var(--text-secondary)]">
                        <summary className="cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
                          {methodology.evidenceDetailLabel}
                        </summary>
                        <p lang="en" className="mt-1 leading-relaxed">
                          {entry.evidence}
                        </p>
                      </details>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{entry.evidence}</p>
                    )}
                  </div>

                  <div className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    <span>{entry.sources} </span>
                    <a
                      href={`${SCIENCE_WATCH_URL}#L${entry.sourceLine}`}
                      target="_blank"
                      rel="noreferrer"
                      title={`science-watch.md #L${entry.sourceLine}`}
                      className="inline-flex items-center gap-1 text-[var(--signal-teal)] hover:underline"
                    >
                      <span>{methodology.sourceLinkLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              )
            })}

            {/* Threshold models from cycling.md, running.md, swimming.md */}
            <article className="instrument-panel flex flex-col justify-between rounded-xl p-5">
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {methodology.modelsTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {methodology.modelsBody}
                </p>
              </div>
              <p className="font-code mt-3 border-t border-[var(--border-subtle)] pt-3 text-sm text-[var(--text-muted)]">
                {methodology.modelsSource}
              </p>
            </article>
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
