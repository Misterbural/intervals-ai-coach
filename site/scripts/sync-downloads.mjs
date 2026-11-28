#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteDir = resolve(__dirname, '..')
const repoRoot = resolve(siteDir, '..')
const buildScript = resolve(repoRoot, 'scripts', 'build_skills_zip.py')
const coachToolsPath = resolve(repoRoot, 'tools', 'coach_tools.py')
const methodologyPath = resolve(repoRoot, 'claude-project', 'endurance-methodology.md')
const scienceWatchPath = resolve(repoRoot, 'claude-project', 'templates', 'science-watch.md')
const distSkillsDir = resolve(repoRoot, 'dist', 'skills')
const publicDownloadsDir = resolve(siteDir, 'public', 'downloads')
const screenshotsDir = resolve(siteDir, 'public', 'screenshots')
const generatedDir = resolve(siteDir, 'src', 'generated')

// 1. Validate SKILL.md files and generate fresh skill ZIP archives
execFileSync('python3', [buildScript], { cwd: repoRoot, stdio: 'inherit' })

// 2. Copy all 6 individual skill ZIPs into site/public/downloads/
rmSync(publicDownloadsDir, { recursive: true, force: true })
mkdirSync(publicDownloadsDir, { recursive: true })

const zipFiles = readdirSync(distSkillsDir)
  .filter((name) => name.endsWith('.zip'))
  .sort()

for (const file of zipFiles) {
  copyFileSync(resolve(distSkillsDir, file), resolve(publicDownloadsDir, file))
}

// 3. Build a single convenience bundle containing all 6 Claude-ready skill ZIPs
const bundleScript = `
import zipfile
from pathlib import Path

downloads = Path(${JSON.stringify(publicDownloadsDir)})
zips = sorted(p for p in downloads.glob("*.zip") if p.name != "intervals-ai-coach-all-skills.zip")
bundle = downloads / "intervals-ai-coach-all-skills.zip"
readme = (
    "intervals-ai-coach — All 6 Claude Skills\\n"
    "========================================\\n\\n"
    "1. Extract this archive.\\n"
    "2. In Claude, open Customize -> Skills.\\n"
    "3. Upload each of the 6 individual .zip files (coach-*.zip).\\n\\n"
    "Full setup guide: https://github.com/Misterbural/intervals-ai-coach\\n"
)
with zipfile.ZipFile(bundle, "w", compression=zipfile.ZIP_DEFLATED) as zf:
    zf.writestr("HOW-TO-IMPORT.txt", readme)
    for p in zips:
        zf.write(p, p.name)
print(f"OK: {bundle} ({len(zips)} skill archives bundled)")
`

execFileSync('python3', ['-c', bundleScript], { cwd: repoRoot, stdio: 'inherit' })

// 4. Run coach_tools.py test to extract exact verified test count & version
const testOutput = execFileSync('python3', [coachToolsPath, 'test'], {
  cwd: repoRoot,
  encoding: 'utf-8',
}).trim()

const testMatch = testOutput.match(/All tests passed \((\d+)\)\. coach_tools\.py version ([0-9.]+)\./)
if (!testMatch) {
  throw new Error(`Unexpected coach_tools.py test output: ${testOutput}`)
}
const testCount = Number(testMatch[1])
const coachToolsVersion = testMatch[2]

// 5. Extract & verify readiness thresholds directly from claude-project/endurance-methodology.md
const methodologyText = readFileSync(methodologyPath, 'utf-8')
const rhrTrendMatch = methodologyText.match(/>\s*\+(\d+)\s*bpm\s*on the 7-day average/)
const rhrAcuteMatch = methodologyText.match(/≥\s*\+(\d+)\s*bpm\s*above baseline/)
const sleepLowMatch = methodologyText.match(/sleep\s*<\s*(\d+(?:\.\d+)?)\s*h/)
const baselineDaysMatch = methodologyText.match(/preceding\s*(\d+)\s*nights/)
const hrvWindowMatch = methodologyText.match(/(\d+)-day rolling mean of ln\(rMSSD\)/)
const streakMatch = methodologyText.match(/7d HRV below range\s*(\d+[–-]\d+)\s*consecutive days/)
const recoveryMaxMinMatch = methodologyText.match(/optional very easy Z1\s*≤\s*(\d+)\s*min/)

if (
  !rhrTrendMatch ||
  !rhrAcuteMatch ||
  !sleepLowMatch ||
  !baselineDaysMatch ||
  !hrvWindowMatch ||
  !streakMatch ||
  !recoveryMaxMinMatch
) {
  throw new Error(
    'Failed to parse readiness thresholds from claude-project/endurance-methodology.md — update site/scripts/sync-downloads.mjs to stay in sync.',
  )
}

const readinessThresholds = {
  hrvWindowDays: Number(hrvWindowMatch[1]),
  hrvBaselineDays: Number(baselineDaysMatch[1]),
  rhrTrendGtBpm: Number(rhrTrendMatch[1]),
  rhrAcuteGteBpm: Number(rhrAcuteMatch[1]),
  sleepLowLtHours: Number(sleepLowMatch[1]),
  hrvStreakDaysLabel: streakMatch[1],
  redFatigueMaxZ1Min: Number(recoveryMaxMinMatch[1]),
}

// 6. Parse scientific references verbatim from claude-project/templates/science-watch.md
function cleanMarkdownInline(text) {
  return text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1').replace(/`([^`]+)`/g, '$1').trim()
}

const scienceLines = readFileSync(scienceWatchPath, 'utf-8').split(/\r?\n/)
const scienceWatchEntries = []
let currentSection = null

for (let i = 0; i < scienceLines.length; i += 1) {
  const line = scienceLines[i]
  const headingMatch = line.match(/^##\s+(.+)$/)
  if (headingMatch) {
    if (currentSection && currentSection.sources) {
      scienceWatchEntries.push(currentSection)
    }
    const title = headingMatch[1].trim()
    if (title === 'Entry Format' || title === 'Review Log') {
      currentSection = null
    } else {
      currentSection = {
        id: title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
        title,
        benchmark: '',
        evidence: '',
        sources: '',
        sourceLine: i + 1,
      }
    }
    continue
  }
  if (!currentSection) continue

  const benchMatch = line.match(/^-\s+\*\*Benchmark\*\*:\s*(.+)$/)
  if (benchMatch) {
    currentSection.benchmark = cleanMarkdownInline(benchMatch[1])
    continue
  }
  const evMatch = line.match(/^-\s+\*\*Evidence level\*\*:\s*(.+)$/)
  if (evMatch) {
    currentSection.evidence = cleanMarkdownInline(evMatch[1])
    continue
  }
  const srcMatch = line.match(/^-\s+\*\*Sources\*\*:\s*(.+)$/)
  if (srcMatch) {
    currentSection.sources = cleanMarkdownInline(srcMatch[1])
    currentSection.sourceLine = i + 1
  }
}
if (currentSection && currentSection.sources) {
  scienceWatchEntries.push(currentSection)
}

if (scienceWatchEntries.length === 0) {
  throw new Error('No science-watch entries parsed from claude-project/templates/science-watch.md')
}

// 7. Auto-detect optional real screenshots in site/public/screenshots/
function findScreenshot(baseName) {
  if (!existsSync(screenshotsDir)) return null
  for (const ext of ['webp', 'png', 'jpg', 'jpeg']) {
    const file = `${baseName}.${ext}`
    if (existsSync(resolve(screenshotsDir, file))) {
      return `/screenshots/${file}`
    }
  }
  return null
}

const screenshots = {
  claudeChat: findScreenshot('claude-chat'),
  intervalsCalendar: findScreenshot('intervals-calendar'),
  bikeComputer: findScreenshot('bike-computer'),
}

// 8. Read git commit short hash & build date
let gitSha = 'main'
try {
  gitSha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
    cwd: repoRoot,
    encoding: 'utf-8',
  }).trim()
} catch {
  // Running outside a git worktree (e.g. Docker build without .git)
}

const buildDate = new Date().toISOString().slice(0, 10)

mkdirSync(generatedDir, { recursive: true })
const metaSource = `// Auto-generated at build time by site/scripts/sync-downloads.mjs — do not edit manually.
export interface ScienceWatchEntry {
  readonly id: string
  readonly title: string
  readonly benchmark: string
  readonly evidence: string
  readonly sources: string
  readonly sourceLine: number
}

export const BUILD_META = {
  testCount: ${testCount},
  coachToolsVersion: ${JSON.stringify(coachToolsVersion)},
  skillCount: ${zipFiles.length},
  gitSha: ${JSON.stringify(gitSha)},
  buildDate: ${JSON.stringify(buildDate)},
  readinessSource: 'claude-project/endurance-methodology.md',
  scienceWatchSource: 'claude-project/templates/science-watch.md',
  readinessThresholds: ${JSON.stringify(readinessThresholds, null, 2)},
  screenshots: ${JSON.stringify(screenshots, null, 2)},
  scienceWatchEntries: ${JSON.stringify(scienceWatchEntries, null, 2)} as readonly ScienceWatchEntry[],
} as const
`

writeFileSync(resolve(generatedDir, 'buildMeta.ts'), metaSource, 'utf-8')
console.log(
  `OK: site/src/generated/buildMeta.ts (${testCount} tests, v${coachToolsVersion}, ${scienceWatchEntries.length} science-watch entries, sha=${gitSha}, date=${buildDate})`,
)
