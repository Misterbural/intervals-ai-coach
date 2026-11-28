import { SITE_AUTHOR_CONTENT } from '../config/siteMedia'
import { BUILD_META } from '../generated/buildMeta'
import type { EvidenceLevel } from '../lib/evidenceLevel'

export type Lang = 'fr' | 'en'

export type SportId = 'cycling' | 'running' | 'trail' | 'swimming' | 'triathlon' | 'hyrox'

export interface SportModuleContent {
  id: SportId
  name: string
  tagline: string
  guardrails: string[]
  workoutTitle: string
  workoutDuration: string
  workoutLoad: string
  workoutText: string
}

export interface SkillCardContent {
  id: string
  zipName: string
  title: string
  cadence: string
  summary: string
  effort: 'max' | 'standard'
}

export interface InstallStepContent {
  id: string
  title: string
  duration: string
  body: string
  copyLabel?: string
  copyValue?: string
  downloadHref?: string
  downloadLabel?: string
  note?: string
  todo?: string
}

export interface SiteContent {
  meta: {
    title: string
    description: string
  }
  nav: {
    howItWorks: string
    daily: string
    sports: string
    install: string
    faq: string
    github: string
  }
  hero: {
    kicker: string
    headline: string
    subtitle: string
    ctaPrimary: string
    ctaSecondary: string
    loopCardTitle: string
    loopCardSubtitle: string
    loopSteps: { label: string; detail: string }[]
    loopFootnote: string
    calendarScreenshotAlt: string
  }
  howItWorks: {
    kicker: string
    title: string
    subtitle: string
    steps: { num: string; title: string; body: string }[]
    proofTitle: string
    proofSlots: {
      key: 'claudeChat' | 'intervalsCalendar' | 'bikeComputer'
      label: string
      caption: string
      todo?: string
    }[]
  }
  weeklyRhythm: {
    kicker: string
    title: string
    subtitle: string
    rituals: { cadence: string; title: string; desc: string }[]
    excerptTitle: string
    excerptTodo?: string
    readinessBridge: string
  }
  readiness: {
    title: string
    subtitle: string
    controlsTitle: string
    outputTitle: string
    hrvLabel: string
    hrvOptions: { value: 'normal' | 'low_short' | 'low_streak'; label: string }[]
    rhrLabel: string
    sleepLabel: string
    feelLabel: string
    feelOptions: { value: 'normal' | 'heavy'; label: string }[]
    painLabel: string
    painOptions: { value: 'none' | 'discomfort' | 'pain_illness'; label: string }[]
    recoveryWeekLabel: string
    recoveryWeekHint: string
    flagsHeading: string
    noFlags: string
    plannedLabel: string
    adaptedLabel: string
    ruleHierarchy: string
    sourceNote: string
    shortDisclaimer: string
    verdicts: {
      green: { label: string; headline: string; action: string; sessionAfter: string }
      greenRecovery: { label: string; headline: string; action: string; sessionAfter: string }
      amber: { label: string; headline: string; action: string; sessionAfter: string }
      amberPlus: { label: string; headline: string; action: string; sessionAfter: string }
      redFatigue: { label: string; headline: string; action: string; sessionAfter: string }
      redMedical: { label: string; headline: string; action: string; sessionAfter: string }
    }
    flagTexts: {
      hrvLow: string
      hrvStreak: string
      rhrTrend: string
      rhrAcute: string
      sleepLow: string
      feelHeavy: string
      discomfort: string
      painIllness: string
    }
  }
  why: {
    kicker: string
    title: string
    subtitle: string
    rows: { pitfall: string; answer: string }[]
    technicalLinkLabel: string
  }
  sports: {
    kicker: string
    title: string
    subtitle: string
    crossTrainNote: string
    toggleWorkoutShow: string
    toggleWorkoutHide: string
    copyWorkout: string
    copied: string
    items: SportModuleContent[]
  }
  install: {
    kicker: string
    title: string
    subtitle: string
    warningReminder: string
    requirementsTitle: string
    requirementsItems: { title: string; body: string; todo?: string }[]
    totalCostLabel: string
    totalCostValue: string
    tabGuided: string
    tabManual: string
    guidedIntro: string
    guidedUserTitle: string
    guidedUserItems: string[]
    guidedClaudeTitle: string
    guidedClaudeItems: string[]
    guidedPrereqTitle: string
    guidedPrereqBody: string
    guidedPrereqTodo?: string
    guidedWhereToPaste: string
    guidedPromptLabel: string
    guidedPromptTodo?: string
    guidedPromptText: string
    guidedReassurance: string
    manualDurationNote: string
    progressLabel: string
    resetLabel: string
    copy: string
    copied: string
    steps: InstallStepContent[]
  }
  advanced: {
    kicker: string
    title: string
    subtitle: string
    stats: { value: string; label: string }[]
    archTitle: string
    archSubtitle: string
    archLayers: { title: string; badges: string[]; note?: string }[]
    archPrimary: { title: string; role: string; badges: string[] }
    archSecondary: { title: string; role: string; badges: string[]; note: string }
    safeguardsOriginTitle: string
    safeguardsOriginConnector: string
    safeguardsOriginRepo: string
    sampleChart: {
      badge: string
      title: string
      subtitle: string
      plainLegend: string
      curveLegend: { ctl: string; atl: string; tsb: string }
      unitLabel: string
      weeks: { label: string; phase: string; loadLabel: string; ctl: number; tsb: number }[]
      caption: string
    }
    skillsTitle: string
    skillsSubtitle: string
    downloadAll: string
    downloadHint: string
    effortMax: string
    effortStandard: string
    skills: SkillCardContent[]
    toolsTitle: string
    toolsSubtitle: string
    toolsLinterNote: string
    toolsCommands: { cmd: string; desc: string }[]
    geminiTitle: string
    geminiSubtitle: string
    geminiCaveat: string
    geminiTodo?: string
    geminiPromptsTitle: string
    copy: string
    copied: string
    geminiPrompts: { label: string; text: string }[]
  }
  methodology: {
    kicker: string
    title: string
    subtitle: string
    scienceWatchLink: string
    generatedNote: string
    evidenceLabel: string
    evidenceLevels: Record<EvidenceLevel, string>
    evidenceDetailLabel: string | null
    sourceLinkLabel: string
    sourceLabel: string
    modelsTitle: string
    modelsBody: string
    modelsSource: string
    topicLabels: Record<string, string>
  }
  limits: {
    kicker: string
    title: string
    items: { title: string; body: string; todo?: string }[]
    privacyLinks: { label: string; href: string }[]
  }
  faq: {
    kicker: string
    title: string
    seeRequirementsLabel: string
    items: { id: string; q: string; a: string | null; linkToRequirements?: boolean; todo?: string }[]
  }
  about: {
    kicker: string
    title: string
    placeholder?: string
  }
  footer: {
    authorLabel: string
    authorTodo?: string
    updatedLabel: string
    versionLabel: string
    license: string
    links: { label: string; href: string }[]
  }
}

export const REPO_URL = 'https://github.com/Misterbural/intervals-ai-coach'
export const MCP_URL = 'https://mcp.intervals.icu/mcp'
export const SCIENCE_WATCH_URL = `${REPO_URL}/blob/main/claude-project/templates/science-watch.md`

const tMeta = BUILD_META.readinessThresholds

// Single source of truth shared between "What you need" and FAQ (§ 6)
const CLAUDE_PLAN_BODY_FR =
  'Un abonnement Claude payant est requis pour les Projets, les connecteurs personnalisés et les tâches planifiées. Les sessions en raisonnement maximal (bilan initial, brief et bilan de bloc) consomment davantage de quota.'
const CLAUDE_PLAN_BODY_EN =
  'A paid Claude subscription is required for Projects, custom connectors, and scheduled tasks. Max-reasoning sessions (initial intake, block brief, block review) consume more usage quota.'

export const CONTENT: Record<Lang, SiteContent> = {
  fr: {
    meta: {
      title: 'intervals-ai-coach — Coach d’endurance open-source basé sur Claude et Intervals.icu',
      description:
        'Un coach d’endurance open-source basé sur Claude, connecté à Intervals.icu : plan par blocs, séances écrites dans ton calendrier, calculs vérifiés.',
    },
    nav: {
      howItWorks: 'Comment ça marche',
      daily: 'Au quotidien',
      sports: 'Sports',
      install: 'Installation',
      faq: 'FAQ',
      github: 'GitHub',
    },
    hero: {
      kicker: 'Projet open-source · Licence MIT',
      headline: 'Claude devient ton coach d’endurance.',
      subtitle:
        'Il analyse tes sorties, construit ton plan par blocs et écrit tes séances directement dans ton calendrier, jusqu’à ton compteur. Le projet est gratuit et open-source : il te faut seulement un abonnement Claude et Intervals.icu Supporter. Les calculs sont faits par un vrai calculateur, pas « de tête » par l’IA.',
      ctaPrimary: 'Comment ça marche',
      ctaSecondary: 'Voir sur GitHub',
      loopCardTitle: 'De ta montre à ta prochaine séance',
      loopCardSubtitle: 'Une boucle simple, validée à chaque étape',
      loopSteps: [
        { label: 'Montre & compteur', detail: 'Sync directe (Garmin, Wahoo, Zwift…)' },
        { label: 'Intervals.icu', detail: 'Forme, fatigue & récupération' },
        { label: 'Claude', detail: 'Échange, plan par blocs & ajustements' },
        { label: 'Calendrier & compteur', detail: 'Séances écrites après ton accord' },
      ],
      loopFootnote: 'Rien n’est modifié sur ton calendrier sans ta validation explicite.',
      calendarScreenshotAlt: 'Calendrier Intervals.icu rempli avec des séances créées par le coach',
    },
    howItWorks: {
      kicker: 'En 4 étapes',
      title: 'Comment ça marche',
      subtitle:
        'Un enchaînement simple entre ta montre ou ton compteur, la plateforme d’analyse Intervals.icu et Claude.',
      steps: [
        {
          num: '01',
          title: 'Tes sorties arrivent sur Intervals.icu',
          body: 'Ta montre, ton compteur ou ton home-trainer s’y synchronise directement (pas via Strava). Intervals.icu calcule ta forme, ta fatigue et ta récupération à partir de tes sorties.',
        },
        {
          num: '02',
          title: 'Claude lit tes données',
          body: 'Grâce au connecteur officiel d’Intervals.icu : un lien sécurisé activé une seule fois, sans aucune clé technique à copier.',
        },
        {
          num: '03',
          title: 'Claude échange avec toi',
          body: 'Il prend en compte tes objectifs, tes contraintes de la semaine et ton ressenti, puis construit et ajuste ton plan par blocs.',
        },
        {
          num: '04',
          title: 'Tes séances arrivent sur ton compteur',
          body: 'Elles s’écrivent dans ton calendrier Intervals.icu et se synchronisent vers ton Garmin, Wahoo, Coros, Suunto ou Zwift. Rien n’est écrit sans ton accord.',
        },
      ],
      proofTitle: 'À quoi ça ressemble en pratique',
      proofSlots: [
        {
          key: 'claudeChat',
          label: 'Échange avec le coach dans Claude',
          caption: 'Brief de bloc : le coach chiffre le bloc semaine par semaine, donne son verdict et demande ton accord avant d’écrire quoi que ce soit.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): fournir une capture anonymisée dans site/public/screenshots/claude-chat.png'
              : undefined,
        },
        {
          key: 'intervalsCalendar',
          label: 'Calendrier Intervals.icu',
          caption: 'La semaine 1 de ce bloc, écrite par le coach dans le calendrier Intervals.icu après validation (ici, une semaine de reprise).',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): fournir une capture anonymisée dans site/public/screenshots/intervals-calendar.png'
              : undefined,
        },
        {
          key: 'bikeComputer',
          label: 'Séance affichée sur le compteur',
          caption: 'Synchronisation directe vers Garmin Edge, montre GPS ou home-trainer.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): fournir une photo ou capture dans site/public/screenshots/bike-computer.png'
              : undefined,
        },
      ],
    },
    weeklyRhythm: {
      kicker: 'Au quotidien',
      title: 'Une semaine avec le coach',
      subtitle:
        'Pas besoin de discuter des heures chaque jour : le suivi repose sur des rendez-vous courts et réguliers.',
      rituals: [
        {
          cadence: 'Une fois au départ',
          title: 'Le bilan initial',
          desc: 'Analyse de ton historique récent, entretien sur tes objectifs, ton terrain et tes contraintes, puis création de ton profil et de ta saison.',
        },
        {
          cadence: 'Toutes les 3 à 6 semaines',
          title: 'Le brief de bloc',
          desc: 'Planification du bloc semaine par semaine (charge et récupération). Seule la semaine 1 est écrite d’emblée pour s’adapter ensuite à ta vraie réponse.',
        },
        {
          cadence: 'Chaque dimanche',
          title: 'Le bilan de la semaine',
          desc: 'Analyse de ce que tu as vraiment fait (charge, respect du plan, récupération) et écriture de la semaine suivante après validation.',
        },
        {
          cadence: 'Chaque matin, à la demande',
          title: 'L’ajustement du jour',
          desc: '« Comment tu te sens ? » Si la nuit a été courte, les jambes lourdes ou l’agenda chamboulé, la séance du jour est adaptée en quelques secondes.',
        },
        {
          cadence: 'En fin de bloc',
          title: 'Tests et bilan de bloc',
          desc: 'Évaluation de tes progrès (puissance critique, vitesse critique, endurance sous fatigue) et mise à jour de tes seuils si confirmée.',
        },
        {
          cadence: 'Si un objectif change',
          title: 'La révision de saison',
          desc: 'Course ajoutée, déplacée ou blessure : recalage des blocs, de l’affûtage et des courses au calendrier.',
        },
      ],
      excerptTitle: 'Exemple d’échange réel (anonymisé)',
      excerptTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott): fournir un extrait d’échange réel anonymisé dans site/src/config/siteMedia.ts'
          : undefined,
      readinessBridge:
        'Illustration concrète : teste ci-dessous comment le coach décide lors de l’ajustement du matin.',
    },
    readiness: {
      title: 'Simulateur d’ajustement du matin',
      subtitle:
        'Bouge les curseurs de récupération et de ressenti pour voir comment le coach tranche entre séance normale, séance allégée ou repos complet — y compris la règle « Pouvoir n’est pas devoir » en semaine de récupération.',
      controlsTitle: 'Tes signaux du matin',
      outputTitle: 'Décision du coach',
      hrvLabel: `Variabilité cardiaque (HRV) sur ${tMeta.hrvWindowDays} jours vs moyenne sur ${tMeta.hrvBaselineDays} jours`,
      hrvOptions: [
        { value: 'normal', label: 'Normale' },
        { value: 'low_short', label: 'Basse (1–2 j)' },
        { value: 'low_streak', label: `Basse (${tMeta.hrvStreakDaysLabel} j)` },
      ],
      rhrLabel: `Fréquence cardiaque de repos vs moyenne (${tMeta.hrvBaselineDays} j)`,
      sleepLabel: 'Durée de sommeil cette nuit',
      feelLabel: 'Ressenti subjectif (jambes, fatigue, courbatures)',
      feelOptions: [
        { value: 'normal', label: 'Normal (1–2/5)' },
        { value: 'heavy', label: 'Lourd / Courbatures ≥ 3' },
      ],
      painLabel: 'Douleur, blessure ou maladie',
      painOptions: [
        { value: 'none', label: 'Aucun' },
        { value: 'discomfort', label: 'Gêne légère' },
        { value: 'pain_illness', label: 'Douleur / Fièvre' },
      ],
      recoveryWeekLabel: 'Semaine de récupération planifiée',
      recoveryWeekHint:
        'Règle « Pouvoir n’est pas devoir » : se sentir en forme ne transforme jamais une récup en semaine de charge.',
      flagsHeading: 'Signaux d’alerte actifs',
      noFlags: 'Aucun signal d’alerte détecté.',
      plannedLabel: 'Séance prévue',
      adaptedLabel: 'Décision prescrite',
      ruleHierarchy: 'Priorité : 1. Médical / Douleur  >  2. Plan validé  >  3. Seuils  >  4. Progression',
      sourceNote: `Seuils générés au build depuis ${BUILD_META.readinessSource} (commit ${BUILD_META.gitSha}) — exemple interactif.`,
      shortDisclaimer:
        'Rappel : ce simulateur illustre les règles du projet, mais ne constitue pas un avis médical. En cas de douleur persistante, de blessure ou de fièvre, arrête l’entraînement et consulte un médecin ou un kinésithérapeute.',
      verdicts: {
        green: {
          label: 'VERT',
          headline: 'Fais la séance prévue — sans en rajouter',
          action: 'Tous les signaux sont bons. Réalise la séance clé dans les zones prévues, avec le ravitaillement adapté.',
          sessionAfter: 'Seuil 4×8 min (75 min) — Maintenue telle quelle',
        },
        greenRecovery: {
          label: 'VERT · RÉCUP MAINTENUE',
          headline: 'Pouvoir n’est pas devoir : la semaine de récup reste facile',
          action: 'Tu te sens frais, c’est le signe que la récupération fonctionne. On garde la séance strictement facile pour assimiler la charge des semaines précédentes.',
          sessionAfter: 'Endurance facile 45 min — Aucun intervalle bonus',
        },
        amber: {
          label: 'AMBRE · 1 SIGNAL',
          headline: 'Vérification à l’échauffement avant de lancer les intervalles',
          action: 'Démarre l’échauffement normalement. Garde les intervalles seulement si les sensations et le rythme cardiaque sont normaux après 15 min ; sinon bascule en sortie facile.',
          sessionAfter: 'Conditionnel : Seuil 4×8 min si échauffement normal, sinon Facile 55 min',
        },
        amberPlus: {
          label: 'AMBRE+ · 2+ SIGNAUX',
          headline: 'Allège aujourd’hui et décale la séance clé de 1 à 2 jours',
          action: 'Plusieurs signaux de fatigue se cumulent. Remplace l’intensité par une sortie courte facile et repousse la séance clé sans créer deux jours durs de suite.',
          sessionAfter: 'Endurance facile 40–45 min · Séance clé décalée de +2 jours',
        },
        redFatigue: {
          label: 'ROUGE · FATIGUE ACCUMULÉE',
          headline: `Repos complet ou sortie très souple ≤ ${tMeta.redFatigueMaxZ1Min} min`,
          action: `${tMeta.hrvStreakDaysLabel} jours de HRV basse avec mauvais ressenti : risque de surmenage. Repos aujourd’hui et point demain ; on ne rattrape jamais une séance manquée le lendemain.`,
          sessionAfter: `Repos complet (ou sortie très souple ≤ ${tMeta.redFatigueMaxZ1Min} min sans intensité)`,
        },
        redMedical: {
          label: 'ROUGE · DOULEUR / MALADIE',
          headline: 'Arrêt complet — aucune séance, avis médical ou kiné',
          action: 'La sécurité médicale prime toujours sur le plan. Douleur localisée tendineuse ou osseuse, blessure ou fièvre : arrêt total et avis d’un professionnel de santé.',
          sessionAfter: 'ARRÊT COMPLET · Repos et avis médical ou kiné (pas de sortie facile)',
        },
      },
      flagTexts: {
        hrvLow: `HRV sur ${tMeta.hrvWindowDays} jours sous ta plage normale`,
        hrvStreak: `HRV basse depuis ${tMeta.hrvStreakDaysLabel} jours consécutifs`,
        rhrTrend: `Fréquence cardiaque de repos > +${tMeta.rhrTrendGtBpm} bpm au-dessus de ta moyenne`,
        rhrAcute: `Pic de fréquence cardiaque de repos ≥ +${tMeta.rhrAcuteGteBpm} bpm`,
        sleepLow: `Sommeil inférieur à ${tMeta.sleepLowLtHours} h`,
        feelHeavy: 'Jambes lourdes ou courbatures marquées (≥ 3/5)',
        discomfort: 'Gêne signalée sur une zone fragile',
        painIllness: 'Douleur localisée, blessure ou fièvre (priorité absolue)',
      },
    },
    why: {
      kicker: 'Ce qui change d’un chatbot',
      title: 'Pourquoi ne pas simplement demander un plan à un chatbot ?',
      subtitle:
        'Un assistant généraliste sans cadre tombe toujours dans les mêmes pièges en entraînement d’endurance.',
      rows: [
        {
          pitfall: '« Il invente tes chiffres de charge. »',
          answer: 'Les calculs de progression, de totaux hebdomadaires et de seuils sont délégués à un calculateur dédié plutôt qu’au calcul mental.',
        },
        {
          pitfall: '« Il casse la syntaxe des séances (400m en natation lu comme 400 minutes). »',
          answer: 'Chaque séance est contrôlée automatiquement avant d’être écrite, puis relue juste après pour vérifier qu’elle est bien enregistrée.',
        },
        {
          pitfall: '« Il te laisse en faire trop quand tu te sens en forme. »',
          answer: 'Des règles écrites imposent de respecter les semaines de récupération (« Pouvoir n’est pas devoir ») et une auto-critique mensuelle.',
        },
        {
          pitfall: '« Il oublie ta blessure du mois dernier. »',
          answer: 'Ton profil, tes objectifs de saison et un journal de coaching suivent chaque bloc d’une conversation à l’autre.',
        },
        {
          pitfall: '« Il travaille sur des données incomplètes (activités Strava vides). »',
          answer: 'Le système s’appuie sur la synchronisation directe montre/compteur vers Intervals.icu et signale immédiatement toute donnée manquante.',
        },
      ],
      technicalLinkLabel: 'Voir le détail technique dans « Pour aller plus loin »',
    },
    sports: {
      kicker: 'Pour quels sports',
      title: 'Six disciplines prises en charge, combinables librement',
      subtitle:
        'Tu n’actives que les sports que tu pratiques. Tu peux combiner vélo et course à pied, ou trail et home-trainer, sans faire de triathlon.',
      crossTrainNote:
        'Règle multisport : maximum 2 à 3 jours durs par semaine tous sports confondus — on ne cumule jamais deux plans indépendants sur le même corps.',
      toggleWorkoutShow: 'Voir un exemple de séance écrite dans Intervals.icu',
      toggleWorkoutHide: 'Masquer l’exemple de séance',
      copyWorkout: 'Copier la séance',
      copied: 'Copié',
      items: [
        {
          id: 'cycling',
          name: 'Cyclisme',
          tagline: 'Route, gravel, VTT et home-trainer',
          guardrails: [
            'Séparation nette entre la puissance en extérieur et sur home-trainer.',
            'Suivi de la résistance à la fatigue après plusieurs heures d’effort (durabilité).',
            'Les courses virtuelles remplacent une séance clé sans jamais s’y ajouter.',
          ],
          workoutTitle: 'Sweet Spot 4×8 min · Home-Trainer (exemple)',
          workoutDuration: '73 min',
          workoutLoad: '~74 TSS',
          workoutText: `🎯 GOAL: Développer la durabilité aérobie et la répétabilité au seuil.

🍌 FUELING: Avant : repas glucidique 2h avant
Pendant : 60 g/h en bidons + 750 ml/h électrolytes
Après : glucides + 25 g protéines sous 1h

📋 CUES: Cadence 85–95 rpm, forte ventilation, RPE 7/10. Écourter si dérive cardiaque > 5 %.

Warmup
- 15m ramp 50-75%

Main set 4x
- 8m 88-92%
- 4m 55%

Cooldown
- 10m 50%`,
        },
        {
          id: 'running',
          name: 'Course à pied',
          tagline: 'Route et piste (du 5 km au marathon)',
          guardrails: [
            'Limite les hausses brutales de la sortie longue (+10 % max par rapport aux 30 derniers jours).',
            'Progression de charge plus prudente qu’à vélo pour protéger tendons et articulations.',
            'Maximum 2 séances intenses par semaine pour la majorité des coureurs, jamais deux jours de suite.',
          ],
          workoutTitle: 'Seuil 3×8 min · Route plate (exemple)',
          workoutDuration: '58 min',
          workoutLoad: '~62 rTSS',
          workoutText: `🎯 GOAL: Améliorer l'aisance à allure seuil en contrôlant l'impact mécanique.

🍌 FUELING: Avant : collation légère 90 min avant
Pendant : eau ou 1 gel par temps chaud
Après : glucides + protéines sous 1h

📋 CUES: Foulée relâchée, respecter l'allure dès la première répétition, RPE 7,5/10.

Warmup
- 15m 70-75% LTHR

Threshold 3x
- 8m 95-100% Pace
- 3m 75% Pace

Cooldown
- 10m Z1 HR`,
        },
        {
          id: 'trail',
          name: 'Trail et ultra',
          tagline: 'Montagne, dénivelé et préparation en plaine',
          guardrails: [
            'Suit à la fois la durée et le dénivelé positif hebdomadaire.',
            'Respecte 48 h de récupération après de grosses descentes avant toute séance intense ou musculation lourde.',
            'Inclut des stratégies adaptées si tu habites loin des montagnes (tapis incliné, renforcement, stages).',
          ],
          workoutTitle: 'Montées soutenues 4×6 min · +600 m D+ (exemple)',
          workoutDuration: '75 min',
          workoutLoad: '~78 TSS',
          workoutText: `🎯 GOAL: Puissance aérobie en montée et transitions course / marche active.

🍌 FUELING: Avant : petit-déjeuner glucidique 2h avant
Pendant : 60 g/h (flasques + 1 gel), test du sac de course
Après : électrolytes + repas complet sous 90 min

📋 CUES: Viser +600 m D+, bâtons dès > 14 % de pente, descentes contrôlées.

Warmup
- 20m Z1-Z2 HR

Sustained climbs 4x
- 6m 85-92% LTHR
- 4m Z1 HR

Cooldown
- 15m Z1 HR`,
        },
        {
          id: 'swimming',
          name: 'Natation',
          tagline: 'Bassin (25 m ou 50 m) et eau libre',
          guardrails: [
            'Évite les erreurs classiques de notation entre mètres et minutes dans Intervals.icu.',
            'Place toujours les éducatifs techniques à l’échauffement quand tu es frais.',
            'Protège les épaules avec une introduction progressive des plaquettes et du volume.',
          ],
          workoutTitle: 'Seuil CSS 6×200 m · Bassin 25 m (exemple)',
          workoutDuration: '45 min',
          workoutLoad: '~52 sTSS',
          workoutText: `🎯 GOAL: Appuis propres et chronos réguliers à allure seuil natation (CSS).

🍌 FUELING: Avant : collation légère 60 min avant
Pendant : bidon 500 ml avec électrolytes au bord du bassin
Après : glucides + protéines sous 1h

📋 CUES: Coude haut sur les éducatifs ; garder un nombre de coups de bras stable sur les reps 5 et 6.

Warmup
- 300mtr Z1 Pace

Drills 4x
- 50mtr Z2 Pace
- 15s rest

Main set 6x
- 200mtr 100% Pace
- 30s rest

Cooldown
- 200mtr Z1 Pace`,
        },
        {
          id: 'triathlon',
          name: 'Triathlon',
          tagline: 'Sprint, Olympique, 70.3 et Ironman',
          guardrails: [
            'Un seul budget de jours durs sur les 3 disciplines réunies.',
            'Protège la course à pied même quand la forme vélo est très élevée.',
            'Enchaînements vélo → course ciblés (15 à 30 min) sans accumuler de fatigue inutile.',
          ],
          workoutTitle: 'Vélo 70.3 + enchaînement 20 min à pied (exemple)',
          workoutDuration: '110 min',
          workoutLoad: '~105 TSS',
          workoutText: `🎯 GOAL: Répéter l'allure 70.3, le ravitaillement à vélo et la transition vers la course.

🍌 FUELING: Avant : repas glucidique 2h30 avant
Pendant : 75 g/h à vélo, eau uniquement sur la course de 20 min
Après : glucides + 30 g protéines

📋 CUES: Ne pas partir trop vite sur les 5 premières minutes à pied ; poser la respiration.

Warmup
- 15m ramp 50-72%

Aero race-pace blocks 3x
- 20m 78-82%
- 5m 55%

Cooldown
- 10m 50%`,
        },
        {
          id: 'hyrox',
          name: 'HYROX',
          tagline: 'Open, Pro, Doubles et courses hybrides',
          guardrails: [
            'Prend en compte la fatigue musculaire des stations lourdes (traîneaux, fentes, wall balls), souvent sous-estimée par le cardio seul.',
            'Construit d’abord le moteur de course à pied plutôt que d’enchaîner des circuits maximaux.',
            'Laisse 48 h de récupération après les stations jambes lourdes avant une séance de course rapide.',
          ],
          workoutTitle: 'Course sous fatigue musculaire · Men Open (exemple)',
          workoutDuration: '58 min',
          workoutLoad: '~85 sRPE',
          workoutText: `🎯 GOAL: Course sous fatigue musculaire et tolérance au lactate aux charges Men Open.

🍌 FUELING: Avant : repas glucidique pauvre en fibres 2h avant
Pendant : 1 gel isotonique à mi-séance + électrolytes
Après : glucides + protéines sous 1h

📋 CUES: Allure maîtrisée sur les 1 km, transitions propres (< 30 s), RPE 8/10.

Warmup
12m easy jog Z1-Z2 + mobilité hanches/chevilles + 2x 100m lignes droites

Main set (4 rounds, enchaîné)
500m SkiErg @ allure course (RPE 7)
1km Run @ 95-100% allure seuil
25m Sled Push @ 152 kg (poussée régulière, pauses courtes)
1km Run @ 95-100% allure seuil

Cooldown
10m marche/trot léger + mobilité quadriceps et psoas`,
        },
      ],
    },
    install: {
      kicker: 'Mise en place',
      title: 'Ce qu’il te faut, puis l’installation',
      subtitle:
        'Le projet est gratuit et open-source, mais il s’appuie sur deux abonnements existants. Choisis ensuite entre l’installation guidée par Claude ou le guide manuel.',
      warningReminder:
        'Avant de commencer : ce système n’est pas un avis médical. Relis toujours chaque séance avant de valider son écriture dans ton calendrier, et note que tes données d’entraînement et de récupération sont transmises à Anthropic (et à Google si tu ajoutes Gemini).',
      requirementsTitle: 'Ce qu’il te faut',
      requirementsItems: [
        {
          title: 'Un abonnement Claude payant',
          body: CLAUDE_PLAN_BODY_FR,
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(vérifier): offre Claude minimale requise et tarifs actuels sur support.claude.com.'
              : undefined,
        },
        {
          title: 'Intervals.icu Supporter (4 $/mois)',
          body: 'Requis pour accéder au connecteur officiel d’Intervals.icu.',
        },
        {
          title: 'Une montre, un compteur ou un home-trainer',
          body: 'Synchronisé directement avec Intervals.icu (Garmin, Wahoo, Coros, Suunto, Polar, Zwift…). Les données de sommeil et de variabilité cardiaque (HRV) sont recommandées.',
        },
      ],
      totalCostLabel: 'Coût total indicatif',
      totalCostValue: 'Abonnement Claude + 4 $/mois (Intervals.icu Supporter)',
      tabGuided: 'A. Installation guidée par Claude (recommandé)',
      tabManual: 'B. Installation manuelle (~10 min)',
      guidedIntro:
        'Tu n’as pas besoin d’être à l’aise avec l’informatique : Claude peut réaliser l’essentiel de la configuration en utilisant Claude dans Chrome ou le navigateur intégré de l’application Claude Desktop, tout en te passant la main pour tes connexions et autorisations.',
      guidedUserTitle: 'Ce que tu fais toi-même (4 actions)',
      guidedUserItems: [
        'Créer ton compte Intervals.icu et activer l’abonnement Supporter (paiement).',
        'Connecter ta montre, ton compteur ou ton home-trainer à Intervals.icu (connexion à ton compte Garmin, Wahoo…).',
        'Te connecter et valider toi-même l’écran d’autorisation quand le connecteur demande l’accès à Intervals.icu.',
        'Valider les demandes de confirmation de Claude pendant l’installation.',
      ],
      guidedClaudeTitle: 'Ce que Claude fait pour toi',
      guidedClaudeItems: [
        'Ajouter le connecteur officiel Intervals.icu dans ses réglages.',
        'Essayer d’importer les 6 modules de suivi (Skills) — ou te guider pas à pas si l’envoi de fichiers échoue dans le navigateur.',
        'Créer ton Projet Claude, y coller les instructions et ajouter les fichiers directement depuis GitHub.',
        'Lancer le test de vérification puis démarrer ton bilan initial.',
      ],
      guidedPrereqTitle: 'Prérequis de ce parcours',
      guidedPrereqBody:
        'L’extension Claude dans Chrome ou l’application Claude Desktop (avec navigateur intégré). L’import des fichiers .zip de Skills étant l’étape la plus délicate par contrôle du navigateur, Claude peut te demander de l’importer manuellement (2 clics) en cas d’échec.',
      guidedPrereqTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(vérifier): offre requise pour le contrôle du navigateur, disponibilité de l’intégration GitHub dans les Projets (fork requis ou non sur dépôt public), et faisabilité réelle de chaque étape.'
          : undefined,
      guidedWhereToPaste:
        'Colle ce prompt dans une nouvelle conversation Claude, hors de tout Projet (il n’existe pas encore), avec Claude dans Chrome ou le navigateur intégré de l’app Claude desktop activé.',
      guidedPromptLabel: 'Prompt d’installation guidée',
      guidedPromptTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott/agent): tester ce prompt de bout en bout avant publication.'
          : undefined,
      guidedPromptText: `Aide-moi à installer le coach open-source intervals-ai-coach (https://github.com/Misterbural/intervals-ai-coach) dans mon compte Claude en utilisant le navigateur.

Règles strictes :
- Annonce chaque étape en une phrase, puis enchaîne. Ne t'arrête et ne me passe la main que pour une connexion, un mot de passe, un paiement, un écran d'autorisation ou une demande de confirmation de Claude.

Étapes à réaliser :
1. Vérifie avec moi que mon compte Intervals.icu (Supporter) est prêt et que ma montre/mon compteur y est connecté directement (pas via Strava).
2. Ajoute le connecteur officiel Intervals.icu (${MCP_URL}) dans mes réglages Claude, puis laisse-moi me connecter et approuver l'accès. Règle les outils de lecture sur "Toujours autoriser" et ceux d'écriture/suppression sur "Approbation manuelle".
3. Essaie de télécharger et d'importer les 6 archives Skills depuis le site ou le dépôt dans Claude (Customize -> Skills). Si l'import des fichiers .zip par le navigateur échoue, arrête-toi et guide-moi simplement pour le faire à la main (télécharger le pack, puis Customize -> Skills -> importer).
4. Crée un Projet Claude (par exemple "Coach endurance") et ajoute les fichiers du dépôt Misterbural/intervals-ai-coach directement depuis GitHub dans la base de connaissances du Projet (ou par import manuel si l'intégration GitHub n'est pas disponible). Sélectionne :
   - claude-project/project-instructions.md (colle aussi son contenu dans les instructions du Projet)
   - claude-project/endurance-methodology.md
   - le ou les modules correspondant à mon sport dans claude-project/sports/
   - claude-project/templates/coaching-journal.md
   - claude-project/templates/science-watch.md
   - tools/coach_tools.py
   Laisse season-goals.md de côté pour le moment afin que le bilan initial se déclenche automatiquement.
5. Ouvre une nouvelle conversation dans ce Projet pour lancer le test de vérification (lecture des 7 derniers jours sur Intervals.icu, présence des 6 Skills, test du calculateur), puis démarre mon bilan initial en français.`,
      guidedReassurance:
        'Claude n’entre jamais tes mots de passe ni tes moyens de paiement, et tu peux reprendre la main à tout moment.',
      manualDurationNote:
        'Durée estimée : environ 10 minutes pour la mise en place, puis le bilan initial (environ 5 à 10 minutes d’échange). Ta progression cochée est enregistrée dans ton navigateur.',
      progressLabel: 'Avancement',
      resetLabel: 'Réinitialiser',
      copy: 'Copier',
      copied: 'Copié',
      steps: [
        {
          id: 'supporter',
          title: '1. Préparer Intervals.icu (sync directe + Supporter)',
          duration: '2 min',
          body: 'Active Intervals.icu Supporter (4 $/mois). Connecte ta montre, ton compteur et ton home-trainer directement à Intervals.icu (pas via Strava) et active la synchronisation quotidienne de la récupération (HRV, fréquence cardiaque de repos, sommeil).',
        },
        {
          id: 'mcp',
          title: '2. Ajouter le connecteur officiel Intervals.icu dans Claude',
          duration: '2 min',
          body: 'Dans Claude → Réglages (Settings) → Connecteurs (Connectors) → Ajouter un connecteur personnalisé, nomme-le « Intervals MCP Connector », colle l’adresse ci-dessous et valide la connexion. Règle « Toujours autoriser » en lecture et « Approbation manuelle » sur l’écriture et la suppression.',
          copyLabel: 'Adresse du connecteur officiel',
          copyValue: MCP_URL,
          note: 'Si tu avais déjà un ancien connecteur Intervals.icu dans Claude, supprime-le d’abord pour éviter toute confusion.',
        },
        {
          id: 'skills',
          title: '3. Télécharger et importer les 6 Skills dans Claude',
          duration: '2 min',
          body: 'Télécharge le pack prêt à l’emploi ci-dessous, extrais les 6 fichiers .zip, puis importe-les dans Claude → Personnaliser (Customize) → Skills.',
          downloadHref: '/downloads/intervals-ai-coach-all-skills.zip',
          downloadLabel: 'Télécharger les 6 Skills (.zip)',
        },
        {
          id: 'project',
          title: '4. Créer le Projet Claude et ajouter les fichiers (via GitHub ou import)',
          duration: '3 min',
          body: 'Crée un Projet dans Claude, puis colle le contenu de claude-project/project-instructions.md dans les instructions du projet. Dans la base de connaissances (Library), ajoute directement depuis GitHub le dépôt Misterbural/intervals-ai-coach (ou importe les fichiers à la main en alternative) en sélectionnant : claude-project/project-instructions.md, endurance-methodology.md, ton ou tes modules sports, coaching-journal.md, science-watch.md et tools/coach_tools.py. Laisse season-goals.md de côté au départ pour lancer le bilan initial automatiquement.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(vérifier): vérifier la disponibilité de l’intégration GitHub selon l’offre Claude et si l’ajout fonctionne sans forker le dépôt public.'
              : undefined,
        },
        {
          id: 'intake',
          title: '5. Lancer le test de vérification puis le bilan initial',
          duration: '5–10 min',
          body: 'Ouvre une nouvelle conversation dans ton Projet et colle le message ci-dessous. Claude vérifie l’accès à Intervals.icu, les 6 Skills et le calculateur, puis commence ton bilan initial en français.',
          copyLabel: 'Message de démarrage',
          copyValue:
            'Test de vérification : lis mes 7 derniers jours sur intervals.icu, confirme que les 6 skills sont visibles et lance `python3 coach_tools.py test`. Ensuite démarre mon bilan initial en français pour construire mon profil et ma saison.',
        },
        {
          id: 'pilot',
          title: '6. Valider sur une première semaine pilote légère',
          duration: 'Semaine 1',
          body: 'Fais une première semaine volontairement légère pour vérifier la synchronisation vers ta montre ou ton compteur, la lisibilité des séances et la relecture immédiate juste après une écriture au calendrier.',
        },
      ],
    },
    advanced: {
      kicker: 'Pour aller plus loin',
      title: 'Sous le capot : architecture, outils et second avis',
      subtitle:
        'Cette section s’adresse aux profils techniques qui veulent vérifier comment fonctionnent les calculs, les garde-fous, les Skills et le mode multi-LLM.',
      stats: [
        { value: '6', label: 'Modules sports' },
        { value: String(BUILD_META.testCount), label: 'Tests unitaires Python' },
        { value: String(BUILD_META.skillCount), label: 'Skills Claude' },
        { value: '0', label: 'Serveur à héberger' },
      ],
      archTitle: 'Architecture détaillée',
      archSubtitle:
        'Intervals.icu reste la source de vérité unique ; Claude pilote le plan structuré et Gemini peut se brancher sur le même connecteur en contre-expertise — il lit notamment le Coaching file (3 notes qualitatives).',
      archLayers: [
        {
          title: '1. Capteurs (sync directe)',
          badges: ['Garmin', 'Wahoo', 'Coros', 'Suunto', 'Polar', 'Zwift', 'Concept2'],
          note: 'Pas via Strava (activités vides sur l’API).',
        },
        {
          title: '2. Intervals.icu (source de vérité)',
          badges: [
            'CTL / ATL / TSB',
            'Courbes puissance / allure',
            'Wellness HRV, FC repos & sommeil',
            'Calendrier & ATP',
            'Coaching file (3 notes)',
          ],
        },
        {
          title: '3. Connecteur MCP officiel Intervals.icu',
          badges: [MCP_URL, 'OAuth officiel', 'Supporter 4 $/mois'],
        },
      ],
      archPrimary: {
        title: 'Projet Claude (coach principal)',
        role: 'Planifie, calcule et écrit au calendrier',
        badges: [
          'Project Instructions',
          'Méthodologie + sports',
          'coach_tools.py',
          '6 Skills',
          'Tâches planifiées (Scheduled Tasks)',
        ],
      },
      archSecondary: {
        title: 'Gemini (second avis optionnel)',
        role: 'Critique le plan et répond aux questions rapides',
        badges: ['Même connecteur MCP', 'Lit calendrier & wellness', 'Lit Coaching file (3 notes)'],
        note: 'Dans le Projet Claude, les fichiers de la bibliothèque du projet font toujours foi en cas de conflit.',
      },
      safeguardsOriginTitle: 'Qui garantit quelle protection ?',
      safeguardsOriginConnector:
        'Fournis par le connecteur officiel Intervals.icu : authentification OAuth, confirmation côté serveur avant les modifications de calendrier en lot (apply_calendar_changes), suppressions, courses, réglages de seuils, bibliothèque et Coaching file.',
      safeguardsOriginRepo:
        'Fournis par ce dépôt et ses Skills : calculateur déterministe coach_tools.py, contrôle de syntaxe avant écriture (lint + preview_workout), relecture immédiate après écriture et règles anti-complaisance.',
      sampleChart: {
        badge: 'Exemple fictif',
        title: 'Exemple de projection sur un bloc de 4 semaines (3 charge + 1 récup)',
        subtitle: 'Illustration visuelle — données fictives',
        plainLegend: 'Forme = condition physique construite ; Fatigue = fatigue récente ; Fraîcheur = forme − fatigue.',
        curveLegend: {
          ctl: 'Forme (CTL)',
          atl: 'Fatigue (ATL)',
          tsb: 'Fraîcheur (TSB)',
        },
        unitLabel: 'Charge hebdomadaire (TSS)',
        weeks: [
          { label: 'Sem. 1', phase: 'Charge', loadLabel: '420 TSS', ctl: 54, tsb: -6 },
          { label: 'Sem. 2', phase: 'Charge', loadLabel: '460 TSS', ctl: 57, tsb: -9 },
          { label: 'Sem. 3', phase: 'Charge', loadLabel: '495 TSS', ctl: 61, tsb: -11 },
          { label: 'Sem. 4', phase: 'Récup', loadLabel: '310 TSS', ctl: 58, tsb: +7 },
        ],
        caption:
          'Exemple illustratif : progression encadrée sur 3 semaines puis allègement planifié en semaine 4 pour assimiler la charge.',
      },
      skillsTitle: `Les ${BUILD_META.skillCount} Skills Claude (prêts à importer)`,
      skillsSubtitle:
        'Chaque rituel est isolé dans son propre fichier SKILL.md chargé à la demande. Les archives sont générées automatiquement au build depuis le dépôt.',
      downloadAll: 'Télécharger les 6 Skills (.zip)',
      downloadHint: `Générés depuis skills/*/SKILL.md (commit ${BUILD_META.gitSha}) — sans avoir besoin de Python en local.`,
      effortMax: 'Raisonnement max',
      effortStandard: 'Standard',
      skills: [
        {
          id: 'coach-initial-intake',
          zipName: 'coach-initial-intake.zip',
          title: 'Bilan initial',
          cadence: 'Au départ',
          summary: 'Analyse 3 mois d’historique, interviewe l’athlète et génère profil, saison et Coaching file optionnel.',
          effort: 'max',
        },
        {
          id: 'coach-block-brief',
          zipName: 'coach-block-brief.zip',
          title: 'Brief de bloc',
          cadence: 'Toutes les 3–6 sem.',
          summary: 'Calcule les cibles (targets + check-plan), remplit l’ATP, écrit la semaine 1 via apply_calendar_changes.',
          effort: 'max',
        },
        {
          id: 'coach-weekly-review',
          zipName: 'coach-weekly-review.zip',
          title: 'Bilan hebdomadaire',
          cadence: 'Chaque dimanche',
          summary: 'Analyse respect du plan, HRV, monotonie et durabilité ; écrit la semaine suivante à ±5 % ; auto-critique mensuelle.',
          effort: 'standard',
        },
        {
          id: 'coach-daily-adjustment',
          zipName: 'coach-daily-adjustment.zip',
          title: 'Ajustement du jour',
          cadence: 'À la demande',
          summary: 'Applique les règles Vert / Ambre / Ambre+ / Rouge et met à jour la séance du jour par ID après validation.',
          effort: 'standard',
        },
        {
          id: 'coach-block-review',
          zipName: 'coach-block-review.zip',
          title: 'Bilan de fin de bloc',
          cadence: 'Fin de bloc',
          summary: 'Lance CP / CS / CSS / HYROX et durabilité, vérifie la progression réelle et clôture le journal de bloc.',
          effort: 'max',
        },
        {
          id: 'coach-season-revision',
          zipName: 'coach-season-revision.zip',
          title: 'Révision de saison',
          cadence: 'Objectif modifié',
          summary: 'Vérifie la faisabilité (rampe CTL), rétro-planifie les blocs, projette la TSB d’affûtage et met à jour l’ATP.',
          effort: 'max',
        },
      ],
      toolsTitle: `Calculateur déterministe : tools/coach_tools.py (v${BUILD_META.coachToolsVersion})`,
      toolsSubtitle: `Script Python 3 zéro dépendance avec ${BUILD_META.testCount} tests unitaires intégrés. Les métriques calculées par Intervals.icu restent toujours la référence.`,
      toolsLinterNote:
        'Avant chaque écriture, les séances passent par coach_tools.py lint (qui attrape notamment 400m vs 400mtr en natation, les parenthèses ou les écarts de durée) et par preview_workout quand le connecteur le propose.',
      toolsCommands: [
        { cmd: 'targets', desc: 'Cibles de charge du bloc (3:1 / 2:1, rampe CTL, semaines stage)' },
        { cmd: 'check-plan', desc: 'Garde-fous : sauts, affûtage, jours durs, Frandsen +10 % et D+' },
        { cmd: 'rebalance', desc: 'Ajuste une séance facile pour rester à ±5 % de la cible hebdo' },
        { cmd: 'lint', desc: 'Contrôle la syntaxe vélo, course, trail, natation (mtr), HYROX et force' },
        { cmd: 'wellness', desc: 'HRV ln(rMSSD) 7 j vs base 28 j non chevauchante et pics FC repos' },
        { cmd: 'monotony', desc: 'Monotonie et contrainte de Foster + jours durs consécutifs' },
        { cmd: 'cp / cs / css', desc: 'Calculateurs de seuils cyclisme, course à pied et natation' },
        { cmd: 'hyrox / durability', desc: 'Analyse splits HYROX et rétention de puissance sous fatigue (kJ)' },
      ],
      geminiTitle: 'Contre-expertise optionnelle avec Gemini',
      geminiSubtitle:
        'Claude reste ton seul coach qui planifie. Tu peux connecter Gemini au même connecteur MCP officiel (via gemini.google.com sur navigateur web) pour auditer un bloc ou poser une question critique.',
      geminiCaveat:
        'Prudence sur l’écriture : la Note 3 du Coaching file (claude-project/templates/intervals-coaching-file.md) demande aux assistants externes de ne rien modifier, mais une consigne texte est une convention, pas un verrou technique. Lors de la connexion OAuth de Gemini, décoche les permissions d’écriture si l’écran d’autorisation le permet.',
      geminiTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(vérifier): tester sur l’écran OAuth d’Intervals.icu quelles permissions d’écriture peuvent réellement être décochées.'
          : undefined,
      geminiPromptsTitle: 'Prompts de contre-expertise prêts à copier dans Gemini',
      copy: 'Copier',
      copied: 'Copié',
      geminiPrompts: [
        {
          label: 'Audit de plan de bloc',
          text: '@Intervals MCP Connector Lis mon Coaching file, mon calendrier à venir et mes 4 dernières semaines de charge/wellness. Agis comme un coach extérieur exigeant : quels sont les 2–3 plus gros risques ou points faibles de mon bloc à venir ? Challenge la répartition d’intensité, le placement des récups et la progression.',
        },
        {
          label: 'Contrôle fatigue mi-bloc',
          text: '@Intervals MCP Connector Lis mon Coaching file, mes 14 derniers jours d’activités et mes tendances wellness (sommeil, HRV, FC repos, forme). Vois-tu des signes précoces de fatigue accumulée ou de monotonie que mon plan sous-estimerait ?',
        },
        {
          label: 'Analyse d’une séance clé',
          text: '@Intervals MCP Connector Analyse en détail ma dernière séance clé (intervalles, dérive cardiaque/découplage, perte de puissance/allure) au regard de mes objectifs dans le Coaching file. Quel est le principal facteur limitant révélé et quelle question précise dois-je poser à mon coach dimanche ?',
        },
        {
          label: 'Vérification affûtage pré-course',
          text: '@Intervals MCP Connector Compare ma trajectoire de fitness/forme actuelle et mon calendrier d’affûtage aux exigences de ma course A dans le Coaching file. Le volume baisse-t-il assez tout en préservant la fraîcheur et la vivacité ?',
        },
      ],
    },
    methodology: {
      kicker: 'Méthodologie et sources',
      title: 'Références scientifiques extraites du dépôt',
      subtitle:
        'Chaque référence ci-dessous est générée automatiquement au build depuis science-watch.md dans le dépôt, sans ajout ni réécriture manuelle.',
      scienceWatchLink: 'Consulter science-watch.md sur GitHub',
      generatedNote: `Généré au build depuis ${BUILD_META.scienceWatchSource} (commit ${BUILD_META.gitSha}).`,
      evidenceLabel: 'Niveau de preuve',
      evidenceLevels: {
        strong: 'Fort',
        'moderate-to-strong': 'Modéré à fort',
        moderate: 'Modéré',
        'low-to-moderate': 'Faible à modéré',
        low: 'Faible',
        mixed: 'Variable selon le point',
      },
      evidenceDetailLabel: 'Détail (en anglais, tel que dans le dépôt)',
      sourceLinkLabel: 'Voir dans le dépôt',
      sourceLabel: 'Sources (science-watch.md)',
      modelsTitle: 'Modèles de seuils à deux efforts (CP/W′, CS/D′, CSS)',
      modelsBody:
        'Les calculs de Puissance Critique (CP/W′), Vitesse Critique (CS/D′) et Critical Swim Speed (CSS) sont implémentés dans tools/coach_tools.py et documentés dans les modules sports du dépôt.',
      modelsSource: 'claude-project/sports/cycling.md, running.md, swimming.md & endurance-methodology.md',
      topicLabels: {
        'carbohydrate-intake-during-exercise': 'Apports glucidiques pendant l’effort',
        'pre-session-fueling': 'Nutrition avant la séance',
        'energy-availability-reds': 'Disponibilité énergétique (REDs)',
        'strength-training-plyometrics-for-endurance': 'Renforcement musculaire et pliométrie',
        'intensity-distribution': 'Répartition d’intensité',
        tapering: 'Affûtage (taper)',
        'durability-fatigue-resistance': 'Durabilité (résistance à la fatigue)',
        'hrv-resting-hr-daily-readiness': 'HRV et fréquence cardiaque de repos (readiness)',
        'monotony-strain-exclusion-of-acwr': 'Monotonie, contrainte de Foster et exclusion de l’ACWR',
        'running-overuse-injury-risk-single-session-distance-spikes':
          'Risque de blessure en course à pied (hausses de distance en une séance)',
        'heat-acclimation': 'Chaleur et acclimatation',
        'hyrox-physiological-demands-pacing': 'Exigences physiologiques et gestion d’allure HYROX',
      },
    },
    limits: {
      kicker: 'Limites et transparence',
      title: 'Ce que cet outil ne remplace pas',
      items: [
        {
          title: 'Ce n’est pas un avis médical',
          body: 'Cet outil ne remplace ni un médecin, ni un kinésithérapeute, ni un coach humain. En cas de douleur, de blessure, de maladie ou de symptôme inhabituel, arrête l’entraînement et consulte un professionnel.',
        },
        {
          title: 'Claude peut se tromper',
          body: 'Même avec des calculs vérifiés et un contrôle de syntaxe, une erreur reste possible : relis toujours chaque séance (date, durée, intensité) avant de valider son écriture au calendrier.',
        },
        {
          title: 'Statut du projet',
          body: 'Projet personnel open-source en évolution, qui n’a pas encore été éprouvé sur une saison complète par plusieurs athlètes.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): valider la formulation exacte du statut du projet.'
              : undefined,
        },
        {
          title: 'Données personnelles et confidentialité',
          body: 'En utilisant ce système, tes données d’entraînement et de santé (HRV, sommeil, blessures signalées, notes) sont transmises à Anthropic pour Claude, ainsi qu’à Google si tu branches Gemini en second avis. Vérifie leurs politiques de confidentialité avant de connecter ton compte.',
        },
      ],
      privacyLinks: [
        { label: 'Politique de confidentialité Anthropic (Claude)', href: 'https://www.anthropic.com/privacy' },
        { label: 'Confidentialité Google (Gemini)', href: 'https://policies.google.com/privacy' },
        { label: 'Confidentialité Intervals.icu', href: 'https://intervals.icu/privacy-policy' },
      ],
    },
    faq: {
      kicker: 'Questions fréquentes',
      title: 'FAQ',
      seeRequirementsLabel: 'Voir la section « Ce qu’il te faut »',
      items: [
        {
          id: 'free',
          q: 'Le connecteur officiel d’Intervals.icu est-il gratuit ?',
          a: 'Non : il est inclus dans l’abonnement Intervals.icu Supporter (4 $/mois), et un abonnement Claude payant reste nécessaire en plus pour faire tourner le Projet. (L’ancien serveur communautaire hhopke/intervals-icu-mcp v5.10.0, archivé en novembre 2026, fonctionne encore localement avec une clé API mais ne reçoit plus de mises à jour ni de correctifs.)',
        },
        {
          id: 'claude-plan',
          q: 'Quel abonnement Claude faut-il ?',
          a: CLAUDE_PLAN_BODY_FR,
          linkToRequirements: true,
        },
        {
          id: 'strava',
          q: 'Pourquoi ne pas passer par Strava pour synchroniser mes sorties ?',
          a: 'Les conditions API de Strava empêchent Intervals.icu de transmettre les activités venant de Strava aux outils externes : elles apparaissent comme des coquilles vides. Connecte Garmin, Wahoo, Coros, Suunto, Polar, Zwift ou Concept2 directement à Intervals.icu (tu peux garder Strava à côté pour le partage social).',
        },
        {
          id: 'french',
          q: 'Le coach fonctionne-t-il entièrement en français ?',
          a: 'Oui. Même si les fichiers du dépôt sont rédigés en anglais, il suffit d’indiquer ta langue au bilan initial. Toutes les réponses, fichiers générés et séances dans Intervals.icu seront en français.',
        },
        {
          id: 'multisport',
          q: 'Puis-je combiner deux sports (ex. vélo et course) sans faire de triathlon ?',
          a: 'Oui. Active simplement les deux modules correspondants. Le coach unifie ton budget de jours durs (2 à 3 par semaine maximum au total) tout en gardant des seuils et protections séparés pour chaque discipline.',
        },
        {
          id: 'conflict',
          q: 'Le Coaching file d’Intervals.icu risque-t-il d’entrer en conflit avec mon Projet Claude ?',
          a: 'Non. Les instructions du Projet précisent que dans Claude, les fichiers de la bibliothèque du Projet font toujours foi. Le Coaching file reste un miroir qualitatif court (3 notes, sans chiffres ni liste de séances), mis à jour uniquement aux 4 grands jalons.',
        },
        {
          id: 'coach',
          q: 'Je suis coach, est-ce que je peux l’utiliser pour mes athlètes ?',
          a: 'Le connecteur officiel gère les athlètes coachés, mais chaque athlète a besoin de son propre abonnement Supporter, et le dépôt est pensé pour un athlète par projet. Le plus simple : chaque athlète installe son propre projet sur son compte Claude, et t’ajoute comme coach dans Intervals.icu pour que tu gardes un œil sur son plan.',
        },
        {
          id: 'share',
          q: 'Je peux partager mon Projet Claude avec quelqu’un ?',
          a: 'Pas sur les offres individuelles : le partage de projets est réservé aux offres Team et Enterprise. De plus, la connexion au connecteur Intervals.icu reste strictement personnelle.',
        },
        {
          id: 'power-meter',
          q: 'Ça marche sans capteur de puissance ?',
          a: SITE_AUTHOR_CONTENT.faqPowerMeter?.fr ?? null,
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): compléter faqPowerMeter dans site/src/config/siteMedia.ts.'
              : undefined,
        },
        {
          id: 'weekly-time',
          q: 'Combien de temps par semaine faut-il y consacrer ?',
          a: SITE_AUTHOR_CONTENT.faqWeeklyTime?.fr ?? null,
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): compléter faqWeeklyTime dans site/src/config/siteMedia.ts.'
              : undefined,
        },
        {
          id: 'medical',
          q: 'Est-ce un avis médical ?',
          a: 'Non. C’est un outil expérimental d’organisation et d’aide à la décision sportive. Les recommandations d’un médecin ou d’un kinésithérapeute priment toujours sur le plan.',
        },
      ],
    },
    about: {
      kicker: 'À propos',
      title: 'Qui est derrière ce projet ?',
      placeholder:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott): renseigner aboutText dans site/src/config/siteMedia.ts (qui est derrière le projet, pourquoi il existe, usage réel).'
          : undefined,
    },
    footer: {
      authorLabel: 'Auteur',
      authorTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott): renseigner author dans site/src/config/siteMedia.ts.'
          : undefined,
      updatedLabel: 'Dernière mise à jour',
      versionLabel: 'Version des Skills / dépôt',
      license: 'Distribué sous licence MIT · Open-source.',
      links: [
        { label: 'Dépôt GitHub', href: REPO_URL },
        { label: 'Connecteur MCP Intervals.icu', href: 'https://www.intervals.icu/connector/' },
        { label: 'Licence MIT', href: `${REPO_URL}/blob/main/LICENSE` },
      ],
    },
  },

  en: {
    meta: {
      title: 'intervals-ai-coach — Open-Source Endurance Coach powered by Claude and Intervals.icu',
      description:
        'An open-source endurance coach powered by Claude and connected to Intervals.icu: block plans, workouts written to your calendar, verified calculations.',
    },
    nav: {
      howItWorks: 'How it works',
      daily: 'Daily use',
      sports: 'Sports',
      install: 'Install',
      faq: 'FAQ',
      github: 'GitHub',
    },
    hero: {
      kicker: 'Open-Source Project · MIT License',
      headline: 'Claude becomes your endurance coach.',
      subtitle:
        'It analyzes your workouts, builds your block plan, and writes sessions straight to your calendar — synced to your bike computer or watch. The project itself is free and open-source: you only need a Claude subscription and Intervals.icu Supporter. All math runs in a real calculator, never “in the AI’s head”.',
      ctaPrimary: 'How it works',
      ctaSecondary: 'View on GitHub',
      loopCardTitle: 'From your watch to your next workout',
      loopCardSubtitle: 'One clear loop, approved at every step',
      loopSteps: [
        { label: 'Watch & head unit', detail: 'Direct sync (Garmin, Wahoo, Zwift…)' },
        { label: 'Intervals.icu', detail: 'Fitness, fatigue & recovery' },
        { label: 'Claude', detail: 'Check-ins, block plans & adjustments' },
        { label: 'Calendar & device', detail: 'Workouts written after your approval' },
      ],
      loopFootnote: 'Nothing is written to your calendar without your explicit approval.',
      calendarScreenshotAlt: 'Intervals.icu calendar populated with workouts written by the coach',
    },
    howItWorks: {
      kicker: 'In 4 steps',
      title: 'How it works',
      subtitle:
        'A straightforward loop between your watch or bike computer, the Intervals.icu training platform, and Claude.',
      steps: [
        {
          num: '01',
          title: 'Your workouts sync to Intervals.icu',
          body: 'Your watch, bike computer, or smart trainer syncs directly (not through Strava). Intervals.icu computes your fitness, fatigue, and recovery from your workouts.',
        },
        {
          num: '02',
          title: 'Claude reads your data',
          body: 'Through the official Intervals.icu connector: a secure one-time sign-in with no API keys to copy.',
        },
        {
          num: '03',
          title: 'Claude plans with you',
          body: 'It weighs your goals, weekly schedule, and how you feel to build and adapt your training block by block.',
        },
        {
          num: '04',
          title: 'Workouts land on your device',
          body: 'Approved sessions are written to your Intervals.icu calendar and sync to Garmin, Wahoo, Coros, Suunto, or Zwift. Nothing is written without your approval.',
        },
      ],
      proofTitle: 'What it looks like in practice',
      proofSlots: [
        {
          key: 'claudeChat',
          label: 'Coaching conversation in Claude',
          caption: 'Block brief: the coach sizes the block week by week, gives a verdict, and asks for your approval before writing anything.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): provide an anonymized screenshot at site/public/screenshots/claude-chat.png'
              : undefined,
        },
        {
          key: 'intervalsCalendar',
          label: 'Intervals.icu calendar',
          caption: 'Week 1 of that block, written by the coach to the Intervals.icu calendar after approval (here, a return-to-training week).',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): provide an anonymized screenshot at site/public/screenshots/intervals-calendar.png'
              : undefined,
        },
        {
          key: 'bikeComputer',
          label: 'Workout on the bike computer',
          caption: 'Direct sync to Garmin Edge, GPS watch, or smart trainer.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): provide a photo or screenshot at site/public/screenshots/bike-computer.png'
              : undefined,
        },
      ],
    },
    weeklyRhythm: {
      kicker: 'Daily routine',
      title: 'A week with the coach',
      subtitle:
        'No need to chat for hours every day — the system runs on short, predictable check-ins.',
      rituals: [
        {
          cadence: 'Once at setup',
          title: 'Initial intake',
          desc: 'Reviews your recent history, interviews your goals, terrain, and constraints, then drafts your profile and season framework.',
        },
        {
          cadence: 'Every 3 to 6 weeks',
          title: 'Block brief',
          desc: 'Designs the full block week by week (load and recovery). Only Week 1 is written upfront so later weeks adapt to real response.',
        },
        {
          cadence: 'Every Sunday',
          title: 'Weekly review',
          desc: 'Reviews what you actually completed (load, compliance, recovery) and writes next week after your approval.',
        },
        {
          cadence: 'Any morning, on demand',
          title: 'Daily adjustment',
          desc: '“How are you feeling today?” Poor sleep, heavy legs, or a busy day — today’s workout adjusts in seconds.',
        },
        {
          cadence: 'End of block',
          title: 'Tests & block review',
          desc: 'Evaluates real progress (critical power, critical speed, durability) and updates thresholds when confirmed.',
        },
        {
          cadence: 'When goals change',
          title: 'Season revision',
          desc: 'New race, date change, or injury: recalculates blocks, taper, and calendar events.',
        },
      ],
      excerptTitle: 'Real anonymized conversation excerpt',
      excerptTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott): provide a real anonymized conversation excerpt in site/src/config/siteMedia.ts'
          : undefined,
      readinessBridge:
        'Live illustration: test below how the coach decides during a morning check-in.',
    },
    readiness: {
      title: 'Morning adjustment simulator',
      subtitle:
        'Move the morning recovery and feel inputs below to see how the coach decides between normal execution, scaling down, or full rest — including the “Can vs Should” rule during recovery weeks.',
      controlsTitle: 'Morning inputs',
      outputTitle: 'Coach decision',
      hrvLabel: `${tMeta.hrvWindowDays}-day heart-rate variability (HRV) vs ${tMeta.hrvBaselineDays}-day normal range`,
      hrvOptions: [
        { value: 'normal', label: 'Normal' },
        { value: 'low_short', label: 'Low (1–2 d)' },
        { value: 'low_streak', label: `Low (${tMeta.hrvStreakDaysLabel} d)` },
      ],
      rhrLabel: `Resting heart rate vs ${tMeta.hrvBaselineDays}-day average`,
      sleepLabel: 'Last night sleep duration',
      feelLabel: 'Subjective feel (legs, fatigue, soreness)',
      feelOptions: [
        { value: 'normal', label: 'Normal (1–2/5)' },
        { value: 'heavy', label: 'Heavy / Soreness ≥ 3' },
      ],
      painLabel: 'Pain, injury, or illness',
      painOptions: [
        { value: 'none', label: 'None' },
        { value: 'discomfort', label: 'Mild discomfort' },
        { value: 'pain_illness', label: 'Pain / Fever' },
      ],
      recoveryWeekLabel: 'Scheduled recovery week',
      recoveryWeekHint: '“Can vs Should” rule: feeling fresh never turns a recovery week into a load week.',
      flagsHeading: 'Active warning flags',
      noFlags: 'No warning flags detected.',
      plannedLabel: 'Planned session',
      adaptedLabel: 'Prescribed decision',
      ruleHierarchy: 'Priority: 1. Medical / Pain  >  2. Validated plan  >  3. Thresholds  >  4. Progression',
      sourceNote: `Thresholds generated at build time from ${BUILD_META.readinessSource} (commit ${BUILD_META.gitSha}) — interactive example.`,
      shortDisclaimer:
        'Reminder: this simulator illustrates the project rules and is not medical advice. For persistent pain, injury, or fever, stop training and consult a doctor or physiotherapist.',
      verdicts: {
        green: {
          label: 'GREEN',
          headline: 'Execute as planned — do not add bonus volume',
          action: 'All signals are clear. Complete the scheduled key session within target zones with planned fueling.',
          sessionAfter: 'Threshold 4×8 min (75 min) — Unchanged',
        },
        greenRecovery: {
          label: 'GREEN · RECOVERY HELD',
          headline: 'Can vs Should: feeling fresh never overrides a recovery week',
          action: 'Feeling fresh means recovery is working. Keep today strictly easy so prior weeks absorb properly.',
          sessionAfter: 'Easy aerobic 45 min — No bonus intervals',
        },
        amber: {
          label: 'AMBER · 1 FLAG',
          headline: 'Warmup check before starting intervals',
          action: 'Begin the warmup normally. Keep the key intervals only if feel and heart rate are normal after 15 min; otherwise switch to easy endurance.',
          sessionAfter: 'Conditional: Threshold 4×8 min if warmup feels normal, else Easy 55 min',
        },
        amberPlus: {
          label: 'AMBER+ · 2+ FLAGS',
          headline: 'Scale down today and shift the key session 1–2 days',
          action: 'Multiple recovery flags are active. Swap intensity for short easy endurance and move the key workout without creating back-to-back hard days.',
          sessionAfter: 'Easy aerobic 40–45 min · Key session moved +2 days',
        },
        redFatigue: {
          label: 'RED · ACCUMULATED FATIGUE',
          headline: `Full rest or optional very easy spin ≤ ${tMeta.redFatigueMaxZ1Min} min`,
          action: `${tMeta.hrvStreakDaysLabel} consecutive days of low HRV with poor feel signal overreaching risk. Rest today and reassess tomorrow; never make up missed intervals the next day.`,
          sessionAfter: `Full rest (or optional ≤ ${tMeta.redFatigueMaxZ1Min} min very easy spin, zero intensity)`,
        },
        redMedical: {
          label: 'RED · PAIN / ILLNESS',
          headline: 'Full stop — no easy session, consult a doctor or physio',
          action: 'Medical safety always overrides the plan. Localized tendon or bone pain, injury, or fever requires stopping and seeking professional advice.',
          sessionAfter: 'FULL STOP · Rest and medical/physio clearance required (no easy session)',
        },
      },
      flagTexts: {
        hrvLow: `${tMeta.hrvWindowDays}-day HRV below your normal range`,
        hrvStreak: `HRV suppressed for ${tMeta.hrvStreakDaysLabel} consecutive days`,
        rhrTrend: `Resting heart rate > +${tMeta.rhrTrendGtBpm} bpm above baseline`,
        rhrAcute: `Resting heart rate spike ≥ +${tMeta.rhrAcuteGteBpm} bpm`,
        sleepLow: `Sleep below ${tMeta.sleepLowLtHours} h`,
        feelHeavy: 'Heavy legs or marked soreness (≥ 3/5)',
        discomfort: 'Discomfort flagged on a sensitive area',
        painIllness: 'Localized pain, injury, or fever (top priority)',
      },
    },
    why: {
      kicker: 'Beyond a plain chatbot',
      title: 'Why not just ask a chatbot for a training plan?',
      subtitle:
        'A plain chat window without guardrails runs into the same predictable endurance coaching pitfalls.',
      rows: [
        {
          pitfall: '“It makes up your training load numbers.”',
          answer: 'Load progression, weekly sums, and threshold calculations run through a dedicated calculator instead of mental math.',
        },
        {
          pitfall: '“It breaks workout syntax (400m in swim parsed as 400 minutes).”',
          answer: 'Every workout is checked automatically before writing, then read back right after to confirm it saved cleanly.',
        },
        {
          pitfall: '“It lets you do too much when you feel fresh.”',
          answer: 'Written rules protect scheduled recovery weeks (“Can vs Should”) and add a monthly critical self-review.',
        },
        {
          pitfall: '“It forgets last month’s injury.”',
          answer: 'Your profile, season goals, and coaching journal carry context from one block and thread to the next.',
        },
        {
          pitfall: '“It works off incomplete data (empty Strava activities).”',
          answer: 'Uses direct watch/head-unit sync into Intervals.icu and flags missing data before making recommendations.',
        },
      ],
      technicalLinkLabel: 'See technical details in “Go deeper”',
    },
    sports: {
      kicker: 'Supported sports',
      title: 'Six dedicated sport modules, combined freely',
      subtitle:
        'Enable only the sports you train. Mix cycling and running, or trail and indoor trainer, without needing triathlon.',
      crossTrainNote:
        'Multi-sport rule: max 2–3 hard days per week across all sports combined — never stack two independent plans on one body.',
      toggleWorkoutShow: 'Show an example workout written to Intervals.icu',
      toggleWorkoutHide: 'Hide example workout',
      copyWorkout: 'Copy workout',
      copied: 'Copied',
      items: [
        {
          id: 'cycling',
          name: 'Cycling',
          tagline: 'Road, gravel, MTB & indoor trainer',
          guardrails: [
            'Keeps outdoor and indoor trainer power thresholds cleanly separated.',
            'Tracks fatigue resistance after prolonged work (durability).',
            'Virtual races replace a key session rather than stacking on top of one.',
          ],
          workoutTitle: 'Sweet Spot 4×8 min · Indoor Trainer (sample)',
          workoutDuration: '73 min',
          workoutLoad: '~74 TSS',
          workoutText: `🎯 GOAL: Build aerobic durability and threshold repeatability.

🍌 FUELING: Before: carb-rich meal 2h prior
During: 60 g/h liquid carbs + 750 ml/h electrolytes
After: carbs + 25 g protein within 1h

📋 CUES: Cadence 85–95 rpm, strong airflow, RPE 7/10. Shorten if HR drifts > 5%.

Warmup
- 15m ramp 50-75%

Main set 4x
- 8m 88-92%
- 4m 55%

Cooldown
- 10m 50%`,
        },
        {
          id: 'running',
          name: 'Running',
          tagline: 'Road & track (5K to Marathon)',
          guardrails: [
            'Caps single-session distance spikes (+10% max vs your longest run in the past 30 days).',
            'More conservative load progression than cycling to protect tendons and bones.',
            'Max 2 quality sessions per week for most runners, never back-to-back.',
          ],
          workoutTitle: 'Threshold 3×8 min · Flat Road (sample)',
          workoutDuration: '58 min',
          workoutLoad: '~62 rTSS',
          workoutText: `🎯 GOAL: Raise threshold lactate clearance while keeping mechanical impact controlled.

🍌 FUELING: Before: light low-fiber snack 90m prior
During: water or 1 gel in warm conditions
After: carbs + protein within 1h

📋 CUES: Relaxed stride, stay strictly on pace from rep 1, RPE 7.5/10.

Warmup
- 15m 70-75% LTHR

Threshold 3x
- 8m 95-100% Pace
- 3m 75% Pace

Cooldown
- 10m Z1 HR`,
        },
        {
          id: 'trail',
          name: 'Trail & Ultra',
          tagline: 'Mountain, vertical gain & flatlander prep',
          guardrails: [
            'Tracks both weekly duration and weekly vertical gain.',
            'Keeps a 48h buffer after big descents before intense intervals or heavy leg strength.',
            'Includes practical strategies if you live far from mountains (incline treadmill, eccentric strength, camps).',
          ],
          workoutTitle: 'Sustained Climbs 4×6 min · +600 m vert (sample)',
          workoutDuration: '75 min',
          workoutLoad: '~78 TSS',
          workoutText: `🎯 GOAL: Uphill aerobic power and smooth running/power-hiking transitions.

🍌 FUELING: Before: carb breakfast 2h prior
During: 60 g/h (flasks + 1 gel), practice race vest
After: electrolytes + full meal within 90m

📋 CUES: Target +600 m vert, poles above 14% grade, controlled descents.

Warmup
- 20m Z1-Z2 HR

Sustained climbs 4x
- 6m 85-92% LTHR
- 4m Z1 HR

Cooldown
- 15m Z1 HR`,
        },
        {
          id: 'swimming',
          name: 'Swimming',
          tagline: 'Pool (25 m / 50 m) & open water',
          guardrails: [
            'Prevents classic meter-vs-minute syntax bugs in Intervals.icu.',
            'Always places technique drills fresh during warmup.',
            'Protects shoulders with conservative volume and hand-paddle progression.',
          ],
          workoutTitle: 'CSS Threshold 6×200 m · 25 m Pool (sample)',
          workoutDuration: '45 min',
          workoutLoad: '~52 sTSS',
          workoutText: `🎯 GOAL: Clean stroke mechanics and steady splits at Critical Swim Speed.

🍌 FUELING: Before: light snack 60m prior
During: 500 ml bottle with electrolytes on pool deck
After: carbs + protein within 1h

📋 CUES: High-elbow catch on drills; hold stroke count steady across reps 5–6.

Warmup
- 300mtr Z1 Pace

Drills 4x
- 50mtr Z2 Pace
- 15s rest

Main set 6x
- 200mtr 100% Pace
- 30s rest

Cooldown
- 200mtr Z1 Pace`,
        },
        {
          id: 'triathlon',
          name: 'Triathlon',
          tagline: 'Sprint, Olympic, 70.3 & Ironman',
          guardrails: [
            'One shared hard-day budget across all three disciplines.',
            'Protects running tendons even when cycling fitness is very high.',
            'Targeted 15–30 min bike-to-run bricks without unnecessary fatigue.',
          ],
          workoutTitle: '70.3 Bike + 20 min Brick Run (sample)',
          workoutDuration: '110 min',
          workoutLoad: '~105 TSS',
          workoutText: `🎯 GOAL: Rehearse 70.3 pacing, on-bike fueling, and controlled cadence off the bike.

🍌 FUELING: Before: carb meal 2.5h prior
During: 75 g/h on bike, water only on 20m brick run
After: carbs + 30 g protein

📋 CUES: Do not surge the first 5 min off the bike; settle breathing early.

Warmup
- 15m ramp 50-72%

Aero race-pace blocks 3x
- 20m 78-82%
- 5m 55%

Cooldown
- 10m 50%`,
        },
        {
          id: 'hyrox',
          name: 'HYROX',
          tagline: 'Open, Pro, Doubles & Hybrid Racing',
          guardrails: [
            'Accounts for heavy local muscle fatigue on sleds, lunges, and wall balls that heart-rate load alone underestimates.',
            'Builds the aerobic running engine first instead of stacking max circuits all week.',
            'Leaves 48h recovery after heavy lower-body stations before fast running.',
          ],
          workoutTitle: 'Compromised Running · Men Open (sample)',
          workoutDuration: '58 min',
          workoutLoad: '~85 sRPE',
          workoutText: `🎯 GOAL: Compromised running and lactate clearance at Men Open race weights.

🍌 FUELING: Before: low-fiber carb meal 2h prior
During: 1 isotonic gel mid-session + electrolytes
After: carbs + protein within 1h

📋 CUES: Controlled threshold pace on runs, clean transitions (< 30s), RPE 8/10.

Warmup
12m easy jog Z1-Z2 + hip/ankle mobility + 2x 100m strides

Main set (4 rounds, continuous)
500m SkiErg @ race pace (RPE 7)
1km Run @ 95-100% threshold pace
25m Sled Push @ 152 kg (steady drive, short breaks)
1km Run @ 95-100% threshold pace

Cooldown
10m easy walk/jog + quad & hip flexor mobility`,
        },
      ],
    },
    install: {
      kicker: 'Setup',
      title: 'What you need, then installation',
      subtitle:
        'The project itself is free and open-source, and runs on two existing subscriptions. Pick Claude-guided setup or the manual walkthrough below.',
      warningReminder:
        'Before you start: this tool is not medical advice. Always review every workout before confirming calendar writes, and note that your training and wellness data are sent to Anthropic (and Google if you add Gemini).',
      requirementsTitle: 'What you need',
      requirementsItems: [
        {
          title: 'A paid Claude subscription',
          body: CLAUDE_PLAN_BODY_EN,
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(vérifier): confirm exact minimum Claude plan and current pricing on support.claude.com.'
              : undefined,
        },
        {
          title: 'Intervals.icu Supporter ($4/month)',
          body: 'Required to use the official Intervals.icu connector.',
        },
        {
          title: 'A watch, bike computer, or smart trainer',
          body: 'Synced directly to Intervals.icu (Garmin, Wahoo, Coros, Suunto, Polar, Zwift…). Overnight HRV and sleep tracking are recommended.',
        },
      ],
      totalCostLabel: 'Indicative total cost',
      totalCostValue: 'Claude subscription + $4/month (Intervals.icu Supporter)',
      tabGuided: 'A. Guided install by Claude (recommended)',
      tabManual: 'B. Manual install (~10 min)',
      guidedIntro:
        'No developer background needed: Claude can handle most of the setup for you via Claude in Chrome or the built-in browser in the Claude Desktop app, handing control back to you for logins and approvals.',
      guidedUserTitle: 'What you do yourself (4 actions)',
      guidedUserItems: [
        'Create your Intervals.icu account and activate the Supporter subscription (payment).',
        'Connect your watch, bike computer, or trainer to Intervals.icu (logging in to Garmin, Wahoo, etc.).',
        'Sign in and approve the authorization screen yourself when the connector asks for access to Intervals.icu.',
        'Approve Claude’s confirmation prompts during setup.',
      ],
      guidedClaudeTitle: 'What Claude does for you',
      guidedClaudeItems: [
        'Add the official Intervals.icu connector in Claude settings.',
        'Attempt to import the 6 workflow Skills — or walk you through manual upload if browser file upload fails.',
        'Create your Claude Project, paste the instructions, and attach the repository files directly from GitHub.',
        'Run the verification check and start your initial intake.',
      ],
      guidedPrereqTitle: 'Prerequisites for this path',
      guidedPrereqBody:
        'The Claude in Chrome extension or the Claude Desktop app (with its built-in browser). Importing the 6 Skill .zip files is the most fragile browser-control step — if it fails, Claude will pause and guide you through the 2-click manual import.',
      guidedPrereqTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(vérifier): confirm required plan for browser control, GitHub Project integration availability (fork needed or not on public repo), and real feasibility of each step.'
          : undefined,
      guidedWhereToPaste:
        'Paste this prompt into a fresh Claude chat outside any Project (it does not exist yet), with Claude in Chrome or the built-in browser in the Claude Desktop app enabled.',
      guidedPromptLabel: 'Guided setup prompt',
      guidedPromptTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott/agent): test this prompt end-to-end before launch.'
          : undefined,
      guidedPromptText: `Help me install the open-source endurance coach intervals-ai-coach (https://github.com/Misterbural/intervals-ai-coach) in my Claude account using the browser.

Strict rules:
- Announce each step in one sentence, then proceed. Only stop and hand control back to me for a login, password, payment, authorization screen, or Claude confirmation prompt.

Steps:
1. Check with me that my Intervals.icu Supporter account is ready and my watch/bike computer syncs directly (not via Strava).
2. Add the official Intervals.icu connector (${MCP_URL}) in Claude Settings -> Connectors, then let me sign in and approve access. Set read tools to "Always allow" and write/delete tools to "Manual approval".
3. Try downloading and importing the 6 Skill .zip archives from the site or repository in Claude (Customize -> Skills). If browser upload of the .zip files fails, stop and guide me cleanly through the manual import (download the bundle, then Customize -> Skills -> upload).
4. Create a Claude Project (e.g. "Endurance Coach") and attach the files from Misterbural/intervals-ai-coach directly via the GitHub integration in the Project knowledge base (or upload manually if GitHub integration is unavailable). Select:
   - claude-project/project-instructions.md (also paste its content into Project Instructions)
   - claude-project/endurance-methodology.md
   - my active sport module(s) from claude-project/sports/
   - claude-project/templates/coaching-journal.md
   - claude-project/templates/science-watch.md
   - tools/coach_tools.py
   Leave season-goals.md out for now so initial intake triggers automatically.
5. Open a fresh chat in that Project to run the verification check (read last 7 days on Intervals.icu, confirm all 6 Skills are visible, run the calculator self-test), then start my initial intake in English.`,
      guidedReassurance:
        'Claude never enters your passwords or payment details, and you can take back control at any moment.',
      manualDurationNote:
        'Estimated time: about 10 minutes for setup, followed by the initial intake (5–10 minutes of Q&A). Checked progress is saved locally in your browser.',
      progressLabel: 'Progress',
      resetLabel: 'Reset',
      copy: 'Copy',
      copied: 'Copied',
      steps: [
        {
          id: 'supporter',
          title: '1. Prepare Intervals.icu (direct sync + Supporter)',
          duration: '2 min',
          body: 'Activate Intervals.icu Supporter ($4/mo). Connect your watch, bike computer, and smart trainer directly to Intervals.icu (not via Strava) and enable daily wellness sync (HRV, resting HR, sleep).',
        },
        {
          id: 'mcp',
          title: '2. Add the Official Intervals.icu Connector in Claude',
          duration: '2 min',
          body: 'In Claude → Settings → Connectors → Add custom connector, name it “Intervals MCP Connector”, paste the address below, and approve access. Set “Always allow” on read tools and “Manual approval” on write and delete tools.',
          copyLabel: 'Official connector URL',
          copyValue: MCP_URL,
          note: 'Migrating from an older custom Intervals.icu connector? Remove the old one first so Claude never calls the wrong tools.',
        },
        {
          id: 'skills',
          title: '3. Download and import the 6 Skills into Claude',
          duration: '2 min',
          body: 'Download the ready-to-import bundle below, unzip the 6 .zip files, and upload them in Claude → Customize → Skills.',
          downloadHref: '/downloads/intervals-ai-coach-all-skills.zip',
          downloadLabel: 'Download all 6 Skills (.zip)',
        },
        {
          id: 'project',
          title: '4. Create the Claude Project & attach files (via GitHub or upload)',
          duration: '3 min',
          body: 'Create a Claude Project and paste claude-project/project-instructions.md into Project Instructions. In the Project knowledge base (Library), attach Misterbural/intervals-ai-coach directly from GitHub (or upload files manually as an alternative), selecting: claude-project/project-instructions.md, endurance-methodology.md, your active sport module(s), coaching-journal.md, science-watch.md, and tools/coach_tools.py. Leave season-goals.md out initially so intake triggers automatically.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(vérifier): confirm GitHub Project integration availability by Claude plan and whether a public repo can be added without forking.'
              : undefined,
        },
        {
          id: 'intake',
          title: '5. Run the verification check & initial intake',
          duration: '5–10 min',
          body: 'Open a fresh chat in your Project and paste the prompt below. Claude verifies Intervals.icu reads, the 6 Skills, and the calculator, then starts your initial intake.',
          copyLabel: 'Starter prompt',
          copyValue:
            'Verification check: read my last 7 days from intervals.icu, confirm all 6 coaching skills are visible, and run `python3 coach_tools.py test`. Then start my initial intake in English to build my profile and season.',
        },
        {
          id: 'pilot',
          title: '6. Validate with a light pilot week',
          duration: 'Week 1',
          body: 'Run one deliberately light first week to confirm watch/head-unit sync, clean workout formatting, and immediate post-write calendar read-back.',
        },
      ],
    },
    advanced: {
      kicker: 'Go deeper',
      title: 'Under the hood: architecture, tooling & second opinion',
      subtitle:
        'For technical readers who want to inspect how deterministic math, safeguards, Skills, and multi-LLM review work together.',
      stats: [
        { value: '6', label: 'Sport modules' },
        { value: String(BUILD_META.testCount), label: 'Python unit tests' },
        { value: String(BUILD_META.skillCount), label: 'Claude Skills' },
        { value: '0', label: 'Servers to host' },
      ],
      archTitle: 'Detailed architecture',
      archSubtitle:
        'Intervals.icu stays the single source of truth; Claude runs the structured coaching engine and Gemini can connect to the same official connector for second opinions — reading your calendar, wellness, and 3-note Coaching file.',
      archLayers: [
        {
          title: '1. Sensors (direct sync)',
          badges: ['Garmin', 'Wahoo', 'Coros', 'Suunto', 'Polar', 'Zwift', 'Concept2'],
          note: 'Not via Strava (API returns empty shells).',
        },
        {
          title: '2. Intervals.icu (source of truth)',
          badges: [
            'CTL / ATL / TSB',
            'Power & pace curves',
            'HRV, RHR & sleep wellness',
            'Calendar & ATP',
            'Coaching file (3 notes)',
          ],
        },
        {
          title: '3. Official Intervals.icu MCP Connector',
          badges: [MCP_URL, 'Official OAuth', 'Supporter $4/mo'],
        },
      ],
      archPrimary: {
        title: 'Claude Project (primary coach)',
        role: 'Plans blocks, runs math, writes calendar',
        badges: ['Project Instructions', 'Methodology + sports', 'coach_tools.py', '6 Skills', 'Scheduled Tasks'],
      },
      archSecondary: {
        title: 'Gemini (optional second opinion)',
        role: 'Audits plans and answers quick questions',
        badges: ['Same MCP connector', 'Reads calendar & wellness', 'Reads Coaching file (3 notes)'],
        note: 'Inside the Claude Project, Project Library files always take precedence if anything conflicts.',
      },
      safeguardsOriginTitle: 'Where each safeguard comes from',
      safeguardsOriginConnector:
        'Provided by the official Intervals.icu MCP Connector: OAuth authentication, server-side confirmation before batch calendar writes (apply_calendar_changes), deletes, races, threshold settings, library, and Coaching file edits.',
      safeguardsOriginRepo:
        'Provided by this repository and its Skills: deterministic coach_tools.py CLI, pre-write syntax checking (lint + preview_workout), immediate post-write read-back, and anti-sycophancy decision rules.',
      sampleChart: {
        badge: 'Illustrative example',
        title: 'Sample 4-week block projection (3 load + 1 recovery)',
        subtitle: 'Visual illustration — sample figures only',
        plainLegend: 'Fitness = built conditioning; Fatigue = recent load; Form = fitness − fatigue.',
        curveLegend: {
          ctl: 'Fitness (CTL)',
          atl: 'Fatigue (ATL)',
          tsb: 'Form (TSB)',
        },
        unitLabel: 'Weekly load (TSS)',
        weeks: [
          { label: 'Wk 1', phase: 'Load', loadLabel: '420 TSS', ctl: 54, tsb: -6 },
          { label: 'Wk 2', phase: 'Load', loadLabel: '460 TSS', ctl: 57, tsb: -9 },
          { label: 'Wk 3', phase: 'Load', loadLabel: '495 TSS', ctl: 61, tsb: -11 },
          { label: 'Wk 4', phase: 'Recov', loadLabel: '310 TSS', ctl: 58, tsb: +7 },
        ],
        caption:
          'Illustrative sample: progressive 3-week build followed by a planned Week 4 recovery drop to absorb load.',
      },
      skillsTitle: `All ${BUILD_META.skillCount} Claude Skills (ready to import)`,
      skillsSubtitle:
        'Each workflow lives in its own SKILL.md loaded on demand. Archives are built automatically from the repository.',
      downloadAll: 'Download all 6 Skills (.zip)',
      downloadHint: `Built from skills/*/SKILL.md (commit ${BUILD_META.gitSha}) — no local Python needed.`,
      effortMax: 'Max reasoning',
      effortStandard: 'Standard',
      skills: [
        {
          id: 'coach-initial-intake',
          zipName: 'coach-initial-intake.zip',
          title: 'Initial Intake',
          cadence: 'At setup',
          summary: 'Reviews 3 months of history, interviews athlete constraints, drafts profile, season & optional Coaching file.',
          effort: 'max',
        },
        {
          id: 'coach-block-brief',
          zipName: 'coach-block-brief.zip',
          title: 'Block Brief',
          cadence: 'Every 3–6 wks',
          summary: 'Runs targets + check-plan, updates ATP loads, writes Week 1 via apply_calendar_changes.',
          effort: 'max',
        },
        {
          id: 'coach-weekly-review',
          zipName: 'coach-weekly-review.zip',
          title: 'Weekly Review',
          cadence: 'Every Sunday',
          summary: 'Audits compliance, HRV, monotony & durability; writes next week within ±5%; monthly self-review.',
          effort: 'standard',
        },
        {
          id: 'coach-daily-adjustment',
          zipName: 'coach-daily-adjustment.zip',
          title: 'Daily Adjustment',
          cadence: 'On demand',
          summary: 'Evaluates Green / Amber / Amber+ / Red readiness rules and updates today’s event by ID after approval.',
          effort: 'standard',
        },
        {
          id: 'coach-block-review',
          zipName: 'coach-block-review.zip',
          title: 'Block Review',
          cadence: 'End of block',
          summary: 'Runs CP / CS / CSS / HYROX & durability calculators, checks real progression, closes block journal.',
          effort: 'max',
        },
        {
          id: 'coach-season-revision',
          zipName: 'coach-season-revision.zip',
          title: 'Season Revision',
          cadence: 'Goal shifts',
          summary: 'Checks CTL ramp feasibility, reverse-plans blocks, projects taper TSB, updates races & ATP.',
          effort: 'max',
        },
      ],
      toolsTitle: `Deterministic CLI: tools/coach_tools.py (v${BUILD_META.coachToolsVersion})`,
      toolsSubtitle: `Zero-dependency Python 3 script with ${BUILD_META.testCount} built-in unit tests. Intervals.icu metrics always remain authoritative.`,
      toolsLinterNote:
        'Before every calendar write, workouts are checked by coach_tools.py lint (catching bugs like 400m vs 400mtr in swimming, parentheses, or duration mismatches) and preview_workout when available.',
      toolsCommands: [
        { cmd: 'targets', desc: 'Block load targets (3:1 / 2:1, CTL ramp cap, camp weeks)' },
        { cmd: 'check-plan', desc: 'Guardrails: load jumps, taper, hard days, Frandsen +10% & vert' },
        { cmd: 'rebalance', desc: 'Adjusts an easy session to stay within ±5% of weekly target' },
        { cmd: 'lint', desc: 'Checks cycling, run, trail, swim (mtr), HYROX & strength syntax' },
        { cmd: 'wellness', desc: '7d ln(rMSSD) HRV vs non-overlapping 28d baseline & RHR spikes' },
        { cmd: 'monotony', desc: 'Foster monotony & strain + consecutive hard days' },
        { cmd: 'cp / cs / css', desc: 'Threshold calculators for cycling, running & swimming' },
        { cmd: 'hyrox / durability', desc: 'HYROX split diagnostics & fatigued kJ power retention' },
      ],
      geminiTitle: 'Optional second opinion with Gemini',
      geminiSubtitle:
        'Keep Claude as your sole planner and connect Gemini to the same official MCP connector (via gemini.google.com web) to audit a block or ask critical questions.',
      geminiCaveat:
        'Write-safety note: Note 3 of the Coaching file (claude-project/templates/intervals-coaching-file.md) tells external assistants not to edit your account, but text instructions are a convention, not a hard lock. When connecting Gemini, uncheck write permissions on the OAuth screen if the interface allows it.',
      geminiTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(vérifier): verify on Intervals.icu’s OAuth screen which write permissions can actually be unchecked.'
          : undefined,
      geminiPromptsTitle: 'Ready-to-copy Gemini second-opinion prompts',
      copy: 'Copy',
      copied: 'Copied',
      geminiPrompts: [
        {
          label: 'Block Plan Audit',
          text: '@Intervals MCP Connector Read my Coaching file, my upcoming calendar, and my last 4 weeks of load/wellness. Act as a candid second-opinion coach: what are the 2–3 biggest risks or weak spots in my upcoming block? Challenge intensity distribution, recovery placement, and progression.',
        },
        {
          label: 'Mid-Block Fatigue Check',
          text: '@Intervals MCP Connector Read my Coaching file, my last 14 days of activities, and my wellness trends (sleep, HRV, RHR, form). Do you see any early signs of accumulated fatigue or monotony that my plan might be underestimating?',
        },
        {
          label: 'Key Session Deep Dive',
          text: '@Intervals MCP Connector Analyze my latest key session in detail (intervals, HR drift/decoupling, pacing fade) in light of my Coaching file goals. What is the primary limiter shown by this session, and what single question should I raise with my main coach on Sunday?',
        },
        {
          label: 'Pre-Race Taper Check',
          text: '@Intervals MCP Connector Compare my current fitness/form trajectory and upcoming taper calendar against my A-race demands in my Coaching file. Is volume dropping enough while preserving sharpness?',
        },
      ],
    },
    methodology: {
      kicker: 'Methodology & sources',
      title: 'Scientific references generated from the repository',
      subtitle:
        'Every reference below is extracted automatically at build time from science-watch.md in the repository, with no manual drift.',
      scienceWatchLink: 'Read science-watch.md on GitHub',
      generatedNote: `Generated at build time from ${BUILD_META.scienceWatchSource} (commit ${BUILD_META.gitSha}).`,
      evidenceLabel: 'Evidence level',
      evidenceLevels: {
        strong: 'Strong',
        'moderate-to-strong': 'Moderate to strong',
        moderate: 'Moderate',
        'low-to-moderate': 'Low to moderate',
        low: 'Low',
        mixed: 'Varies by point',
      },
      evidenceDetailLabel: null,
      sourceLinkLabel: 'View in repository',
      sourceLabel: 'Sources (science-watch.md)',
      modelsTitle: 'Two-effort threshold models (CP/W′, CS/D′, CSS)',
      modelsBody:
        'Critical Power (CP/W′), Critical Speed (CS/D′), and Critical Swim Speed (CSS) calculators live in tools/coach_tools.py and are documented in the repository sport modules.',
      modelsSource: 'claude-project/sports/cycling.md, running.md, swimming.md & endurance-methodology.md',
      topicLabels: {
        'carbohydrate-intake-during-exercise': 'Carbohydrate intake during exercise',
        'pre-session-fueling': 'Pre-session fueling',
        'energy-availability-reds': 'Energy availability (REDs)',
        'strength-training-plyometrics-for-endurance': 'Strength training & plyometrics',
        'intensity-distribution': 'Intensity distribution',
        tapering: 'Tapering',
        'durability-fatigue-resistance': 'Durability (fatigue resistance)',
        'hrv-resting-hr-daily-readiness': 'HRV & resting HR daily readiness',
        'monotony-strain-exclusion-of-acwr': 'Foster monotony, strain & exclusion of ACWR',
        'running-overuse-injury-risk-single-session-distance-spikes':
          'Running overuse injury risk (single-session distance spikes)',
        'heat-acclimation': 'Heat & acclimation',
        'hyrox-physiological-demands-pacing': 'HYROX physiological demands & pacing',
      },
    },
    limits: {
      kicker: 'Limits & disclaimers',
      title: 'What this tool does not replace',
      items: [
        {
          title: 'Not medical advice',
          body: 'This project does not replace a doctor, physiotherapist, or human coach. Stop training and seek medical evaluation for persistent pain, injury, illness, or unusual symptoms.',
        },
        {
          title: 'Claude can make mistakes',
          body: 'Even with verified math and syntax checks, errors can still happen: always review every workout (date, duration, intensity) before approving calendar writes.',
        },
        {
          title: 'Project status',
          body: 'An evolving personal open-source project that has not yet been field-tested over a full season by multiple athletes.',
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): validate exact project status wording.'
              : undefined,
        },
        {
          title: 'Personal data & privacy',
          body: 'Using this setup sends your training and health data (HRV, sleep, logged injuries, notes) to Anthropic for Claude, and to Google if you add Gemini as a second opinion. Review their privacy policies before connecting.',
        },
      ],
      privacyLinks: [
        { label: 'Anthropic Privacy Policy (Claude)', href: 'https://www.anthropic.com/privacy' },
        { label: 'Google Privacy Policy (Gemini)', href: 'https://policies.google.com/privacy' },
        { label: 'Intervals.icu Privacy Policy', href: 'https://intervals.icu/privacy-policy' },
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Frequently asked questions',
      seeRequirementsLabel: 'See “What you need”',
      items: [
        {
          id: 'free',
          q: 'Is the official Intervals.icu connector free?',
          a: 'No — it is included in the Intervals.icu Supporter plan ($4/month), and a paid Claude subscription is also required to run the Project. (The archived community server hhopke/intervals-icu-mcp v5.10.0 still runs locally with an API key, but no longer receives updates or security fixes.)',
        },
        {
          id: 'claude-plan',
          q: 'Which Claude subscription do I need?',
          a: CLAUDE_PLAN_BODY_EN,
          linkToRequirements: true,
        },
        {
          id: 'strava',
          q: 'Why can’t I rely on Strava to sync workouts?',
          a: 'Strava’s API terms prevent Intervals.icu from forwarding Strava-sourced activities to external tools — they show up as empty shells. Connect Garmin, Wahoo, Coros, Suunto, Polar, Zwift, or Concept2 directly to Intervals.icu (Strava can stay linked for social sharing).',
        },
        {
          id: 'french',
          q: 'Can the coach work in French or other languages?',
          a: 'Yes. Just specify your preferred language during initial intake. All replies, generated files, and Intervals.icu workouts follow your language.',
        },
        {
          id: 'multisport',
          q: 'Can I combine two sports (e.g. cycling + running) without Triathlon?',
          a: 'Yes. Enable both sport modules. The coach unifies your hard-day budget (max 2–3 hard days/week combined) while keeping separate thresholds and injury guardrails.',
        },
        {
          id: 'conflict',
          q: 'Will the Intervals.icu Coaching file conflict with my Claude Project?',
          a: 'No. Project Instructions explicitly give precedence to your Claude Project Library files. The Coaching file stays a short 3-note qualitative mirror updated only at the 4 major milestones.',
        },
        {
          id: 'coach',
          q: 'I am a coach — can I use this for my athletes?',
          a: 'The official connector supports coached athletes, but each athlete needs their own Supporter plan and the repository is designed for one athlete per Project. The simplest setup: each athlete runs their own Project on their Claude account and adds you as coach on Intervals.icu so you can oversee their plan.',
        },
        {
          id: 'share',
          q: 'Can I share my Claude Project with someone else?',
          a: 'Not on individual Claude plans: Project sharing is limited to Team and Enterprise plans, and the Intervals.icu connector sign-in is personal.',
        },
        {
          id: 'power-meter',
          q: 'Does it work without a power meter?',
          a: SITE_AUTHOR_CONTENT.faqPowerMeter?.en ?? null,
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): fill faqPowerMeter in site/src/config/siteMedia.ts.'
              : undefined,
        },
        {
          id: 'weekly-time',
          q: 'How much time per week does it take?',
          a: SITE_AUTHOR_CONTENT.faqWeeklyTime?.en ?? null,
          todo:
            import.meta.env.VITE_PREVIEW_TODOS === 'true'
              ? 'TODO(Eliott): fill faqWeeklyTime in site/src/config/siteMedia.ts.'
              : undefined,
        },
        {
          id: 'medical',
          q: 'Is this medical advice?',
          a: 'No. It is an experimental training organization and decision-support tool. Medical and physiotherapy directives always override the plan.',
        },
      ],
    },
    about: {
      kicker: 'About',
      title: 'Who is behind this project?',
      placeholder:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott): fill aboutText in site/src/config/siteMedia.ts (who is behind the project, why it exists, how you use it).'
          : undefined,
    },
    footer: {
      authorLabel: 'Author',
      authorTodo:
        import.meta.env.VITE_PREVIEW_TODOS === 'true'
          ? 'TODO(Eliott): fill author in site/src/config/siteMedia.ts.'
          : undefined,
      updatedLabel: 'Last updated',
      versionLabel: 'Skills / repo version',
      license: 'Released under the MIT License · Open-source.',
      links: [
        { label: 'GitHub Repository', href: REPO_URL },
        { label: 'Intervals.icu MCP Connector', href: 'https://www.intervals.icu/connector/' },
        { label: 'MIT License', href: `${REPO_URL}/blob/main/LICENSE` },
      ],
    },
  },
}
