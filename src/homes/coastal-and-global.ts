/**
 * Coastal & Global Architectural Community Homes:
 *   10. Mediterranean Courtyard Villa (warm stucco + terracotta hip roofs + arched openings + fountain courtyard)
 *   11. Coastal Elevated Beach House (2-story on timber pilings + ground carport + wrap ocean deck)
 *   12. Japanese Engawa Timber Pavilion (deep overhanging charcoal eaves + hinoki engawa veranda + rock garden)
 */
import { HomeBuilder, rectPoly } from '../builder'
import type { CommunityHomeBundle } from '../types'

export function buildSpanishMediterraneanVilla(): CommunityHomeBundle {
  const slug = 'spanish-mediterranean-villa'
  const b = new HomeBuilder(slug, rectPoly(-11.5, -11, 11.5, 11), 'Mediterranean Courtyard Villa')

  const main = b.addLevel('Main floor', 0, 3.0, 0)
  const roofLvl = b.addLevel('Roof', 1, 2.2, 3.0)

  const stucco = '#f1e4cf'
  const terracotta = '#b55233'
  const bronze = '#3d2c22'
  const tile = '#c48f65'

  b.addSlab(main, rectPoly(-11.5, -11, 11.5, 11), { name: 'Villa Grounds', elevation: 0, thickness: 0.04, color: '#9c9278' })
  b.addSlab(main, rectPoly(-3.5, -1.5, 3.5, 7.5), { name: 'Central Tiled Courtyard', elevation: 0.06, thickness: 0.08, color: tile })
  b.addSlab(main, rectPoly(-1.2, 2.0, 1.2, 4.4), { name: 'Courtyard Fountain Basin', elevation: 0.1, thickness: 0.08, color: '#38bdf8', roughness: 0.1 })
  b.addSlab(main, rectPoly(-9.5, -7.0, 9.5, -1.5), { name: 'Main Villa Slab', elevation: 0.1, thickness: 0.16, color: '#d8b792' })
  b.addSlab(main, rectPoly(-9.5, -1.5, -3.5, 7.5), { name: 'West Suite Wing Slab', elevation: 0.1, thickness: 0.16, color: '#d8b792' })
  b.addSlab(main, rectPoly(3.5, -1.5, 9.5, 7.5), { name: 'East Casita Wing Slab', elevation: 0.1, thickness: 0.16, color: '#d8b792' })

  // U-shaped Villa Walls
  const wNorth = b.addWall(main, [9.5, -7.0], [-9.5, -7.0], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })
  const wWest = b.addWall(main, [-9.5, -7.0], [-9.5, 7.5], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })
  const wSW = b.addWall(main, [-9.5, 7.5], [-3.5, 7.5], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })
  const wWC = b.addWall(main, [-3.5, 7.5], [-3.5, -1.5], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })
  const wNC = b.addWall(main, [-3.5, -1.5], [3.5, -1.5], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })
  const wEC = b.addWall(main, [3.5, -1.5], [3.5, 7.5], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })
  const wSE = b.addWall(main, [3.5, 7.5], [9.5, 7.5], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })
  const wEast = b.addWall(main, [9.5, 7.5], [9.5, -7.0], { height: 3.0, exteriorColor: stucco, interiorColor: '#fbf6ee' })

  // Interior Partitions
  b.addWall(main, [-3.5, -7.0], [-3.5, -1.5], { height: 3.0, thickness: 0.14, exteriorColor: '#fbf6ee', interiorColor: '#fbf6ee', frontSide: 'interior' })
  b.addWall(main, [3.5, -7.0], [3.5, -1.5], { height: 3.0, thickness: 0.14, exteriorColor: '#fbf6ee', interiorColor: '#fbf6ee', frontSide: 'interior' })
  b.addWall(main, [-9.5, 3.0], [-3.5, 3.0], { height: 3.0, thickness: 0.12, exteriorColor: '#fbf6ee', interiorColor: '#fbf6ee', frontSide: 'interior' })

  // Arched Mediterranean Doors & Windows
  b.addDoor(wNorth, 9.5, { width: 1.6, height: 2.45, doorType: 'double', doorCategory: 'exterior', openingShape: 'arch', color: bronze, name: 'Arched Double Entry Doors' })
  b.addWindow(wNorth, 3.5, { width: 1.8, height: 1.7, sillHeight: 0.85, openingShape: 'arch', color: bronze })
  b.addWindow(wNorth, 15.5, { width: 1.8, height: 1.7, sillHeight: 0.85, openingShape: 'arch', color: bronze })
  b.addDoor(wNC, 3.5, { width: 2.8, height: 2.45, doorType: 'french', doorCategory: 'patio', openingShape: 'arch', color: bronze, name: 'Loggia Arched French Doors' })
  b.addDoor(wWC, 4.5, { width: 2.0, height: 2.35, doorType: 'french', doorCategory: 'patio', openingShape: 'arch', color: bronze })
  b.addDoor(wEC, 4.5, { width: 2.0, height: 2.35, doorType: 'french', doorCategory: 'patio', openingShape: 'arch', color: bronze })
  b.addWindow(wWest, 6.0, { width: 1.6, height: 1.6, sillHeight: 0.85, openingShape: 'arch', color: bronze })
  b.addWindow(wEast, 6.0, { width: 1.6, height: 1.6, sillHeight: 0.85, openingShape: 'arch', color: bronze })
  void wSW
  void wSE

  // Colonnaded Courtyard Loggia
  for (const x of [-2.8, 0, 2.8]) {
    b.addColumn(main, [x, 0, -0.3], { height: 2.95, crossSection: 'round', radius: 0.16, color: stucco, name: 'Loggia Column' })
  }
  b.addFence(main, [-3.5, 7.6], [3.5, 7.6], 1.6, stucco, 'Courtyard Garden Wall')

  // Terracotta Hipped Roofs
  b.addRoof(roofLvl, [
    { roofType: 'hip', position: [0, 0, -4.25], width: 19.6, depth: 6.2, pitch: 22, overhang: 0.55, wallHeight: 0.25, topColor: terracotta, wallColor: stucco, edgeColor: bronze, name: 'Main Terracotta Hip Roof' },
    { roofType: 'hip', position: [-6.5, 0, 3.0], width: 6.6, depth: 9.6, pitch: 22, overhang: 0.5, wallHeight: 0.25, topColor: terracotta, wallColor: stucco, edgeColor: bronze, name: 'West Wing Tile Roof' },
    { roofType: 'hip', position: [6.5, 0, 3.0], width: 6.6, depth: 9.6, pitch: 22, overhang: 0.5, wallHeight: 0.25, topColor: terracotta, wallColor: stucco, edgeColor: bronze, name: 'East Casita Tile Roof' },
  ])

  b.addZone(main, 'Great Hall & Dining', rectPoly(-3.5, -7.0, 3.5, -1.5), '#f59e0b', 3.0)
  b.addZone(main, 'Kitchen & Pantry', rectPoly(3.5, -7.0, 9.5, -1.5), '#34d399', 3.0)
  b.addZone(main, 'Primary Suite', rectPoly(-9.5, 3.0, -3.5, 7.5), '#818cf8', 3.0)
  b.addZone(main, 'Bedroom 2', rectPoly(-9.5, -1.5, -3.5, 3.0), '#a78bfa', 3.0)
  b.addZone(main, 'Guest Casita', rectPoly(3.5, -1.5, 9.5, 7.5), '#38bdf8', 3.0)
  b.addZone(main, 'Fountain Courtyard', rectPoly(-3.5, -1.5, 3.5, 7.5), '#0ea5e9', 3.0)

  const graph = b.build([1.05, 0.82, 1.25])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Mediterranean Courtyard Villa',
      style: 'Mediterranean',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Warm 2,720 sq ft Spanish Mediterranean courtyard villa with cream stucco walls, terracotta hipped tile roofs, arched double entry and French doors, colonnaded loggia, fountain courtyard, and guest casita.',
      areaSqFt: 2720,
      areaSqM: 252.7,
      stories: 1,
      bedrooms: 3,
      bathrooms: 3,
      garageBays: 0,
      lotDimensionsM: [23, 22],
      roofType: 'hip',
      climateZones: ['IECC 2B Hot-Dry', 'IECC 3B Warm-Dry', 'IECC 3C Marine'],
      tags: ['mediterranean', 'spanish', 'villa', 'courtyard', 'terracotta', 'arches', 'casita'],
      features: [
        'Terracotta hipped roof pavilions wrapping a tiled fountain courtyard',
        'Arched double entry doors, arched French doors, and arched windows',
        'Round stucco columns forming a shaded courtyard loggia',
        'Private detached-feel East Guest Casita wing',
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

export function buildCoastalStiltedBeachHouse(): CommunityHomeBundle {
  const slug = 'coastal-stilted-beach-house'
  const b = new HomeBuilder(slug, rectPoly(-10, -9, 10, 10), 'Coastal Elevated Beach House')

  const ground = b.addLevel('Ground Carport & Pilings', 0, 2.8, 0)
  const main = b.addLevel('Elevated Main Living', 1, 2.9, 2.8)
  const roofLvl = b.addLevel('Roof', 2, 2.2, 5.7)

  const seafoam = '#cbd8d6'
  const whiteTrim = '#f8fafc'
  const metalRoof = '#4b616e'
  const weatheredDeck = '#b5a795'

  // Sandy Coastal Lot + Ground Concrete Pad + Enclosed Utility Core + Timber Pilings
  b.addSlab(ground, rectPoly(-10, -9, 10, 10), { name: 'Coastal Sand Lot', elevation: 0, thickness: 0.04, color: '#dfd0b4' })
  b.addSlab(ground, rectPoly(-6.5, -5.0, 6.5, 4.5), { name: 'Under-House Carport Pad', elevation: 0.04, thickness: 0.1, color: '#94a3b8' })
  b.addRectWalls(ground, -2.2, -4.5, 2.2, -1.5, { height: 2.8, exteriorColor: '#94a3b8', interiorColor: '#f1f5f9' })
  for (const x of [-6.4, -3.2, 0, 3.2, 6.4]) {
    for (const z of [-4.5, 0, 4.5, 7.2]) {
      if (z === -4.5 && Math.abs(x) <= 2.2) continue
      b.addColumn(ground, [x, 0, z], { height: 2.8, width: 0.26, depth: 0.26, color: '#8d6e53', name: 'Coastal Timber Piling' })
    }
  }
  b.addStair(ground, [-5.6, 0, 2.2], 0, { width: 1.15, totalRise: 2.8, length: 3.6, stepCount: 14, color: weatheredDeck, name: 'Deck Entry Stair' })
  b.addZone(ground, 'Covered Coastal Carport', rectPoly(-6.5, -1.5, 6.5, 4.5), '#64748b', 2.8)

  // Elevated Main Living Level (z = -4.5..4.5 house + z = 4.5..7.5 ocean-view deck!)
  b.addSlab(main, rectPoly(-6.8, -4.8, 6.8, 7.5), { name: 'Elevated Coastal Deck & Floor', elevation: 0.05, thickness: 0.2, color: weatheredDeck })
  const [s1, e1, n1, w1] = b.addRectWalls(main, -6.5, -4.5, 6.5, 4.5, { height: 2.9, exteriorColor: seafoam, interiorColor: whiteTrim })
  b.addWall(main, [-1.5, -4.5], [-1.5, 4.5], { height: 2.9, thickness: 0.12, exteriorColor: whiteTrim, interiorColor: whiteTrim, frontSide: 'interior' })
  b.addWall(main, [2.5, -4.5], [2.5, 4.5], { height: 2.9, thickness: 0.12, exteriorColor: whiteTrim, interiorColor: whiteTrim, frontSide: 'interior' })
  b.addWall(main, [-6.5, 0.2], [-1.5, 0.2], { height: 2.9, thickness: 0.12, exteriorColor: whiteTrim, interiorColor: whiteTrim, frontSide: 'interior' })

  // Panoramic Ocean-Facing South Sliders + Coastal Shutters
  b.addDoor(s1, 6.5, { width: 3.6, height: 2.4, doorType: 'sliding', doorCategory: 'patio', color: whiteTrim, name: 'Ocean View Multi-Slide' })
  b.addDoor(s1, 2.2, { width: 2.2, height: 2.35, doorType: 'french', doorCategory: 'patio', color: whiteTrim, name: 'Primary Deck Door' })
  b.addDoor(s1, 10.8, { width: 2.2, height: 2.35, doorType: 'french', doorCategory: 'patio', color: whiteTrim, name: 'Guest Deck Door' })
  b.addWindow(n1, 3.2, { width: 1.8, height: 1.5, sillHeight: 0.85, shutters: true, color: whiteTrim })
  b.addWindow(n1, 9.8, { width: 1.8, height: 1.5, sillHeight: 0.85, shutters: true, color: whiteTrim })
  b.addWindow(e1, 4.5, { width: 2.0, height: 1.5, sillHeight: 0.85, color: whiteTrim })
  b.addWindow(w1, 4.5, { width: 2.0, height: 1.5, sillHeight: 0.85, color: whiteTrim })

  // Ocean Deck Columns & White Coastal Guardrail
  for (const x of [-6.4, -2.2, 2.2, 6.4]) {
    b.addColumn(main, [x, 0, 7.2], { height: 2.85, width: 0.2, depth: 0.2, color: whiteTrim, name: 'Coastal Deck Post' })
  }
  b.addFence(main, [-6.4, 7.3], [6.4, 7.3], 1.05, whiteTrim, 'Ocean Deck Guardrail')

  b.addRoof(roofLvl, [
    { roofType: 'hip', position: [0, 0, 1.3], width: 14.0, depth: 12.8, pitch: 24, overhang: 0.7, wallHeight: 0.25, topColor: metalRoof, topMetalness: 0.35, wallColor: seafoam, edgeColor: whiteTrim, name: 'Coastal Hurricane Hip Roof' },
  ])

  b.addZone(main, 'Oceanfront Great Room', rectPoly(-1.5, -4.5, 2.5, 4.5), '#38bdf8', 2.9)
  b.addZone(main, 'Primary Suite', rectPoly(2.5, -4.5, 6.5, 4.5), '#818cf8', 2.9)
  b.addZone(main, 'Bunk & Guest Rooms', rectPoly(-6.5, -4.5, -1.5, 4.5), '#a78bfa', 2.9)
  b.addZone(main, 'Covered Ocean Deck', rectPoly(-6.5, 4.5, 6.5, 7.5), '#f59e0b', 2.9)

  const graph = b.build([1.05, 0.82, 1.35])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Coastal Elevated Beach House',
      style: 'Coastal',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Flood-zone ready 2,120 sq ft coastal beach house elevated on structural timber pilings with ground-level carport, seafoam siding, covered ocean-facing wrap deck, and hurricane-rated hipped metal roof.',
      areaSqFt: 2120,
      areaSqM: 197.0,
      stories: 2,
      bedrooms: 3,
      bathrooms: 2.5,
      garageBays: 2,
      lotDimensionsM: [20, 19],
      roofType: 'hip',
      climateZones: ['IECC 1A Very-Hot-Humid', 'IECC 2A Hot-Humid', 'IECC 3A Warm-Humid'],
      tags: ['coastal', 'beach-house', 'pilings', 'hip-roof', 'metal-roof', 'ocean-deck', 'elevated'],
      features: [
        'Elevated on 10x10 structural coastal timber pilings',
        'Shaded ground-level 2-car carport + beach gear storage core',
        'Covered 10-foot deep ocean-view deck with triple patio openings',
        'Wind-resistant 24-degree hipped standing-seam metal roof',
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

export function buildJapaneseEngawaPavilion(): CommunityHomeBundle {
  const slug = 'japanese-engawa-pavilion'
  const b = new HomeBuilder(slug, rectPoly(-10, -9, 10, 9), 'Japanese Engawa Timber Pavilion')

  const main = b.addLevel('Main floor', 0, 2.7, 0)
  const roofLvl = b.addLevel('Roof', 1, 2.1, 2.7)

  const hinoki = '#c29764'
  const plaster = '#f0ece3'
  const slateRoof = '#242930'

  // Zen Raked Gravel Garden + Raised Perimeter Engawa Veranda + Interior Tatami/Wood Floor
  b.addSlab(main, rectPoly(-10, -9, 10, 9), { name: 'Raked Zen Gravel Garden', elevation: 0, thickness: 0.04, color: '#c4bfb4' })
  b.addSlab(main, rectPoly(-7.8, -5.2, 7.8, 5.2), { name: 'Hinoki Engawa Veranda', elevation: 0.28, thickness: 0.14, color: hinoki })
  b.addSlab(main, rectPoly(-6.2, -3.8, 6.2, 3.8), { name: 'Interior Timber Floor', elevation: 0.34, thickness: 0.1, color: '#d8be98' })

  const [south, east, north, west] = b.addRectWalls(main, -6.2, -3.8, 6.2, 3.8, {
    height: 2.7,
    exteriorColor: plaster,
    interiorColor: '#f7f4ec',
  })
  b.addWall(main, [-1.5, -3.8], [-1.5, 3.8], { height: 2.7, thickness: 0.12, exteriorColor: '#f7f4ec', interiorColor: '#f7f4ec', frontSide: 'interior' })
  b.addWall(main, [2.6, -3.8], [2.6, 3.8], { height: 2.7, thickness: 0.12, exteriorColor: '#f7f4ec', interiorColor: '#f7f4ec', frontSide: 'interior' })

  // Wide Shoji-style Sliding Glass Doors opening onto the Engawa Veranda
  b.addDoor(south, 3.4, { width: 3.4, height: 2.2, doorType: 'sliding', doorCategory: 'patio', color: '#4a3525', name: 'Garden Shoji Slider West' })
  b.addDoor(south, 8.8, { width: 3.4, height: 2.2, doorType: 'sliding', doorCategory: 'patio', color: '#4a3525', name: 'Garden Shoji Slider East' })
  b.addDoor(north, 6.2, { width: 1.4, height: 2.2, doorType: 'sliding', doorCategory: 'exterior', color: '#4a3525', name: 'Genkan Sliding Entry' })
  b.addWindow(north, 2.2, { width: 2.2, height: 1.2, sillHeight: 1.0, columnRatios: [0.5, 0.5], color: '#4a3525' })
  b.addWindow(north, 10.2, { width: 2.2, height: 1.2, sillHeight: 1.0, columnRatios: [0.5, 0.5], color: '#4a3525' })
  b.addWindow(east, 3.8, { width: 2.8, height: 1.8, sillHeight: 0.5, columnRatios: [0.5, 0.5], color: '#4a3525' })
  b.addWindow(west, 3.8, { width: 2.8, height: 1.8, sillHeight: 0.5, columnRatios: [0.5, 0.5], color: '#4a3525' })

  // Perimeter Hinoki Veranda Posts + Bamboo Garden Fence
  for (const x of [-7.5, -2.5, 2.5, 7.5]) {
    b.addColumn(main, [x, 0.28, 4.95], { height: 2.42, width: 0.16, depth: 0.16, color: '#5c4028', name: 'Engawa Hinoki Post' })
    b.addColumn(main, [x, 0.28, -4.95], { height: 2.42, width: 0.16, depth: 0.16, color: '#5c4028', name: 'Engawa Hinoki Post' })
  }
  b.addFence(main, [-9.6, 8.5], [9.6, 8.5], 1.75, '#5c4832', 'Cedar Garden Wall')

  // Deep Overhanging Japanese Gabled Eaves
  b.addRoof(roofLvl, [
    { roofType: 'gable', position: [0, 0, 0], width: 16.4, depth: 11.2, pitch: 22, overhang: 1.05, wallHeight: 0.2, topColor: slateRoof, topRoughness: 0.78, wallColor: plaster, edgeColor: '#3f2e1e', name: 'Deep Overhanging Pavilion Roof' },
  ])

  b.addZone(main, 'Living & Dining Pavilion', rectPoly(-1.5, -3.8, 2.6, 3.8), '#38bdf8', 2.7)
  b.addZone(main, 'Tatami Study & Tea Room', rectPoly(-6.2, -3.8, -1.5, 3.8), '#34d399', 2.7)
  b.addZone(main, 'Primary Suite & Ofuro Bath', rectPoly(2.6, -3.8, 6.2, 3.8), '#818cf8', 2.7)
  b.addZone(main, 'Engawa Perimeter Veranda', rectPoly(-7.8, 3.8, 7.8, 5.2), '#f59e0b', 2.7)

  const graph = b.build([1.05, 0.78, 1.32])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Japanese Engawa Timber Pavilion',
      style: 'Japanese Pavilion',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Serene 1,580 sq ft Japanese timber pavilion featuring deep overhanging dark slate gabled eaves, raised hinoki engawa perimeter veranda, shoji-proportioned garden sliders, tatami study, and raked Zen gravel court.',
      areaSqFt: 1580,
      areaSqM: 146.8,
      stories: 1,
      bedrooms: 2,
      bathrooms: 2,
      garageBays: 0,
      lotDimensionsM: [20, 18],
      roofType: 'gable',
      climateZones: ['IECC 3C Marine', 'IECC 4C Marine', 'IECC 4A Mixed-Humid'],
      tags: ['japanese', 'engawa', 'pavilion', 'timber', 'zen-garden', 'tatami', 'single-story'],
      features: [
        'Raised perimeter hinoki engawa veranda shaded by 3.5-ft eaves',
        'Dual wide sliding garden doors connecting indoors to Zen courtyard',
        'Dedicated tatami tea/study room and genkan sliding entry',
        'Low-pitch 22-degree charcoal gabled pavilion roof',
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
