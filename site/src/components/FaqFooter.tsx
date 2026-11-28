import { ChevronDown, ExternalLink, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import type { SiteContent } from '../i18n/content'

interface FaqFooterProps {
  faq: SiteContent['faq']
  footer: SiteContent['footer']
}

export function FaqFooter({ faq, footer }: FaqFooterProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <>
      <section id="faq" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono-tabular text-xs font-medium tracking-widest uppercase text-[var(--signal-teal)]">
            {faq.kicker}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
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
                    <span className="font-medium text-[var(--text-primary)]">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[var(--signal-teal)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <footer className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Medical & Experimental Disclaimer */}
          <div className="instrument-inset rounded-xl p-5">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-amber)]" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {footer.medicalTitle}
                  </span>
                  <span className="font-mono-tabular rounded bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                    {footer.statusBadge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {footer.medicalText}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                intervals-ai-coach
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{footer.license}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {footer.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--signal-teal)]"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
