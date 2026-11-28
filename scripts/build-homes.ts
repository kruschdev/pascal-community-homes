#!/usr/bin/env bun
/**
 * Compiles all 12 built-in community home blueprints into:
 *   - homes/<slug>/scene.pascal.json
 *   - homes/<slug>/meta.json
 *   - catalog/index.json
 *   - gallery/index.html (zero-innerHTML XSS-safe offline interactive browser)
 */
import fs from 'node:fs'
import path from 'node:path'
import { generateCommunityGalleryHtml } from '../src/catalog'
import { buildAllCommunityHomes } from '../src/homes'
import type { HomeCatalogIndex, HomeMetadata } from '../src/types'
import { assertValidHome } from '../src/validator'

const ROOT = path.resolve(import.meta.dirname, '..')
const HOMES_DIR = path.join(ROOT, 'homes')
const CATALOG_DIR = path.join(ROOT, 'catalog')
const GALLERY_DIR = path.join(ROOT, 'gallery')

fs.mkdirSync(HOMES_DIR, { recursive: true })
fs.mkdirSync(CATALOG_DIR, { recursive: true })
fs.mkdirSync(GALLERY_DIR, { recursive: true })

const bundles = buildAllCommunityHomes()
const allMeta: HomeMetadata[] = []

for (const bundle of bundles) {
  const res = assertValidHome(bundle.meta, bundle.graph)
  const dir = path.join(HOMES_DIR, bundle.meta.slug)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'scene.pascal.json'), JSON.stringify(bundle.graph, null, 2) + '\n')
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(bundle.meta, null, 2) + '\n')
  allMeta.push(bundle.meta)
  console.log(
    `[BUILT] ${bundle.meta.slug.padEnd(30)} | ${String(bundle.meta.areaSqFt).padStart(4)} sq ft | ${bundle.meta.stories}F | ${bundle.meta.bedrooms}bd/${bundle.meta.bathrooms}ba | ${String(res.nodeCount).padStart(3)} nodes`,
  )
}

// Also merge any additional community-contributed homes in homes/*/meta.json not in built-in list
const seenSlugs = new Set(allMeta.map((m) => m.slug))
for (const entry of fs.readdirSync(HOMES_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory() || seenSlugs.has(entry.name)) continue
  const metaFile = path.join(HOMES_DIR, entry.name, 'meta.json')
  const sceneFile = path.join(HOMES_DIR, entry.name, 'scene.pascal.json')
  if (fs.existsSync(metaFile) && fs.existsSync(sceneFile)) {
    const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')) as HomeMetadata
    const graph = JSON.parse(fs.readFileSync(sceneFile, 'utf8'))
    assertValidHome(meta, graph)
    allMeta.push(meta)
  }
}

const indexDoc: HomeCatalogIndex = {
  version: '0.1.0',
  generatedAt: '2026-11-28T00:00:00.000Z',
  totalHomes: allMeta.length,
  homes: allMeta,
}
fs.writeFileSync(path.join(CATALOG_DIR, 'index.json'), JSON.stringify(indexDoc, null, 2) + '\n')
fs.writeFileSync(path.join(GALLERY_DIR, 'index.html'), generateCommunityGalleryHtml(allMeta))

console.log(`\n[DONE] Built & verified ${allMeta.length} community homes -> catalog/index.json & gallery/index.html`)
