#!/usr/bin/env bun
/**
 * Validates EVERY community home under `homes/<slug>/` against `@pascal-app/core` Zod schemas,
 * referential integrity, architectural geometry bounds, and zero-PII metadata rules.
 */
import fs from 'node:fs'
import path from 'node:path'
import { validateCommunityHome } from '../src/validator'

const ROOT = path.resolve(import.meta.dirname, '..')
const HOMES_DIR = path.join(ROOT, 'homes')

if (!fs.existsSync(HOMES_DIR)) {
  console.error('[VALIDATE] homes/ directory not found. Run "bun run build:homes" first.')
  process.exit(1)
}

const dirs = fs
  .readdirSync(HOMES_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort()

let failed = 0
for (const slug of dirs) {
  const metaPath = path.join(HOMES_DIR, slug, 'meta.json')
  const scenePath = path.join(HOMES_DIR, slug, 'scene.pascal.json')
  if (!fs.existsSync(metaPath) || !fs.existsSync(scenePath)) {
    console.error(`[FAIL] ${slug}: missing meta.json or scene.pascal.json`)
    failed++
    continue
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'))
  const graph = JSON.parse(fs.readFileSync(scenePath, 'utf8'))
  const res = validateCommunityHome(meta, graph)
  if (!res.ok) {
    failed++
    console.error(`[FAIL] ${slug} (${res.errors.length} error(s)):`)
    for (const e of res.errors) {
      console.error(`  - [${e.code}] ${e.nodeId ?? ''} ${e.message}`)
    }
  } else {
    console.log(`[PASS] ${slug.padEnd(30)} (${res.nodeCount} nodes, 0 errors, ${res.warnings.length} warnings)`)
  }
}

if (failed > 0) {
  console.error(`\n[VALIDATE] FAILED: ${failed}/${dirs.length} home(s) had validation errors.`)
  process.exit(1)
}
console.log(`\n[VALIDATE] ALL ${dirs.length}/${dirs.length} community homes PASSED @pascal-app/core + geometry gates!`)
