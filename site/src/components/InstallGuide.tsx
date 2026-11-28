import { Check, CheckSquare, Copy, RotateCcw, ShieldAlert, Sparkles, Square } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { SiteContent } from '../i18n/content'

interface InstallGuideProps {
  content: SiteContent['install']
}

const STORAGE_KEY = 'iac-install-checklist-v1'

export function InstallGuide({ content }: InstallGuideProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
    } catch {
      return {}
    }
  })

  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [activePromptIdx, setActivePromptIdx] = useState<number>(0)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
    } catch {
      // Storage unavailable
    }
  }, [checked])

  const completedCount = content.steps.filter((s) => checked[s.id]).length
  const totalSteps = content.steps.length
  const progressPct = Math.round((completedCount / totalSteps) * 100)

  const toggleStep = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(key)
      window.setTimeout(() => setCopiedId((curr) => (curr === key ? null : curr)), 1800)
    } catch {
      // Clipboard unavailable
    }
  }

  const activePrompt = content.prompts[activePromptIdx] ?? content.prompts[0]

  return (
    <section id="install" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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

          {/* Interactive progress bar */}
          <div className="instrument-panel w-full rounded-xl px-4 py-3 md:w-64">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--text-secondary)]">
                {content.progressLabel}
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono-tabular font-semibold text-[var(--signal-teal)]">
                  {completedCount}/{totalSteps}
                </span>
                {completedCount > 0 && (
                  <button
                    id="reset-checklist-btn"
                    type="button"
                    onClick={() => setChecked({})}
                    title={content.resetLabel}
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-inset)]">
              <div
                className="h-full rounded-full bg-[var(--signal-teal)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Checklist steps */}
        <div className="mt-10 space-y-4">
          {content.steps.map((step) => {
            const isDone = Boolean(checked[step.id])
            return (
              <div
                key={step.id}
                className={`instrument-panel rounded-xl p-5 transition-opacity ${
                  isDone ? 'opacity-75' : ''
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    id={`install-step-${step.id}`}
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    aria-pressed={isDone}
                    aria-label={step.title}
                    className="mt-0.5 shrink-0 text-[var(--signal-teal)] transition-transform hover:scale-105 cursor-pointer"
                  >
                    {isDone ? (
                      <CheckSquare className="h-5 w-5 text-[var(--signal-green)]" />
                    ) : (
                      <Square className="h-5 w-5 text-[var(--text-muted)]" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3
                        className={`font-display text-base font-semibold ${
                          isDone
                            ? 'line-through text-[var(--text-muted)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <span className="font-mono-tabular rounded bg-[var(--bg-inset)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                        {step.duration}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {step.body}
                    </p>

                    {step.copyValue && (
                      <div className="instrument-inset mt-3 flex flex-col gap-2 rounded-lg p-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          {step.copyLabel && (
                            <div className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                              {step.copyLabel}
                            </div>
                          )}
                          <code className="code-scroll font-mono-tabular mt-0.5 block overflow-x-auto text-xs text-[var(--signal-teal)]">
                            {step.copyValue}
                          </code>
                        </div>
                        <button
                          id={`copy-step-${step.id}`}
                          type="button"
                          onClick={() => copyText(step.id, step.copyValue!)}
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                        >
                          {copiedId === step.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--signal-green)]" />
                              <span>{content.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                              <span>{content.copy}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {step.note && (
                      <p className="mt-2.5 text-xs text-[var(--signal-amber)]">{step.note}</p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Optional Gemini / ChatGPT Second Opinion Box */}
        <div className="instrument-panel mt-10 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-sky)]" />
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {content.secondOpinionTitle}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {content.secondOpinionSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/8 p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-amber)]" />
            <span>{content.secondOpinionCaveat}</span>
          </div>

          {/* Ready-to-copy Gemini prompts switcher */}
          <div className="mt-6">
            <div className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--text-muted)]">
              {content.promptsTitle}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {content.prompts.map((prompt, idx) => (
                <button
                  key={prompt.label}
                  id={`gemini-prompt-tab-${idx}`}
                  type="button"
                  onClick={() => setActivePromptIdx(idx)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    idx === activePromptIdx
                      ? 'border-[var(--signal-sky)] bg-sky-500/12 text-[var(--signal-sky)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {prompt.label}
                </button>
              ))}
            </div>

            <div className="instrument-inset mt-3 flex flex-col gap-3 rounded-lg p-4 sm:flex-row sm:items-start sm:justify-between">
              <p className="font-mono-tabular text-xs leading-relaxed text-[var(--text-primary)]">
                {activePrompt.text}
              </p>
              <button
                id="copy-gemini-prompt-btn"
                type="button"
                onClick={() => copyText(`gemini-${activePromptIdx}`, activePrompt.text)}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
              >
                {copiedId === `gemini-${activePromptIdx}` ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--signal-green)]" />
                    <span>{content.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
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
