import { AlertOctagon, CheckCircle2, Info, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import { BUILD_META } from '../generated/buildMeta'
import type { Lang, SiteContent } from '../i18n/content'

interface ReadinessSimulatorProps {
  lang: Lang
  content: SiteContent['readiness']
}

type HrvState = 'normal' | 'low_short' | 'low_streak'
type FeelState = 'normal' | 'heavy'
type PainState = 'none' | 'discomfort' | 'pain_illness'

type VerdictKey =
  | 'green'
  | 'greenRecovery'
  | 'amber'
  | 'amberPlus'
  | 'redFatigue'
  | 'redMedical'

const T = BUILD_META.readinessThresholds

export function ReadinessSimulator({ lang, content }: ReadinessSimulatorProps) {
  const [hrv, setHrv] = useState<HrvState>('normal')
  const [rhrDelta, setRhrDelta] = useState<number>(0)
  const [sleepHours, setSleepHours] = useState<number>(7.5)
  const [feel, setFeel] = useState<FeelState>('normal')
  const [pain, setPain] = useState<PainState>('none')
  const [isRecoveryWeek, setIsRecoveryWeek] = useState<boolean>(false)

  // Thresholds imported directly from buildMeta.ts (generated from endurance-methodology.md)
  const flags: string[] = []
  if (pain === 'pain_illness') flags.push(content.flagTexts.painIllness)
  if (pain === 'discomfort') flags.push(content.flagTexts.discomfort)
  if (hrv === 'low_streak') flags.push(content.flagTexts.hrvStreak)
  else if (hrv === 'low_short') flags.push(content.flagTexts.hrvLow)
  if (rhrDelta >= T.rhrAcuteGteBpm) flags.push(content.flagTexts.rhrAcute)
  else if (rhrDelta > T.rhrTrendGtBpm) flags.push(content.flagTexts.rhrTrend)
  if (sleepHours < T.sleepLowLtHours) flags.push(content.flagTexts.sleepLow)
  if (feel === 'heavy') flags.push(content.flagTexts.feelHeavy)

  let flagCount = 0
  if (hrv === 'low_short' || hrv === 'low_streak') flagCount += 1
  if (rhrDelta > T.rhrTrendGtBpm) flagCount += 1
  if (sleepHours < T.sleepLowLtHours) flagCount += 1
  if (feel === 'heavy') flagCount += 1
  if (pain === 'discomfort') flagCount += 1

  let verdictKey: VerdictKey = 'green'
  if (pain === 'pain_illness') {
    verdictKey = 'redMedical'
  } else if (hrv === 'low_streak' && feel === 'heavy') {
    verdictKey = 'redFatigue'
  } else if (flagCount >= 2) {
    verdictKey = 'amberPlus'
  } else if (flagCount === 1) {
    verdictKey = 'amber'
  } else if (isRecoveryWeek) {
    verdictKey = 'greenRecovery'
  }

  const verdict = content.verdicts[verdictKey]

  const paletteMap: Record<
    VerdictKey,
    { badgeBg: string; badgeText: string; barColor: string; icon: 'green' | 'amber' | 'red' }
  > = {
    green: {
      badgeBg: 'bg-emerald-500/14',
      badgeText: 'text-[var(--signal-green)]',
      barColor: 'border-l-[var(--signal-green)]',
      icon: 'green',
    },
    greenRecovery: {
      badgeBg: 'bg-sky-500/14',
      badgeText: 'text-[var(--signal-sky)]',
      barColor: 'border-l-[var(--signal-sky)]',
      icon: 'green',
    },
    amber: {
      badgeBg: 'bg-amber-500/14',
      badgeText: 'text-[var(--signal-amber)]',
      barColor: 'border-l-[var(--signal-amber)]',
      icon: 'amber',
    },
    amberPlus: {
      badgeBg: 'bg-orange-500/14',
      badgeText: 'text-[var(--signal-orange)]',
      barColor: 'border-l-[var(--signal-orange)]',
      icon: 'amber',
    },
    redFatigue: {
      badgeBg: 'bg-red-500/14',
      badgeText: 'text-[var(--signal-red)]',
      barColor: 'border-l-[var(--signal-red)]',
      icon: 'red',
    },
    redMedical: {
      badgeBg: 'bg-red-500/16',
      badgeText: 'text-[var(--signal-red)]',
      barColor: 'border-l-[var(--signal-red)]',
      icon: 'red',
    },
  }

  const style = paletteMap[verdictKey]

  return (
    <section id="readiness" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {content.title}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--text-secondary)]">
            {content.subtitle}
          </p>
        </div>

        {/* Sticky compact verdict bar on mobile so verdict remains visible while adjusting controls */}
        <div
          className={`instrument-panel sticky top-16 z-30 mt-6 rounded-xl border-l-4 ${style.barColor} p-3.5 lg:hidden`}
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-semibold ${style.badgeBg} ${style.badgeText}`}
            >
              {style.icon === 'green' && <CheckCircle2 className="h-4 w-4" />}
              {style.icon === 'amber' && <ShieldAlert className="h-4 w-4" />}
              {style.icon === 'red' && <AlertOctagon className="h-4 w-4" />}
              <span>{verdict.label}</span>
            </span>
            <span className="text-sm font-medium text-[var(--text-secondary)]">
              {flags.length} {content.flagsHeading.toLowerCase()}
            </span>
          </div>
          <p className={`mt-1.5 text-sm font-semibold ${style.badgeText}`}>
            {verdict.sessionAfter}
          </p>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Controls panel */}
          <div className="instrument-panel rounded-xl p-6 lg:col-span-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {content.controlsTitle}
            </h3>

            <div className="mt-5 space-y-6">
              {/* HRV selector */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)]">
                  {content.hrvLabel}
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {content.hrvOptions.map((opt) => (
                    <button
                      key={opt.value}
                      id={`sim-hrv-${opt.value}`}
                      type="button"
                      onClick={() => setHrv(opt.value)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        hrv === opt.value
                          ? 'border-[var(--signal-teal)] bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* RHR slider */}
              <div>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <label htmlFor="sim-rhr-slider" className="font-medium text-[var(--text-primary)]">
                    {content.rhrLabel}
                  </label>
                  <span
                    className={`tabular-nums shrink-0 text-sm font-semibold ${
                      rhrDelta >= T.rhrAcuteGteBpm
                        ? 'text-[var(--signal-red)]'
                        : rhrDelta > T.rhrTrendGtBpm
                          ? 'text-[var(--signal-amber)]'
                          : 'text-[var(--signal-teal)]'
                    }`}
                  >
                    {rhrDelta > 0 ? `+${rhrDelta}` : rhrDelta} bpm
                  </span>
                </div>
                <input
                  id="sim-rhr-slider"
                  type="range"
                  min={-2}
                  max={7}
                  step={1}
                  value={rhrDelta}
                  onChange={(e) => setRhrDelta(Number(e.target.value))}
                  className="telemetry-slider mt-2.5"
                />
                <div className="tabular-nums mt-1.5 flex justify-between text-sm text-[var(--text-muted)]">
                  <span>-2 bpm</span>
                  <span>+{T.rhrTrendGtBpm}</span>
                  <span>+{T.rhrAcuteGteBpm}</span>
                  <span>+7 bpm</span>
                </div>
              </div>

              {/* Sleep slider */}
              <div>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <label htmlFor="sim-sleep-slider" className="font-medium text-[var(--text-primary)]">
                    {content.sleepLabel}
                  </label>
                  <span
                    className={`tabular-nums shrink-0 text-sm font-semibold ${
                      sleepHours < T.sleepLowLtHours
                        ? 'text-[var(--signal-amber)]'
                        : 'text-[var(--signal-teal)]'
                    }`}
                  >
                    {sleepHours.toFixed(1)} h
                  </span>
                </div>
                <input
                  id="sim-sleep-slider"
                  type="range"
                  min={4}
                  max={9}
                  step={0.5}
                  value={sleepHours}
                  onChange={(e) => setSleepHours(Number(e.target.value))}
                  className="telemetry-slider mt-2.5"
                />
                <div className="tabular-nums mt-1.5 flex justify-between text-sm text-[var(--text-muted)]">
                  <span>4,0 h</span>
                  <span>{T.sleepLowLtHours},0 h</span>
                  <span>9,0 h</span>
                </div>
              </div>

              {/* Subjective feel */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)]">
                  {content.feelLabel}
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {content.feelOptions.map((opt) => (
                    <button
                      key={opt.value}
                      id={`sim-feel-${opt.value}`}
                      type="button"
                      onClick={() => setFeel(opt.value)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        feel === opt.value
                          ? 'border-[var(--signal-teal)] bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pain / injury / illness */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)]">
                  {content.painLabel}
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {content.painOptions.map((opt) => (
                    <button
                      key={opt.value}
                      id={`sim-pain-${opt.value}`}
                      type="button"
                      onClick={() => setPain(opt.value)}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        pain === opt.value
                          ? opt.value === 'pain_illness'
                            ? 'border-[var(--signal-red)] bg-red-500/15 text-[var(--signal-red)]'
                            : 'border-[var(--signal-teal)] bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recovery week toggle */}
              <div className="flex items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                <div>
                  <label
                    htmlFor="sim-recovery-toggle"
                    className="block text-sm font-medium text-[var(--text-primary)] cursor-pointer"
                  >
                    {content.recoveryWeekLabel}
                  </label>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {content.recoveryWeekHint}
                  </p>
                </div>
                <input
                  id="sim-recovery-toggle"
                  type="checkbox"
                  checked={isRecoveryWeek}
                  onChange={(e) => setIsRecoveryWeek(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[var(--signal-teal)] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Full verdict panel */}
          <div
            className={`instrument-panel flex flex-col justify-between rounded-xl border-l-4 ${style.barColor} p-6 lg:col-span-6`}
            aria-live="polite"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {content.outputTitle}
                </span>
                <span
                  id="sim-verdict-badge"
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-sm font-semibold ${style.badgeBg} ${style.badgeText}`}
                >
                  {style.icon === 'green' && <CheckCircle2 className="h-4 w-4" />}
                  {style.icon === 'amber' && <ShieldAlert className="h-4 w-4" />}
                  {style.icon === 'red' && <AlertOctagon className="h-4 w-4" />}
                  <span>{verdict.label}</span>
                </span>
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold leading-snug text-[var(--text-primary)]">
                {verdict.headline}
              </h3>

              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
                {verdict.action}
              </p>

              {/* Triggered flags */}
              <div className="mt-6">
                <div className="text-sm font-semibold text-[var(--text-muted)]">
                  {content.flagsHeading} ({flags.length})
                </div>
                {flags.length === 0 ? (
                  <p className="mt-2 text-sm text-[var(--signal-green)]">{content.noFlags}</p>
                ) : (
                  <ul className="mt-2.5 space-y-2">
                    {flags.map((flag) => (
                      <li
                        key={flag}
                        className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
                      >
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            verdictKey === 'redMedical' || verdictKey === 'redFatigue'
                              ? 'bg-[var(--signal-red)]'
                              : 'bg-[var(--signal-amber)]'
                          }`}
                        />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Before / After prescription */}
              <div className="instrument-inset mt-6 space-y-3 rounded-lg p-4">
                <div>
                  <div className="text-sm font-medium text-[var(--text-muted)]">
                    {content.plannedLabel}
                  </div>
                  <div className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    {isRecoveryWeek
                      ? lang === 'fr'
                        ? 'Endurance facile 45 min'
                        : 'Easy aerobic 45 min'
                      : lang === 'fr'
                        ? 'Seuil 4×8 min (75 min)'
                        : 'Threshold 4×8 min (75 min)'}
                  </div>
                </div>
                <div className="border-t border-[var(--border-subtle)] pt-3">
                  <div className="text-sm font-medium text-[var(--text-muted)]">
                    {content.adaptedLabel}
                  </div>
                  <div className={`mt-0.5 text-base font-semibold ${style.badgeText}`}>
                    {verdict.sessionAfter}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-teal)]" />
                <span>{content.ruleHierarchy}</span>
              </div>
              <p className="text-sm text-[var(--text-muted)]">{content.sourceNote}</p>
            </div>
          </div>
        </div>

        {/* Short medical reminder directly under the simulator (§ 4.9) */}
        <div className="instrument-inset mt-6 flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-amber)]" />
          <p className="max-w-[70ch]">{content.shortDisclaimer}</p>
        </div>
      </div>
    </section>
  )
}
