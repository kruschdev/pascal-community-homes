/**
 * Classic & Traditional American Community Homes:
 *   4. Mid-Century California Ranch (L-shaped single-story + hip roof + 2-car garage)
 *   5. American Craftsman Bungalow (nested front-gabled porch + tapered columns + sage clapboard)
 *   6. Two-Story Modern Farmhouse (wrap porch + dark standing-seam gable + 4-bed + 2-car garage)
 */
import { HomeBuilder, rectPoly } from '../builder'
import type { CommunityHomeBundle } from '../types'

export function buildCaliforniaMidcenturyRanch(): CommunityHomeBundle {
  const slug = 'california-midcentury-ranch'
  const b = new HomeBuilder(slug, rectPoly(-11, -10, 11, 10), 'Mid-Century California Ranch')

  const main = b.addLevel('Main floor', 0, 2.75, 0)
  const roofLvl = b.addLevel('Roof', 1, 1.8, 2.75)

  const cream = '#efe9dc'
  const walnut = '#7c4a2d'
  const roofGrey = '#475569'
  const warmInt = '#faf8f5'

  b.addSlab(main, rectPoly(-11, -10, 11, 10), { name: 'Ranch Yard', elevation: 0, thickness: 0.04, color: '#708c5c' })
  b.addSlab(main, rectPoly(2.5, -9.5, 9.0, -4.5), { name: 'Driveway', elevation: 0.02, thickness: 0.05, color: '#94a3b8' })
  b.addSlab(main, rectPoly(-9.0, -4.5, 9.0, 2.5), { name: 'Main Ranch Floorplate', elevation: 0.08, thickness: 0.14, color: '#d8c5a8' })
  b.addSlab(main, rectPoly(-9.0, 2.5, -2.5, 7.5), { name: 'Rear Family Wing Slab', elevation: 0.08, thickness: 0.14, color: '#d8c5a8' })
  b.addSlab(main, rectPoly(-2.5, 2.5, 6.5, 7.5), { name: 'Backyard Patio', elevation: 0.06, thickness: 0.08, color: '#cbd5e1' })

  // L-shaped Perimeter Walls
  const wFront = b.addWall(main, [9.0, -4.5], [-9.0, -4.5], { height: 2.75, exteriorColor: cream, interiorColor: warmInt, name: 'Front Street Wall' })
  const wWest = b.addWall(main, [-9.0, -4.5], [-9.0, 7.5], { height: 2.75, exteriorColor: cream, interiorColor: warmInt, name: 'West Wall' })
  const wSouthWing = b.addWall(main, [-9.0, 7.5], [-2.5, 7.5], { height: 2.75, exteriorColor: cream, interiorColor: warmInt, name: 'Family Wing Rear Wall' })
  const wInnerE = b.addWall(main, [-2.5, 7.5], [-2.5, 2.5], { height: 2.75, exteriorColor: walnut, interiorColor: warmInt, name: 'Patio Wing Side Wall' })
  const wRear = b.addWall(main, [-2.5, 2.5], [9.0, 2.5], { height: 2.75, exteriorColor: cream, interiorColor: warmInt, name: 'Rear Patio Wall' })
  const wEast = b.addWall(main, [9.0, 2.5], [9.0, -4.5], { height: 2.75, exteriorColor: cream, interiorColor: warmInt, name: 'East Garage Wall' })

  // Interior Partitions
  const pGar = b.addWall(main, [2.8, -4.5], [2.8, 2.5], { height: 2.75, thickness: 0.14, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Garage Wall' })
  const pBedHall = b.addWall(main, [-3.0, -4.5], [-3.0, 2.5], { height: 2.75, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior', name: 'Bedroom Wing Wall' })
  const pBedMid = b.addWall(main, [-9.0, -0.8], [-3.0, -0.8], { height: 2.75, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior' })
  const pFam = b.addWall(main, [-9.0, 2.5], [-2.5, 2.5], { height: 2.75, thickness: 0.12, exteriorColor: warmInt, interiorColor: warmInt, frontSide: 'interior' })

  // Openings
  b.addDoor(wFront, 3.1, { width: 4.88, height: 2.18, doorType: 'garage-sectional', doorCategory: 'garage', color: '#f1f5f9', name: '2-Car Ranch Garage Door' })
  b.addDoor(wFront, 9.0, { width: 1.05, height: 2.13, doorType: 'hinged', doorCategory: 'exterior', color: walnut, glassRatio: 0.25, name: 'Mid-Century Entry Door' })
  b.addWindow(wFront, 13.8, { width: 2.8, height: 1.45, sillHeight: 0.85, columnRatios: [0.33, 0.34, 0.33], color: '#334155', name: 'Front Picture Window' })
  b.addDoor(wRear, 3.2, { width: 3.2, height: 2.2, doorType: 'sliding', doorCategory: 'patio', color: '#334155', name: 'Dining Patio Slider' })
  b.addWindow(wRear, 7.6, { width: 2.2, height: 1.35, sillHeight: 0.9, columnRatios: [0.5, 0.5], color: '#334155' })
  b.addDoor(wInnerE, 2.5, { width: 2.4, height: 2.2, doorType: 'sliding', doorCategory: 'patio', color: '#334155', name: 'Family Room Slider' })
  b.addWindow(wSouthWing, 3.2, { width: 2.4, height: 1.4, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: '#334155' })
  b.addWindow(wWest, 3.0, { width: 1.6, height: 1.3, sillHeight: 0.95, color: '#334155' })
  b.addWindow(wWest, 8.6, { width: 1.8, height: 1.3, sillHeight: 0.95, color: '#334155' })
  b.addDoor(pGar, 3.2, { width: 0.9, height: 2.1, doorType: 'hinged', doorCategory: 'interior' })
  b.addDoor(pBedHall, 3.5, { width: 0.9, height: 2.1, doorType: 'hinged', doorCategory: 'interior' })
  void wEast
  void pBedMid
  void pFam

  // Patio Posts
  b.addColumn(main, [6.2, 0, 7.2], { height: 2.7, width: 0.18, depth: 0.18, color: walnut })
  b.addColumn(main, [2.0, 0, 7.2], { height: 2.7, width: 0.18, depth: 0.18, color: walnut })

  // Zones
  b.addZone(main, 'Living & Kitchen', rectPoly(-3.0, -4.5, 2.8, 2.5), '#38bdf8', 2.75)
  b.addZone(main, '2-Car Garage', rectPoly(2.8, -4.5, 9.0, 2.5), '#64748b', 2.75)
  b.addZone(main, 'Bedroom 2', rectPoly(-9.0, -4.5, -3.0, -0.8), '#a78bfa', 2.75)
  b.addZone(main, 'Bedroom 3 & Bath', rectPoly(-9.0, -0.8, -3.0, 2.5), '#c084fc', 2.75)
  b.addZone(main, 'Primary Suite Wing', rectPoly(-9.0, 2.5, -2.5, 7.5), '#818cf8', 2.75)
  b.addZone(main, 'Covered Patio', rectPoly(-2.5, 2.5, 6.5, 7.5), '#f59e0b', 2.75)

  // Low-slope California Hip Roof
  const { segmentIds } = b.addRoof(roofLvl, [
    { roofType: 'hip', position: [0, 0, -1.0], width: 18.6, depth: 7.6, pitch: 18, overhang: 0.65, wallHeight: 0.25, topColor: roofGrey, wallColor: cream, edgeColor: walnut, name: 'Main Hip Roof' },
    { roofType: 'hip', position: [-5.75, 0, 5.0], width: 7.0, depth: 5.6, pitch: 18, overhang: 0.6, wallHeight: 0.25, topColor: roofGrey, wallColor: cream, edgeColor: walnut, name: 'Rear Wing Hip Roof' },
  ])
  b.addChimney(segmentIds[0], [-1.5, 0, -0.5], '#9a6b52', 1.0, 0.7)

  const graph = b.build([1.05, 0.78, 1.25])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Mid-Century California Ranch',
      style: 'Mid-Century Modern',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Classic 1,980 sq ft single-story L-shaped California ranch with low-slope hip roof, deep eaves, attached 2-car garage, brick fireplace chimney, and glass sliders opening to a backyard patio.',
      areaSqFt: 1980,
      areaSqM: 183.9,
      stories: 1,
      bedrooms: 3,
      bathrooms: 2,
      garageBays: 2,
      lotDimensionsM: [22, 20],
      roofType: 'hip',
      climateZones: ['IECC 3B Warm-Dry', 'IECC 3C Marine'],
      tags: ['ranch', 'mid-century', 'california', 'hip-roof', 'single-story', 'garage', 'patio'],
      features: [
        'Low-slope 18-degree hip roof with deep 2-ft eaves',
        'L-shaped indoor-outdoor patio orientation',
        'Attached 2-car garage with direct kitchen access',
        'Brick fireplace chimney and front picture window',
      ],
      recommendedSkus: ['CLO-GD40-1607', 'AND-400-TW3050', 'TSL-WC-GEN3-48A'],
      ...counts,
      scenePath: `homes/${slug}/scene.pascal.json`,
      thumbnailPath: `thumbnails/${slug}.png`,
      verified: true,
    },
    graph,
  }
}

export function buildCraftsmanBungalow(): CommunityHomeBundle {
  const slug = 'craftsman-bungalow'
  const b = new HomeBuilder(slug, rectPoly(-9, -10, 9, 10), 'American Craftsman Bungalow')

  const main = b.addLevel('Main floor', 0, 2.8, 0)
  const roofLvl = b.addLevel('Roof', 1, 2.2, 2.8)

  const sage = '#6c7c6b'
  const trimWhite = '#f5f5f0'
  const stone = '#78716c'
  const shingle = '#363b42'

  b.addSlab(main, rectPoly(-9, -10, 9, 10), { name: 'Bungalow Yard', elevation: 0, thickness: 0.04, color: '#6b8c58' })
  b.addSlab(main, rectPoly(-6.5, -5.0, 6.5, 6.5), { name: 'Main House Slab', elevation: 0.12, thickness: 0.18, color: '#c8a97e' })
  b.addSlab(main, rectPoly(-6.5, -7.8, 6.5, -5.0), { name: 'Covered Front Porch', elevation: 0.1, thickness: 0.16, color: '#9ca3af' })
  b.addSlab(main, rectPoly(-1.4, -9.8, 1.4, -7.8), { name: 'Front Walkway', elevation: 0.04, thickness: 0.05, color: '#a8a29e' })

  const [south, east, north, west] = b.addRectWalls(main, -6.5, -5.0, 6.5, 6.5, {
    height: 2.8,
    exteriorColor: sage,
    interiorColor: '#fafaf7',
  })

  // Interior Partitions
  const pSpine = b.addWall(main, [-0.5, -5.0], [-0.5, 6.5], { height: 2.8, thickness: 0.12, exteriorColor: '#fafaf7', interiorColor: '#fafaf7', frontSide: 'interior', name: 'Center Spine Wall' })
  const pKitchen = b.addWall(main, [-6.5, 0.8], [-0.5, 0.8], { height: 2.8, thickness: 0.12, exteriorColor: '#fafaf7', interiorColor: '#fafaf7', frontSide: 'interior', name: 'Living-Kitchen Partition' })
  const pPrimary = b.addWall(main, [-0.5, 1.5], [6.5, 1.5], { height: 2.8, thickness: 0.12, exteriorColor: '#fafaf7', interiorColor: '#fafaf7', frontSide: 'interior', name: 'Primary Bedroom Partition' })
  b.addWall(main, [-0.5, -1.2], [6.5, -1.2], { height: 2.8, thickness: 0.12, exteriorColor: '#fafaf7', interiorColor: '#fafaf7', frontSide: 'interior', name: 'Front Study Partition' })

  // Interior Doors (connect all 5 interior rooms with framed rough openings)
  b.addDoor(pKitchen, 3.4, { width: 1.5, height: 2.13, doorType: 'double', doorCategory: 'interior', color: '#854d0e', name: 'Living-to-Kitchen Passage Doors' })
  b.addDoor(pSpine, 1.9, { width: 0.92, height: 2.13, doorType: 'hinged', doorCategory: 'interior', color: '#854d0e', name: 'Front Study Door' })
  b.addDoor(pSpine, 4.8, { width: 0.86, height: 2.13, doorType: 'hinged', doorCategory: 'interior', color: '#854d0e', name: 'Bedroom 2 & Bath Door' })
  b.addDoor(pSpine, 8.8, { width: 0.92, height: 2.13, doorType: 'hinged', doorCategory: 'interior', color: '#854d0e', name: 'Primary Bedroom Door' })
  b.addDoor(pPrimary, 3.5, { width: 0.82, height: 2.13, doorType: 'pocket', doorCategory: 'interior', color: '#854d0e', name: 'Primary Bath Pocket Door' })

  // Classic Craftsman Front Facade Openings (entry opens cleanly into Living & Dining Room west of Center Spine)
  b.addDoor(north, 7.9, { width: 1.05, height: 2.13, doorType: 'hinged', doorCategory: 'exterior', color: '#78350f', glassRatio: 0.3, name: 'Craftsman Wood Entry Door' })
  b.addWindow(north, 2.8, { width: 2.2, height: 1.5, sillHeight: 0.85, columnRatios: [0.33, 0.34, 0.33], rowRatios: [0.35, 0.65], color: trimWhite, name: 'Front Parlor Triple Window' })
  b.addWindow(north, 10.2, { width: 2.2, height: 1.5, sillHeight: 0.85, columnRatios: [0.33, 0.34, 0.33], rowRatios: [0.35, 0.65], color: trimWhite, name: 'Front Study Triple Window' })
  b.addDoor(south, 3.2, { width: 1.8, height: 2.13, doorType: 'french', doorCategory: 'patio', color: trimWhite, name: 'Rear Garden French Door' })
  b.addWindow(south, 9.2, { width: 2.0, height: 1.4, sillHeight: 0.9, columnRatios: [0.5, 0.5], color: trimWhite })
  b.addWindow(east, 3.2, { width: 1.6, height: 1.4, sillHeight: 0.9, color: trimWhite })
  b.addWindow(east, 8.2, { width: 1.6, height: 1.4, sillHeight: 0.9, color: trimWhite })
  b.addWindow(west, 3.2, { width: 1.6, height: 1.4, sillHeight: 0.9, color: trimWhite })
  b.addWindow(west, 8.2, { width: 1.6, height: 1.4, sillHeight: 0.9, color: trimWhite })

  // Tapered Craftsman Front Porch Columns on Stone Plinths
  for (const x of [-6.0, -2.2, 2.2, 6.0]) {
    b.addColumn(main, [x, 0, -7.4], { height: 1.0, width: 0.44, depth: 0.44, color: stone, name: 'Craftsman Stone Pier' })
    b.addColumn(main, [x, 1.0, -7.4], { height: 1.8, width: 0.24, depth: 0.24, color: trimWhite, name: 'Craftsman Porch Post' })
  }

  // Zones
  b.addZone(main, 'Living & Dining Room', rectPoly(-6.5, -5.0, -0.5, 0.8), '#38bdf8', 2.8)
  b.addZone(main, 'Kitchen & Mudroom', rectPoly(-6.5, 0.8, -0.5, 6.5), '#34d399', 2.8)
  b.addZone(main, 'Front Study / Bed 3', rectPoly(-0.5, -5.0, 6.5, -1.2), '#a78bfa', 2.8)
  b.addZone(main, 'Bedroom 2 & Bath', rectPoly(-0.5, -1.2, 6.5, 1.5), '#c084fc', 2.8)
  b.addZone(main, 'Primary Bedroom', rectPoly(-0.5, 1.5, 6.5, 6.5), '#818cf8', 2.8)
  b.addZone(main, 'Front Porch', rectPoly(-6.5, -7.8, 6.5, -5.0), '#f59e0b', 2.8)

  // Nested Gable Roof + Front Porch Gable + Stone Chimney
  const { segmentIds } = b.addRoof(roofLvl, [
    { roofType: 'gable', position: [0, 0, 0.75], width: 13.6, depth: 12.1, pitch: 26, overhang: 0.65, wallHeight: 0.3, topColor: shingle, wallColor: sage, edgeColor: trimWhite, name: 'Main Craftsman Gable' },
    { roofType: 'gable', position: [0, 0, -6.4], width: 13.4, depth: 3.4, pitch: 22, overhang: 0.55, wallHeight: 0.2, topColor: shingle, wallColor: sage, edgeColor: trimWhite, name: 'Front Porch Gable' },
  ])
  b.addChimney(segmentIds[0], [-5.2, 0, -1.5], stone, 1.0, 0.75)

  const graph = b.build([0.95, 0.78, -1.3])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'American Craftsman Bungalow',
      style: 'Craftsman',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Classic 1,780 sq ft Craftsman bungalow featuring sage horizontal clapboard, crisp white trim, four stone-pier front porch columns under a nested gable roof, and a stone chimney.',
      areaSqFt: 1780,
      areaSqM: 165.4,
      stories: 1,
      bedrooms: 3,
      bathrooms: 2,
      garageBays: 0,
      lotDimensionsM: [18, 20],
      roofType: 'gable',
      climateZones: ['IECC 4C Marine', 'IECC 5A Cool-Humid', 'IECC 4A Mixed-Humid'],
      tags: ['craftsman', 'bungalow', 'front-porch', 'gable', 'classic', 'single-story'],
      features: [
        'Full-width covered Craftsman front porch with stone piers',
        'Nested front-gable roof with 2-foot overhanging eaves',
        'Divided-lite triple parlor windows and French rear doors',
        'Exterior stone fireplace chimney',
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

export function buildModernFarmhouse2Story(): CommunityHomeBundle {
  const slug = 'modern-farmhouse-2story'
  const b = new HomeBuilder(slug, rectPoly(-12, -11, 12, 11), 'Two-Story Modern Farmhouse')

  const l1 = b.addLevel('Main floor', 0, 2.9, 0)
  const l2 = b.addLevel('Floor 2', 1, 2.75, 2.9)
  const roofLvl = b.addLevel('Roof', 2, 2.6, 5.65)

  const whiteBoard = '#f6f7f8'
  const standingSeam = '#1f242c'
  const warmWood = '#9c6638'

  b.addSlab(l1, rectPoly(-12, -11, 12, 11), { name: 'Farmhouse Lawn', elevation: 0, thickness: 0.04, color: '#6b8e55' })
  b.addSlab(l1, rectPoly(3.5, -10.5, 10.0, -4.5), { name: 'Gravel Driveway', elevation: 0.02, thickness: 0.05, color: '#9ca3af' })
  b.addSlab(l1, rectPoly(-8.5, -4.5, 10.0, 5.5), { name: 'Main Floor Slab', elevation: 0.1, thickness: 0.16, color: '#d4b896' })
  b.addSlab(l1, rectPoly(-8.5, -7.2, 3.5, -4.5), { name: 'Front Wrap Porch', elevation: 0.09, thickness: 0.14, color: '#a89f91' })

  // Level 1 Exterior Walls (Main 2-story body + Attached 2-car garage wing on right)
  const wFront = b.addWall(l1, [10.0, -4.5], [-8.5, -4.5], { height: 2.9, exteriorColor: whiteBoard, interiorColor: '#ffffff', name: 'Front Farmhouse Facade' })
  const wWest = b.addWall(l1, [-8.5, -4.5], [-8.5, 5.5], { height: 2.9, exteriorColor: whiteBoard, interiorColor: '#ffffff' })
  const wRear = b.addWall(l1, [-8.5, 5.5], [10.0, 5.5], { height: 2.9, exteriorColor: whiteBoard, interiorColor: '#ffffff' })
  const wEast = b.addWall(l1, [10.0, 5.5], [10.0, -4.5], { height: 2.9, exteriorColor: whiteBoard, interiorColor: '#ffffff' })

  // Interior Partitions L1
  const pGar = b.addWall(l1, [3.5, -4.5], [3.5, 5.5], { height: 2.9, thickness: 0.16, exteriorColor: '#ffffff', interiorColor: '#ffffff', frontSide: 'interior', name: 'Garage Fire Wall' })
  b.addWall(l1, [-2.5, -4.5], [-2.5, 0.5], { height: 2.9, thickness: 0.12, exteriorColor: '#ffffff', interiorColor: '#ffffff', frontSide: 'interior', name: 'Study Partition' })
  // Dedicated Mechanical & Mudroom enclosure inside rear corner of garage wing (x = 3.5..6.8, z = 2.2..5.5)
  const pMechFront = b.addWall(l1, [3.5, 2.2], [6.8, 2.2], { height: 2.9, thickness: 0.14, exteriorColor: '#ffffff', interiorColor: '#ffffff', frontSide: 'interior', name: 'Mechanical Room North Wall' })
  b.addWall(l1, [6.8, 2.2], [6.8, 5.5], { height: 2.9, thickness: 0.14, exteriorColor: '#ffffff', interiorColor: '#ffffff', frontSide: 'interior', name: 'Mechanical Room East Wall' })

  // L1 Openings
  b.addDoor(wFront, 3.25, { width: 4.88, height: 2.4, doorType: 'garage-sectional', doorCategory: 'garage', color: '#f8fafc', name: 'Carriage 2-Car Garage Door' })
  b.addDoor(wFront, 12.5, { width: 1.15, height: 2.25, doorType: 'hinged', doorCategory: 'exterior', color: warmWood, glassRatio: 0.4, name: 'Farmhouse Entry Door' })
  b.addWindow(wFront, 8.8, { width: 2.0, height: 1.6, sillHeight: 0.8, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addWindow(wFront, 16.0, { width: 2.0, height: 1.6, sillHeight: 0.8, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addDoor(wRear, 6.2, { width: 3.4, height: 2.35, doorType: 'french', doorCategory: 'patio', color: standingSeam, name: 'Great Room Rear Doors' })
  b.addWindow(wRear, 2.2, { width: 2.0, height: 1.5, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addWindow(wWest, 5.0, { width: 2.2, height: 1.6, sillHeight: 0.8, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addDoor(pGar, 8.2, { width: 0.9, height: 2.13, doorType: 'hinged', doorCategory: 'interior', name: 'Mudroom Interior Door' })
  b.addDoor(pMechFront, 1.65, { width: 0.9, height: 2.13, doorType: 'hinged', doorCategory: 'interior', name: 'Mechanical Room Garage Door' })
  void wEast

  // Porch Timber Columns + Main Staircase
  for (const x of [-8.1, -4.2, -0.4, 3.2]) {
    b.addColumn(l1, [x, 0, -6.9], { height: 2.85, width: 0.2, depth: 0.2, color: warmWood, name: 'Cedar Porch Post' })
  }
  b.addStair(l1, [2.2, 0, -2.5], 0, { width: 1.1, totalRise: 2.9, length: 3.6, stepCount: 15, color: warmWood })

  // Level 2 (Over Main Living Body x = -8.5..3.5, z = -4.5..5.5)
  b.addSlab(l2, rectPoly(-8.5, -4.5, 3.5, 5.5), { name: 'Second Floorplate', elevation: 0.05, thickness: 0.18, color: '#d4b896' })
  const [s2, , n2, w2] = b.addRectWalls(l2, -8.5, -4.5, 3.5, 5.5, { height: 2.75, exteriorColor: whiteBoard, interiorColor: '#ffffff' })
  b.addWall(l2, [-2.5, -4.5], [-2.5, 5.5], { height: 2.75, thickness: 0.12, exteriorColor: '#ffffff', interiorColor: '#ffffff', frontSide: 'interior' })
  b.addWall(l2, [-8.5, 0.5], [-2.5, 0.5], { height: 2.75, thickness: 0.12, exteriorColor: '#ffffff', interiorColor: '#ffffff', frontSide: 'interior' })
  b.addWindow(n2, 3.0, { width: 2.0, height: 1.5, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addWindow(n2, 6.0, { width: 1.6, height: 1.5, sillHeight: 0.85, color: standingSeam })
  b.addWindow(n2, 9.0, { width: 2.0, height: 1.5, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addWindow(s2, 3.0, { width: 2.0, height: 1.5, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addWindow(s2, 9.0, { width: 2.2, height: 1.5, sillHeight: 0.85, columnRatios: [0.5, 0.5], color: standingSeam })
  b.addWindow(w2, 5.0, { width: 1.8, height: 1.5, sillHeight: 0.85, color: standingSeam })

  // Zones
  b.addZone(l1, 'Great Room', rectPoly(-2.5, -4.5, 3.5, 5.5), '#38bdf8', 2.9)
  b.addZone(l1, 'Kitchen & Dining', rectPoly(-8.5, 0.5, -2.5, 5.5), '#f59e0b', 2.9)
  b.addZone(l1, 'Home Office / Study', rectPoly(-8.5, -4.5, -2.5, 0.5), '#34d399', 2.9)
  b.addZone(l1, 'Mechanical & Mudroom', rectPoly(3.5, 2.2, 6.8, 5.5), '#94a3b8', 2.9)
  b.addZone(l1, '2-Car Garage', [[3.5, -4.5], [10.0, -4.5], [10.0, 5.5], [6.8, 5.5], [6.8, 2.2], [3.5, 2.2]], '#64748b', 2.9)
  b.addZone(l2, 'Primary Suite', rectPoly(-2.5, -4.5, 3.5, 5.5), '#818cf8', 2.75)
  b.addZone(l2, 'Bedroom 2', rectPoly(-8.5, -4.5, -2.5, 0.5), '#a78bfa', 2.75)
  b.addZone(l2, 'Bedroom 3 & Loft', rectPoly(-8.5, 0.5, -2.5, 5.5), '#c084fc', 2.75)

  // Standing-seam metal gables (2F main gable + L1 porch shed roof + L1 garage gable)
  b.addRoof(l2, [
    { roofType: 'shed', position: [-2.5, 0, -5.85], width: 12.6, depth: 3.1, pitch: 14, overhang: 0.4, wallHeight: 0.1, topColor: standingSeam, topMetalness: 0.4, wallColor: whiteBoard, edgeColor: standingSeam, name: 'Front Porch Metal Roof' },
    { roofType: 'gable', position: [6.75, 0, 0.5], width: 7.0, depth: 10.6, pitch: 32, overhang: 0.45, wallHeight: 0.25, topColor: standingSeam, topMetalness: 0.4, wallColor: whiteBoard, edgeColor: standingSeam, name: 'Garage Gable Roof' },
  ])
  b.addRoof(roofLvl, [
    { roofType: 'gable', position: [-2.5, 0, 0.5], width: 12.6, depth: 10.6, pitch: 34, overhang: 0.5, wallHeight: 0.25, topColor: standingSeam, topMetalness: 0.4, wallColor: whiteBoard, edgeColor: standingSeam, name: 'Main Farmhouse Gable Roof' },
  ])

  const graph = b.build([1.05, 0.85, -1.3])
  const counts = b.getCounts()
  return {
    meta: {
      slug,
      name: 'Two-Story Modern Farmhouse',
      style: 'Modern Farmhouse',
      author: '@kruschdev',
      license: 'MIT',
      summary: 'Spacious 2,890 sq ft two-story modern farmhouse with white vertical board-and-batten siding, black standing-seam metal gables, cedar-column front porch, 4 bedrooms, and 2-car garage.',
      areaSqFt: 2890,
      areaSqM: 268.5,
      stories: 2,
      bedrooms: 4,
      bathrooms: 3,
      garageBays: 2,
      lotDimensionsM: [24, 22],
      roofType: 'gable',
      climateZones: ['IECC 4A Mixed-Humid', 'IECC 5A Cool-Humid', 'IECC 6A Cold-Humid'],
      tags: ['farmhouse', '2-story', 'standing-seam', 'board-and-batten', 'porch', 'garage', 'family'],
      features: [
        'Crisp white board-and-batten with black standing-seam metal roof',
        'Timber-column front porch under metal shed awning',
        'Full 2-car carriage garage + mudroom entry',
        'Upstairs primary suite, 3 guest bedrooms, and open staircase',
      ],
      recommendedSkus: ['CLO-GD40-1607', 'AND-400-TW3050', 'TSL-WC-GEN3-48A'],
      ...counts,
      scenePath: `homes/${slug}/scene.pascal.json`,
      thumbnailPath: `thumbnails/${slug}.png`,
      verified: true,
    },
    graph,
  }
}
