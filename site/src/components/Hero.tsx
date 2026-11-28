import { ArrowRight } from 'lucide-react'
import { REPO_URL, type SiteContent } from '../i18n/content'
import { GitHubIcon } from './GitHubIcon'

interface HeroProps {
  content: SiteContent['hero']
}

export function Hero({ content }: HeroProps) {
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

          {/* Right column: Clearly labeled illustrative sample block (hidden on narrow mobile so "How it works" shows faster) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="instrument-panel overflow-hidden rounded-xl">
              <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
                <div>
                  <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.panelTitle}
                  </div>
                  <div className="mt-0.5 text-sm text-[var(--text-muted)]">
                    {content.panelSubtitle}
                  </div>
                </div>
                <span className="shrink-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-inset)] px-2.5 py-1 text-sm font-medium text-[var(--text-secondary)]">
                  {content.panelBadge}
                </span>
              </div>

              <div className="px-5 pt-5 pb-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--signal-sky)]" />
                    {content.curveLegend.ctl}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--signal-amber)]" />
                    {content.curveLegend.atl}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--signal-green)]" />
                    {content.curveLegend.tsb}
                  </span>
                </div>

                <div className="mb-1 text-right text-sm text-[var(--text-muted)]">
                  {content.unitLabel}
                </div>

                <svg
                  viewBox="0 0 360 124"
                  className="h-32 w-full overflow-visible"
                  role="img"
                  aria-label={content.panelTitle}
                >
                  <line x1="0" y1="22" x2="360" y2="22" stroke="var(--border-subtle)" strokeDasharray="3 4" />
                  <line x1="0" y1="64" x2="360" y2="64" stroke="var(--border-subtle)" strokeDasharray="3 4" />
                  <line x1="0" y1="106" x2="360" y2="106" stroke="var(--border-subtle)" />

                  {/* Weekly load bars */}
                  <rect x="18" y="52" width="56" height="54" rx="4" fill="var(--signal-teal)" fillOpacity="0.14" />
                  <rect x="104" y="40" width="56" height="66" rx="4" fill="var(--signal-teal)" fillOpacity="0.18" />
                  <rect x="190" y="28" width="56" height="78" rx="4" fill="var(--signal-teal)" fillOpacity="0.24" />
                  <rect x="276" y="70" width="56" height="36" rx="4" fill="var(--signal-green)" fillOpacity="0.2" />

                  {/* ATL curve */}
                  <path
                    d="M46 60 C95 54, 112 46, 132 44 C175 38, 196 28, 218 26 C256 26, 280 66, 304 72"
                    fill="none"
                    stroke="var(--signal-amber)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* CTL curve */}
                  <path
                    d="M46 72 C95 67, 112 64, 132 61 C175 54, 196 50, 218 47 C256 46, 280 53, 304 54"
                    fill="none"
                    stroke="var(--signal-sky)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />

                  {/* TSB curve */}
                  <path
                    d="M46 90 C95 93, 112 96, 132 98 C175 102, 196 102, 218 103 C256 94, 280 76, 304 66"
                    fill="none"
                    stroke="var(--signal-green)"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                    strokeLinecap="round"
                  />

                  <circle cx="46" cy="72" r="3.5" fill="var(--signal-sky)" />
                  <circle cx="132" cy="61" r="3.5" fill="var(--signal-sky)" />
                  <circle cx="218" cy="47" r="3.5" fill="var(--signal-sky)" />
                  <circle cx="304" cy="54" r="4" fill="var(--signal-green)" />
                </svg>

                {/* Explicit weekly units (TSS, CTL, TSB) */}
                <div className="mt-3 grid grid-cols-4 divide-x divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] py-2.5 text-center tabular-nums">
                  {content.weeks.map((w) => (
                    <div key={w.label} className="px-1.5">
                      <div className="text-sm font-medium text-[var(--text-primary)]">{w.label}</div>
                      <div className="text-sm text-[var(--text-secondary)]">{w.loadLabel}</div>
                      <div
                        className={`text-sm font-medium ${
                          w.tsb >= 0 ? 'text-[var(--signal-green)]' : 'text-[var(--signal-amber)]'
                        }`}
                      >
                        TSB {w.tsb > 0 ? `+${w.tsb}` : w.tsb}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] px-5 py-3 text-sm text-[var(--text-secondary)]">
                {content.previewCaption}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
