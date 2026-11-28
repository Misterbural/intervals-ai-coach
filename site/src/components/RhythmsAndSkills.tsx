import { Download, Package, Terminal } from 'lucide-react'
import type { SiteContent } from '../i18n/content'

interface RhythmsAndSkillsProps {
  content: SiteContent['rhythms']
}

export function RhythmsAndSkills({ content }: RhythmsAndSkillsProps) {
  return (
    <section id="skills" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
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

          <div className="shrink-0">
            <a
              id="download-all-skills-btn"
              href="/downloads/intervals-ai-coach-all-skills.zip"
              download
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--signal-teal)] px-5 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
            >
              <Package className="h-4 w-4" />
              <span>{content.downloadAll}</span>
            </a>
          </div>
        </div>

        <p className="font-mono-tabular mt-3 text-xs text-[var(--text-muted)]">
          {content.downloadHint}
        </p>

        {/* 6 Skill cards with direct ZIP download */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.skills.map((skill) => (
            <article
              key={skill.id}
              className="instrument-panel flex flex-col justify-between rounded-xl p-5 transition-colors hover:bg-[var(--bg-surface-hover)]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-medium text-[var(--signal-teal)]">
                    {skill.cadence}
                  </span>
                  <span
                    className={`font-mono-tabular rounded px-2 py-0.5 text-[10px] font-medium ${
                      skill.effort === 'max'
                        ? 'bg-amber-500/12 text-[var(--signal-amber)]'
                        : 'bg-[var(--bg-inset)] text-[var(--text-muted)]'
                    }`}
                  >
                    {skill.effort === 'max' ? content.effortMax : content.effortStandard}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-lg font-semibold text-[var(--text-primary)]">
                  {skill.title}
                </h3>
                <p className="font-mono-tabular mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {skill.id}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                <a
                  id={`download-${skill.id}`}
                  href={`/downloads/${skill.zipName}`}
                  download
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--signal-teal)] transition-opacity hover:opacity-80"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>
                    {content.downloadSingle} ({skill.zipName})
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Deterministic CLI summary strip */}
        <div className="instrument-panel mt-10 rounded-xl p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-5 w-5 text-[var(--signal-teal)]" />
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {content.toolsTitle}
              </h3>
            </div>
            <span className="font-mono-tabular text-xs text-[var(--signal-green)]">
              78/78 self-tests · Python 3 stdlib
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{content.toolsSubtitle}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {content.toolsCommands.map((item) => (
              <div key={item.cmd} className="instrument-inset rounded-lg p-3.5">
                <code className="font-mono-tabular text-xs font-semibold text-[var(--signal-teal)]">
                  {item.cmd}
                </code>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
