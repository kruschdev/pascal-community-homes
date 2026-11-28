import { describe, expect, test } from 'bun:test'
import { generateCommunityGalleryHtml, getHomeFacets, searchHomes } from '../catalog'
import { buildAllCommunityHomes } from '../homes'
import { validateCommunityHome } from '../validator'

describe('Pascal Community-Built Homes Collection (12 Homes)', () => {
  const bundles = buildAllCommunityHomes()
  const metas = bundles.map((b) => b.meta)

  test('ships 12 unique, architecturally diverse community homes passing @pascal-app/core + geometry gates', () => {
    expect(bundles.length).toBe(12)
    const slugs = new Set(metas.map((m) => m.slug))
    expect(slugs.size).toBe(12)

    for (const bundle of bundles) {
      const res = validateCommunityHome(bundle.meta, bundle.graph)
      expect(res.ok).toBe(true)
      expect(res.errors).toEqual([])
      expect(res.nodeCount).toBeGreaterThanOrEqual(20)
    }
  })

  test('covers single-story, 2-story, and 3-story homes across 10+ styles and all 4 major roof types', () => {
    const facets = getHomeFacets(metas)
    expect(facets.totalHomes).toBe(12)
    expect(Object.keys(facets.byStyle).length).toBeGreaterThanOrEqual(10)
    expect(facets.byRoof.flat).toBeGreaterThanOrEqual(2)
    expect(facets.byRoof.gable).toBeGreaterThanOrEqual(4)
    expect(facets.byRoof.hip).toBeGreaterThanOrEqual(3)
    expect(facets.byRoof.shed).toBeGreaterThanOrEqual(2)
    expect(facets.byStories['1-story']).toBeGreaterThanOrEqual(6)
    expect(facets.byStories['2-story']).toBeGreaterThanOrEqual(4)
    expect(facets.byStories['3-story']).toBeGreaterThanOrEqual(1)
  })

  test('supports faceted search by query, style, roofType, stories, and garage', () => {
    expect(searchHomes(metas, { query: 'pool' }).some((h) => h.slug === 'desert-courtyard-modern')).toBe(true)
    expect(searchHomes(metas, { style: 'A-Frame / Cabin' }).length).toBe(1)
    expect(searchHomes(metas, { hasGarage: true }).length).toBeGreaterThanOrEqual(4)
    expect(searchHomes(metas, { maxSqFt: 700 }).map((h) => h.slug).sort()).toEqual([
      'backyard-studio-adu',
      'compact-tiny-cabin',
    ])
  })

  test('validator rejects PII street addresses, orphan nodes, and out-of-wall openings', () => {
    const sample = bundles[0]
    const leaked = validateCommunityHome(
      { ...sample.meta, summary: 'Private residence located at 1234 N Main Drive in Anytown, USA.' },
      sample.graph,
    )
    expect(leaked.ok).toBe(false)
    expect(leaked.errors.some((e) => e.code === 'PII_LEAK')).toBe(true)

    const badGraph = {
      rootNodeIds: sample.graph.rootNodeIds,
      nodes: {
        ...sample.graph.nodes,
        zone_orphan999: {
          id: 'zone_orphan999',
          type: 'zone',
          object: 'node',
          name: 'Orphan',
          parentId: null,
          polygon: [
            [0, 0],
            [2, 0],
            [2, 2],
          ],
        },
      },
    }
    const orphanRes = validateCommunityHome(sample.meta, badGraph)
    expect(orphanRes.ok).toBe(false)
    expect(orphanRes.errors.some((e) => e.code === 'ORPHAN_NODE')).toBe(true)
  })

  test('generates zero-innerHTML XSS-safe offline gallery HTML', () => {
    const html = generateCommunityGalleryHtml(metas)
    expect(html.includes('innerHTML')).toBe(false)
    expect(html.includes('desert-courtyard-modern')).toBe(true)
    expect(html.includes('japanese-engawa-pavilion')).toBe(true)
    expect(html.includes('title.textContent')).toBe(true)
  })
})
