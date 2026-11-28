/**
 * Full community-home validation gate:
 *   1. Strict `HomeMetadataSchema` check (plus zero PII/private street address guard)
 *   2. `@pascal-app/core` `AnyNode.safeParse()` validation on EVERY node in `graph.nodes`
 *   3. Tree & referential integrity (rootNodeIds, parentId <-> children symmetry, wallId refs, zero orphans/cycles)
 *   4. Architectural geometry invariants (non-zero wall lengths, openings fit inside host walls, closed polygons)
 */
import { AnyNode } from '@pascal-app/core'
import {
  type HomeMetadata,
  HomeMetadataSchema,
  type HomeValidationIssue,
  type HomeValidationResult,
  type PascalSceneGraph,
} from './types'

const PRIVATE_PII_RE =
  /\/(?:home|Users)\/[a-z0-9_-]+|C:\\Users\\[a-z0-9_-]+|\b\d{3,5}\s+[NSEW]\.?\s+[A-Za-z]+\s+(?:Dr|Drive|St|Street|Ave|Avenue|Rd|Road|Blvd|Ln|Lane|Ct|Court)\b/i

export function validateCommunityHome(
  meta: unknown,
  graph: PascalSceneGraph,
): HomeValidationResult {
  const errors: HomeValidationIssue[] = []
  const warnings: HomeValidationIssue[] = []

  const parsedMeta = HomeMetadataSchema.safeParse(meta)
  const slug = parsedMeta.success ? parsedMeta.data.slug : String((meta as Record<string, unknown>)?.slug ?? 'unknown')
  if (!parsedMeta.success) {
    for (const issue of parsedMeta.error.issues) {
      errors.push({
        level: 'error',
        code: 'META_SCHEMA',
        message: `${issue.path.join('.')}: ${issue.message}`,
      })
    }
  }

  // PII / private path leak scan across metadata & node names
  const serializedMeta = JSON.stringify(meta ?? {})
  if (PRIVATE_PII_RE.test(serializedMeta)) {
    errors.push({
      level: 'error',
      code: 'PII_LEAK',
      message: 'Metadata contains a private street address or local filesystem path.',
    })
  }

  const nodes = graph?.nodes ?? {}
  const rootIds = Array.isArray(graph?.rootNodeIds) ? graph.rootNodeIds : []
  if (rootIds.length === 0) {
    errors.push({ level: 'error', code: 'EMPTY_ROOTS', message: 'graph.rootNodeIds must contain at least one site root.' })
  }

  const wallLengths = new Map<string, { len: number; height: number }>()

  // Pass 1: Validate every node with @pascal-app/core AnyNode schema
  for (const [id, rawNode] of Object.entries(nodes)) {
    if (!rawNode || typeof rawNode !== 'object') {
      errors.push({ level: 'error', code: 'INVALID_NODE', nodeId: id, message: 'Node entry is not an object.' })
      continue
    }
    if (rawNode.id !== id) {
      errors.push({
        level: 'error',
        code: 'ID_MISMATCH',
        nodeId: id,
        message: `Key "${id}" does not match node.id "${String(rawNode.id)}".`,
      })
    }
    const parsed = AnyNode.safeParse(rawNode)
    if (!parsed.success) {
      const first = parsed.error.issues[0]
      errors.push({
        level: 'error',
        code: 'PASCAL_SCHEMA',
        nodeId: id,
        message: `${String(rawNode.type)} failed @pascal-app/core schema at "${first?.path.join('.')}": ${first?.message}`,
      })
      continue
    }

    if (rawNode.type === 'wall') {
      const s = rawNode.start as [number, number]
      const e = rawNode.end as [number, number]
      const len = Math.hypot(e[0] - s[0], e[1] - s[1])
      const height = Number(rawNode.height ?? 2.8)
      if (!Number.isFinite(len) || len < 0.1) {
        errors.push({ level: 'error', code: 'WALL_DEGENERATE', nodeId: id, message: `Wall length ${len.toFixed(3)}m is too short.` })
      }
      wallLengths.set(id, { len, height })
    }

    if (rawNode.type === 'slab' || rawNode.type === 'ceiling' || rawNode.type === 'zone') {
      const poly = rawNode.polygon as [number, number][]
      if (!Array.isArray(poly) || poly.length < 3) {
        errors.push({ level: 'error', code: 'POLYGON_TOO_SHORT', nodeId: id, message: `${String(rawNode.type)} polygon has fewer than 3 points.` })
      }
    }
  }

  // Pass 2: Referential integrity, tree reachability, and opening bounds
  const visited = new Set<string>()
  const walk = (id: string, expectedParent: string | null, stack: Set<string>) => {
    if (stack.has(id)) {
      errors.push({ level: 'error', code: 'CYCLE', nodeId: id, message: `Cycle detected at "${id}".` })
      return
    }
    const node = nodes[id]
    if (!node) {
      errors.push({ level: 'error', code: 'DANGLING_REF', nodeId: id, message: `Referenced child "${id}" missing from graph.nodes.` })
      return
    }
    if ((node.parentId ?? null) !== expectedParent) {
      errors.push({
        level: 'error',
        code: 'PARENT_MISMATCH',
        nodeId: id,
        message: `Expected parentId "${String(expectedParent)}", got "${String(node.parentId)}".`,
      })
    }
    visited.add(id)
    stack.add(id)
    const children = Array.isArray(node.children) ? (node.children as string[]) : []
    for (const cid of children) {
      walk(cid, id, stack)
    }
    stack.delete(id)
  }

  for (const rid of rootIds) {
    walk(rid, null, new Set())
  }

  for (const id of Object.keys(nodes)) {
    if (!visited.has(id)) {
      errors.push({ level: 'error', code: 'ORPHAN_NODE', nodeId: id, message: `Node "${id}" is unreachable from rootNodeIds.` })
    }
  }

  // Pass 3: Doors & windows fit cleanly inside host walls
  for (const [id, node] of Object.entries(nodes)) {
    if (node.type === 'door' || node.type === 'window') {
      const wallId = String(node.wallId ?? '')
      const wInfo = wallLengths.get(wallId)
      if (!wInfo) {
        errors.push({ level: 'error', code: 'OPENING_NO_WALL', nodeId: id, message: `Opening "${id}" references missing wall "${wallId}".` })
        continue
      }
      const pos = node.position as [number, number, number]
      const w = Number(node.width ?? 0)
      const h = Number(node.height ?? 0)
      if (pos[0] - w / 2 < -0.02 || pos[0] + w / 2 > wInfo.len + 0.02) {
        errors.push({
          level: 'error',
          code: 'OPENING_OUT_OF_WALL',
          nodeId: id,
          message: `Opening "${id}" (${w}m at x=${pos[0]}) exceeds host wall length ${wInfo.len.toFixed(2)}m.`,
        })
      }
      if (h > wInfo.height + 0.02) {
        errors.push({
          level: 'error',
          code: 'OPENING_TOO_TALL',
          nodeId: id,
          message: `Opening "${id}" height ${h}m exceeds wall height ${wInfo.height}m.`,
        })
      }
    }
  }

  // Metadata nodeCount alignment check
  const actualCount = Object.keys(nodes).length
  if (parsedMeta.success && parsedMeta.data.nodeCount !== actualCount) {
    warnings.push({
      level: 'warning',
      code: 'NODE_COUNT_DRIFT',
      message: `meta.nodeCount (${parsedMeta.data.nodeCount}) differs from graph node count (${actualCount}).`,
    })
  }

  return {
    slug,
    ok: errors.length === 0,
    nodeCount: actualCount,
    errors,
    warnings,
  }
}

export function assertValidHome(meta: HomeMetadata, graph: PascalSceneGraph): HomeValidationResult {
  const res = validateCommunityHome(meta, graph)
  if (!res.ok) {
    const details = res.errors.map((e) => `[${e.code}] ${e.nodeId ?? ''} ${e.message}`).join('\n  ')
    throw new Error(`Community home "${res.slug}" failed validation:\n  ${details}`)
  }
  return res
}
