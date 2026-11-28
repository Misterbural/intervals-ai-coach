import { ArrowRight, CheckCircle2, Download } from 'lucide-react'
import { REPO_URL, type SiteContent } from '../i18n/content'
import { GitHubIcon } from './GitHubIcon'

interface HeroProps {
  content: SiteContent['hero']
}

const WEEKS = [
  { label: 'W1', phase: 'LOAD', load: 420, ctl: 54, atl: 60, tsb: -6 },
  { label: 'W2', phase: 'LOAD', load: 460, ctl: 57, atl: 66, tsb: -9 },
  { label: 'W3', phase: 'LOAD', load: 495, ctl: 61, atl: 72, tsb: -11 },
  { label: 'W4', phase: 'RECOV', load: 310, ctl: 58, atl: 51, tsb: +7 },
]

export function Hero({ content }: HeroProps) {
  return (
    <section className="hero-ambient relative border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: clear copy & CTAs */}
          <div className="lg:col-span-7">
            <p className="font-mono-tabular text-xs font-medium tracking-widest uppercase text-[var(--signal-teal)]">
              {content.kicker}
            </p>

            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.08] text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem]">
              {content.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {content.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                id="hero-install-cta"
                href="#install"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--signal-teal)] px-5 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                <span>{content.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                id="hero-download-cta"
                href="/downloads/intervals-ai-coach-all-skills.zip"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
              >
                <Download className="h-4 w-4 text-[var(--signal-teal)]" />
                <span>{content.ctaSecondary}</span>
              </a>

              <a
                id="hero-github-cta"
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{content.ctaGithub}</span>
              </a>
            </div>

            {/* Key telemetry stats strip */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-4">
              {content.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs font-medium text-[var(--text-muted)]">{stat.label}</dt>
                  <dd className="font-mono-tabular mt-1 text-2xl font-semibold text-[var(--text-primary)]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Performance Lab Telemetry Preview */}
          <div className="lg:col-span-5">
            <div className="instrument-panel overflow-hidden rounded-xl">
              {/* Top instrument bar */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
                <div>
                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {content.panelTitle}
                  </div>
                  <div className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                    {content.panelSubtitle}
                  </div>
                </div>
                <span className="font-mono-tabular inline-flex items-center gap-1.5 rounded-md bg-emerald-500/12 px-2.5 py-1 text-[11px] font-semibold text-[var(--signal-green)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--signal-green)]" />
                  {content.panelBadge}
                </span>
              </div>

              {/* SVG Fitness / Fatigue / Form Telemetry Chart */}
              <div className="px-5 pt-5 pb-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--signal-sky)]" />
                    {content.curveLegend.ctl}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--signal-amber)]" />
                    {content.curveLegend.atl}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[var(--signal-green)]" />
                    {content.curveLegend.tsb}
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 132"
                  className="h-32 w-full overflow-visible"
                  role="img"
                  aria-label="4-week CTL, ATL and TSB training block projection"
                >
                  {/* Baseline reference lines */}
                  <line x1="0" y1="26" x2="360" y2="26" stroke="var(--border-subtle)" strokeDasharray="3 4" />
                  <line x1="0" y1="68" x2="360" y2="68" stroke="var(--border-subtle)" strokeDasharray="3 4" />
                  <line x1="0" y1="108" x2="360" y2="108" stroke="var(--border-subtle)" />

                  {/* Weekly load bars (subtle background telemetry) */}
                  <rect x="18" y="54" width="52" height="54" rx="3" fill="var(--signal-teal)" fillOpacity="0.12" />
                  <rect x="104" y="42" width="52" height="66" rx="3" fill="var(--signal-teal)" fillOpacity="0.16" />
                  <rect x="190" y="30" width="52" height="78" rx="3" fill="var(--signal-teal)" fillOpacity="0.22" />
                  <rect x="276" y="72" width="52" height="36" rx="3" fill="var(--signal-green)" fillOpacity="0.18" />

                  {/* ATL curve (Fatigue - Amber) */}
                  <path
                    d="M44 62 C95 56, 110 48, 130 46 C175 40, 195 30, 216 28 C255 28, 278 68, 302 74"
                    fill="none"
                    stroke="var(--signal-amber)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* CTL curve (Fitness - Sky) */}
                  <path
                    d="M44 74 C95 69, 110 66, 130 63 C175 56, 195 52, 216 49 C255 48, 278 55, 302 56"
                    fill="none"
                    stroke="var(--signal-sky)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />

                  {/* TSB curve (Form - Green) */}
                  <path
                    d="M44 92 C95 95, 110 98, 130 100 C175 104, 195 104, 216 105 C255 96, 278 78, 302 68"
                    fill="none"
                    stroke="var(--signal-green)"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                    strokeLinecap="round"
                  />

                  {/* Data nodes */}
                  <circle cx="44" cy="74" r="3" fill="var(--signal-sky)" />
                  <circle cx="130" cy="63" r="3" fill="var(--signal-sky)" />
                  <circle cx="216" cy="49" r="3" fill="var(--signal-sky)" />
                  <circle cx="302" cy="56" r="3.5" fill="var(--signal-green)" />

                  {/* Week labels */}
                  <text x="44" y="125" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                    W1 · 420
                  </text>
                  <text x="130" y="125" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                    W2 · 460
                  </text>
                  <text x="216" y="125" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-mono)">
                    W3 · 495
                  </text>
                  <text x="302" y="125" textAnchor="middle" fill="var(--signal-green)" fontSize="10" fontFamily="var(--font-mono)">
                    W4 · REC
                  </text>
                </svg>

                {/* Compact numeric readout row */}
                <div className="mt-4 grid grid-cols-4 divide-x divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] py-2.5 text-center font-mono-tabular">
                  {WEEKS.map((w) => (
                    <div key={w.label} className="px-1">
                      <div className="text-[10px] text-[var(--text-muted)]">
                        {w.label} · {w.phase}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                        CTL {w.ctl}
                      </div>
                      <div
                        className={`text-[10px] ${
                          w.tsb >= 0 ? 'text-[var(--signal-green)]' : 'text-[var(--signal-amber)]'
                        }`}
                      >
                        TSB {w.tsb > 0 ? `+${w.tsb}` : w.tsb}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified write footer */}
              <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-inset)] px-5 py-3 text-xs text-[var(--text-secondary)]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--signal-green)]" />
                <span className="font-mono-tabular text-[11px]">{content.previewCaption}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
