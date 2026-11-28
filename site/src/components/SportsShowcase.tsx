import {
  Activity,
  Bike,
  Check,
  Copy,
  Dumbbell,
  Footprints,
  Mountain,
  Shield,
  Terminal,
  Waves,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { SiteContent, SportId } from '../i18n/content'

interface SportsShowcaseProps {
  content: SiteContent['sports']
}

const SPORT_ICONS: Record<SportId, ReactNode> = {
  cycling: <Bike className="h-4 w-4" />,
  running: <Footprints className="h-4 w-4" />,
  trail: <Mountain className="h-4 w-4" />,
  swimming: <Waves className="h-4 w-4" />,
  triathlon: <Activity className="h-4 w-4" />,
  hyrox: <Dumbbell className="h-4 w-4" />,
}

export function SportsShowcase({ content }: SportsShowcaseProps) {
  const [activeId, setActiveId] = useState<SportId>('cycling')
  const [copied, setCopied] = useState(false)

  const active = content.items.find((item) => item.id === activeId) ?? content.items[0]

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.workoutText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="sports" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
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

        {/* Interactive sport tabs */}
        <div
          role="tablist"
          aria-label="Sport modules"
          className="mt-8 flex flex-wrap gap-2"
        >
          {content.items.map((sport) => {
            const isSelected = sport.id === active.id
            return (
              <button
                key={sport.id}
                id={`sport-tab-${sport.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(sport.id)
                  setCopied(false)
                }}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[var(--signal-teal)] bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {SPORT_ICONS[sport.id]}
                <span>{sport.name}</span>
              </button>
            )
          })}
        </div>

        {/* Active sport panel */}
        <div
          role="tabpanel"
          aria-labelledby={`sport-tab-${active.id}`}
          className="instrument-panel mt-6 overflow-hidden rounded-xl"
        >
          <div className="grid divide-y divide-[var(--border-subtle)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left: physiology & guardrails */}
            <div className="p-6 lg:col-span-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {active.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-muted)]">{active.tagline}</p>
                </div>
                <span className="font-mono-tabular rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">
                  {active.eventType}
                </span>
              </div>

              {/* Threshold & CLI reference */}
              <div className="mt-6">
                <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-muted)]">
                  <Terminal className="h-3.5 w-3.5 text-[var(--signal-teal)]" />
                  <span>{content.thresholdHeading}</span>
                </div>
                <div className="instrument-inset mt-2 rounded-lg p-3.5">
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {active.thresholdLabel}
                  </div>
                  <code className="code-scroll font-mono-tabular mt-1.5 block overflow-x-auto text-xs text-[var(--signal-teal)]">
                    $ python3 {active.thresholdValue}
                  </code>
                </div>
              </div>

              {/* Guardrails */}
              <div className="mt-6">
                <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[var(--text-muted)]">
                  <Shield className="h-3.5 w-3.5 text-[var(--signal-green)]" />
                  <span>{content.guardrailsHeading}</span>
                </div>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {active.guardrails.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal-green)]" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: real formatted Intervals.icu workout */}
            <div className="flex flex-col bg-[var(--bg-inset)] p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {content.workoutHeading}
                  </div>
                  <div className="font-display mt-0.5 text-base font-semibold text-[var(--text-primary)]">
                    {active.workoutTitle}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-tabular rounded bg-[var(--bg-surface)] px-2 py-1 text-xs text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                    {active.workoutDuration} · {active.workoutLoad}
                  </span>
                  <button
                    id="copy-sport-workout-btn"
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--signal-green)]" />
                        <span>{content.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                        <span>{content.copyWorkout}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <pre className="code-scroll font-mono-tabular mt-4 flex-1 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-xs leading-relaxed text-[var(--text-primary)] whitespace-pre-wrap">
                {active.workoutText}
              </pre>
            </div>
          </div>

          {/* Cross-training footer note */}
          <div className="border-t border-[var(--border-subtle)] px-6 py-3 text-xs text-[var(--text-secondary)]">
            {content.crossTrainNote}
          </div>
        </div>
      </div>
    </section>
  )
}
