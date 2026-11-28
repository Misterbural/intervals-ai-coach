import { ChevronDown, ExternalLink, User } from 'lucide-react'
import { useState } from 'react'
import { BUILD_META } from '../generated/buildMeta'
import type { SiteContent } from '../i18n/content'

interface FaqFooterProps {
  faq: SiteContent['faq']
  about: SiteContent['about']
  footer: SiteContent['footer']
}

export function FaqFooter({ faq, about, footer }: FaqFooterProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <>
      {/* § 4.10 FAQ */}
      <section id="faq" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-wide text-[var(--signal-teal)]">
            {faq.kicker}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {faq.title}
          </h2>

          <div className="instrument-panel mt-8 divide-y divide-[var(--border-subtle)] overflow-hidden rounded-xl">
            {faq.items.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div key={item.q}>
                  <button
                    id={`faq-item-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--bg-surface-hover)]/50 cursor-pointer"
                  >
                    <span className="text-base font-medium text-[var(--text-primary)]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--signal-teal)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <p className="max-w-[68ch]">{item.a}</p>
                      {item.todo && (
                        <p className="font-code mt-2 text-sm text-[var(--signal-amber)]">
                          {item.todo}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* § 4.11 About section (explicit TODO(Eliott), zero invented author bio) */}
      <section id="about" className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-wide text-[var(--signal-teal)]">
            {about.kicker}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {about.title}
          </h2>

          <div className="instrument-inset mt-6 flex items-start gap-3.5 rounded-xl border-dashed p-6">
            <User className="mt-0.5 h-5 w-5 shrink-0 text-[var(--signal-teal)]" />
            <p className="font-code text-sm leading-relaxed text-[var(--signal-amber)]">
              {about.placeholder}
            </p>
          </div>
        </div>
      </section>

      {/* § 8.7 Enriched Footer */}
      <footer className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="space-y-1.5">
              <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                intervals-ai-coach
              </div>
              <p className="text-sm text-[var(--text-secondary)]">{footer.license}</p>
              <p className="font-code text-sm text-[var(--signal-amber)]">{footer.authorTodo}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm text-[var(--text-muted)]">
                <span>
                  {footer.updatedLabel} : <span className="tabular-nums">{BUILD_META.buildDate}</span>
                </span>
                <span>
                  {footer.versionLabel} :{' '}
                  <code className="font-code text-[var(--text-secondary)]">
                    {BUILD_META.gitSha}
                  </code>{' '}
                  ·{' '}
                  <code className="font-code text-[var(--text-secondary)]">
                    coach_tools.py v{BUILD_META.coachToolsVersion}
                  </code>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {footer.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--signal-teal)]"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
