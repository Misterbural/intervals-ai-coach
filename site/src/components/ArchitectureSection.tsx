import { ArrowDown, Cpu, Database, Eye, Lock, Watch } from 'lucide-react'
import type { SiteContent } from '../i18n/content'

interface ArchitectureSectionProps {
  content: SiteContent['architecture']
}

export function ArchitectureSection({ content }: ArchitectureSectionProps) {
  return (
    <section id="architecture" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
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

        {/* Clean stacked telemetry pipeline */}
        <div className="mt-12 flex flex-col items-center gap-3">
          {/* Layer 1: Wearables */}
          <div className="instrument-panel w-full rounded-xl p-5 sm:px-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Watch className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-sky)]" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.layer1Title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{content.layer1Desc}</p>
                </div>
              </div>
              <span className="inline-block rounded-md bg-amber-500/10 px-3 py-1.5 text-xs text-[var(--signal-amber)]">
                {content.layer1Warning}
              </span>
            </div>
          </div>

          <ArrowDown className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />

          {/* Layer 2: Intervals.icu */}
          <div className="instrument-panel w-full rounded-xl p-5 sm:px-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <Database className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-teal)]" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.layer2Title}
                  </h3>
                  <p className="mt-0.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                    {content.layer2Desc}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {content.layer2Badges.map((badge) => (
                  <span
                    key={badge}
                    className="font-mono-tabular rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ArrowDown className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />

          {/* Layer 3: Official MCP Connector */}
          <div className="instrument-panel w-full rounded-xl border-l-2 border-l-[var(--signal-teal)] p-5 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-green)]" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.layer3Title}
                  </h3>
                  <p className="mt-0.5 max-w-2xl text-sm text-[var(--text-secondary)]">
                    {content.layer3Desc}
                  </p>
                </div>
              </div>
              <code className="font-mono-tabular shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1.5 text-xs text-[var(--signal-teal)]">
                {content.layer3Url}
              </code>
            </div>
          </div>

          {/* Branch arrows */}
          <div className="grid w-full max-w-3xl grid-cols-2 place-items-center py-0.5">
            <ArrowDown className="h-4 w-4 text-[var(--signal-teal)]" aria-hidden="true" />
            <ArrowDown className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          </div>

          {/* Layer 4: Dual LLM Clients */}
          <div className="grid w-full gap-5 md:grid-cols-2">
            {/* Primary: Claude Project */}
            <div className="instrument-panel rounded-xl p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-5 w-5 text-[var(--signal-teal)]" />
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {content.primaryTitle}
                  </h3>
                </div>
                <span className="font-mono-tabular rounded bg-[var(--signal-teal-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--signal-teal)]">
                  PRIMARY
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                {content.primaryRole}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                {content.primaryItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal-teal)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Secondary: Gemini / ChatGPT */}
            <div className="instrument-panel rounded-xl p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Eye className="h-5 w-5 text-[var(--signal-sky)]" />
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {content.secondaryTitle}
                  </h3>
                </div>
                <span className="font-mono-tabular rounded bg-[var(--bg-inset)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                  OPTIONAL
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                {content.secondaryRole}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                {content.secondaryItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal-sky)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                {content.secondaryNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
