import { useEffect, useState } from 'react'
import { ArchitectureSection } from './components/ArchitectureSection'
import { FaqFooter } from './components/FaqFooter'
import { Hero } from './components/Hero'
import { InstallGuide } from './components/InstallGuide'
import { Navbar } from './components/Navbar'
import { ReadinessSimulator } from './components/ReadinessSimulator'
import { RhythmsAndSkills } from './components/RhythmsAndSkills'
import { SportsShowcase } from './components/SportsShowcase'
import { WhySection } from './components/WhySection'
import { CONTENT, type Lang } from './i18n/content'

const LANG_KEY = 'iac-lang'
const THEME_KEY = 'iac-theme'

function getInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    if (stored === 'en' || stored === 'fr') return stored
    const browserLang = navigator.language?.toLowerCase() ?? ''
    if (browserLang.startsWith('fr')) return 'fr'
  } catch {
    // Fallback to EN
  }
  return 'en'
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {
    // Fallback to dark
  }
  return 'dark'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang)
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // Ignore storage errors
    }
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

  const t = CONTENT[lang]

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar
        lang={lang}
        onLangChange={setLang}
        theme={theme}
        onThemeToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        content={t.nav}
      />

      <main>
        <Hero content={t.hero} />
        <WhySection content={t.why} />
        <ArchitectureSection content={t.architecture} />
        <SportsShowcase content={t.sports} />
        <ReadinessSimulator content={t.readiness} />
        <RhythmsAndSkills content={t.rhythms} />
        <InstallGuide content={t.install} />
      </main>

      <FaqFooter faq={t.faq} footer={t.footer} />
    </div>
  )
}
