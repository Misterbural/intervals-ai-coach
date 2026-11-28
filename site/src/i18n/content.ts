export type Lang = 'en' | 'fr'

export type SportId = 'cycling' | 'running' | 'trail' | 'swimming' | 'triathlon' | 'hyrox'

export interface SportModuleContent {
  id: SportId
  name: string
  tagline: string
  thresholdLabel: string
  thresholdValue: string
  cliCommand: string
  eventType: string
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
  note?: string
}

export interface SiteContent {
  nav: {
    why: string
    architecture: string
    sports: string
    readiness: string
    skills: string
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
    ctaGithub: string
    stats: { value: string; label: string }[]
    panelTitle: string
    panelSubtitle: string
    panelBadge: string
    curveLegend: { ctl: string; atl: string; tsb: string }
    previewCaption: string
  }
  why: {
    kicker: string
    title: string
    subtitle: string
    colFailure: string
    colSafeguard: string
    rows: { failure: string; detail: string; safeguard: string; proof: string }[]
  }
  architecture: {
    kicker: string
    title: string
    subtitle: string
    layer1Title: string
    layer1Desc: string
    layer1Warning: string
    layer2Title: string
    layer2Desc: string
    layer2Badges: string[]
    layer3Title: string
    layer3Url: string
    layer3Desc: string
    primaryTitle: string
    primaryRole: string
    primaryItems: string[]
    secondaryTitle: string
    secondaryRole: string
    secondaryItems: string[]
    secondaryNote: string
  }
  sports: {
    kicker: string
    title: string
    subtitle: string
    crossTrainNote: string
    thresholdHeading: string
    guardrailsHeading: string
    workoutHeading: string
    copyWorkout: string
    copied: string
    items: SportModuleContent[]
  }
  readiness: {
    kicker: string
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
  rhythms: {
    kicker: string
    title: string
    subtitle: string
    downloadAll: string
    downloadSingle: string
    downloadHint: string
    effortMax: string
    effortStandard: string
    toolsTitle: string
    toolsSubtitle: string
    toolsCommands: { cmd: string; desc: string }[]
    skills: SkillCardContent[]
  }
  install: {
    kicker: string
    title: string
    subtitle: string
    progressLabel: string
    resetLabel: string
    copy: string
    copied: string
    steps: InstallStepContent[]
    secondOpinionTitle: string
    secondOpinionSubtitle: string
    secondOpinionCaveat: string
    promptsTitle: string
    prompts: { label: string; text: string }[]
  }
  faq: {
    kicker: string
    title: string
    items: { q: string; a: string }[]
  }
  footer: {
    statusBadge: string
    medicalTitle: string
    medicalText: string
    license: string
    links: { label: string; href: string }[]
  }
}

export const REPO_URL = 'https://github.com/Misterbural/intervals-ai-coach'
export const MCP_URL = 'https://mcp.intervals.icu/mcp'

export const CONTENT: Record<Lang, SiteContent> = {
  en: {
    nav: {
      why: 'Why',
      architecture: 'Architecture',
      sports: 'Sports',
      readiness: 'Readiness',
      skills: 'Skills & Math',
      install: 'Install',
      faq: 'FAQ',
      github: 'GitHub',
    },
    hero: {
      kicker: 'OPEN-SOURCE ENDURANCE COACHING · MIT LICENSE',
      headline: 'An AI endurance coach grounded in real math, not guesses.',
      subtitle:
        'Connect Claude to Intervals.icu via the official MCP connector. Get structured block planning, deterministic Python validation (78 tests), 6 lazy-loaded workflows, and optional Gemini second opinions — zero infrastructure required.',
      ctaPrimary: 'Install in 5 minutes',
      ctaSecondary: 'Download 6 Skills (.zip)',
      ctaGithub: 'View on GitHub',
      stats: [
        { value: '6', label: 'Sport modules' },
        { value: '78', label: 'Python unit tests' },
        { value: '6', label: 'Claude Skills' },
        { value: '0', label: 'Servers to host' },
      ],
      panelTitle: 'Block 2 · Build Phase (3:1)',
      panelSubtitle: 'Live telemetry model · coach_tools.py verified',
      panelBadge: 'READINESS: GREEN',
      curveLegend: { ctl: 'Fitness (CTL)', atl: 'Fatigue (ATL)', tsb: 'Form (TSB)' },
      previewCaption: 'Pre-write linted & server-confirmed via apply_calendar_changes',
    },
    why: {
      kicker: 'ENGINEERING OVER PROMPTS',
      title: 'Why naive LLM chats fail athletes',
      subtitle:
        'Asking a generic chat window to write your training plan breaks in five predictable ways. Every component in this repository targets one specific failure mode.',
      colFailure: 'Naive chat failure mode',
      colSafeguard: 'Explicit safeguard in intervals-ai-coach',
      rows: [
        {
          failure: 'Hallucinated TSS math & load jumps',
          detail: 'Mental arithmetic drifts on weekly sums, ramp rates, and threshold models.',
          safeguard: 'Deterministic CLI (coach_tools.py)',
          proof: 'Zero-dependency Python 3 script with 78 unit tests for targets, ±5% rebalance, Foster monotony, CP/CS/CSS, durability, and plan sanity checks.',
        },
        {
          failure: 'Broken Intervals.icu workout syntax',
          detail: 'Leading dashes in notes create bogus steps; 400m in swim parses as 400 minutes.',
          safeguard: 'Pre-write linter + preview_workout',
          proof: 'Every session is linted per sport before write, previewed against Intervals.icu parsing, and read back immediately after writing.',
        },
        {
          failure: 'Sycophantic approval of overtraining',
          detail: 'LLMs eagerly agree when you feel fresh and want to add intervals on a recovery week.',
          safeguard: 'Decision hierarchy + "Can vs Should"',
          proof: 'Medical/pain > validated plan > thresholds > progression. Built-in monthly critical self-review plus optional Gemini audit.',
        },
        {
          failure: 'Forgotten context across chat threads',
          detail: 'Last month’s injury, camp week, or failed benchmark disappears in a fresh thread.',
          safeguard: 'Structured files + Coaching journal',
          proof: 'Persistent profile, season goals, science watch, and rolling coaching journal — mirrored in 3 short notes on Intervals.icu for external LLMs.',
        },
        {
          failure: 'Silent calendar overwrites & Strava shells',
          detail: 'Accidental deletions or empty Strava API stubs corrupt training analysis.',
          safeguard: 'Server-gated official MCP + direct sync',
          proof: 'Official Intervals.icu MCP OAuth enforces server confirmation before batch writes, deletes, races, or threshold changes.',
        },
      ],
    },
    architecture: {
      kicker: 'SYSTEM ARCHITECTURE',
      title: 'One source of truth. Multiple LLMs in sync.',
      subtitle:
        'Intervals.icu stores your real telemetry, calendar, and a lightweight 3-note Coaching file. Claude runs the full structured coaching engine; Gemini or ChatGPT can plug into the same MCP connector for candid second opinions.',
      layer1Title: '1. Wearables & Sensors (Direct Sync)',
      layer1Desc: 'Garmin, Wahoo, Coros, Suunto, Polar, Zwift, Concept2 ErgData.',
      layer1Warning: 'Sync directly to Intervals.icu — Strava-sourced activities return empty shells via API.',
      layer2Title: '2. Intervals.icu (Single Source of Truth)',
      layer2Desc: 'Authoritative CTL/ATL/TSB, power/pace curves, wellness (HRV, RHR, sleep), ATP, calendar, and an optional 3-note Coaching file mirror.',
      layer2Badges: ['CTL / ATL / TSB', 'HRV & RHR Wellness', 'Structured Calendar', '3-Note Coaching File'],
      layer3Title: '3. Official Intervals.icu MCP Connector',
      layer3Url: MCP_URL,
      layer3Desc: 'Hosted OAuth (Intervals.icu Supporter, $4/mo). Zero VPS, zero API keys, server-side confirmations on batch writes, deletes, races & settings.',
      primaryTitle: 'Claude Project (Primary Coach)',
      primaryRole: 'Plans blocks, runs math, writes calendar',
      primaryItems: [
        'Project Instructions & anti-sycophancy rules',
        'Endurance core + drop-in sport module(s)',
        'coach_tools.py (deterministic math & linter)',
        '6 lazy-loaded Skills + optional Scheduled Tasks',
        'Updates 3-note Coaching file only at 4 milestones',
      ],
      secondaryTitle: 'Gemini / ChatGPT (Optional Second Opinion)',
      secondaryRole: 'Audits plans, challenges load, quick Q&A',
      secondaryItems: [
        'Connects to the exact same official MCP URL',
        'Automatically reads calendar, wellness & Coaching file',
        'Note 3 scopes external assistants to review-only behavior',
        'Uncheck write permissions on OAuth screen where available',
      ],
      secondaryNote: 'Inside the Claude Project, Project Library files always take precedence if anything conflicts.',
    },
    sports: {
      kicker: 'MODULAR MULTI-SPORT ENGINE',
      title: 'Six dedicated sport modules. Mix and match freely.',
      subtitle:
        'Load only the sport module(s) you actually train. Combine cycling + running or trail + cycling without needing triathlon — all under one shared nervous-system hard-day budget.',
      crossTrainNote: 'Multi-sport cross-training rule: 2–3 hard days/week max across all sports combined — never stack two independent plans.',
      thresholdHeading: 'Primary threshold & CLI tool',
      guardrailsHeading: 'Physiological guardrails',
      workoutHeading: 'Linted Intervals.icu workout output',
      copyWorkout: 'Copy syntax',
      copied: 'Copied',
      items: [
        {
          id: 'cycling',
          name: 'Cycling',
          tagline: 'Road, gravel, MTB & indoor trainer',
          thresholdLabel: 'CP / W\' & Indoor/Outdoor FTP',
          thresholdValue: 'coach_tools.py cp --p3 345 --p12 295 --indoor-offset 0.08',
          cliCommand: 'coach_tools.py durability',
          eventType: 'VirtualRide / Ride',
          guardrails: [
            'Separate Indoor FTP vs Outdoor FTP (never double-discount inside % targets)',
            'Fatigued power durability after 1,000–2,000 kJ (≥ 90% retention = robust)',
            'Fixed-watt indoor benchmark rides so threshold shifts never mask real progress',
            'Virtual races (RACE_C) replace a key session, never stack on top of one',
          ],
          workoutTitle: 'Sweet Spot 4×8m · Indoor Trainer',
          workoutDuration: '73 min',
          workoutLoad: '~74 TSS',
          workoutText: `🎯 GOAL: Build aerobic durability and threshold repeatability without excessive glycolytic strain.

🍌 FUELING: Before: carb-rich meal 2h prior
During: 60 g/h liquid carbs + 750 ml/h electrolytes (high indoor sweat rate)
After: carbs + 25 g protein within 1h

📋 CUES: Cadence 85–95 rpm, strong fan airflow, RPE 7/10. Stop or shorten if HR drifts > 5% above cap.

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
          thresholdLabel: 'Critical Speed (CS / D\') & LTHR',
          thresholdValue: 'coach_tools.py cs --d1 1000 --t1 210 --d2 3000 --t2 695',
          cliCommand: 'coach_tools.py check-plan',
          eventType: 'Run',
          guardrails: [
            'Single-session cap (Frandsen et al., BJSM 2025): longest run ≤ +10% vs prior 30-day max',
            'CTL ramp capped at +3 to +5 pts/week to respect tendon & bone tolerance',
            'Max 2 quality sessions/week for most runners, never back-to-back',
            'Localized tendon/bone pain worsening on warmup triggers immediate RED stop',
          ],
          workoutTitle: 'Threshold Cruise Intervals 3×8m',
          workoutDuration: '58 min',
          workoutLoad: '~62 rTSS',
          workoutText: `🎯 GOAL: Raise lactate clearance at threshold pace while keeping mechanical impact controlled.

🍌 FUELING: Before: low-fiber carb snack 90m prior
During: water or 1 isotonic gel if warm
After: carbs + protein within 1h

📋 CUES: Smooth relaxed cadence, stay strictly inside threshold pace (do not race rep 1), RPE 7.5/10.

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
          thresholdLabel: 'CS (flat) + Steady Climb VAM (m/h)',
          thresholdValue: 'coach_tools.py check-plan  # vert_m ≤ +25% vs 3-wk max',
          cliCommand: 'coach_tools.py lint --type trail',
          eventType: 'TrailRun',
          guardrails: [
            'Tracks both weekly duration and vertical gain (vert_m capped at +20–25% vs 3-week max)',
            '48h buffer after big descents before any VO2max or heavy lower-body strength',
            'Built-in flatlander playbook: incline treadmill + eccentric quad strength + camp blocks',
            'Prescribes by explicit % LTHR / RPE and analyzes via Grade Adjusted Pace (GAP)',
          ],
          workoutTitle: 'Sustained Climbs 4×6m · +600m D+',
          workoutDuration: '75 min',
          workoutLoad: '~78 TSS',
          workoutText: `🎯 GOAL: Develop uphill aerobic power and economical power-hiking transitions on steep gradients.

🍌 FUELING: Before: balanced carb breakfast 2h prior
During: 60 g/h (flask drink mix + 1 gel), practice race vest
After: electrolytes + full meal within 90m

📋 CUES: Target +600m total vert, use poles > 14% grade, descend controlled to preserve quads for 48h.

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
          tagline: 'Pool (25m / 50m) & open water',
          thresholdLabel: 'Critical Swim Speed (CSS / 100m)',
          thresholdValue: 'coach_tools.py css --t400 390 --t200 185',
          cliCommand: 'coach_tools.py lint --type swimming',
          eventType: 'Swim',
          guardrails: [
            'Automatic linter catches 400m vs 400mtr (prevents Intervals.icu parsing 400 minutes!)',
            'Technique drills always placed fresh in warmup, never tacked onto fatigued endings',
            'Shoulder prehab & conservative hand-paddle progression (stop on anterior pinch)',
            'Tracks pool length (25m SCM / 50m LCM) separately so turn gains never skew CSS',
          ],
          workoutTitle: 'CSS Threshold 6×200m · 25m Pool',
          workoutDuration: '45 min',
          workoutLoad: '~52 sTSS',
          workoutText: `🎯 GOAL: Hold clean stroke mechanics and even splits at Critical Swim Speed (100% CSS).

🍌 FUELING: Before: light snack 60m prior (avoid heavy meal)
During: 500 ml bottle with electrolytes on pool deck
After: carbs + protein within 1h

📋 CUES: Focus on high-elbow catch during warmup drills; hold stroke count stable across reps 5–6.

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
          thresholdLabel: 'Separate CSS + CP/FTP + CS/LTHR',
          thresholdValue: 'coach_tools.py targets --ctl 68 --cycle 3:1',
          cliCommand: 'coach_tools.py monotony',
          eventType: 'Swim / Ride / Run',
          guardrails: [
            'One nervous system: 2–3 hard days/week across all 3 disciplines combined',
            'Enforces running mechanical caps even when cycling-driven CTL is high',
            'Smart bricks (15–30 min run off the bike every 1–2 weeks in Build/Specialty)',
            '70.3 / Ironman priority: bike durability & on-bike fueling unlock the run',
          ],
          workoutTitle: '70.3 Bike Durability + 20m Brick Run',
          workoutDuration: '110 min',
          workoutLoad: '~105 TSS',
          workoutText: `🎯 GOAL: Rehearse 70.3 aero pacing, 75 g/h bike fueling, and controlled cadence off the bike.

🍌 FUELING: Before: carb meal 2.5h prior
During: 75 g/h on bike (bottles + gel), water only on 20m brick run
After: 1.2 g/kg carbs + 30 g protein

📋 CUES: Do not surge the first 5 min off the bike — settle breathing and target 180 spm cadence.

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
          thresholdLabel: 'CS + Erg Benchmarks + 8×1km Splits',
          thresholdValue: 'coach_tools.py hyrox --runs 255,268,281,274,289,276,280,295',
          cliCommand: 'coach_tools.py lint --type hyrox',
          eventType: 'Workout / Run',
          guardrails: [
            'Explicitly corrects Intervals.icu HRSS blind spot on heavy sleds/lunges/wall balls',
            '4-pillar programming: aerobic running engine first (avoid 4×/week max metcons)',
            '48h recovery spacing after heavy sleds/lunges before track VO2max or threshold runs',
            'Split analyzer flags Run 1 over-pacing, post-station fade hotspots & Roxzone share',
          ],
          workoutTitle: 'Compromised Running · Men Open Standards',
          workoutDuration: '58 min',
          workoutLoad: '~85 sRPE',
          workoutText: `🎯 GOAL: Compromised running & lactate clearance at Men Open race weights.

🍌 FUELING: Before: low-fiber carb meal 2h prior
During: 1 isotonic gel at mid-session + electrolytes
After: carbs + protein within 1h

📋 CUES: Hold controlled threshold pace on runs, smooth transitions (< 30s), RPE 8/10.

Warmup
12m easy jog Z1-Z2 + dynamic hip/ankle mobility + 2x 100m strides

Main set (4 rounds, continuous)
500m SkiErg @ race pace (RPE 7)
1km Run @ 95-100% threshold pace
25m Sled Push @ 152 kg (steady drive, short breaks)
1km Run @ 95-100% threshold pace (settle breathing in first 200m)

Cooldown
10m easy walk/jog + quad & hip flexor mobility`,
        },
      ],
    },
    readiness: {
      kicker: 'INTERACTIVE DECISION ENGINE',
      title: 'Test the daily readiness rules live',
      subtitle:
        'Move the morning biomarkers and constraints below to see how coach-daily-adjustment evaluates flags using endurance-methodology.md — including the "Can vs Should" rule on recovery weeks.',
      controlsTitle: 'Morning inputs (Wearable + Subjective)',
      outputTitle: 'Coach decision & workout adaptation',
      hrvLabel: '7-day ln(rMSSD) HRV vs 28-day normal range',
      hrvOptions: [
        { value: 'normal', label: 'Within range' },
        { value: 'low_short', label: 'Below range (1–2d)' },
        { value: 'low_streak', label: 'Below range (3–4d)' },
      ],
      rhrLabel: 'Resting HR delta vs 28-day baseline',
      sleepLabel: 'Last night sleep duration',
      feelLabel: 'Subjective feel / fatigue / soreness',
      feelOptions: [
        { value: 'normal', label: 'Normal (1–2/5)' },
        { value: 'heavy', label: 'Heavy legs / Soreness ≥ 3' },
      ],
      painLabel: 'Pain, injury, or illness signal',
      painOptions: [
        { value: 'none', label: 'None' },
        { value: 'discomfort', label: 'Discomfort (fragile area)' },
        { value: 'pain_illness', label: 'Localized pain / Fever' },
      ],
      recoveryWeekLabel: 'Currently in a scheduled Recovery Week',
      recoveryWeekHint: 'Tests the "Can vs Should" rule: feeling fresh never upgrades a recovery week.',
      flagsHeading: 'Triggered flags',
      noFlags: '0 objective or subjective flags detected.',
      plannedLabel: 'Original planned session',
      adaptedLabel: 'Prescribed action',
      ruleHierarchy: 'Priority hierarchy: 1. Medical / Pain  >  2. Validated Plan  >  3. Thresholds  >  4. Progression',
      verdicts: {
        green: {
          label: 'GREEN',
          headline: 'Execute as planned — do not add extra volume',
          action: 'All systems clear. Run the scheduled key session cleanly within prescribed zones and fuel properly.',
          sessionAfter: 'Threshold 4×8m @ 95–100% (75 min) — Unchanged',
        },
        greenRecovery: {
          label: 'GREEN · CAN VS SHOULD',
          headline: 'Feeling fresh does NOT override a recovery week',
          action: 'Biomarkers are green, but the validated block plan is in a recovery week. Keep the session strictly easy Z1–Z2 so prior load absorbs.',
          sessionAfter: 'Easy Aerobic Z2 45 min @ 60–68% — Hold recovery cap (no bonus intervals)',
        },
        amber: {
          label: 'AMBER · 1 FLAG',
          headline: 'Warmup check required — swap to easy if legs stay heavy',
          action: 'Start the warmup as planned. Keep the key session only if RPE and HR feel completely normal after 15 min; otherwise convert to easy endurance with zero added volume.',
          sessionAfter: 'Conditional: Threshold 4×8m only if warmup feels normal, else Easy Z2 55 min',
        },
        amberPlus: {
          label: 'AMBER+ · 2+ FLAGS',
          headline: 'Protect adaptation — downgrade and shift key session 1–2 days',
          action: 'Multiple recovery flags active. Replace today’s intensity with short easy endurance and move the key workout 1–2 days later without creating back-to-back hard days.',
          sessionAfter: 'Easy Z1–Z2 40–45 min @ 55–65% · Key session shifted +2 days',
        },
        redFatigue: {
          label: 'RED · ACCUMULATED FATIGUE',
          headline: 'Full rest or optional gentle spin ≤ 45 min Z1',
          action: '3–4 consecutive days below HRV normal range with poor subjective feel signals non-functional overreaching risk. Rest today and reassess tomorrow; never "make up" missed intervals.',
          sessionAfter: 'Rest day (or optional 35–45 min Z1 recovery spin only, zero intensity)',
        },
        redMedical: {
          label: 'RED · PAIN / INJURY / ILLNESS',
          headline: 'Full stop — no Z1 session, consult a doctor or physio',
          action: 'Priority #1 rule triggered. Medical directives, localized tendon/bone pain, or systemic illness always override the plan. Stop training and seek professional evaluation.',
          sessionAfter: 'FULL STOP · Rest & medical/physio clearance required (no Z1 session)',
        },
      },
      flagTexts: {
        hrvLow: '7-day HRV below 28-day normal range',
        hrvStreak: '7-day HRV suppressed for 3–4 consecutive days',
        rhrTrend: 'Resting HR elevated > +3 bpm above baseline (trend flag)',
        rhrAcute: 'Resting HR acute spike ≥ +5 bpm above baseline',
        sleepLow: 'Sleep below 6.0 h threshold',
        feelHeavy: 'Heavy legs / fatigue or soreness ≥ 3',
        discomfort: 'Discomfort flagged on fragile area (caution)',
        painIllness: 'Localized pain / injury or systemic illness (Priority #1)',
      },
    },
    rhythms: {
      kicker: 'WORKFLOWS & DETERMINISTIC MATH',
      title: '6 modular Claude Skills + 78-test Python engine',
      subtitle:
        'Each workflow lives in its own SKILL.md loaded only when needed. Download the ready-to-import ZIP archives directly below — no local Python setup required.',
      downloadAll: 'Download all 6 Skills (.zip)',
      downloadSingle: 'Download .zip',
      downloadHint: 'Built directly from skills/*/SKILL.md during site compilation — always in sync with main.',
      effortMax: 'Max reasoning',
      effortStandard: 'Standard',
      toolsTitle: 'Deterministic CLI: tools/coach_tools.py',
      toolsSubtitle: 'Zero external dependencies (Python 3 stdlib only) · 78 built-in unit tests · Intervals.icu metrics stay authoritative.',
      toolsCommands: [
        { cmd: 'targets', desc: 'Block load targets (3:1 / 2:1, CTL ramp cap, camp weeks)' },
        { cmd: 'check-plan', desc: 'Sanity checks: jumps, taper, hard days, Frandsen +10% & vert' },
        { cmd: 'rebalance', desc: 'Adjusts an easy session to land within ±5% of weekly target' },
        { cmd: 'lint', desc: 'Lints cycling, run, trail, swim (mtr!), HYROX & strength syntax' },
        { cmd: 'wellness', desc: '7d ln(rMSSD) HRV vs non-overlapping 28d baseline + RHR spikes' },
        { cmd: 'monotony', desc: 'Foster monotony, strain & consecutive hard days' },
        { cmd: 'cp / cs / css', desc: 'Threshold calculators for cycling, running & swimming' },
        { cmd: 'hyrox / durability', desc: 'Compromised-run splits & fatigued kJ power retention' },
      ],
      skills: [
        {
          id: 'coach-initial-intake',
          zipName: 'coach-initial-intake.zip',
          title: 'Initial Intake',
          cadence: 'Once at setup',
          summary: 'Sets language, reviews 3 months of Intervals.icu history, interviews terrain/constraints, drafts profile, season goals & optional Coaching file.',
          effort: 'max',
        },
        {
          id: 'coach-block-brief',
          zipName: 'coach-block-brief.zip',
          title: 'Block Brief',
          cadence: 'Every 3–6 weeks',
          summary: 'Refreshes science watch, runs targets + check-plan, writes full-block ATP loads, writes Week 1 via apply_calendar_changes, opens journal.',
          effort: 'max',
        },
        {
          id: 'coach-weekly-review',
          zipName: 'coach-weekly-review.zip',
          title: 'Weekly Review',
          cadence: 'Every Sunday',
          summary: 'Analyzes compliance, HRV/RHR, monotony & durability; proposes next week within ±5%; runs monthly critical self-review on 1st Sunday.',
          effort: 'standard',
        },
        {
          id: 'coach-daily-adjustment',
          zipName: 'coach-daily-adjustment.zip',
          title: 'Daily Adjustment',
          cadence: 'On demand',
          summary: 'Evaluates Green / Amber / Amber+ / Red readiness flags or schedule shifts and updates today’s exact event by ID after approval.',
          effort: 'standard',
        },
        {
          id: 'coach-block-review',
          zipName: 'coach-block-review.zip',
          title: 'Block Review',
          cadence: 'End of block',
          summary: 'Runs CP / CS / CSS / HYROX & durability calculators, applies anti-false-positive progression rules, closes journal & quarterly dashboard.',
          effort: 'max',
        },
        {
          id: 'coach-season-revision',
          zipName: 'coach-season-revision.zip',
          title: 'Season Revision',
          cadence: 'When goals shift',
          summary: 'Feasibility check with real CTL ramp limits, reverse-planned blocks, taper TSB projection, race event & ATP update.',
          effort: 'max',
        },
      ],
    },
    install: {
      kicker: 'QUICK START GUIDE',
      title: 'Up and running in 5 minutes',
      subtitle:
        'Check off steps as you go — your progress is saved locally in your browser. Zero VPS, zero API keys, works on Claude desktop, mobile, and Scheduled Tasks.',
      progressLabel: 'Setup progress',
      resetLabel: 'Reset',
      copy: 'Copy',
      copied: 'Copied',
      steps: [
        {
          id: 'supporter',
          title: '1. Prepare Intervals.icu (Direct Sync + Supporter)',
          duration: '1 min',
          body: 'Activate Intervals.icu Supporter ($4/mo, required for the official MCP connector). Connect your watch, bike computer, and indoor trainer directly to Intervals.icu (not via Strava) and enable daily HRV/RHR/sleep wellness sync.',
        },
        {
          id: 'mcp',
          title: '2. Connect the Official Intervals.icu MCP Connector in Claude',
          duration: '1 min',
          body: 'In Claude → Settings → Connectors → Add custom connector, name it "Intervals MCP Connector", paste the URL below, sign in via OAuth, and approve access. Set Always allow on read tools and Manual approval on write/delete tools.',
          copyLabel: 'Official MCP URL',
          copyValue: MCP_URL,
          note: 'Migrating from an older custom connector? Remove the legacy connector first so Claude never invokes the wrong toolset.',
        },
        {
          id: 'skills',
          title: '3. Import the 6 Skills into Claude',
          duration: '1 min',
          body: 'Download the 6 ready-to-import .zip archives from the section above (or build them locally from the repo) and upload them in Claude → Customize → Skills.',
          copyLabel: 'Optional local build command',
          copyValue: 'python3 tools/coach_tools.py test && python3 scripts/build_skills_zip.py',
        },
        {
          id: 'project',
          title: '4. Create the Claude Project & Library',
          duration: '2 min',
          body: 'Create a Claude Project, paste claude-project/project-instructions.md into Project Instructions, and upload endurance-methodology.md, your active sport module(s), coaching-journal.md, science-watch.md, and tools/coach_tools.py to the Library. Leave season-goals.md out initially so intake triggers automatically.',
        },
        {
          id: 'intake',
          title: '5. Run Smoke Test & Initial Intake',
          duration: '5 min',
          body: 'Open a fresh chat in your Project and paste the starter prompt below. Claude will verify MCP reads, skills, and coach_tools.py, then interview you in your language.',
          copyLabel: 'Starter prompt (English)',
          copyValue:
            'Smoke test: read my last 7 days from intervals.icu, confirm all 6 coaching skills are visible, and run `python3 coach_tools.py test`. Then start my initial intake in English to build my profile and season.',
        },
        {
          id: 'pilot',
          title: '6. Validate with a Light Pilot Week',
          duration: 'Week 1',
          body: 'Run one deliberately light pilot week to verify watch/trainer sync, clean 🎯/🍌/📋 formatting, direct activity streams, and immediate post-write read-back (confirming fresh calendar writes are visible despite the connector’s up-to-1 h read cache).',
        },
      ],
      secondOpinionTitle: 'Optional: Add Gemini (or ChatGPT) as a Second-Opinion Reviewer',
      secondOpinionSubtitle:
        'Keep Claude as your single primary planner and plug Gemini into the same official MCP connector for candid plan audits and quick Q&A.',
      secondOpinionCaveat:
        'Write-safety tip: create the 3-note qualitative mirror in Intervals.icu (claude-project/templates/intervals-coaching-file.md) — Note 3 scopes external assistants to review-only. When authorizing Gemini on Intervals.icu’s OAuth screen (via gemini.google.com web), uncheck write/update permissions wherever possible so read-only is enforced, not just requested.',
      promptsTitle: 'Ready-to-copy Gemini second-opinion prompts',
      prompts: [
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
    faq: {
      kicker: 'QUESTIONS & CLARIFICATIONS',
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Is the official Intervals.icu MCP Connector free?',
          a: 'No — it is included in the Intervals.icu Supporter plan ($4/month). Compared to self-hosting a VPS + domain ($5–8/mo plus maintenance), it is cheaper, requires zero infrastructure, adds server-side write confirmations, and works on desktop, mobile, and Scheduled Tasks. (A retired community server, hhopke/intervals-icu-mcp v5.10.0, still runs locally over stdio with an API key if you prefer a free desktop-only fallback, though it no longer receives updates or security patches.)',
        },
        {
          q: 'Why can’t I rely on Strava to sync my workouts to Intervals.icu?',
          a: 'Strava’s API terms prevent Intervals.icu from forwarding Strava-sourced activity data to external APIs or AI connectors — they appear as empty shells with dates only. Connect Garmin, Wahoo, Coros, Suunto, Polar, Zwift, or Concept2 directly to Intervals.icu (you can keep Strava connected separately for social sharing).',
        },
        {
          q: 'Can the coach work in French, Spanish, German, or another language?',
          a: 'Yes. Although the repository documentation is written in English, you simply state your preferred language at initial intake (or in athlete-profile.md). All replies, generated files, and Intervals.icu workout titles/descriptions are written in your language while keeping Intervals.icu syntax keywords valid.',
        },
        {
          q: 'Can I combine two sports (e.g. cycling + running) without Triathlon?',
          a: 'Yes. Upload both cycling.md and running.md (or trail.md + cycling.md, etc.) alongside endurance-methodology.md. The multi-sport cross-training rules unify your hard-day budget (2–3 hard days/week combined) while preserving each sport’s separate thresholds and tissue tolerance caps.',
        },
        {
          q: 'Will the Intervals.icu Coaching file conflict with my Claude Project files?',
          a: 'No. Project Instructions explicitly state that inside the Claude Project, the Project Library files always take precedence. The Coaching file is kept as a concise 3-note qualitative mirror (no raw numbers or weekly workout lists), updated only at the 4 major milestones so external assistants like Gemini share context.',
        },
        {
          q: 'Is this medical advice?',
          a: 'No. intervals-ai-coach is an experimental training organization and decision-support tool. Medical and physiotherapy clearance always sit at priority #1 — stop training and consult a qualified clinician for persistent pain, injury, or illness.',
        },
      ],
    },
    footer: {
      statusBadge: 'Experimental · Open-Source MIT',
      medicalTitle: 'Medical & Experimental Disclaimer',
      medicalText:
        'This open-source project is an experimental training organization and decision-support system — not medical advice. Always follow qualified medical or physiotherapy guidance, especially when returning from injury or illness.',
      license: 'Released under the MIT License · Community open-source project for Intervals.icu.',
      links: [
        { label: 'GitHub Repository', href: REPO_URL },
        { label: 'Intervals.icu MCP Connector', href: 'https://www.intervals.icu/connector/' },
        { label: 'MIT License', href: `${REPO_URL}/blob/main/LICENSE` },
      ],
    },
  },
  fr: {
    nav: {
      why: 'Pourquoi',
      architecture: 'Architecture',
      sports: 'Sports',
      readiness: 'Readiness',
      skills: 'Skills & Maths',
      install: 'Installation',
      faq: 'FAQ',
      github: 'GitHub',
    },
    hero: {
      kicker: 'COACHING ENDURANCE OPEN-SOURCE · LICENCE MIT',
      headline: 'Un coach IA d’endurance fondé sur de vrais calculs, pas sur des intuitions.',
      subtitle:
        'Connecte Claude à Intervals.icu via le connecteur MCP officiel. Planification par blocs, calculs Python déterministes (78 tests), 6 workflows modulaires et contre-expertise optionnelle via Gemini — sans aucun serveur à héberger.',
      ctaPrimary: 'Installer en 5 minutes',
      ctaSecondary: 'Télécharger les 6 Skills (.zip)',
      ctaGithub: 'Voir sur GitHub',
      stats: [
        { value: '6', label: 'Modules sports' },
        { value: '78', label: 'Tests unitaires Python' },
        { value: '6', label: 'Skills Claude' },
        { value: '0', label: 'Serveur à maintenir' },
      ],
      panelTitle: 'Bloc 2 · Phase Build (3:1)',
      panelSubtitle: 'Modèle télémétrie · vérifié par coach_tools.py',
      panelBadge: 'READINESS : VERT',
      curveLegend: { ctl: 'Fitness (CTL)', atl: 'Fatigue (ATL)', tsb: 'Forme (TSB)' },
      previewCaption: 'Linté avant écriture & validé côté serveur via apply_calendar_changes',
    },
    why: {
      kicker: 'INGÉNIERIE AVANT LE PROMPTING',
      title: 'Pourquoi un simple chat IA échoue en coaching',
      subtitle:
        'Demander un plan d’entraînement à un LLM nu échoue de cinq façons prévisibles. Chaque brique du dépôt répond explicitement à l’un de ces biais.',
      colFailure: 'Défaut d’un chat IA classique',
      colSafeguard: 'Garde-fou explicite dans intervals-ai-coach',
      rows: [
        {
          failure: 'Calculs de charge (TSS) hallucinés',
          detail: 'Le calcul mental dérive vite sur les totaux hebdo, rampes de CTL et modèles de seuils.',
          safeguard: 'CLI déterministe (coach_tools.py)',
          proof: 'Script Python 3 zéro dépendance avec 78 tests : targets, rééquilibrage ±5 %, monotonie de Foster, CP/CS/CSS, durabilité et check-plan.',
        },
        {
          failure: 'Syntaxe Intervals.icu cassée',
          detail: 'Un tiret en début de note crée une fausse étape ; 400m en natation est lu comme 400 minutes.',
          safeguard: 'Linter pré-écriture + preview_workout',
          proof: 'Chaque séance est lintée par sport, prévisualisée via le parseur Intervals.icu, puis relue immédiatement après écriture.',
        },
        {
          failure: 'Complaisance face au surentraînement',
          detail: 'Un LLM valide volontiers d’ajouter des intervalles en semaine de récup si tu te sens en forme.',
          safeguard: 'Hiérarchie stricte + règle "Can vs Should"',
          proof: 'Médical/douleur > plan validé > seuils > progression. Auto-critique mensuelle intégrée + contre-expertise Gemini optionnelle.',
        },
        {
          failure: 'Amnésie entre deux conversations',
          detail: 'Ta blessure du mois dernier, ton stage ou ton test référence disparaissent au fil suivant.',
          safeguard: 'Fichiers structurés + Journal de coaching',
          proof: 'Profil, objectifs saison, veille scientifique et journal de blocs — reflétés dans un miroir léger de 3 notes sur Intervals.icu pour les autres LLMs.',
        },
        {
          failure: 'Écrasements silencieux & coquilles Strava',
          detail: 'Suppressions accidentelles ou activités Strava vides via l’API faussent l’analyse.',
          safeguard: 'MCP officiel sécurisé + sync directe',
          proof: 'Le connecteur OAuth officiel Intervals.icu impose une validation serveur avant les lots calendrier, suppressions, courses ou changements de seuils.',
        },
      ],
    },
    architecture: {
      kicker: 'ARCHITECTURE DU SYSTÈME',
      title: 'Une seule source de vérité. Plusieurs LLMs alignés.',
      subtitle:
        'Intervals.icu centralise tes vraies données, ton calendrier et un miroir léger de 3 notes (Coaching file). Claude pilote la planification structurée ; Gemini ou ChatGPT se branchent sur le même MCP pour challenger ton plan.',
      layer1Title: '1. Montres & Capteurs (Synchronisation directe)',
      layer1Desc: 'Garmin, Wahoo, Coros, Suunto, Polar, Zwift, Concept2 ErgData.',
      layer1Warning: 'Synchronise directement vers Intervals.icu — les activités issues de Strava arrivent vides via l’API.',
      layer2Title: '2. Intervals.icu (Source de vérité unique)',
      layer2Desc: 'CTL/ATL/TSB officiels, courbes puissance/allure, wellness (HRV, FC repos, sommeil), ATP, calendrier et miroir optionnel Coaching file (3 notes).',
      layer2Badges: ['CTL / ATL / TSB', 'Wellness HRV & FC repos', 'Calendrier structuré', 'Coaching file (3 notes)'],
      layer3Title: '3. Connecteur MCP officiel Intervals.icu',
      layer3Url: MCP_URL,
      layer3Desc: 'OAuth hébergé (Intervals.icu Supporter, 4 $/mois). Zéro VPS, zéro clé API, confirmations côté serveur sur les lots, suppressions, courses et réglages.',
      primaryTitle: 'Projet Claude (Coach principal)',
      primaryRole: 'Construit les blocs, calcule, écrit au calendrier',
      primaryItems: [
        'Project Instructions & règles anti-complaisance',
        'Socle endurance + module(s) sport à la carte',
        'coach_tools.py (calculs déterministes & linter)',
        '6 Skills chargés à la demande + Scheduled Tasks',
        'Met à jour le miroir 3 notes uniquement aux 4 jalons',
      ],
      secondaryTitle: 'Gemini / ChatGPT (Second avis optionnel)',
      secondaryRole: 'Critique le plan, contrôle la fatigue, Q&R rapides',
      secondaryItems: [
        'Se connecte exactement à la même URL MCP officielle',
        'Lit automatiquement calendrier, wellness et Coaching file',
        'La Note 3 cadre les assistants externes en mode revue',
        'Décocher les permissions d’écriture sur l’écran OAuth si possible',
      ],
      secondaryNote: 'Dans le Projet Claude, les fichiers de la Library Claude font toujours foi en cas de conflit.',
    },
    sports: {
      kicker: 'MOTEUR MULTISPORT MODULAIRE',
      title: 'Six modules sports dédiés. Combinables librement.',
      subtitle:
        'Charge uniquement les modules correspondant à ta pratique. Combine vélo + course ou trail + vélo sans passer par le module triathlon — le tout sous un seul budget nerveux de jours durs.',
      crossTrainNote: 'Règle multisport / cross-training : 2 à 3 jours durs/semaine max tous sports confondus — jamais deux plans empilés.',
      thresholdHeading: 'Seuil de référence & outil CLI',
      guardrailsHeading: 'Garde-fous physiologiques',
      workoutHeading: 'Séance Intervals.icu lintée',
      copyWorkout: 'Copier la syntaxe',
      copied: 'Copié',
      items: [
        {
          id: 'cycling',
          name: 'Cyclisme',
          tagline: 'Route, gravel, VTT & home-trainer',
          thresholdLabel: 'CP / W\' & FTP Indoor / Outdoor',
          thresholdValue: 'coach_tools.py cp --p3 345 --p12 295 --indoor-offset 0.08',
          cliCommand: 'coach_tools.py durability',
          eventType: 'VirtualRide / Ride',
          guardrails: [
            'Distinction stricte Indoor FTP vs Outdoor FTP (jamais de double décote dans les %)',
            'Suivi de durabilité après 1 000–2 000 kJ (≥ 90 % de rétention = solide)',
            'Séances repères à watts fixes indoor pour mesurer les vrais progrès',
            'Courses virtuelles (RACE_C) remplacent une séance clé, sans jamais s’y ajouter',
          ],
          workoutTitle: 'Sweet Spot 4×8 min · Home-Trainer',
          workoutDuration: '73 min',
          workoutLoad: '~74 TSS',
          workoutText: `🎯 GOAL: Développer la durabilité aérobie et la répétabilité au seuil sans dérive glycolytique excessive.

🍌 FUELING: Avant : repas glucidique 2h avant
Pendant : 60 g/h en bidons + 750 ml/h électrolytes (sudation indoor élevée)
Après : glucides + 25 g protéines sous 1h

📋 CUES: Cadence 85–95 rpm, forte ventilation, RPE 7/10. Écourter si dérive FC > 5 % au-dessus du plafond.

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
          tagline: 'Route & piste (5 km au Marathon)',
          thresholdLabel: 'Vitesse Critique (CS / D\') & LTHR',
          thresholdValue: 'coach_tools.py cs --d1 1000 --t1 210 --d2 3000 --t2 695',
          cliCommand: 'coach_tools.py check-plan',
          eventType: 'Run',
          guardrails: [
            'Plafond séance unique (Frandsen et al., BJSM 2025) : sortie longue ≤ +10 % vs max des 30 derniers jours',
            'Rampe CTL plafonnée à +3 à +5 pts/semaine pour protéger tendons et os',
            'Max 2 séances qualité/semaine pour la majorité des coureurs, jamais 2 jours de suite',
            'Douleur tendineuse ou osseuse localisée qui s’aggrave = ROUGE immédiat',
          ],
          workoutTitle: 'Seuil Tempo 3×8 min · Route plate',
          workoutDuration: '58 min',
          workoutLoad: '~62 rTSS',
          workoutText: `🎯 GOAL: Améliorer la clairance du lactate à allure seuil tout en contrôlant l'impact mécanique.

🍌 FUELING: Avant : collation pauvre en fibres 90 min avant
Pendant : eau ou 1 gel isotonique par temps chaud
Après : glucides + protéines sous 1h

📋 CUES: Foulée relâchée, rester strictement dans la cible d'allure dès la 1re répétition, RPE 7,5/10.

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
          tagline: 'Montagne, D+ & préparation "flatlander"',
          thresholdLabel: 'CS (plat) + VAM sur montée repère (m/h)',
          thresholdValue: 'coach_tools.py check-plan  # vert_m ≤ +25 % vs max 3 sem.',
          cliCommand: 'coach_tools.py lint --type trail',
          eventType: 'TrailRun',
          guardrails: [
            'Double suivi : durée hebdo + dénivelé positif (vert_m plafonné à +20–25 % vs max 3 semaines)',
            'Tampon de 48h après une grosse descente avant toute VMA ou musculation lourde des jambes',
            'Stratégie "flatlander" intégrée : tapis incliné + excentrique quadriceps + week-ends/stages',
            'Prescription en % LTHR / RPE explicite et analyse via Grade Adjusted Pace (GAP)',
          ],
          workoutTitle: 'Montées soutenues 4×6 min · +600 m D+',
          workoutDuration: '75 min',
          workoutLoad: '~78 TSS',
          workoutText: `🎯 GOAL: Développer la puissance aérobie en montée et les transitions course/marche active.

🍌 FUELING: Avant : petit-déjeuner glucidique 2h avant
Pendant : 60 g/h (flasques + 1 gel), test du sac de course
Après : électrolytes + repas complet sous 90 min

📋 CUES: Viser +600 m D+ total, bâtons dès > 14 % de pente, descentes contrôlées pour préserver les quadriceps.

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
          tagline: 'Bassin (25 m / 50 m) & eau libre',
          thresholdLabel: 'Critical Swim Speed (CSS / 100 m)',
          thresholdValue: 'coach_tools.py css --t400 390 --t200 185',
          cliCommand: 'coach_tools.py lint --type swimming',
          eventType: 'Swim',
          guardrails: [
            'Le linter détecte automatiquement 400m vs 400mtr (évite qu’Intervals.icu lise 400 minutes !)',
            'Éducatifs techniques placés à frais à l’échauffement, jamais en fin de séance fatigué',
            'Protection épaules & introduction très progressive des plaquettes (arrêt au moindre pincement)',
            'Séparation bassin 25 m vs 50 m pour ne pas fausser le CSS par les virages',
          ],
          workoutTitle: 'Seuil CSS 6×200 m · Bassin 25 m',
          workoutDuration: '45 min',
          workoutLoad: '~52 sTSS',
          workoutText: `🎯 GOAL: Maintenir des appuis propres et des chronos réguliers à allure CSS (100 % CSS).

🍌 FUELING: Avant : collation légère 60 min avant (éviter repas lourd)
Pendant : bidon 500 ml avec électrolytes au bord du bassin
Après : glucides + protéines sous 1h

📋 CUES: Priorité au coude haut sur les éducatifs ; garder un nombre de coups de bras stable sur les reps 5 et 6.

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
          tagline: 'Sprint, Olympique, 70.3 & Ironman',
          thresholdLabel: 'CSS + CP/FTP + CS/LTHR séparés',
          thresholdValue: 'coach_tools.py targets --ctl 68 --cycle 3:1',
          cliCommand: 'coach_tools.py monotony',
          eventType: 'Swim / Ride / Run',
          guardrails: [
            'Un seul système nerveux : 2–3 jours durs/semaine max toutes disciplines confondues',
            'Respect des caps mécaniques course à pied même quand la CTL vélo est élevée',
            'Enchaînements brick ciblés (15–30 min à pied post-vélo toutes les 1–2 semaines en Build/Spé)',
            'Priorité 70.3 / Ironman : la durabilité vélo et la nutrition sur le vélo débloquent le marathon',
          ],
          workoutTitle: 'Durabilité vélo 70.3 + Brick 20 min',
          workoutDuration: '110 min',
          workoutLoad: '~105 TSS',
          workoutText: `🎯 GOAL: Répéter l'allure aéro 70.3, le ravitaillement 75 g/h et le contrôle de cadence au départ pied.

🍌 FUELING: Avant : repas glucidique 2h30 avant
Pendant : 75 g/h à vélo (bidons + gel), eau uniquement sur le brick 20 min
Après : 1,2 g/kg glucides + 30 g protéines

📋 CUES: Ne pas partir en surrégime les 5 premières minutes à pied — caler la respiration et 180 pas/min.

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
          thresholdLabel: 'CS + Erg Benchmarks + Splits 8×1 km',
          thresholdValue: 'coach_tools.py hyrox --runs 255,268,281,274,289,276,280,295',
          cliCommand: 'coach_tools.py lint --type hyrox',
          eventType: 'Workout / Run',
          guardrails: [
            'Corrige l’angle mort HRSS d’Intervals.icu sur les charges musculaires lourdes (Sleds, Lunges, Wall Balls)',
            '4 piliers : moteur aérobie course d’abord (évite le piège des 4 metcons max/semaine)',
            '48h de récupération après sleds/fentes lourds avant toute séance piste VMA ou seuil',
            'Diagnostic splits : sur-allure Run 1, dérive post-stations et part Roxzone',
          ],
          workoutTitle: 'Compromised Running · Standards Men Open',
          workoutDuration: '58 min',
          workoutLoad: '~85 sRPE',
          workoutText: `🎯 GOAL: Course sous fatigue musculaire (compromised running) et tolérance au lactate aux charges Men Open.

🍌 FUELING: Avant : repas glucidique pauvre en fibres 2h avant
Pendant : 1 gel isotonique à mi-séance + électrolytes
Après : glucides + protéines sous 1h

📋 CUES: Allure seuil maîtrisée sur les 1 km, transitions propres (< 30 s), RPE 8/10.

Warmup
12m easy jog Z1-Z2 + mobilité hanches/chevilles + 2x 100m lignes droites

Main set (4 rounds, enchaîné)
500m SkiErg @ allure course (RPE 7)
1km Run @ 95-100% allure seuil
25m Sled Push @ 152 kg (poussée régulière, pauses courtes)
1km Run @ 95-100% allure seuil (poser la respiration sur les 200 premiers mètres)

Cooldown
10m marche/trot léger + mobilité quadriceps et psoas`,
        },
      ],
    },
    readiness: {
      kicker: 'MOTEUR DE DÉCISION INTERACTIF',
      title: 'Teste les règles de Readiness en direct',
      subtitle:
        'Ajuste les biomarqueurs du matin et les contraintes ci-dessous pour voir comment coach-daily-adjustment tranche selon endurance-methodology.md — y compris la règle "Can vs Should" en semaine de récupération.',
      controlsTitle: 'Signaux du matin (Montre + Ressenti)',
      outputTitle: 'Verdict du coach & adaptation de séance',
      hrvLabel: 'HRV 7j ln(rMSSD) vs plage normale 28j',
      hrvOptions: [
        { value: 'normal', label: 'Dans la norme' },
        { value: 'low_short', label: 'Sous la norme (1–2j)' },
        { value: 'low_streak', label: 'Sous la norme (3–4j)' },
      ],
      rhrLabel: 'Écart FC de repos vs baseline 28 jours',
      sleepLabel: 'Durée de sommeil cette nuit',
      feelLabel: 'Ressenti subjectif / fatigue / courbatures',
      feelOptions: [
        { value: 'normal', label: 'Normal (1–2/5)' },
        { value: 'heavy', label: 'Jambes lourdes / Courbatures ≥ 3' },
      ],
      painLabel: 'Signal douleur, blessure ou maladie',
      painOptions: [
        { value: 'none', label: 'Aucun' },
        { value: 'discomfort', label: 'Gêne (zone fragile)' },
        { value: 'pain_illness', label: 'Douleur localisée / Fièvre' },
      ],
      recoveryWeekLabel: 'Actuellement en semaine de récupération planifiée',
      recoveryWeekHint: 'Teste la règle "Can vs Should" : se sentir frais ne transforme jamais une récup en charge.',
      flagsHeading: 'Signaux déclenchés',
      noFlags: '0 signal objectif ou subjectif détecté.',
      plannedLabel: 'Séance prévue initialement',
      adaptedLabel: 'Action prescrite',
      ruleHierarchy: 'Hiérarchie : 1. Médical / Douleur  >  2. Plan validé  >  3. Seuils  >  4. Progression',
      verdicts: {
        green: {
          label: 'VERT',
          headline: 'Exécute la séance prévue — sans ajouter de bonus',
          action: 'Tous les voyants sont au vert. Réalise la séance clé proprement dans les zones cibles avec la nutrition prévue.',
          sessionAfter: 'Seuil 4×8 min @ 95–100 % (75 min) — Maintenue',
        },
        greenRecovery: {
          label: 'VERT · CAN VS SHOULD',
          headline: 'Se sentir frais n’annule JAMAIS une semaine de récupération',
          action: 'Les biomarqueurs sont au vert, mais le bloc validé impose une semaine d’assimilation. Reste strictement en Z1–Z2 facile.',
          sessionAfter: 'Endurance facile Z2 45 min @ 60–68 % — Plafond récup conservé',
        },
        amber: {
          label: 'AMBRE · 1 SIGNAL',
          headline: 'Test à l’échauffement — bascule en facile si les sensations coincent',
          action: 'Démarre l’échauffement normalement. Garde les intervalles uniquement si RPE et FC sont normaux après 15 min ; sinon bascule en endurance facile sans rien ajouter.',
          sessionAfter: 'Conditionnel : Seuil 4×8 min si échauffement normal, sinon Facile Z2 55 min',
        },
        amberPlus: {
          label: 'AMBRE+ · 2+ SIGNAUX',
          headline: 'Protège l’adaptation — allège et décale la séance clé de 1–2 jours',
          action: 'Plusieurs signaux de fatigue actifs. Remplace l’intensité par une sortie courte facile et repousse la séance clé sans créer deux jours durs consécutifs.',
          sessionAfter: 'Endurance facile Z1–Z2 40–45 min @ 55–65 % · Séance clé décalée +2j',
        },
        redFatigue: {
          label: 'ROUGE · FATIGUE ACCUMULÉE',
          headline: 'Repos complet ou sortie Z1 très légère ≤ 45 min max',
          action: '3 à 4 jours consécutifs sous la plage HRV avec mauvais ressenti : risque de surmenage. Repos aujourd’hui et réévaluation demain ; on ne "rattrape" jamais une séance manquée.',
          sessionAfter: 'Repos complet (ou Z1 optionnel 35–45 min très souple, zéro intensité)',
        },
        redMedical: {
          label: 'ROUGE · DOULEUR / BLESSURE / MALADIE',
          headline: 'Arrêt complet — aucune séance Z1, avis médical ou kiné',
          action: 'Règle priorité n°1 déclenchée. Douleur localisée tendineuse/osseuse, blessure ou fièvre priment toujours sur le plan. Stoppe l’entraînement et consulte un professionnel.',
          sessionAfter: 'ARRÊT COMPLET · Repos & avis médical/kiné requis (pas de Z1)',
        },
      },
      flagTexts: {
        hrvLow: 'HRV 7j sous la plage normale 28j',
        hrvStreak: 'HRV 7j abaissée depuis 3–4 jours consécutifs',
        rhrTrend: 'FC de repos élevée > +3 bpm vs baseline (tendance)',
        rhrAcute: 'Pic aigu de FC de repos ≥ +5 bpm vs baseline',
        sleepLow: 'Sommeil inférieur au seuil de 6,0 h',
        feelHeavy: 'Jambes lourdes / fatigue ou courbatures ≥ 3',
        discomfort: 'Gêne signalée sur une zone fragile (vigilance)',
        painIllness: 'Douleur localisée / blessure ou maladie systémique (Priorité n°1)',
      },
    },
    rhythms: {
      kicker: 'WORKFLOWS & MATHS DÉTERMINISTES',
      title: '6 Skills Claude modulaires + moteur Python 78 tests',
      subtitle:
        'Chaque rituel vit dans son propre SKILL.md chargé uniquement au besoin. Télécharge directement les archives ZIP prêtes à importer — sans même lancer Python en local.',
      downloadAll: 'Télécharger les 6 Skills (.zip)',
      downloadSingle: 'Télécharger .zip',
      downloadHint: 'Générés directement depuis skills/*/SKILL.md au build du site — toujours synchronisés avec main.',
      effortMax: 'Raisonnement max',
      effortStandard: 'Standard',
      toolsTitle: 'CLI déterministe : tools/coach_tools.py',
      toolsSubtitle: 'Zéro dépendance externe (Python 3 stdlib) · 78 tests unitaires intégrés · Les chiffres Intervals.icu font toujours foi.',
      toolsCommands: [
        { cmd: 'targets', desc: 'Cibles de charge du bloc (3:1 / 2:1, rampe CTL, semaines camp)' },
        { cmd: 'check-plan', desc: 'Garde-fous : sauts, affûtage, jours durs, Frandsen +10 % & D+' },
        { cmd: 'rebalance', desc: 'Ajuste une séance facile pour rester à ±5 % de la cible hebdo' },
        { cmd: 'lint', desc: 'Vérifie la syntaxe vélo, run, trail, natation (mtr!), HYROX & force' },
        { cmd: 'wellness', desc: 'HRV ln(rMSSD) 7j vs baseline 28j non-chevauchante + pics FC repos' },
        { cmd: 'monotony', desc: 'Monotonie & contrainte de Foster + jours durs consécutifs' },
        { cmd: 'cp / cs / css', desc: 'Calculateurs de seuils cyclisme, course à pied et natation' },
        { cmd: 'hyrox / durability', desc: 'Analyse splits HYROX & rétention de puissance sous fatigue (kJ)' },
      ],
      skills: [
        {
          id: 'coach-initial-intake',
          zipName: 'coach-initial-intake.zip',
          title: 'Bilan initial (Intake)',
          cadence: 'Une fois au départ',
          summary: 'Fixe la langue, analyse 3 mois d’historique Intervals.icu, interviewe terrain/contraintes, rédige profil, saison et Coaching file optionnel.',
          effort: 'max',
        },
        {
          id: 'coach-block-brief',
          zipName: 'coach-block-brief.zip',
          title: 'Brief & Plan de bloc',
          cadence: 'Toutes les 3–6 sem.',
          summary: 'Met à jour la veille scientifique, lance targets + check-plan, écrit les cibles ATP, écrit la Semaine 1 via apply_calendar_changes et ouvre le journal.',
          effort: 'max',
        },
        {
          id: 'coach-weekly-review',
          zipName: 'coach-weekly-review.zip',
          title: 'Bilan hebdomadaire',
          cadence: 'Chaque dimanche',
          summary: 'Analyse respect du plan, HRV/FC repos, monotonie et durabilité ; propose la semaine suivante à ±5 % ; auto-critique le 1er dimanche du mois.',
          effort: 'standard',
        },
        {
          id: 'coach-daily-adjustment',
          zipName: 'coach-daily-adjustment.zip',
          title: 'Ajustement du jour',
          cadence: 'À la demande',
          summary: 'Évalue les signaux Vert / Ambre / Ambre+ / Rouge ou un imprévu d’agenda et modifie la séance du jour par ID après accord.',
          effort: 'standard',
        },
        {
          id: 'coach-block-review',
          zipName: 'coach-block-review.zip',
          title: 'Bilan de fin de bloc',
          cadence: 'Fin de bloc',
          summary: 'Exécute CP / CS / CSS / HYROX et durabilité, applique la règle anti-faux-positif, clôture le journal et produit le bilan trimestriel.',
          effort: 'max',
        },
        {
          id: 'coach-season-revision',
          zipName: 'coach-season-revision.zip',
          title: 'Révision de saison',
          cadence: 'Objectif modifié',
          summary: 'Vérifie la faisabilité (rampe CTL réelle), rétro-planifie les blocs, projette la TSB d’affûtage et met à jour courses et ATP.',
          effort: 'max',
        },
      ],
    },
    install: {
      kicker: 'GUIDE D’INSTALLATION',
      title: 'Opérationnel en 5 minutes',
      subtitle:
        'Coche chaque étape au fur et à mesure — ta progression est sauvegardée localement dans ton navigateur. Zéro VPS, zéro clé API, compatible Claude desktop, mobile et Scheduled Tasks.',
      progressLabel: 'Avancement',
      resetLabel: 'Réinitialiser',
      copy: 'Copier',
      copied: 'Copié',
      steps: [
        {
          id: 'supporter',
          title: '1. Préparer Intervals.icu (Sync directe + Supporter)',
          duration: '1 min',
          body: 'Active l’abonnement Intervals.icu Supporter (4 $/mois, requis pour le connecteur MCP officiel). Connecte ta montre, ton compteur et ton home-trainer directement à Intervals.icu (pas via Strava) et active la sync wellness quotidienne (HRV, FC repos, sommeil).',
        },
        {
          id: 'mcp',
          title: '2. Brancher le connecteur MCP officiel dans Claude',
          duration: '1 min',
          body: 'Dans Claude → Settings → Connectors → Add custom connector, nomme-le "Intervals MCP Connector", colle l’URL ci-dessous, connecte-toi en OAuth et valide les accès. Mets Always allow en lecture et Manual approval sur les outils d’écriture/suppression.',
          copyLabel: 'URL MCP officielle',
          copyValue: MCP_URL,
          note: 'Tu migres depuis un ancien connecteur custom ? Supprime l’ancien connecteur de Claude pour éviter tout conflit d’outils.',
        },
        {
          id: 'skills',
          title: '3. Importer les 6 Skills dans Claude',
          duration: '1 min',
          body: 'Télécharge les 6 archives .zip prêtes à l’emploi juste au-dessus (ou génère-les localement depuis le repo) puis importe-les dans Claude → Customize → Skills.',
          copyLabel: 'Commande locale optionnelle',
          copyValue: 'python3 tools/coach_tools.py test && python3 scripts/build_skills_zip.py',
        },
        {
          id: 'project',
          title: '4. Créer le Projet Claude & sa Library',
          duration: '2 min',
          body: 'Crée un Projet Claude, colle claude-project/project-instructions.md dans Project Instructions, puis importe endurance-methodology.md, ton/tes module(s) sport, coaching-journal.md, science-watch.md et tools/coach_tools.py dans la Library. Laisse season-goals.md de côté au début pour déclencher l’intake automatiquement.',
        },
        {
          id: 'intake',
          title: '5. Lancer le smoke test & le bilan initial',
          duration: '5 min',
          body: 'Ouvre une nouvelle discussion dans ton Projet et colle le prompt ci-dessous. Claude vérifie la lecture MCP, les 6 skills et coach_tools.py, puis conduit ton bilan initial en français.',
          copyLabel: 'Prompt de démarrage (Français)',
          copyValue:
            'Smoke test : lis mes 7 derniers jours sur intervals.icu, confirme que les 6 skills sont visibles et lance `python3 coach_tools.py test`. Ensuite démarre mon bilan initial en français pour construire mon profil et ma saison.',
        },
        {
          id: 'pilot',
          title: '6. Valider avec une semaine pilote légère',
          duration: 'Semaine 1',
          body: 'Fais une première semaine volontairement légère pour vérifier la sync montre/home-trainer, le rendu 🎯/🍌/📋, les streams complets et la relecture immédiate après écriture calendrier (pour confirmer que le cache de lecture jusqu’à 1 h ne masque pas la modif).',
        },
      ],
      secondOpinionTitle: 'Optionnel : Brancher Gemini (ou ChatGPT) en contre-expertise',
      secondOpinionSubtitle:
        'Garde Claude comme seul coach qui planifie, et connecte Gemini au même MCP officiel pour challenger ton bloc et poser des questions rapides.',
      secondOpinionCaveat:
        'Sécurité écriture : crée le miroir léger de 3 notes dans Intervals.icu (claude-project/templates/intervals-coaching-file.md) — la Note 3 cadre les assistants externes en revue seule. Lors de l’autorisation OAuth de Gemini (via gemini.google.com sur navigateur web), décoche toutes les permissions d’écriture/Update disponibles afin que la lecture seule soit garantie côté serveur.',
      promptsTitle: 'Prompts Gemini prêts à copier',
      prompts: [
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
    faq: {
      kicker: 'QUESTIONS FRÉQUENTES',
      title: 'Points clés & précisions',
      items: [
        {
          q: 'Le connecteur MCP officiel d’Intervals.icu est-il gratuit ?',
          a: 'Non : il est inclus dans l’abonnement Intervals.icu Supporter (4 $/mois). Comparé à un VPS auto-hébergé + nom de domaine (5–8 $/mois + maintenance), c’est moins cher, sans aucune infra, avec des confirmations côté serveur et compatible desktop, mobile et Scheduled Tasks. (L’ancien serveur communautaire hhopke/intervals-icu-mcp v5.10.0, archivé en nov. 2026, fonctionne encore gratuitement en local stdio avec une clé API, mais ne reçoit plus de correctifs.)',
        },
        {
          q: 'Pourquoi ne pas passer par Strava pour synchroniser mes sorties ?',
          a: 'Les conditions API de Strava empêchent Intervals.icu de transmettre les activités provenant de Strava aux API externes et connecteurs IA — elles apparaissent comme des coquilles vides. Connecte Garmin, Wahoo, Coros, Suunto, Polar, Zwift ou Concept2 directement à Intervals.icu (Strava peut rester connecté à côté pour le social).',
        },
        {
          q: 'Le coach fonctionne-t-il entièrement en français ?',
          a: 'Oui. Même si le dépôt GitHub est rédigé en anglais, il suffit d’indiquer ta langue au bilan initial (ou dans athlete-profile.md). Toutes les réponses, fichiers générés et titres/descriptions de séances Intervals.icu seront en français tout en gardant la syntaxe technique valide.',
        },
        {
          q: 'Puis-je combiner deux sports (ex. vélo + course) sans faire de triathlon ?',
          a: 'Oui. Importe simplement cycling.md et running.md (ou trail.md + cycling.md, etc.) avec endurance-methodology.md. Les règles cross-training unifient ton budget de jours durs (2–3 jours durs/semaine max au total) tout en gardant des seuils et plafonds mécaniques séparés.',
        },
        {
          q: 'Le Coaching file d’Intervals.icu risque-t-il d’entrer en conflit avec mon Projet Claude ?',
          a: 'Non. Les Project Instructions précisent explicitement que dans le Projet Claude, les fichiers de la Library font toujours foi. Le Coaching file reste un miroir qualitatif court (3 notes, sans chiffres ni liste des séances), mis à jour uniquement aux 4 grands jalons pour que Gemini ou ChatGPT partagent le contexte.',
        },
        {
          q: 'Est-ce un avis médical ?',
          a: 'Non. intervals-ai-coach est un outil expérimental d’organisation et d’aide à la décision sportive. Les directives d’un médecin ou kinésithérapeute priment toujours (priorité n°1) : stoppe l’entraînement et consulte en cas de douleur persistante, blessure ou maladie.',
        },
      ],
    },
    footer: {
      statusBadge: 'Expérimental · Open-Source MIT',
      medicalTitle: 'Avertissement expérimental & médical',
      medicalText:
        'Ce projet open-source est un système expérimental d’organisation et d’aide à la décision sportive — il ne constitue pas un avis médical. Suis toujours l’avis d’un médecin ou kinésithérapeute, notamment en reprise de blessure ou maladie.',
      license: 'Distribué sous licence MIT · Projet communautaire open-source pour Intervals.icu.',
      links: [
        { label: 'Dépôt GitHub', href: REPO_URL },
        { label: 'Connecteur MCP Intervals.icu', href: 'https://www.intervals.icu/connector/' },
        { label: 'Licence MIT', href: `${REPO_URL}/blob/main/LICENSE` },
      ],
    },
  },
}
