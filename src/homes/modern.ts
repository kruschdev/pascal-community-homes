/**
 * Modern & Urban Community Homes:
 *   1. Desert Courtyard Modern (U-shaped pavilion + central lap pool + 2-car garage)
 *   2. Modern Backyard Studio ADU (mono-pitch cedar & stucco accessory dwelling)
 *   3. Narrow-Lot Urban Row Townhouse (3-story infill home + tuck-under garage + roof terrace)
 */
import { HomeBuilder, rectPoly } from '../builder'
import type { CommunityHomeBundle } from '../types'

export function buildDesertCourtyardModern(): CommunityHomeBundle {
  const slug = 'desert-courtyard-modern'
  const b = new HomeBuilder(slug, rectPoly(-11, -11, 12, 11), 'Desert Courtyard Modern')

  const main = b.addLevel('Main floor', 0, 3.1, 0)
  const roofLvl = b.addLevel('Roof', 1, 0.8, 3.1)

  const stucco = '#e7dfd3'
  const charcoal = '#2d3138'
  const warmInt = '#f8f6f2'

  // Site pad, driveway, courtyard patio, and central turquoise lap pool
  b.addSlab(main, rectPoly(-11, -11, 12, 11), { name: 'Desert Lot Gravel', elevation: 0.0, thickness: 0.04, color: '#c9bba6' })
  b.addSlab(main, rectPoly(2.5, -10.5, 9.5, -5.5), { name: 'Concrete Driveway', elevation: 0.02, thickness: 0.05, color: '#9ca3af' })
  b.addSlab(main, rectPoly(-3.5, -1.5, 4.5, 8.5), { name: 'Travertine Courtyard', elevation: 0.05, thickness: 0.08, color: '#d6ccb8' })
  b.addSlab(main, rectPoly(-2.2, 0.2, 3.2, 5.2), { name: 'Courtyard Lap Pool', elevation: 0.06, thickness: 0.04, color: '#38bdf8', roughness: 0.12, metalness: 0.1 })

  // Main U-shaped house floor slab (North living pavilion + West bedroom wing + East garage/guest wing)
  b.addSlab(main, rectPoly(-9.5, -6.5, 9.5, -1.5), { name: 'North Pavilion Slab', elevation: 0.08, thickness: 0.14, color: '#dfd6c7' })
  b.addSlab(main, rectPoly(-9.5, -1.5, -3.5, 8.5), { name: 'West Bedroom Wing Slab', elevation: 0.08, thickness: 0.14, color: '#dfd6c7' })
  b.addSlab(main, rectPoly(4.5, -1.5, 9.5, 7.5), { name: 'East Wing Slab', elevation: 0.08, thickness: 0.14, color: '#cbd5e1' })

  // North Pavilion Exterior Walls (Living + Kitchen + Entry + Garage front)
  const nNorth = b.addWall(main, [9.5, -6.5], [-9.5, -6.5], { height: 3.1, exteriorColor: stucco, interiorColor: warmInt, name: 'Front North Facade' })
  const nWest = b.addWall(main, [-9.5, -6.5], [-9.5, 8.5], { height: 3.1, exteriorColor: stucco, interiorColor: warmInt, name: 'West Facade' })
  const wSouth = b.addWall(main, [-9.5, 8.5], [-3.5, 8.5], { height: 3.1, exteriorColor: charcoal, interiorColor: warmInt, name: 'West Wing South Wall' })
  const wCourt = b.addWall(main, [-3.5, 8.5], [-3.5, -1.5], { height: 3.1, exteriorColor: stucco, interiorColor: warmInt, name: 'West Courtyard Glass Wall' })
  const nCourt = b.addWall(main, [-3.5, -1.5], [4.5, -1.5], { height: 3.1, exteriorColor: stucco, interiorColor: warmInt, name: 'North Courtyard Glass Wall' })
  const eCourt = b.addWall(main, [4.5, -1.5], [4.5, 7.5], { height: 3.1, exteriorColor: stucco, interiorColor: warmInt, name: 'East Courtyard Wall' })
  const eSouth = b.addWall(main, [4.5, 7.5], [9.5, 7.5], { height: 3.1, exteriorColor: charcoal, interiorColor: warmInt, name: 'East Wing South Wall' })
  const eEast = b.addWall(main, [9.5, 7.5], [9.5, -6.5], { height: 3.1, exteriorColor: stucco, interiorColor: warmInt, name: 'East Facade' })

  // Interior Partitions
  const pGarage = b.addWall(main, [3.2, -6.5], [3.2, -1.5], { height: 3.1, thickness: 0.14, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Garage Partition' })
  const pKit = b.addWall(main, [-3.5, -6.5], [-3.5, -3.4], { height: 3.1, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Pantry Wall' })
  const pBed1 = b.addWall(main, [-9.5, 2.5], [-3.5, 2.5], { height: 3.1, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Primary Suite Partition' })
  const pBath1 = b.addWall(main, [-9.5, 5.2], [-5.2, 5.2], { height: 3.1, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Primary Bath Wall' })
  const pGuest = b.addWall(main, [4.5, 2.5], [9.5, 2.5], { height: 3.1, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Guest Suite Partition' })

  // Openings: 2-car garage door, pivot entry door, massive courtyard sliders, clerestory & picture windows
  b.addDoor(nNorth, 3.2, { width: 4.88, height: 2.4, doorType: 'garage-sectional', doorCategory: 'garage', color: '#334155', name: '2-Car Modern Garage Door' })
  b.addDoor(nNorth, 9.6, { width: 1.25, height: 2.45, doorType: 'hinged', doorCategory: 'exterior', color: '#78350f', glassRatio: 0.35, name: 'Walnut Pivot Entry Door' })
  b.addWindow(nNorth, 14.5, { width: 2.6, height: 1.4, sillHeight: 1.1, columnRatios: [0.5, 0.5], color: '#1e293b', name: 'Front Gallery Window' })
  b.addDoor(nCourt, 4.0, { width: 4.4, height: 2.55, doorType: 'sliding', doorCategory: 'patio', color: '#1e293b', name: 'Great Room Courtyard Slider' })
  b.addDoor(wCourt, 3.2, { width: 2.8, height: 2.45, doorType: 'sliding', doorCategory: 'patio', color: '#1e293b', name: 'Primary Suite Pool Slider' })
  b.addWindow(wCourt, 7.6, { width: 2.4, height: 1.8, sillHeight: 0.65, columnRatios: [0.5, 0.5], color: '#1e293b', name: 'Bed 2 Courtyard Glass' })
  b.addDoor(eCourt, 5.2, { width: 2.2, height: 2.4, doorType: 'sliding', doorCategory: 'patio', color: '#1e293b', name: 'Guest Casita Slider' })
  b.addWindow(nWest, 4.0, { width: 2.0, height: 1.4, sillHeight: 1.0, color: '#1e293b' })
  b.addWindow(nWest, 10.5, { width: 2.2, height: 1.4, sillHeight: 1.0, color: '#1e293b' })
  b.addWindow(eEast, 3.8, { width: 1.8, height: 1.4, sillHeight: 1.0, color: '#1e293b' })
  b.addDoor(pGarage, 2.5, { width: 0.9, height: 2.13, doorType: 'hinged', doorCategory: 'interior', name: 'Garage Entry Door' })
  b.addDoor(pBed1, 4.8, { width: 0.9, height: 2.13, doorType: 'hinged', doorCategory: 'interior', name: 'Primary Suite Door' })
  b.addDoor(pGuest, 1.4, { width: 0.9, height: 2.13, doorType: 'hinged', doorCategory: 'interior', name: 'Guest Room Door' })
  void pKit
  void pBath1

  // Courtyard Pergola Columns & Perimeter Desert Privacy Wall
  b.addColumn(main, [-3.0, 0, 7.8], { height: 3.0, width: 0.24, depth: 0.24, color: charcoal })
  b.addColumn(main, [4.0, 0, 7.8], { height: 3.0, width: 0.24, depth: 0.24, color: charcoal })
  b.addFence(main, [-3.5, 9.2], [4.5, 9.2], 1.7, '#c7baa7', 'Courtyard Privacy Screen')

  // Rooms / Zones
  b.addZone(main, 'Great Room & Kitchen', rectPoly(-3.5, -6.5, 3.2, -1.5), '#38bdf8', 3.1)
  b.addZone(main, '2-Car Garage', rectPoly(3.2, -6.5, 9.5, -1.5), '#64748b', 3.1)
  b.addZone(main, 'Primary Suite', rectPoly(-9.5, 2.5, -3.5, 8.5), '#818cf8', 3.1)
  b.addZone(main, 'Bedroom 2', rectPoly(-9.5, -1.5, -3.5, 2.5), '#a78bfa', 3.1)
  b.addZone(main, 'Guest Suite / Office', rectPoly(4.5, -1.5, 9.5, 7.5), '#34d399', 3.1)
  b.addZone(main, 'Pool Courtyard', rectPoly(-3.5, -1.5, 4.5, 8.5), '#0ea5e9', 3.1)

  // Flat Cantilevered Parapet Roof Volumes
  b.addRoof(roofLvl, [
    { roofType: 'flat', position: [0, 0, -4.0], width: 19.6, depth: 5.6, overhang: 0.65, wallHeight: 0.45, topColor: '#3f4550', wallColor: charcoal, edgeColor: '#1e293b', name: 'North Flat Roof' },
    { roofType: 'flat', position: [-6.5, 0, 3.5], width: 6.6, depth: 10.6, overhang: 0.55, wallHeight: 0.45, topColor: '#3f4550', wallColor: charcoal, edgeColor: '#1e293b', name: 'West Wing Flat Roof' },
    { roofType: 'flat', position: [7.0, 0, 3.0], width: 5.6, depth: 9.6, overhang: 0.55, wallHeight: 0.45, topColor: '#3f4550', wallColor: charcoal, edgeColor: '#1e293b', name: 'East Wing Flat Roof' },
  ])

  const graph = b.build([1.05, 0.78, 1.25])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Desert Courtyard Modern',
      style: 'Modern',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Single-story U-shaped desert modern pavilion in warm sand stucco and charcoal fascias wrapping a central travertine lap-pool courtyard with 2-car garage and guest suite.',
      areaSqFt: 2480,
      areaSqM: 230.4,
      stories: 1,
      bedrooms: 3,
      bathrooms: 2.5,
      garageBays: 2,
      lotDimensionsM: [23, 22],
      roofType: 'flat',
      climateZones: ['IECC 2B Hot-Dry', 'IECC 3B Warm-Dry'],
      tags: ['modern', 'courtyard', 'pool', 'flat-roof', 'stucco', 'garage', 'single-story'],
      features: [
        'U-shaped courtyard wrapping central turquoise lap pool',
        '14-foot multi-slide courtyard glass walls',
        'Attached 2-car garage ready for Clopay + LiftMaster SKUs',
        'Separate guest suite / studio wing',
      ],
      recommendedSkus: ['CLO-GD40-1607', 'TSL-WC-GEN3-48A', 'AND-400-TW3050'],
      ...counts,
      scenePath: `homes/${slug}/scene.pascal.json`,
      thumbnailPath: `thumbnails/${slug}.png`,
      verified: true,
    },
    graph,
  }
}

export function buildBackyardStudioAdu(): CommunityHomeBundle {
  const slug = 'backyard-studio-adu'
  const b = new HomeBuilder(slug, rectPoly(-6, -5, 6, 6), 'Modern Backyard Studio ADU')

  const main = b.addLevel('Main floor', 0, 2.85, 0)
  const roofLvl = b.addLevel('Roof', 1, 1.2, 2.85)

  const cedar = '#a16236'
  const darkStucco = '#334155'
  const warmInt = '#f8fafc'

  b.addSlab(main, rectPoly(-6, -5, 6, 6), { name: 'Backyard Lawn', elevation: 0, thickness: 0.04, color: '#6b8e5a' })
  b.addSlab(main, rectPoly(-4.2, -3.0, 4.2, 2.6), { name: 'ADU Foundation Slab', elevation: 0.08, thickness: 0.14, color: '#d6d3d1' })
  b.addSlab(main, rectPoly(-4.2, 2.6, 2.4, 4.8), { name: 'Cedar Entry Deck', elevation: 0.07, thickness: 0.1, color: '#b47644' })

  const [south, east, north, west] = b.addRectWalls(main, -4.2, -3.0, 4.2, 2.6, {
    height: 2.85,
    exteriorColor: darkStucco,
    interiorColor: warmInt,
  })
  // Cedar accent front wall
  b.setWallExteriorColor(south, cedar, 0.85, 0.02)

  // Interior partitions: Bedroom + Full Bath + Laundry Closet
  const pBed = b.addWall(main, [0.8, -3.0], [0.8, 2.6], { height: 2.85, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Bedroom Partition' })
  const pBath = b.addWall(main, [-4.2, -0.4], [-1.4, -0.4], { height: 2.85, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Bath Partition' })
  const pBath2 = b.addWall(main, [-1.4, -3.0], [-1.4, -0.4], { height: 2.85, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Bath Hall Wall' })

  b.addDoor(south, 2.8, { width: 2.6, height: 2.3, doorType: 'sliding', doorCategory: 'patio', color: '#1e293b', name: 'Deck Patio Slider' })
  b.addWindow(south, 6.4, { width: 1.6, height: 1.5, sillHeight: 0.75, color: '#1e293b', name: 'Bedroom Front Window' })
  b.addWindow(east, 2.8, { width: 1.8, height: 1.4, sillHeight: 0.85, color: '#1e293b' })
  b.addWindow(north, 4.2, { width: 2.2, height: 0.9, sillHeight: 1.65, columnRatios: [0.5, 0.5], color: '#1e293b', name: 'Kitchen Clerestory' })
  b.addWindow(west, 3.8, { width: 1.2, height: 1.4, sillHeight: 0.85, color: '#1e293b' })
  b.addDoor(pBed, 3.8, { width: 0.86, height: 2.1, doorType: 'hinged', doorCategory: 'interior', name: 'Bedroom Door' })
  b.addDoor(pBath2, 1.4, { width: 0.8, height: 2.1, doorType: 'pocket', doorCategory: 'interior', name: 'Bath Pocket Door' })
  void pBath

  b.addColumn(main, [-3.9, 0, 4.5], { height: 2.75, width: 0.16, depth: 0.16, color: '#1e293b' })
  b.addColumn(main, [2.1, 0, 4.5], { height: 2.75, width: 0.16, depth: 0.16, color: '#1e293b' })

  b.addZone(main, 'Living & Galley Kitchen', rectPoly(-4.2, -0.4, 0.8, 2.6), '#38bdf8', 2.85)
  b.addZone(main, 'Full Bathroom', rectPoly(-4.2, -3.0, -1.4, -0.4), '#2dd4bf', 2.85)
  b.addZone(main, 'Bedroom', rectPoly(0.8, -3.0, 4.2, 2.6), '#818cf8', 2.85)
  b.addZone(main, 'Cedar Deck', rectPoly(-4.2, 2.6, 2.4, 4.8), '#f59e0b', 2.85)

  b.addRoof(roofLvl, [
    {
      roofType: 'shed',
      position: [0, 0, 0.2],
      width: 9.0,
      depth: 7.4,
      pitch: 14,
      overhang: 0.55,
      wallHeight: 0.3,
      topColor: '#1e293b',
      topMetalness: 0.35,
      wallColor: darkStucco,
      edgeColor: '#0f172a',
      name: 'Mono-Pitch Shed Roof',
    },
  ])

  const graph = b.build([1.0, 0.72, 1.25])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Modern Backyard Studio ADU',
      style: 'ADU / Tiny',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Compact 640 sq ft detached backyard ADU with mono-pitch standing-seam roof, Western Red Cedar front accent cladding, private deck, full galley kitchen, and 1-bedroom suite.',
      areaSqFt: 640,
      areaSqM: 59.5,
      stories: 1,
      bedrooms: 1,
      bathrooms: 1,
      garageBays: 0,
      lotDimensionsM: [12, 11],
      roofType: 'shed',
      climateZones: ['IECC 3C Marine', 'IECC 4C Marine', 'IECC 3B Warm-Dry'],
      tags: ['adu', 'backyard', 'studio', 'shed-roof', 'cedar', 'modern', 'compact'],
      features: [
        '640 sq ft California/Oregon ADU footprint',
        'Mono-pitch metal roof with deep front deck overhang',
        'Full 1-bed / 1-bath layout with pocket door bath',
        'Cedar accent facade and kitchen clerestory window',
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

export function buildUrbanRowTownhouse(): CommunityHomeBundle {
  const slug = 'urban-row-townhouse'
  const b = new HomeBuilder(slug, rectPoly(-4.5, -8.5, 4.5, 8.5), 'Narrow-Lot Urban Row Townhouse')

  const l1 = b.addLevel('Ground Floor', 0, 2.8, 0)
  const l2 = b.addLevel('Main Living (2F)', 1, 2.9, 2.8)
  const l3 = b.addLevel('Bedrooms (3F)', 2, 2.8, 5.7)
  const roofLvl = b.addLevel('Roof Terrace', 3, 1.1, 8.5)

  const brick = '#8b4337'
  const slate = '#272c35'
  const lightInt = '#f8fafc'

  b.addSlab(l1, rectPoly(-4.5, -8.5, 4.5, 8.5), { name: 'Urban Lot', elevation: 0, thickness: 0.04, color: '#64748b' })

  // Level 1: Tuck-under 1-car garage + entry foyer + flex office + rear patio
  b.addSlab(l1, rectPoly(-3.1, -6.5, 3.1, 5.5), { name: 'Ground Slab', elevation: 0.06, thickness: 0.14, color: '#cbd5e1' })
  const [s1, e1, n1, w1] = b.addRectWalls(l1, -3.1, -6.5, 3.1, 5.5, { height: 2.8, exteriorColor: brick, interiorColor: lightInt })
  const pGar1 = b.addWall(l1, [-3.1, 0.2], [3.1, 0.2], { height: 2.8, thickness: 0.14, exteriorColor: lightInt, interiorColor: lightInt, frontSide: 'interior', name: 'Garage Back Wall' })
  b.addDoor(n1, 1.9, { width: 2.74, height: 2.25, doorType: 'garage-sectional', doorCategory: 'garage', color: '#1e293b', name: '1-Car Tuck-Under Garage Door' })
  b.addDoor(n1, 4.8, { width: 1.0, height: 2.2, doorType: 'hinged', doorCategory: 'exterior', color: '#0f172a', glassRatio: 0.4, name: 'Townhouse Entry Door' })
  b.addDoor(s1, 3.1, { width: 2.4, height: 2.2, doorType: 'sliding', doorCategory: 'patio', color: '#1e293b', name: 'Rear Garden Slider' })
  b.addDoor(pGar1, 4.8, { width: 0.9, height: 2.1, doorType: 'hinged', doorCategory: 'interior' })
  b.addStair(l1, [2.1, 0, -1.8], 0, { width: 1.0, totalRise: 2.8, length: 3.4, stepCount: 14, color: '#b47644', name: 'Ground to 2F Stair' })
  b.addZone(l1, '1-Car Garage & Foyer', rectPoly(-3.1, -6.5, 3.1, 0.2), '#64748b', 2.8)
  b.addZone(l1, 'Ground Flex Office', rectPoly(-3.1, 0.2, 3.1, 5.5), '#34d399', 2.8)
  void e1
  void w1

  // Level 2: Open living, dining, kitchen + front balcony
  b.addSlab(l2, rectPoly(-3.1, -6.5, 3.1, 5.5), { name: '2F Floorplate', elevation: 0.05, thickness: 0.16, color: '#d4a373' })
  b.addSlab(l2, rectPoly(-3.1, -7.8, 3.1, -6.5), { name: 'Front Balcony', elevation: 0.05, thickness: 0.14, color: '#475569' })
  const [s2, , n2] = b.addRectWalls(l2, -3.1, -6.5, 3.1, 5.5, { height: 2.9, exteriorColor: slate, interiorColor: lightInt })
  b.addDoor(n2, 2.8, { width: 3.0, height: 2.35, doorType: 'french', doorCategory: 'patio', color: '#0f172a', name: 'Front Balcony French Doors' })
  b.addWindow(s2, 2.0, { width: 2.2, height: 1.6, sillHeight: 0.7, columnRatios: [0.5, 0.5], color: '#0f172a' })
  b.addWindow(s2, 4.6, { width: 1.6, height: 1.6, sillHeight: 0.7, color: '#0f172a' })
  b.addStair(l2, [2.1, 0, -1.8], 0, { width: 1.0, totalRise: 2.9, length: 3.4, stepCount: 14, color: '#b47644', name: '2F to 3F Stair' })
  b.addZone(l2, 'Open Living, Dining & Kitchen', rectPoly(-3.1, -6.5, 3.1, 5.5), '#38bdf8', 2.9)

  // Level 3: Primary bedroom + Bedroom 2 + Hall bath
  b.addSlab(l3, rectPoly(-3.1, -6.5, 3.1, 5.5), { name: '3F Floorplate', elevation: 0.05, thickness: 0.16, color: '#d4a373' })
  const [s3, , n3] = b.addRectWalls(l3, -3.1, -6.5, 3.1, 5.5, { height: 2.8, exteriorColor: slate, interiorColor: lightInt })
  b.addWall(l3, [-3.1, -0.5], [3.1, -0.5], { height: 2.8, thickness: 0.12, exteriorColor: lightInt, interiorColor: lightInt, frontSide: 'interior', name: '3F Suite Divider' })
  b.addWindow(n3, 3.1, { width: 3.4, height: 1.6, sillHeight: 0.8, columnRatios: [0.33, 0.34, 0.33], color: '#0f172a', name: 'Primary Front Window' })
  b.addWindow(s3, 3.1, { width: 2.6, height: 1.5, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: '#0f172a', name: 'Rear Bedroom Window' })
  b.addZone(l3, 'Primary Bedroom', rectPoly(-3.1, -6.5, 3.1, -0.5), '#818cf8', 2.8)
  b.addZone(l3, 'Bedroom 2 & Bath', rectPoly(-3.1, -0.5, 3.1, 5.5), '#a78bfa', 2.8)

  // Roof Deck + Parapet Penthouse Bulkhead
  b.addSlab(roofLvl, rectPoly(-3.1, -6.5, 3.1, 5.5), { name: 'Roof Terrace Deck', elevation: 0.05, thickness: 0.14, color: '#a16236' })
  b.addFence(roofLvl, [-3.0, -6.4], [3.0, -6.4], 1.1, '#1e293b', 'Roof Guardrail Front')
  b.addFence(roofLvl, [-3.0, 5.4], [3.0, 5.4], 1.1, '#1e293b', 'Roof Guardrail Rear')
  b.addRoof(roofLvl, [
    { roofType: 'flat', position: [0, 0, -0.5], width: 6.5, depth: 12.3, overhang: 0.2, wallHeight: 0.35, topColor: '#334155', wallColor: slate, edgeColor: '#0f172a', name: 'Townhouse Roof Cap' },
  ])

  const graph = b.build([1.05, 0.82, 1.35])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Narrow-Lot Urban Row Townhouse',
      style: 'Urban Townhouse',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Three-story narrow infill urban townhouse (20-ft width) combining brick ground level and charcoal upper cladding, tuck-under 1-car garage, 2nd-floor open living balcony, and rooftop terrace.',
      areaSqFt: 2060,
      areaSqM: 191.4,
      stories: 3,
      bedrooms: 3,
      bathrooms: 2.5,
      garageBays: 1,
      lotDimensionsM: [9, 17],
      roofType: 'flat',
      climateZones: ['IECC 4A Mixed-Humid', 'IECC 5A Cool-Humid'],
      tags: ['townhouse', 'urban', '3-story', 'brick', 'narrow-lot', 'roof-deck', 'garage'],
      features: [
        '20-ft narrow infill footprint across 3 full stories',
        'Ground-floor tuck-under 1-car garage + flex office',
        'Full 2nd-floor great room with front balcony French doors',
        'Stacked interior staircases and rooftop deck parapet',
      ],
      recommendedSkus: ['CLO-GD40-0907', 'TSL-WC-GEN3-48A', 'AND-400-TW3050'],
      ...counts,
      scenePath: `homes/${slug}/scene.pascal.json`,
      thumbnailPath: `thumbnails/${slug}.png`,
      verified: true,
    },
    graph,
  }
}
