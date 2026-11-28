/**
 * Mountain, Cabin & Nordic Community Homes:
 *   7. Pacific Northwest A-Frame Cabin (steep 56-deg roof + gable glass wall + cedar wrap deck)
 *   8. Nordic Minimalist Barnhouse (charred dark timber gable + double-height glass + sauna deck)
 *   9. Off-Grid Tiny House Cabin (385 sq ft mono-pitch solar cabin + cedar porch)
 */
import { HomeBuilder, rectPoly } from '../builder'
import type { CommunityHomeBundle } from '../types'

export function buildPacificNorthwestAframe(): CommunityHomeBundle {
  const slug = 'pacific-northwest-aframe'
  const b = new HomeBuilder(slug, rectPoly(-9, -9, 9, 10), 'Pacific Northwest A-Frame Cabin')

  const main = b.addLevel('Main floor', 0, 2.7, 0)
  const loft = b.addLevel('Sleeping Loft', 1, 2.4, 2.7)

  const cedar = '#9d6238'
  const darkMetal = '#1e242b'
  const pineInt = '#e8d5b7'

  b.addSlab(main, rectPoly(-9, -9, 9, 10), { name: 'Forest Clearing', elevation: 0, thickness: 0.04, color: '#4d6346' })
  b.addSlab(main, rectPoly(-5.6, -5.5, 5.6, 7.5), { name: 'Wrap-Around Cedar Deck', elevation: 0.14, thickness: 0.14, color: '#a86b3c' })
  b.addSlab(main, rectPoly(-4.2, -4.8, 4.2, 4.6), { name: 'Cabin Main Floor', elevation: 0.16, thickness: 0.14, color: '#cfa97e' })

  // Main cabin walls (short knee walls on sides, full gable glazing on front/back)
  const [south, east, north, west] = b.addRectWalls(main, -4.2, -4.8, 4.2, 4.6, {
    height: 2.7,
    exteriorColor: cedar,
    interiorColor: pineInt,
  })
  b.addWall(main, [-4.2, -1.0], [1.2, -1.0], { height: 2.7, thickness: 0.12, exteriorColor: pineInt, interiorColor: pineInt, frontSide: 'interior' })
  b.addWall(main, [1.2, -4.8], [1.2, -1.0], { height: 2.7, thickness: 0.12, exteriorColor: pineInt, interiorColor: pineInt, frontSide: 'interior' })

  // Massive front glass gable entry + deck sliders
  b.addDoor(south, 4.2, { width: 3.4, height: 2.35, doorType: 'sliding', doorCategory: 'patio', color: darkMetal, name: 'Gable Glass Wall Slider' })
  b.addWindow(south, 1.3, { width: 1.5, height: 2.0, sillHeight: 0.35, color: darkMetal })
  b.addWindow(south, 7.1, { width: 1.5, height: 2.0, sillHeight: 0.35, color: darkMetal })
  b.addDoor(north, 4.2, { width: 1.0, height: 2.13, doorType: 'hinged', doorCategory: 'exterior', color: darkMetal, glassRatio: 0.5, name: 'Rear Forest Entry' })
  b.addWindow(east, 4.5, { width: 1.8, height: 1.4, sillHeight: 0.8, color: darkMetal })
  b.addWindow(west, 4.5, { width: 1.8, height: 1.4, sillHeight: 0.8, color: darkMetal })

  // Deck Railings & Staircase to Loft
  b.addFence(main, [-5.5, 7.4], [5.5, 7.4], 1.05, '#2b3038', 'Front Deck Guardrail')
  b.addStair(main, [2.8, 0, -0.8], 0, { width: 0.95, totalRise: 2.7, length: 3.2, stepCount: 13, color: cedar, name: 'Loft Stair' })

  // Sleeping Loft Plate + Steep 56-Degree Iconic A-Frame Roof + Stone Fireplace Chimney
  b.addSlab(loft, rectPoly(-3.2, -4.8, 3.2, 0.2), { name: 'Sleeping Loft Floor', elevation: 0.04, thickness: 0.14, color: '#cfa97e' })
  b.addFence(loft, [-3.1, 0.15], [3.1, 0.15], 1.0, darkMetal, 'Loft Overlook Railing')

  const { segmentIds } = b.addRoof(main, [
    {
      roofType: 'gable',
      position: [0, 0, -0.1],
      width: 9.2,
      depth: 10.6,
      pitch: 56,
      overhang: 0.65,
      wallHeight: 0.2,
      topColor: darkMetal,
      topMetalness: 0.38,
      wallColor: cedar,
      edgeColor: '#0f172a',
      name: 'Steep A-Frame Metal Roof',
    },
  ])
  b.addChimney(segmentIds[0], [-2.2, 0, 1.5], '#57534e', 0.85, 0.7)

  b.addZone(main, 'Great Room & Kitchen', rectPoly(-4.2, -1.0, 4.2, 4.6), '#38bdf8', 2.7)
  b.addZone(main, 'Downstairs Bedroom', rectPoly(-4.2, -4.8, 1.2, -1.0), '#818cf8', 2.7)
  b.addZone(main, 'Full Bath', rectPoly(1.2, -4.8, 4.2, -1.0), '#2dd4bf', 2.7)
  b.addZone(loft, 'Primary Sleeping Loft', rectPoly(-3.2, -4.8, 3.2, 0.2), '#a78bfa', 2.4)

  const graph = b.build([1.05, 0.78, 1.35])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Pacific Northwest A-Frame Cabin',
      style: 'A-Frame / Cabin',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Iconic 1,420 sq ft mountain A-frame cabin with a dramatic 56-degree dark standing-seam metal roof, full-height cedar gable glazing, sleeping loft overlook, stone chimney, and wrap-around cedar deck.',
      areaSqFt: 1420,
      areaSqM: 131.9,
      stories: 2,
      bedrooms: 2,
      bathrooms: 2,
      garageBays: 0,
      lotDimensionsM: [18, 19],
      roofType: 'gable',
      climateZones: ['IECC 5C Cool-Marine', 'IECC 6B Cold-Dry', 'IECC 7 Very-Cold'],
      tags: ['a-frame', 'cabin', 'mountain', 'loft', 'cedar-deck', 'standing-seam', 'chimney'],
      features: [
        'Dramatic 56-degree snow-shedding standing-seam roof',
        'Full-width gable glass wall opening to wrap-around cedar deck',
        'Open upstairs sleeping loft with overlook railing',
        'Masonry wood-stove fireplace chimney',
      ],
      recommendedSkus: ['AND-400-TW3050'],
      ...counts,
      scenePath: `homes/${slug}/scene.pascal.json`,
      thumbnailPath: `thumbnails/${slug}.png`,
      verified: true,
    },
    graph,
  }
}

export function buildNordicMinimalistBarnhouse(): CommunityHomeBundle {
  const slug = 'nordic-minimalist-barnhouse'
  const b = new HomeBuilder(slug, rectPoly(-11, -9, 11, 10), 'Nordic Timber Barnhouse')

  const l1 = b.addLevel('Main floor', 0, 3.0, 0)
  const l2 = b.addLevel('Upper Gallery', 1, 2.7, 3.0)
  const roofLvl = b.addLevel('Roof', 2, 2.8, 5.7)

  const charred = '#21252b'
  const birch = '#ebd9c0'
  const zinc = '#3b424d'

  b.addSlab(l1, rectPoly(-11, -9, 11, 10), { name: 'Nordic Meadow', elevation: 0, thickness: 0.04, color: '#64785b' })
  b.addSlab(l1, rectPoly(-7.5, -4.0, 7.5, 4.0), { name: 'Polished Concrete Floor', elevation: 0.08, thickness: 0.16, color: '#cbd5e1' })
  b.addSlab(l1, rectPoly(-7.5, 4.0, 7.5, 7.2), { name: 'Thermowood Sauna Deck', elevation: 0.07, thickness: 0.12, color: '#a16236' })
  b.addSlab(l1, rectPoly(3.5, 4.6, 6.5, 6.6), { name: 'Cold Plunge Pool', elevation: 0.09, thickness: 0.04, color: '#38bdf8', roughness: 0.1 })

  const [s1, e1, n1, w1] = b.addRectWalls(l1, -7.5, -4.0, 7.5, 4.0, { height: 3.0, exteriorColor: charred, interiorColor: birch })
  b.addWall(l1, [1.5, -4.0], [1.5, 4.0], { height: 3.0, thickness: 0.14, exteriorColor: birch, interiorColor: birch, frontSide: 'interior' })
  b.addWall(l1, [1.5, 0.2], [7.5, 0.2], { height: 3.0, thickness: 0.12, exteriorColor: birch, interiorColor: birch, frontSide: 'interior' })

  b.addDoor(s1, 4.5, { width: 4.6, height: 2.55, doorType: 'sliding', doorCategory: 'patio', color: '#0f172a', name: 'Double-Height Atrium Slider' })
  b.addDoor(s1, 11.5, { width: 2.2, height: 2.4, doorType: 'sliding', doorCategory: 'patio', color: '#0f172a', name: 'Sauna Deck Slider' })
  b.addDoor(n1, 7.5, { width: 1.1, height: 2.3, doorType: 'hinged', doorCategory: 'exterior', color: '#b47644', glassRatio: 0.3, name: 'Timber Entry Door' })
  b.addWindow(n1, 3.0, { width: 2.6, height: 1.6, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: '#0f172a' })
  b.addWindow(n1, 12.0, { width: 2.6, height: 1.6, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: '#0f172a' })
  b.addWindow(w1, 4.0, { width: 3.4, height: 2.2, sillHeight: 0.4, columnRatios: [0.5, 0.5], color: '#0f172a', name: 'West Gable Glass' })
  b.addWindow(e1, 4.0, { width: 2.4, height: 1.6, sillHeight: 0.85, color: '#0f172a' })
  b.addStair(l1, [0.3, 0, -2.5], 0, { width: 1.05, totalRise: 3.0, length: 3.6, stepCount: 15, color: '#b47644' })

  // Upper Floor (Double-height atrium opening over west living area!)
  b.addSlab(l2, rectPoly(-1.5, -4.0, 7.5, 4.0), { name: 'Upper Gallery Slab', elevation: 0.05, thickness: 0.16, color: '#d6bfa2' })
  const [s2, e2, n2, w2] = b.addRectWalls(l2, -7.5, -4.0, 7.5, 4.0, { height: 2.7, exteriorColor: charred, interiorColor: birch })
  b.addWall(l2, [2.5, -4.0], [2.5, 4.0], { height: 2.7, thickness: 0.12, exteriorColor: birch, interiorColor: birch, frontSide: 'interior' })
  b.addWindow(s2, 4.5, { width: 4.6, height: 1.9, sillHeight: 0.4, columnRatios: [0.5, 0.5], color: '#0f172a' })
  b.addWindow(s2, 11.2, { width: 2.4, height: 1.5, sillHeight: 0.8, color: '#0f172a' })
  b.addWindow(n2, 4.2, { width: 2.4, height: 1.5, sillHeight: 0.8, color: '#0f172a' })
  b.addWindow(w2, 4.0, { width: 3.4, height: 1.8, sillHeight: 0.4, columnRatios: [0.5, 0.5], color: '#0f172a' })
  void e2

  b.addRoof(roofLvl, [
    { roofType: 'gable', position: [0, 0, 0], width: 15.4, depth: 8.4, pitch: 40, overhang: 0.15, wallHeight: 0.15, topColor: zinc, topMetalness: 0.45, wallColor: charred, edgeColor: '#0f172a', name: 'Flush Nordic Gable Roof' },
  ])

  b.addZone(l1, 'Double-Height Living & Kitchen', rectPoly(-7.5, -4.0, 1.5, 4.0), '#38bdf8', 5.7)
  b.addZone(l1, 'Sauna & Spa Wing', rectPoly(1.5, 0.2, 7.5, 4.0), '#2dd4bf', 3.0)
  b.addZone(l1, 'Guest Bedroom', rectPoly(1.5, -4.0, 7.5, 0.2), '#34d399', 3.0)
  b.addZone(l2, 'Primary Suite', rectPoly(2.5, -4.0, 7.5, 4.0), '#818cf8', 2.7)
  b.addZone(l2, 'Gallery Office / Bed 3', rectPoly(-1.5, -4.0, 2.5, 4.0), '#a78bfa', 2.7)

  const graph = b.build([1.05, 0.8, 1.3])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Nordic Timber Barnhouse',
      style: 'Nordic Minimalist',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Minimalist 2,150 sq ft two-story Nordic barnhouse in Shou Sugi Ban dark timber and standing-seam zinc with flush eaves, double-height birch living atrium, sauna wing, and cold-plunge deck.',
      areaSqFt: 2150,
      areaSqM: 199.7,
      stories: 2,
      bedrooms: 3,
      bathrooms: 2.5,
      garageBays: 0,
      lotDimensionsM: [22, 19],
      roofType: 'gable',
      climateZones: ['IECC 6A Cold-Humid', 'IECC 7 Very-Cold'],
      tags: ['nordic', 'barnhouse', 'minimalist', 'sauna', 'shou-sugi-ban', '2-story', 'gable'],
      features: [
        'Flush-eave 40-degree Nordic gable roof in zinc metal',
        'Double-height great room atrium with birch interiors',
        'Dedicated spa/sauna wing opening to cold-plunge deck',
        'Three bedrooms with open second-floor gallery',
      ],
      recommendedSkus: ['AND-400-TW3050', 'TSL-WC-GEN3-48A'],
      ...counts,
      scenePath: `homes/${slug}/scene.pascal.json`,
      thumbnailPath: `thumbnails/${slug}.png`,
      verified: true,
    },
    graph,
  }
}

export function buildCompactTinyCabin(): CommunityHomeBundle {
  const slug = 'compact-tiny-cabin'
  const b = new HomeBuilder(slug, rectPoly(-5.5, -4.5, 5.5, 5.5), 'Off-Grid Tiny House Cabin')

  const main = b.addLevel('Main floor', 0, 2.65, 0)
  const roofLvl = b.addLevel('Roof', 1, 1.1, 2.65)

  const timber = '#8f5830'
  const charcoal = '#1e293b'
  const plyInt = '#f0dec2'

  b.addSlab(main, rectPoly(-5.5, -4.5, 5.5, 5.5), { name: 'Off-Grid Clearing', elevation: 0, thickness: 0.04, color: '#5c7352' })
  b.addSlab(main, rectPoly(-3.8, -2.0, 3.8, 2.0), { name: 'Cabin Insulated Floor', elevation: 0.25, thickness: 0.16, color: '#c8a27a' })
  b.addSlab(main, rectPoly(-3.8, 2.0, 3.8, 3.8), { name: 'Covered Cedar Porch', elevation: 0.22, thickness: 0.12, color: '#9c6638' })

  const [south, east, north, west] = b.addRectWalls(main, -3.8, -2.0, 3.8, 2.0, { height: 2.65, exteriorColor: timber, interiorColor: plyInt })
  b.addWall(main, [1.8, -2.0], [1.8, 2.0], { height: 2.65, thickness: 0.1, exteriorColor: plyInt, interiorColor: plyInt, frontSide: 'interior', name: 'Wet Bath Partition' })

  b.addDoor(south, 3.0, { width: 2.0, height: 2.2, doorType: 'sliding', doorCategory: 'patio', color: charcoal, name: 'Porch Glass Slider' })
  b.addWindow(south, 0.9, { width: 1.2, height: 1.4, sillHeight: 0.75, color: charcoal })
  b.addWindow(north, 3.8, { width: 2.2, height: 0.8, sillHeight: 1.6, columnRatios: [0.5, 0.5], color: charcoal })
  b.addWindow(west, 2.0, { width: 1.4, height: 1.4, sillHeight: 0.75, color: charcoal })
  b.addWindow(east, 2.0, { width: 0.8, height: 1.1, sillHeight: 1.2, color: charcoal })

  b.addColumn(main, [-3.6, 0, 3.6], { height: 2.6, width: 0.15, depth: 0.15, color: charcoal })
  b.addColumn(main, [3.6, 0, 3.6], { height: 2.6, width: 0.15, depth: 0.15, color: charcoal })

  b.addRoof(roofLvl, [
    { roofType: 'shed', position: [0, 0, 0.8], width: 8.4, depth: 6.4, pitch: 16, overhang: 0.45, wallHeight: 0.2, topColor: charcoal, topMetalness: 0.4, wallColor: timber, edgeColor: '#0f172a', name: 'Solar-Angled Shed Roof' },
  ])

  b.addZone(main, 'Studio Living & Sleeping', rectPoly(-3.8, -2.0, 1.8, 2.0), '#38bdf8', 2.65)
  b.addZone(main, 'Compact Wet Bath', rectPoly(1.8, -2.0, 3.8, 2.0), '#2dd4bf', 2.65)
  b.addZone(main, 'Cedar Front Porch', rectPoly(-3.8, 2.0, 3.8, 3.8), '#f59e0b', 2.65)

  const graph = b.build([1.0, 0.72, 1.3])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Off-Grid Tiny House Cabin',
      style: 'ADU / Tiny',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Ultra-efficient 385 sq ft off-grid tiny cabin with warm timber siding, 16-degree solar-ready mono-pitch metal roof, covered cedar porch, compact wet bath, and panoramic sliding entry.',
      areaSqFt: 385,
      areaSqM: 35.8,
      stories: 1,
      bedrooms: 1,
      bathrooms: 1,
      garageBays: 0,
      lotDimensionsM: [11, 10],
      roofType: 'shed',
      climateZones: ['IECC 4C Marine', 'IECC 5B Cool-Dry', 'IECC 6B Cold-Dry'],
      tags: ['tiny-house', 'off-grid', 'cabin', 'shed-roof', 'solar-ready', 'compact', 'cedar'],
      features: [
        '385 sq ft ultra-compact off-grid cabin envelope',
        '16-degree south-facing solar-ready standing-seam shed roof',
        'Full-width covered cedar porch with steel posts',
        'Efficient studio living + wet bath plumbing wall',
      ],
      recommendedSkus: ['AND-400-TW3050'],
      ...counts,
      scenePath: `homes/${slug}/scene.pascal.json`,
      thumbnailPath: `thumbnails/${slug}.png`,
      verified: true,
    },
    graph,
  }
}
