import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  LineChart,
  MessageSquare,
  Watch,
} from 'lucide-react'
import { BUILD_META } from '../generated/buildMeta'
import { REPO_URL, type SiteContent } from '../i18n/content'
import { GitHubIcon } from './GitHubIcon'

interface HeroProps {
  content: SiteContent['hero']
}

const LOOP_ICONS = [Watch, LineChart, MessageSquare, CalendarCheck]

export function Hero({ content }: HeroProps) {
  const calendarImg = BUILD_META.screenshots.intervalsCalendar

  return (
    <section className="hero-ambient relative border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: athlete outcome first, 2 CTAs only, compact on 375px mobile */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[var(--signal-teal)]">
              {content.kicker}
            </p>

            <h1 className="font-display mt-3 text-3xl font-bold leading-[1.12] text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              {content.headline}
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {content.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                id="hero-how-cta"
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--signal-teal)] px-5 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                <span>{content.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                id="hero-github-cta"
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{content.ctaSecondary}</span>
              </a>
            </div>
          </div>

          {/* Right column (desktop): real calendar screenshot once provided, else clean non-technical 4-step visual */}
          <div className="hidden lg:col-span-6 lg:block">
            {calendarImg ? (
              <figure className="instrument-panel overflow-hidden rounded-xl">
                <img
                  src={calendarImg}
                  alt={content.calendarScreenshotAlt}
                  className="block h-auto w-full object-cover"
                />
                <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] px-5 py-3 text-sm text-[var(--text-secondary)]">
                  {content.loopFootnote}
                </figcaption>
              </figure>
            ) : (
              <div className="instrument-panel overflow-hidden rounded-xl">
                <div className="border-b border-[var(--border-subtle)] px-5 py-4">
                  <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.loopCardTitle}
                  </div>
                  <div className="mt-0.5 text-sm text-[var(--text-muted)]">
                    {content.loopCardSubtitle}
                  </div>
                </div>

                <div className="space-y-2.5 p-5">
                  {content.loopSteps.map((step, idx) => {
                    const Icon = LOOP_ICONS[idx] ?? Watch
                    return (
                      <div key={step.label}>
                        <div className="instrument-inset flex items-center gap-3.5 rounded-lg px-4 py-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                              {step.label}
                            </div>
                            <div className="text-sm text-[var(--text-secondary)]">
                              {step.detail}
                            </div>
                          </div>
                        </div>
                        {idx < content.loopSteps.length - 1 && (
                          <div className="flex justify-center py-0.5" aria-hidden="true">
                            <ArrowDown className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>

                <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] px-5 py-3 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--signal-green)]" />
                  <span>{content.loopFootnote}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
