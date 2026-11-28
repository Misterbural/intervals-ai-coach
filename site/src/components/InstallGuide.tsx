import {
  Check,
  CheckCircle2,
  CheckSquare,
  Copy,
  Download,
  Lock,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Square,
  UserCheck,
  Wrench,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { SiteContent } from '../i18n/content'

interface InstallGuideProps {
  content: SiteContent['install']
}

const STORAGE_KEY = 'iac-install-checklist-v2'

export function InstallGuide({ content }: InstallGuideProps) {
  const [activeTab, setActiveTab] = useState<'guided' | 'manual'>('guided')
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {}
    } catch {
      return {}
    }
  })

  const [copiedId, setCopiedId] = useState<string | null>(null)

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

  return (
    <section id="install" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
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

        {/* Short limits & privacy reminder above installation */}
        <div className="instrument-inset mt-6 flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-amber)]" />
          <p className="max-w-[70ch]">{content.warningReminder}</p>
        </div>

        {/* "What you need" + Indicative total cost BEFORE the installation guide */}
        <div id="what-you-need" className="instrument-panel mt-6 scroll-mt-24 rounded-xl p-6">
          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
            {content.requirementsTitle}
          </h3>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {content.requirementsItems.map((item) => (
              <div key={item.title} className="instrument-inset rounded-lg p-4">
                <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.body}
                </p>
                {item.todo && (
                  <p className="font-code mt-2 text-sm text-[var(--signal-amber)]">{item.todo}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-sm">
            <span className="font-medium text-[var(--text-muted)]">{content.totalCostLabel}</span>
            <span className="font-display text-base font-semibold text-[var(--signal-teal)]">
              {content.totalCostValue}
            </span>
          </div>
        </div>

        {/* Two installation paths: A. Guided by Claude (default) | B. Manual */}
        <div role="tablist" aria-label={content.title} className="mt-8 flex flex-wrap gap-2">
          <button
            id="install-tab-guided"
            role="tab"
            type="button"
            aria-selected={activeTab === 'guided'}
            onClick={() => setActiveTab('guided')}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'guided'
                ? 'border-[var(--signal-teal)] bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>{content.tabGuided}</span>
          </button>

          <button
            id="install-tab-manual"
            role="tab"
            type="button"
            aria-selected={activeTab === 'manual'}
            onClick={() => setActiveTab('manual')}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'manual'
                ? 'border-[var(--signal-teal)] bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Wrench className="h-4 w-4" />
            <span>{content.tabManual}</span>
          </button>
        </div>

        {/* Path A: Guided by Claude */}
        {activeTab === 'guided' && (
          <div
            role="tabpanel"
            aria-labelledby="install-tab-guided"
            className="instrument-panel mt-5 rounded-xl p-6"
          >
            <p className="max-w-[68ch] text-base leading-relaxed text-[var(--text-secondary)]">
              {content.guidedIntro}
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="instrument-inset rounded-xl p-5">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-[var(--signal-teal)]" />
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.guidedUserTitle}
                  </h4>
                </div>
                <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {content.guidedUserItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal-teal)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="instrument-inset rounded-xl p-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[var(--signal-green)]" />
                  <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {content.guidedClaudeTitle}
                  </h4>
                </div>
                <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {content.guidedClaudeItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signal-green)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Prerequisites */}
            <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                {content.guidedPrereqTitle}
              </div>
              <p className="mt-1 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {content.guidedPrereqBody}
              </p>
              {content.guidedPrereqTodo && (
                <p className="font-code mt-2 text-sm text-[var(--signal-amber)]">
                  {content.guidedPrereqTodo}
                </p>
              )}
            </div>

            {/* Where to paste + Copyable Guided Setup Prompt */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {content.guidedPromptLabel}
                </span>
                <button
                  id="copy-guided-prompt-btn"
                  type="button"
                  onClick={() => copyText('guided-prompt', content.guidedPromptText)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] cursor-pointer"
                >
                  {copiedId === 'guided-prompt' ? (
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
              <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {content.guidedWhereToPaste}
              </p>
              {content.guidedPromptTodo && (
                <p className="font-code mt-1.5 text-sm text-[var(--signal-amber)]">
                  {content.guidedPromptTodo}
                </p>
              )}
              <pre className="code-scroll font-code mt-3 max-h-80 overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 text-sm leading-relaxed text-[var(--text-primary)] whitespace-pre-wrap">
                {content.guidedPromptText}
              </pre>
            </div>

            {/* Privacy reassurance */}
            <div className="mt-5 flex items-start gap-2.5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-secondary)]">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-green)]" />
              <span>{content.guidedReassurance}</span>
            </div>
          </div>
        )}

        {/* Path B: Manual checkable installation */}
        {activeTab === 'manual' && (
          <div role="tabpanel" aria-labelledby="install-tab-manual" className="mt-5">
            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                {content.manualDurationNote}
              </p>

              <div className="instrument-panel w-full shrink-0 rounded-xl px-4 py-3 sm:w-64">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[var(--text-secondary)]">
                    {content.progressLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="tabular-nums font-semibold text-[var(--signal-teal)]">
                      {completedCount}/{totalSteps}
                    </span>
                    {completedCount > 0 && (
                      <button
                        id="reset-checklist-btn"
                        type="button"
                        onClick={() => setChecked({})}
                        title={content.resetLabel}
                        aria-label={content.resetLabel}
                        className="text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-inset)]">
                  <div
                    className="h-full rounded-full bg-[var(--signal-teal)] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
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
                          <span className="tabular-nums rounded-md bg-[var(--bg-inset)] px-2.5 py-0.5 text-sm text-[var(--text-secondary)]">
                            {step.duration}
                          </span>
                        </div>

                        <p className="mt-1.5 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                          {step.body}
                        </p>

                        {step.todo && (
                          <p className="font-code mt-2 text-sm text-[var(--signal-amber)]">
                            {step.todo}
                          </p>
                        )}

                        {step.downloadHref && step.downloadLabel && (
                          <div className="mt-3">
                            <a
                              id="manual-download-skills-btn"
                              href={step.downloadHref}
                              download
                              className="inline-flex items-center gap-2 rounded-lg bg-[var(--signal-teal)] px-4 py-2 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
                            >
                              <Download className="h-4 w-4" />
                              <span>{step.downloadLabel}</span>
                            </a>
                          </div>
                        )}

                        {step.copyValue && (
                          <div className="instrument-inset mt-3 flex flex-col gap-2.5 rounded-lg p-3.5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0">
                              {step.copyLabel && (
                                <div className="text-sm font-medium text-[var(--text-muted)]">
                                  {step.copyLabel}
                                </div>
                              )}
                              <code className="code-scroll font-code mt-0.5 block overflow-x-auto text-sm text-[var(--signal-teal)]">
                                {step.copyValue}
                              </code>
                            </div>
                            <button
                              id={`copy-step-${step.id}`}
                              type="button"
                              onClick={() => copyText(step.id, step.copyValue!)}
                              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] cursor-pointer"
                            >
                              {copiedId === step.id ? (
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
                        )}

                        {step.note && (
                          <p className="mt-2.5 text-sm text-[var(--signal-amber)]">{step.note}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
