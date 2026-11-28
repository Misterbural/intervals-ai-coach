import {
  Activity,
  Bike,
  Check,
  ChevronDown,
  Copy,
  Dumbbell,
  Footprints,
  Mountain,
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
  const [showWorkout, setShowWorkout] = useState(false)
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
    <section id="sports" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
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

        {/* Sport selector tabs */}
        <div role="tablist" aria-label={content.title} className="mt-8 flex flex-wrap gap-2">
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

        {/* Concise active sport card */}
        <div
          role="tabpanel"
          aria-labelledby={`sport-tab-${active.id}`}
          className="instrument-panel mt-5 overflow-hidden rounded-xl"
        >
          <div className="p-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {active.name}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{active.tagline}</p>
            </div>

            <ul className="mt-5 max-w-[65ch] space-y-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
              {active.guardrails.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal-green)]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            {/* Collapsible workout example */}
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
              <button
                id="toggle-sport-workout-btn"
                type="button"
                aria-expanded={showWorkout}
                onClick={() => setShowWorkout((prev) => !prev)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--signal-teal)] transition-opacity hover:opacity-80 cursor-pointer"
              >
                <span>
                  {showWorkout ? content.toggleWorkoutHide : content.toggleWorkoutShow}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showWorkout ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {showWorkout && (
                <div className="instrument-inset mt-4 rounded-xl p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {active.workoutTitle}
                      </div>
                      <div className="tabular-nums text-sm text-[var(--text-muted)]">
                        {active.workoutDuration} · {active.workoutLoad}
                      </div>
                    </div>
                    <button
                      id="copy-sport-workout-btn"
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[var(--signal-green)]" />
                          <span>{content.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                          <span>{content.copyWorkout}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="code-scroll font-code mt-4 overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--text-primary)] whitespace-pre-wrap">
                    {active.workoutText}
                  </pre>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] px-6 py-3.5 text-sm text-[var(--text-secondary)]">
            {content.crossTrainNote}
          </div>
        </div>
      </div>
    </section>
  )
}
