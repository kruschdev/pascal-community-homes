/**
 * Deterministic, `@pascal-app/core`-Zod-validated architectural builder for community homes.
 * Every emitted node passes `@pascal-app/core` schema parsing with strict ID prefixes,
 * valid parent/child linkage, PBR MaterialSchema properties, and clean auto-framed cameras.
 */
import {
  BuildingNode,
  CeilingNode,
  ChimneyNode,
  ColumnNode,
  DoorNode,
  FenceNode,
  LevelNode,
  RoofNode,
  RoofSegmentNode,
  SiteNode,
  SlabNode,
  StairNode,
  StairSegmentNode,
  WallNode,
  WindowNode,
  ZoneNode,
} from '@pascal-app/core'
import type { PascalSceneGraph } from './types'

export type Point2 = [number, number]
export type Point3 = [number, number, number]

export function mat(color: string, roughness = 0.82, metalness = 0.04) {
  return { properties: { color, roughness, metalness } }
}

export interface WallOpts {
  height?: number
  thickness?: number
  exteriorColor?: string
  interiorColor?: string
  exteriorRoughness?: number
  frontSide?: 'exterior' | 'interior' | 'unknown'
  backSide?: 'exterior' | 'interior' | 'unknown'
  name?: string
}

export interface DoorOpts {
  width?: number
  height?: number
  doorType?:
    | 'hinged'
    | 'double'
    | 'french'
    | 'folding'
    | 'pocket'
    | 'barn'
    | 'sliding'
    | 'garage-sectional'
    | 'garage-rollup'
    | 'garage-tiltup'
  doorCategory?: 'interior' | 'exterior' | 'garage' | 'patio'
  openingShape?: 'rectangle' | 'arch'
  glassRatio?: number
  garagePanelCount?: number
  color?: string
  side?: 'front' | 'back'
  name?: string
}

export interface WindowOpts {
  width?: number
  height?: number
  sillHeight?: number
  windowType?: 'fixed' | 'casement' | 'sliding' | 'awning' | 'double-hung' | 'tilt-turn'
  openingShape?: 'rectangle' | 'arch'
  columnRatios?: number[]
  rowRatios?: number[]
  shutters?: boolean
  color?: string
  name?: string
}

export interface SlabOpts {
  name?: string
  elevation?: number
  thickness?: number
  color?: string
  roughness?: number
  metalness?: number
  recessed?: boolean
  holes?: Point2[][]
}

export interface RoofSegOpts {
  roofType: 'hip' | 'gable' | 'shed' | 'gambrel' | 'dutch' | 'mansard' | 'flat'
  position: Point3
  width: number
  depth: number
  pitch?: number
  overhang?: number
  wallHeight?: number
  rotation?: number
  topColor?: string
  topRoughness?: number
  topMetalness?: number
  wallColor?: string
  edgeColor?: string
  name?: string
}

export interface ColumnOpts {
  height?: number
  width?: number
  depth?: number
  radius?: number
  crossSection?: 'square' | 'round'
  color?: string
  name?: string
}

export interface StairOpts {
  width?: number
  totalRise?: number
  length?: number
  stepCount?: number
  color?: string
  name?: string
}

export class HomeBuilder {
  private readonly slugPrefix: string
  private counters: Record<string, number> = {}
  private nodes: Record<string, Record<string, unknown>> = {}
  private readonly siteId: string
  private readonly buildingId: string
  private wallMeta = new Map<string, { start: Point2; end: Point2; length: number; height: number }>()
  private bounds = { minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity, maxY: 3.0 }

  constructor(slug: string, lotPoints: Point2[], buildingName: string) {
    this.slugPrefix = slug.replace(/[^a-z0-9]/g, '').slice(0, 10)
    this.siteId = this.nextId('site')
    this.buildingId = this.nextId('building')

    for (const [x, z] of lotPoints) this.expandBounds(x, z, 0)

    const site = SiteNode.parse({
      id: this.siteId,
      name: `${buildingName} Site`,
      parentId: null,
      polygon: { type: 'polygon', points: lotPoints },
      children: [this.buildingId],
    })
    const building = BuildingNode.parse({
      id: this.buildingId,
      name: buildingName,
      parentId: this.siteId,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      children: [],
    })
    this.nodes[this.siteId] = site as unknown as Record<string, unknown>
    this.nodes[this.buildingId] = building as unknown as Record<string, unknown>
  }

  private nextId(prefix: string): string {
    const n = (this.counters[prefix] ?? 0) + 1
    this.counters[prefix] = n
    return `${prefix}_${this.slugPrefix}${String(n).padStart(4, '0')}`
  }

  private expandBounds(x: number, z: number, y = 0) {
    if (x < this.bounds.minX) this.bounds.minX = x
    if (x > this.bounds.maxX) this.bounds.maxX = x
    if (z < this.bounds.minZ) this.bounds.minZ = z
    if (z > this.bounds.maxZ) this.bounds.maxZ = z
    if (y > this.bounds.maxY) this.bounds.maxY = y
  }

  private attachChild(parentId: string, childId: string) {
    const parent = this.nodes[parentId]
    if (!parent) throw new Error(`Missing parent node "${parentId}"`)
    const children = Array.isArray(parent.children) ? (parent.children as string[]) : []
    children.push(childId)
    parent.children = children
  }

  addLevel(name: string, levelIndex: number, height = 2.8, _legacyOffset = 0): string {
    const id = this.nextId('level')
    // Pascal auto-stacks levels cumulatively by `height`; `baseElevation` must stay 0 to avoid double-offset gaps.
    const node = LevelNode.parse({
      id,
      name,
      level: levelIndex,
      height,
      baseElevation: 0,
      parentId: this.buildingId,
      children: [],
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(this.buildingId, id)
    this.expandBounds(0, 0, _legacyOffset + height)
    return id
  }

  addWall(levelId: string, start: Point2, end: Point2, opts: WallOpts = {}): string {
    const dx = end[0] - start[0]
    const dz = end[1] - start[1]
    const length = Math.hypot(dx, dz)
    if (length < 0.1) throw new Error(`Degenerate wall from [${start}] to [${end}]`)

    const id = this.nextId('wall')
    const height = opts.height ?? 2.8
    const thickness = opts.thickness ?? 0.2
    const node = WallNode.parse({
      id,
      name: opts.name ?? 'Wall',
      parentId: levelId,
      start,
      end,
      height,
      thickness,
      frontSide: opts.frontSide ?? 'exterior',
      backSide: opts.backSide ?? 'interior',
      ...(opts.exteriorColor
        ? { exteriorMaterial: mat(opts.exteriorColor, opts.exteriorRoughness ?? 0.84, 0.03) }
        : {}),
      ...(opts.interiorColor
        ? { interiorMaterial: mat(opts.interiorColor, 0.9, 0.0) }
        : {}),
      children: [],
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(levelId, id)
    this.wallMeta.set(id, { start, end, length, height })
    this.expandBounds(start[0], start[1], height)
    this.expandBounds(end[0], end[1], height)
    return id
  }

  setWallExteriorColor(wallId: string, color: string, roughness = 0.85, metalness = 0.02) {
    const wall = this.nodes[wallId]
    if (!wall) throw new Error(`Unknown wallId "${wallId}"`)
    wall.exteriorMaterial = mat(color, roughness, metalness)
  }

  /** Helper: build a closed rectangular ring of 4 exterior/interior walls and return [south, east, north, west]. */
  addRectWalls(
    levelId: string,
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    opts: WallOpts = {},
  ): [string, string, string, string] {
    const south = this.addWall(levelId, [x1, z2], [x2, z2], { ...opts, name: 'South Wall' })
    const east = this.addWall(levelId, [x2, z2], [x2, z1], { ...opts, name: 'East Wall' })
    const north = this.addWall(levelId, [x2, z1], [x1, z1], { ...opts, name: 'North Wall' })
    const west = this.addWall(levelId, [x1, z1], [x1, z2], { ...opts, name: 'West Wall' })
    return [south, east, north, west]
  }

  addDoor(wallId: string, offsetAlongWall: number, opts: DoorOpts = {}): string {
    const meta = this.wallMeta.get(wallId)
    if (!meta) throw new Error(`Unknown wallId "${wallId}" for door`)
    const width = opts.width ?? 0.92
    const height = opts.height ?? 2.13
    const clampedX = Math.max(width / 2 + 0.08, Math.min(meta.length - width / 2 - 0.08, offsetAlongWall))
    const id = this.nextId('door')

    const isGarage = opts.doorType === 'garage-sectional'
    const isGlass = opts.doorType === 'sliding' || opts.doorType === 'french'
    const segments = isGlass
      ? [{ type: 'glass' as const, heightRatio: 1, columnRatios: [1], dividerThickness: 0.03, panelDepth: 0.01, panelInset: 0.03 }]
      : opts.glassRatio
        ? [
            { type: 'panel' as const, heightRatio: 1 - opts.glassRatio, columnRatios: [1], dividerThickness: 0.02, panelDepth: 0.01, panelInset: 0.03 },
            { type: 'glass' as const, heightRatio: opts.glassRatio, columnRatios: [1], dividerThickness: 0.02, panelDepth: 0.01, panelInset: 0.03 },
          ]
        : [{ type: 'panel' as const, heightRatio: 1, columnRatios: [1], dividerThickness: 0.02, panelDepth: 0.01, panelInset: 0.03 }]

    const node = DoorNode.parse({
      id,
      name: opts.name ?? (isGarage ? 'Garage Door' : 'Door'),
      parentId: wallId,
      wallId,
      position: [Number(clampedX.toFixed(3)), Number((height / 2).toFixed(3)), 0],
      rotation: [0, 0, 0],
      width,
      height,
      side: opts.side ?? 'front',
      doorType: opts.doorType ?? 'hinged',
      doorCategory: isGarage ? 'garage' : 'interior',
      openingShape: opts.openingShape ?? 'rectangle',
      leafCount: opts.doorType === 'double' || opts.doorType === 'french' || opts.doorType === 'sliding' ? 2 : 1,
      garagePanelCount: opts.garagePanelCount ?? 4,
      handle: !isGarage,
      segments,
      ...(opts.color ? { material: mat(opts.color, 0.65, 0.08) } : {}),
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(wallId, id)
    return id
  }

  addWindow(wallId: string, offsetAlongWall: number, opts: WindowOpts = {}): string {
    const meta = this.wallMeta.get(wallId)
    if (!meta) throw new Error(`Unknown wallId "${wallId}" for window`)
    const width = opts.width ?? 1.4
    const height = opts.height ?? 1.4
    const sillHeight = opts.sillHeight ?? 0.9
    const centerY = Math.min(meta.height - height / 2 - 0.1, sillHeight + height / 2)
    const clampedX = Math.max(width / 2 + 0.08, Math.min(meta.length - width / 2 - 0.08, offsetAlongWall))
    const id = this.nextId('window')

    const node = WindowNode.parse({
      id,
      name: opts.name ?? 'Window',
      parentId: wallId,
      wallId,
      position: [Number(clampedX.toFixed(3)), Number(centerY.toFixed(3)), 0],
      rotation: [0, 0, 0],
      width,
      height,
      windowType: opts.windowType ?? 'fixed',
      openingShape: opts.openingShape ?? 'rectangle',
      columnRatios: opts.columnRatios ?? (width >= 2.0 ? [0.5, 0.5] : [1]),
      rowRatios: opts.rowRatios ?? (height >= 1.4 ? [0.5, 0.5] : [1]),
      sill: true,
      shutters: opts.shutters ? 'louvered' : 'none',
      ...(opts.color ? { material: mat(opts.color, 0.5, 0.12) } : {}),
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(wallId, id)
    return id
  }

  addSlab(levelId: string, polygon: Point2[], opts: SlabOpts = {}): string {
    const id = this.nextId('slab')
    const node = SlabNode.parse({
      id,
      name: opts.name ?? 'Floor Slab',
      parentId: levelId,
      polygon,
      holes: opts.holes ?? [],
      elevation: opts.elevation ?? 0.05,
      thickness: opts.thickness ?? 0.12,
      recessed: opts.recessed ?? false,
      autoFromWalls: false,
      ...(opts.color ? { material: mat(opts.color, opts.roughness ?? 0.8, opts.metalness ?? 0.02) } : {}),
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(levelId, id)
    for (const [x, z] of polygon) this.expandBounds(x, z, opts.elevation ?? 0.05)
    return id
  }

  addCeiling(levelId: string, polygon: Point2[], color = '#f8fafc'): string {
    const id = this.nextId('ceiling')
    const node = CeilingNode.parse({
      id,
      name: 'Ceiling',
      parentId: levelId,
      polygon,
      autoFromWalls: false,
      material: mat(color, 0.92, 0),
      children: [],
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(levelId, id)
    return id
  }

  addRoof(levelId: string, segments: RoofSegOpts[], name = 'Roof Assembly'): { roofId: string; segmentIds: string[] } {
    const roofId = this.nextId('roof')
    const segmentIds: string[] = []
    const roof = RoofNode.parse({
      id: roofId,
      name,
      parentId: levelId,
      position: [0, 0, 0],
      rotation: 0,
      children: [],
    })
    this.nodes[roofId] = roof as unknown as Record<string, unknown>
    this.attachChild(levelId, roofId)

    for (const seg of segments) {
      const segId = this.nextId('rseg')
      const rseg = RoofSegmentNode.parse({
        id: segId,
        name: seg.name ?? `${seg.roofType} roof`,
        parentId: roofId,
        roofType: seg.roofType,
        position: seg.position,
        rotation: seg.rotation ?? 0,
        width: seg.width,
        depth: seg.depth,
        pitch: seg.pitch ?? (seg.roofType === 'flat' ? 2 : 26),
        overhang: seg.overhang ?? 0.4,
        wallHeight: seg.wallHeight ?? 0.35,
        deckThickness: 0.12,
        shingleThickness: 0.06,
        ...(seg.topColor
          ? { topMaterial: mat(seg.topColor, seg.topRoughness ?? 0.72, seg.topMetalness ?? 0.12) }
          : {}),
        ...(seg.wallColor ? { wallMaterial: mat(seg.wallColor, 0.85, 0.02) } : {}),
        ...(seg.edgeColor ? { edgeMaterial: mat(seg.edgeColor, 0.65, 0.15) } : {}),
        children: [],
      })
      this.nodes[segId] = rseg as unknown as Record<string, unknown>
      this.attachChild(roofId, segId)
      segmentIds.push(segId)
      this.expandBounds(seg.position[0] + seg.width / 2, seg.position[2] + seg.depth / 2, seg.position[1] + 2.5)
      this.expandBounds(seg.position[0] - seg.width / 2, seg.position[2] - seg.depth / 2, seg.position[1] + 2.5)
    }
    return { roofId, segmentIds }
  }

  addZone(levelId: string, name: string, polygon: Point2[], color: string, ceilingHeight = 2.8): string {
    const id = this.nextId('zone')
    const node = ZoneNode.parse({
      id,
      name,
      parentId: levelId,
      polygon,
      color,
      ceilingHeight,
      autoFromWalls: false,
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(levelId, id)
    return id
  }

  addColumn(levelId: string, position: Point3, opts: ColumnOpts = {}): string {
    const id = this.nextId('column')
    const node = ColumnNode.parse({
      id,
      name: opts.name ?? 'Column',
      parentId: levelId,
      position,
      height: opts.height ?? 2.8,
      crossSection: opts.crossSection ?? 'square',
      width: opts.width ?? 0.22,
      depth: opts.depth ?? 0.22,
      radius: opts.radius ?? 0.12,
      ...(opts.color ? { material: mat(opts.color, 0.78, 0.04) } : {}),
      children: [],
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(levelId, id)
    return id
  }

  addFence(levelId: string, start: Point2, end: Point2, height = 1.6, color = '#8b5a2b', name = 'Fence'): string {
    const id = this.nextId('fence')
    const node = FenceNode.parse({
      id,
      name,
      parentId: levelId,
      start,
      end,
      height,
      color,
      material: mat(color, 0.85, 0.02),
      children: [],
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(levelId, id)
    return id
  }

  addChimney(roofSegmentId: string, position: Point3, color = '#64748b', width = 0.9, depth = 0.7): string {
    const id = this.nextId('chimney')
    const node = ChimneyNode.parse({
      id,
      name: 'Chimney',
      parentId: roofSegmentId,
      roofSegmentId,
      position,
      width,
      depth,
      heightAboveRidge: 0.95,
      material: mat(color, 0.9, 0.02),
    })
    this.nodes[id] = node as unknown as Record<string, unknown>
    this.attachChild(roofSegmentId, id)
    return id
  }

  addStair(levelId: string, position: Point3, rotation = 0, opts: StairOpts = {}): string {
    const stairId = this.nextId('stair')
    const segId = this.nextId('sseg')
    const width = opts.width ?? 1.05
    const totalRise = opts.totalRise ?? 2.85
    const length = opts.length ?? 3.4
    const stepCount = opts.stepCount ?? 14

    const stair = StairNode.parse({
      id: stairId,
      name: opts.name ?? 'Main Staircase',
      parentId: levelId,
      position,
      rotation,
      stairType: 'straight',
      width,
      totalRise,
      stepCount,
      railingMode: 'both',
      ...(opts.color ? { material: mat(opts.color, 0.72, 0.05) } : {}),
      children: [segId],
    })
    const seg = StairSegmentNode.parse({
      id: segId,
      name: 'Flight 1',
      parentId: stairId,
      position: [0, 0, 0],
      rotation: 0,
      segmentType: 'stair',
      width,
      length,
      height: totalRise,
      stepCount,
      ...(opts.color ? { material: mat(opts.color, 0.72, 0.05) } : {}),
    })
    this.nodes[stairId] = stair as unknown as Record<string, unknown>
    this.nodes[segId] = seg as unknown as Record<string, unknown>
    this.attachChild(levelId, stairId)
    return stairId
  }

  /** Finalize graph with an automatically framed 3/4 architectural hero camera. */
  build(cameraOffset: Point3 = [1.15, 0.92, 1.35]): PascalSceneGraph {
    const cx = Number(((this.bounds.minX + this.bounds.maxX) / 2).toFixed(2))
    const cz = Number(((this.bounds.minZ + this.bounds.maxZ) / 2).toFixed(2))
    const span = Math.max(
      10,
      this.bounds.maxX - this.bounds.minX,
      this.bounds.maxZ - this.bounds.minZ,
    )
    const camPos: Point3 = [
      Number((cx + span * cameraOffset[0]).toFixed(2)),
      Number(Math.max(8, span * cameraOffset[1]).toFixed(2)),
      Number((cz + span * cameraOffset[2]).toFixed(2)),
    ]
    const cam = { mode: 'perspective', position: camPos, target: [cx, 1.4, cz] }
    this.nodes[this.siteId].camera = cam
    this.nodes[this.buildingId].camera = cam

    return {
      rootNodeIds: [this.siteId],
      nodes: this.nodes,
    }
  }

  getCounts() {
    const vals = Object.values(this.nodes)
    return {
      nodeCount: vals.length,
      wallCount: vals.filter((n) => n.type === 'wall').length,
      roomCount: vals.filter((n) => n.type === 'zone').length,
    }
  }
}

export function rectPoly(x1: number, z1: number, x2: number, z2: number): Point2[] {
  return [
    [x1, z1],
    [x2, z1],
    [x2, z2],
    [x1, z2],
  ]
}
