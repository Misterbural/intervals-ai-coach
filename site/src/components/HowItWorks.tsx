import { ArrowRight, CalendarCheck, Image as ImageIcon, LineChart, MessageSquare, Watch } from 'lucide-react'
import type { SiteContent } from '../i18n/content'

interface HowItWorksProps {
  content: SiteContent['howItWorks']
}

const STEP_ICONS = [Watch, LineChart, MessageSquare, CalendarCheck]

export function HowItWorks({ content }: HowItWorksProps) {
  return (
    <section id="how-it-works" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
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

        {/* 4 illustrated steps: horizontal on desktop, vertical on mobile */}
        <div className="mt-10 grid gap-5 lg:grid-cols-4">
          {content.steps.map((step, idx) => {
            const Icon = STEP_ICONS[idx] ?? Watch
            return (
              <div key={step.num} className="relative flex">
                <div className="instrument-panel flex w-full flex-col rounded-xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tabular-nums text-sm font-semibold text-[var(--text-muted)]">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-lg font-semibold leading-snug text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.body}
                  </p>
                </div>

                {idx < content.steps.length - 1 && (
                  <div
                    className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden -translate-y-1/2 lg:flex"
                    aria-hidden="true"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--signal-teal)]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Real screenshot slots (TODO(Eliott) placeholders — no fabricated screenshots) */}
        <div className="mt-12">
          <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            {content.proofTitle}
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {content.proofSlots.map((slot) => (
              <figure key={slot.label} className="instrument-panel flex flex-col overflow-hidden rounded-xl">
                <div className="flex min-h-40 flex-col items-center justify-center gap-2 border-b border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)] p-5 text-center">
                  <ImageIcon className="h-7 w-7 text-[var(--text-muted)]" aria-hidden="true" />
                  <span className="text-sm font-medium text-[var(--text-primary)]">{slot.label}</span>
                  <span className="font-code text-sm text-[var(--signal-amber)]">{slot.todo}</span>
                </div>
                <figcaption className="p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {slot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
