#!/usr/bin/env bun
/**
 * CLI for `@kruschdev/pascal-community-homes`:
 *   - `bun bin/pascal-homes.ts list`
 *   - `bun bin/pascal-homes.ts push --slug <slug> [--url http://127.0.0.1:13210]`
 *   - `bun bin/pascal-homes.ts push --all [--url http://127.0.0.1:13210]`
 */
import fs from 'node:fs'
import path from 'node:path'
import type { HomeCatalogIndex } from '../src/types'

const ROOT = path.resolve(import.meta.dirname, '..')
const INDEX_PATH = path.join(ROOT, 'catalog', 'index.json')

function loadIndex(): HomeCatalogIndex {
  if (!fs.existsSync(INDEX_PATH)) {
    throw new Error('catalog/index.json not found. Run "bun run build:homes" first.')
  }
  return JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8')) as HomeCatalogIndex
}

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag)
  return idx >= 0 && idx + 1 < process.argv.length ? process.argv[idx + 1] : undefined
}

const cmd = process.argv[2] || 'list'

if (cmd === 'list') {
  const idx = loadIndex()
  console.log(`Pascal Community-Built Homes (${idx.totalHomes} verified homes):\n`)
  for (const h of idx.homes) {
    console.log(
      `  ${h.slug.padEnd(30)} ${h.style.padEnd(20)} ${String(h.areaSqFt).padStart(4)} sq ft | ${h.stories}F | ${h.bedrooms}bd/${h.bathrooms}ba | ${h.nodeCount} nodes`,
    )
  }
} else if (cmd === 'push') {
  const idx = loadIndex()
  const baseUrl = (getArg('--url') || process.env.PASCAL_BASE_URL || 'http://127.0.0.1:13210').replace(/\/+$/, '')
  const slug = getArg('--slug')
  const pushAll = process.argv.includes('--all')
  const targets = pushAll ? idx.homes : idx.homes.filter((h) => h.slug === slug)
  if (targets.length === 0) {
    console.error('Specify --slug <slug> or --all. Run "bun run list" to see available slugs.')
    process.exit(1)
  }

  for (const h of targets) {
    const sceneId = `community-${h.slug}`
    const graph = JSON.parse(fs.readFileSync(path.join(ROOT, h.scenePath), 'utf8'))
    const putRes = await fetch(`${baseUrl}/api/scenes/${sceneId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: `Community Home: ${h.name}`, graph }),
    })
    if (putRes.ok) {
      console.log(`[PUSH] Updated ${sceneId} -> ${baseUrl}/project/${sceneId}`)
      continue
    }
    const postRes = await fetch(`${baseUrl}/api/scenes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: sceneId, name: `Community Home: ${h.name}`, graph }),
    })
    if (!postRes.ok) {
      const errTxt = await postRes.text()
      throw new Error(`Failed pushing ${sceneId} (${postRes.status}): ${errTxt.slice(0, 200)}`)
    }
    const created = (await postRes.json()) as { id?: string }
    console.log(`[PUSH] Created ${created.id ?? sceneId} -> ${baseUrl}/project/${created.id ?? sceneId}`)
  }
} else {
  console.log('Usage: pascal-homes <list|push> [--slug <slug>|--all] [--url http://127.0.0.1:13210]')
}
