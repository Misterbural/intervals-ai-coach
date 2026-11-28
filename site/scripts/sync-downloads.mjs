#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteDir = resolve(__dirname, '..')
const repoRoot = resolve(siteDir, '..')
const buildScript = resolve(repoRoot, 'scripts', 'build_skills_zip.py')
const distSkillsDir = resolve(repoRoot, 'dist', 'skills')
const publicDownloadsDir = resolve(siteDir, 'public', 'downloads')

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
