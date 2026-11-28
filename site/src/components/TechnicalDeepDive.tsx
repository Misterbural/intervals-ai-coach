import {
  Check,
  Copy,
  Cpu,
  Download,
  Eye,
  Package,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { useState } from 'react'
import type { SiteContent } from '../i18n/content'

interface TechnicalDeepDiveProps {
  content: SiteContent['advanced']
}

export function TechnicalDeepDive({ content }: TechnicalDeepDiveProps) {
  const [activePromptIdx, setActivePromptIdx] = useState(0)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const activePrompt = content.geminiPrompts[activePromptIdx] ?? content.geminiPrompts[0]

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(key)
      window.setTimeout(() => setCopiedId((curr) => (curr === key ? null : curr)), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section id="advanced" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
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

        {/* Technical stats counters (moved here from Hero per § 4.1 & § 4.7) */}
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {content.stats.map((stat) => (
            <div key={stat.label} className="instrument-panel rounded-xl px-5 py-4">
              <dd className="font-display tabular-nums text-2xl font-bold text-[var(--text-primary)]">
                {stat.value}
              </dd>
              <dt className="mt-1 text-sm text-[var(--text-secondary)]">{stat.label}</dt>
            </div>
          ))}
        </dl>

        {/* Detailed Architecture (condensed badges per § 8.5) + explicit origin of safeguards (§ 5.2) */}
        <div className="mt-12">
          <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {content.archTitle}
          </h3>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            {content.archSubtitle}
          </p>

          <div className="mt-5 space-y-3">
            {content.archLayers.map((layer) => (
              <div
                key={layer.title}
                className="instrument-panel flex flex-col gap-3 rounded-xl p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {layer.title}
                  </div>
                  {layer.note && (
                    <p className="mt-0.5 text-sm text-[var(--signal-amber)]">{layer.note}</p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {layer.badges.map((badge) => (
                    <span
                      key={badge}
                      className={`rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 text-sm text-[var(--text-secondary)] ${
                        badge.startsWith('https://') ? 'font-code text-[var(--signal-teal)]' : ''
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="instrument-panel rounded-xl p-5">
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-[var(--signal-teal)]" />
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.archPrimary.title}
                  </h4>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{content.archPrimary.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {content.archPrimary.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 text-sm text-[var(--text-secondary)]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="instrument-panel rounded-xl p-5">
                <div className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-[var(--signal-sky)]" />
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.archSecondary.title}
                  </h4>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{content.archSecondary.role}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {content.archSecondary.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-1 text-sm text-[var(--text-secondary)]"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-sm text-[var(--text-muted)]">
                  {content.archSecondary.note}
                </p>
              </div>
            </div>
          </div>

          {/* Explicit safeguard attribution (§ 5.2) */}
          <div className="instrument-inset mt-4 rounded-xl p-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[var(--signal-green)]" />
              <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {content.safeguardsOriginTitle}
              </h4>
            </div>
            <div className="mt-3 grid gap-3 text-sm leading-relaxed text-[var(--text-secondary)] md:grid-cols-2">
              <p>{content.safeguardsOriginConnector}</p>
              <p>{content.safeguardsOriginRepo}</p>
            </div>
          </div>
        </div>

        {/* 6 Claude Skills + 1 primary bundle download + discreet individual links (§ 8.5) */}
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {content.skillsTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {content.skillsSubtitle}
              </p>
            </div>

            <a
              id="download-all-skills-btn"
              href="/downloads/intervals-ai-coach-all-skills.zip"
              download
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--signal-teal)] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
            >
              <Package className="h-4 w-4" />
              <span>{content.downloadAll}</span>
            </a>
          </div>

          <p className="mt-2 text-sm text-[var(--text-muted)]">{content.downloadHint}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.skills.map((skill) => (
              <article
                key={skill.id}
                className="instrument-panel flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-[var(--signal-teal)]">{skill.cadence}</span>
                    <span
                      className={`rounded px-2 py-0.5 text-sm font-medium ${
                        skill.effort === 'max'
                          ? 'bg-amber-500/14 text-[var(--signal-amber)]'
                          : 'bg-[var(--bg-inset)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {skill.effort === 'max' ? content.effortMax : content.effortStandard}
                    </span>
                  </div>

                  <h4 className="font-display mt-2.5 text-lg font-semibold text-[var(--text-primary)]">
                    {skill.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {skill.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                  <a
                    id={`download-${skill.id}`}
                    href={`/downloads/${skill.zipName}`}
                    download
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--signal-teal)]"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-code">{skill.zipName}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* coach_tools.py CLI & Linter */}
        <div className="instrument-panel mt-12 rounded-xl p-6">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-5 w-5 text-[var(--signal-teal)]" />
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {content.toolsTitle}
            </h3>
          </div>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            {content.toolsSubtitle}
          </p>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            {content.toolsLinterNote}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {content.toolsCommands.map((item) => (
              <div key={item.cmd} className="instrument-inset rounded-lg p-3.5">
                <code className="font-code text-sm font-semibold text-[var(--signal-teal)]">
                  {item.cmd}
                </code>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Gemini Second Opinion + harmonized OAuth caveat (§ 5.1) + 4 prompts */}
        <div className="instrument-panel mt-10 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-sky)]" />
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {content.geminiTitle}
              </h3>
              <p className="mt-1 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {content.geminiSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/8 p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-amber)]" />
            <span className="max-w-[70ch]">{content.geminiCaveat}</span>
          </div>

          <div className="mt-6">
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              {content.geminiPromptsTitle}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {content.geminiPrompts.map((prompt, idx) => (
                <button
                  key={prompt.label}
                  id={`gemini-prompt-tab-${idx}`}
                  type="button"
                  onClick={() => setActivePromptIdx(idx)}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    idx === activePromptIdx
                      ? 'border-[var(--signal-sky)] bg-sky-500/14 text-[var(--signal-sky)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            <div className="instrument-inset mt-3 flex flex-col gap-3 rounded-lg p-4 sm:flex-row sm:items-start sm:justify-between">
              <p className="font-code text-sm leading-relaxed text-[var(--text-primary)]">
                {activePrompt.text}
              </p>
              <button
                id="copy-gemini-prompt-btn"
                type="button"
                onClick={() => copyText(`gemini-${activePromptIdx}`, activePrompt.text)}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] cursor-pointer"
              >
                {copiedId === `gemini-${activePromptIdx}` ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--signal-green)]" />
                    <span>{content.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                    <span>{content.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
