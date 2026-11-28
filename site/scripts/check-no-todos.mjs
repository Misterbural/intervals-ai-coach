#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteDir = resolve(__dirname, '..')
const distDir = resolve(siteDir, 'dist')

if (process.env.VITE_PREVIEW_TODOS === 'true') {
  console.log('SKIP: check-no-todos skipped because VITE_PREVIEW_TODOS=true (review build).')
  process.exit(0)
}

const CHECKED_EXTENSIONS = new Set(['.html', '.js', '.css', '.json'])
const hits = []

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const fullPath = resolve(dir, entry)
    const stat = statSync(fullPath)
    if (stat.isDirectory()) {
      walk(fullPath)
    } else if (CHECKED_EXTENSIONS.has(extname(entry))) {
      const content = readFileSync(fullPath, 'utf-8')
      const matches = content.match(/TODO\([^)]*\)/g)
      if (matches && matches.length > 0) {
        hits.push({ file: relative(siteDir, fullPath), matches })
      }
    }
  }
}

walk(distDir)

if (hits.length > 0) {
  console.error('ERROR: Production build contains public TODO(...) markers:')
  for (const hit of hits) {
    console.error(`  - ${hit.file}: ${hit.matches.join(', ')}`)
  }
  process.exit(1)
}

console.log('OK: Production dist/ verified — zero TODO(...) markers found.')
