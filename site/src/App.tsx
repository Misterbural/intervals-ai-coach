import { useEffect, useState } from 'react'
import { FaqFooter } from './components/FaqFooter'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { InstallGuide } from './components/InstallGuide'
import { MethodologyAndLimits } from './components/MethodologyAndLimits'
import { Navbar } from './components/Navbar'
import { ReadinessSimulator } from './components/ReadinessSimulator'
import { SportsShowcase } from './components/SportsShowcase'
import { TechnicalDeepDive } from './components/TechnicalDeepDive'
import { WeeklyRhythm } from './components/WeeklyRhythm'
import { WhySection } from './components/WhySection'
import { CONTENT, type Lang } from './i18n/content'

const LANG_KEY = 'iac-lang'
const THEME_KEY = 'iac-theme'

function getInitialLang(): Lang {
  try {
    const params = new URLSearchParams(window.location.search)
    const paramLang = params.get('lang')
    if (paramLang === 'fr' || paramLang === 'en') return paramLang

    const stored = localStorage.getItem(LANG_KEY)
    if (stored === 'fr' || stored === 'en') return stored

    const browserLang = navigator.language?.toLowerCase() ?? ''
    if (browserLang.startsWith('en')) return 'en'
  } catch {
    // Fallback to FR (aligned with coach.eliottbureau.fr default meta tags)
  }
  return 'fr'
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

  const t = CONTENT[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title

    const setMeta = (selector: string, value: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector)
      if (el) el.setAttribute('content', value)
    }
    setMeta('meta[name="description"]', t.meta.description)
    setMeta('meta[property="og:title"]', t.meta.title)
    setMeta('meta[property="og:description"]', t.meta.description)

    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // Ignore storage errors
    }
  }, [lang, t.meta.description, t.meta.title])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme])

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
        {/* 4.1 Accroche */}
        <Hero content={t.hero} />
        {/* 4.2 Comment ça marche */}
        <HowItWorks content={t.howItWorks} />
        {/* 4.3 Une semaine avec le coach + Simulateur d'ajustement du matin */}
        <WeeklyRhythm lang={lang} content={t.weeklyRhythm} />
        <ReadinessSimulator lang={lang} content={t.readiness} />
        {/* 4.4 Pourquoi pas simplement un chatbot ? */}
        <WhySection content={t.why} />
        {/* 4.5 Pour quels sports */}
        <SportsShowcase content={t.sports} />
        {/* 4.6 Ce qu'il te faut, puis l'installation (Parcours A guidé + Parcours B manuel) */}
        <InstallGuide content={t.install} />
        {/* 4.7 Pour aller plus loin (technique : architecture, Skills, coach_tools.py, Gemini) */}
        <TechnicalDeepDive content={t.advanced} />
        {/* 4.8 Méthodologie et sources + 4.9 Limites et avertissements */}
        <MethodologyAndLimits methodology={t.methodology} limits={t.limits} />
      </main>

      {/* 4.10 FAQ + 4.11 À propos + Pied de page */}
      <FaqFooter lang={lang} faq={t.faq} about={t.about} footer={t.footer} />
    </div>
  )
}
