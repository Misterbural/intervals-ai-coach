import { AlertOctagon, CheckCircle2, Info, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import type { SiteContent } from '../i18n/content'

interface ReadinessSimulatorProps {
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

export function ReadinessSimulator({ content }: ReadinessSimulatorProps) {
  const [hrv, setHrv] = useState<HrvState>('normal')
  const [rhrDelta, setRhrDelta] = useState<number>(0)
  const [sleepHours, setSleepHours] = useState<number>(7.5)
  const [feel, setFeel] = useState<FeelState>('normal')
  const [pain, setPain] = useState<PainState>('none')
  const [isRecoveryWeek, setIsRecoveryWeek] = useState<boolean>(false)

  // Compute triggered flags faithfully from endurance-methodology.md
  const flags: string[] = []
  if (pain === 'pain_illness') flags.push(content.flagTexts.painIllness)
  if (pain === 'discomfort') flags.push(content.flagTexts.discomfort)
  if (hrv === 'low_streak') flags.push(content.flagTexts.hrvStreak)
  else if (hrv === 'low_short') flags.push(content.flagTexts.hrvLow)
  if (rhrDelta >= 5) flags.push(content.flagTexts.rhrAcute)
  else if (rhrDelta > 3) flags.push(content.flagTexts.rhrTrend)
  if (sleepHours < 6) flags.push(content.flagTexts.sleepLow)
  if (feel === 'heavy') flags.push(content.flagTexts.feelHeavy)

  // Count non-medical amber/red flags
  let flagCount = 0
  if (hrv === 'low_short' || hrv === 'low_streak') flagCount += 1
  if (rhrDelta > 3) flagCount += 1
  if (sleepHours < 6) flagCount += 1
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
      badgeBg: 'bg-emerald-500/12',
      badgeText: 'text-[var(--signal-green)]',
      barColor: 'border-l-[var(--signal-green)]',
      icon: 'green',
    },
    greenRecovery: {
      badgeBg: 'bg-sky-500/12',
      badgeText: 'text-[var(--signal-sky)]',
      barColor: 'border-l-[var(--signal-sky)]',
      icon: 'green',
    },
    amber: {
      badgeBg: 'bg-amber-500/12',
      badgeText: 'text-[var(--signal-amber)]',
      barColor: 'border-l-[var(--signal-amber)]',
      icon: 'amber',
    },
    amberPlus: {
      badgeBg: 'bg-orange-500/12',
      badgeText: 'text-[var(--signal-orange)]',
      barColor: 'border-l-[var(--signal-orange)]',
      icon: 'amber',
    },
    redFatigue: {
      badgeBg: 'bg-red-500/12',
      badgeText: 'text-[var(--signal-red)]',
      barColor: 'border-l-[var(--signal-red)]',
      icon: 'red',
    },
    redMedical: {
      badgeBg: 'bg-red-500/15',
      badgeText: 'text-[var(--signal-red)]',
      barColor: 'border-l-[var(--signal-red)]',
      icon: 'red',
    },
  }

  const style = paletteMap[verdictKey]

  return (
    <section id="readiness" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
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

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Controls panel */}
          <div className="instrument-panel rounded-xl p-6 lg:col-span-6">
            <h3 className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--text-muted)]">
              {content.controlsTitle}
            </h3>

            <div className="mt-5 space-y-6">
              {/* HRV selector */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)]">
                  {content.hrvLabel}
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {content.hrvOptions.map((opt) => (
                    <button
                      key={opt.value}
                      id={`sim-hrv-${opt.value}`}
                      type="button"
                      onClick={() => setHrv(opt.value)}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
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
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="sim-rhr-slider" className="font-medium text-[var(--text-primary)]">
                    {content.rhrLabel}
                  </label>
                  <span
                    className={`font-mono-tabular text-sm font-semibold ${
                      rhrDelta >= 5
                        ? 'text-[var(--signal-red)]'
                        : rhrDelta > 3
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
                <div className="font-mono-tabular mt-1 flex justify-between text-[10px] text-[var(--text-muted)]">
                  <span>-2 bpm</span>
                  <span>+3 bpm (watch)</span>
                  <span>+5 bpm (acute)</span>
                  <span>+7 bpm</span>
                </div>
              </div>

              {/* Sleep slider */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="sim-sleep-slider" className="font-medium text-[var(--text-primary)]">
                    {content.sleepLabel}
                  </label>
                  <span
                    className={`font-mono-tabular text-sm font-semibold ${
                      sleepHours < 6 ? 'text-[var(--signal-amber)]' : 'text-[var(--signal-teal)]'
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
                <div className="font-mono-tabular mt-1 flex justify-between text-[10px] text-[var(--text-muted)]">
                  <span>4.0 h</span>
                  <span>6.0 h (flag cutoff)</span>
                  <span>9.0 h</span>
                </div>
              </div>

              {/* Subjective feel */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)]">
                  {content.feelLabel}
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {content.feelOptions.map((opt) => (
                    <button
                      key={opt.value}
                      id={`sim-feel-${opt.value}`}
                      type="button"
                      onClick={() => setFeel(opt.value)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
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
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {content.painOptions.map((opt) => (
                    <button
                      key={opt.value}
                      id={`sim-pain-${opt.value}`}
                      type="button"
                      onClick={() => setPain(opt.value)}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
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

              {/* Recovery week toggle ("Can vs Should") */}
              <div className="flex items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                <div>
                  <label
                    htmlFor="sim-recovery-toggle"
                    className="block text-sm font-medium text-[var(--text-primary)] cursor-pointer"
                  >
                    {content.recoveryWeekLabel}
                  </label>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {content.recoveryWeekHint}
                  </p>
                </div>
                <input
                  id="sim-recovery-toggle"
                  type="checkbox"
                  checked={isRecoveryWeek}
                  onChange={(e) => setIsRecoveryWeek(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[var(--signal-teal)] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Live verdict panel */}
          <div
            className={`instrument-panel flex flex-col justify-between rounded-xl border-l-4 ${style.barColor} p-6 lg:col-span-6`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {content.outputTitle}
                </span>
                <span
                  id="sim-verdict-badge"
                  className={`font-mono-tabular inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold ${style.badgeBg} ${style.badgeText}`}
                >
                  {style.icon === 'green' && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {style.icon === 'amber' && <ShieldAlert className="h-3.5 w-3.5" />}
                  {style.icon === 'red' && <AlertOctagon className="h-3.5 w-3.5" />}
                  <span>{verdict.label}</span>
                </span>
              </div>

              <h3 className="font-display mt-5 text-2xl font-bold leading-snug text-[var(--text-primary)]">
                {verdict.headline}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {verdict.action}
              </p>

              {/* Triggered flags list */}
              <div className="mt-6">
                <div className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {content.flagsHeading} ({flags.length})
                </div>
                {flags.length === 0 ? (
                  <p className="mt-2 text-sm text-[var(--signal-green)]">{content.noFlags}</p>
                ) : (
                  <ul className="mt-2.5 space-y-2">
                    {flags.map((flag) => (
                      <li
                        key={flag}
                        className="flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2 text-xs text-[var(--text-primary)]"
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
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

              {/* Before / After session prescription */}
              <div className="instrument-inset mt-6 space-y-3 rounded-lg p-4">
                <div>
                  <div className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {content.plannedLabel}
                  </div>
                  <div className="font-mono-tabular mt-0.5 text-xs text-[var(--text-secondary)]">
                    {isRecoveryWeek
                      ? 'Easy Aerobic Z2 45 min @ 60–68%'
                      : 'Threshold 4×8m @ 95–100% (75 min)'}
                  </div>
                </div>
                <div className="border-t border-[var(--border-subtle)] pt-3">
                  <div className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {content.adaptedLabel}
                  </div>
                  <div className={`font-mono-tabular mt-0.5 text-sm font-semibold ${style.badgeText}`}>
                    {verdict.sessionAfter}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[var(--signal-teal)]" />
              <span className="font-mono-tabular">{content.ruleHierarchy}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
