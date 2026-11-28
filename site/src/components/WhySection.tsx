import { AlertTriangle, ArrowDownRight, ShieldCheck } from 'lucide-react'
import type { SiteContent } from '../i18n/content'

interface WhySectionProps {
  content: SiteContent['why']
}

export function WhySection({ content }: WhySectionProps) {
  return (
    <section id="why" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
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

        <div className="instrument-panel mt-8 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-xl">
          {content.rows.map((row) => (
            <div
              key={row.pitfall}
              className="grid gap-3 px-5 py-4 transition-colors hover:bg-[var(--bg-surface-hover)]/45 sm:px-6 md:grid-cols-12 md:items-center md:gap-6"
            >
              <div className="flex items-start gap-3 md:col-span-5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-amber)]" />
                <p className="text-base font-medium text-[var(--text-primary)]">{row.pitfall}</p>
              </div>
              <div className="flex items-start gap-3 md:col-span-7">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-green)]" />
                <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                  {row.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <a
            href="#advanced"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--signal-teal)] transition-opacity hover:opacity-80"
          >
            <span>{content.technicalLinkLabel}</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
