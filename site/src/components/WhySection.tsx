import { AlertTriangle, ShieldCheck } from 'lucide-react'
import type { SiteContent } from '../i18n/content'

interface WhySectionProps {
  content: SiteContent['why']
}

export function WhySection({ content }: WhySectionProps) {
  return (
    <section id="why" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-xs font-medium tracking-widest uppercase text-[var(--signal-teal)]">
            {content.kicker}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {content.subtitle}
          </p>
        </div>

        <div className="instrument-panel mt-10 overflow-hidden rounded-xl">
          {/* Desktop table header */}
          <div className="hidden grid-cols-12 border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] px-6 py-3 text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-muted)] md:grid">
            <div className="col-span-5">{content.colFailure}</div>
            <div className="col-span-7">{content.colSafeguard}</div>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {content.rows.map((row) => (
              <div
                key={row.failure}
                className="grid gap-4 px-5 py-5 transition-colors hover:bg-[var(--bg-surface-hover)]/50 sm:px-6 md:grid-cols-12 md:items-start md:gap-6"
              >
                <div className="flex items-start gap-3 md:col-span-5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-amber)]" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">{row.failure}</div>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">{row.detail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 md:col-span-7">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-green)]" />
                  <div>
                    <div className="font-mono-tabular text-sm font-semibold text-[var(--signal-teal)]">
                      {row.safeguard}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {row.proof}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
