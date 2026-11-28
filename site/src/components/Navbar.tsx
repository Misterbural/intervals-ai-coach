import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { REPO_URL, type Lang, type SiteContent } from '../i18n/content'
import { GitHubIcon } from './GitHubIcon'

interface NavbarProps {
  lang: Lang
  onLangChange: (lang: Lang) => void
  theme: 'dark' | 'light'
  onThemeToggle: () => void
  content: SiteContent['nav']
}

export function Navbar({ lang, onLangChange, theme, onThemeToggle, content }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { href: '#why', label: content.why },
    { href: '#architecture', label: content.architecture },
    { href: '#sports', label: content.sports },
    { href: '#readiness', label: content.readiness },
    { href: '#skills', label: content.skills },
    { href: '#install', label: content.install },
    { href: '#faq', label: content.faq },
  ]

  return (
    <header
      id="top-nav"
      className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex items-center gap-2.5 text-[var(--text-primary)] transition-opacity hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M3 16.5L7.5 12L11 14L15.5 7.5L21 10.5"
                stroke="var(--signal-teal)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="15.5" cy="7.5" r="2" fill="var(--signal-green)" />
            </svg>
          </span>
          <span className="font-display text-base font-semibold tracking-tight">
            intervals-ai-coach
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Language segmented switcher */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs font-mono-tabular"
          >
            <button
              id="lang-en-btn"
              type="button"
              onClick={() => onLangChange('en')}
              className={`rounded-md px-2 py-1 font-medium transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              EN
            </button>
            <button
              id="lang-fr-btn"
              type="button"
              onClick={() => onLangChange('fr')}
              className={`rounded-md px-2 py-1 font-medium transition-colors cursor-pointer ${
                lang === 'fr'
                  ? 'bg-[var(--signal-teal-soft)] text-[var(--signal-teal)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              FR
            </button>
          </div>

          {/* Theme toggle */}
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={onThemeToggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* GitHub link */}
          <a
            id="nav-github-link"
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] sm:inline-flex"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>{content.github}</span>
          </a>

          {/* Mobile menu button */}
          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--signal-teal)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub — Misterbural/intervals-ai-coach</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
