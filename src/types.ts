import { z } from 'zod'

export const ARCHITECTURAL_STYLES = [
  'Modern',
  'Mid-Century Modern',
  'Craftsman',
  'Modern Farmhouse',
  'A-Frame / Cabin',
  'Nordic Minimalist',
  'Urban Townhouse',
  'Mediterranean',
  'Coastal',
  'Japanese Pavilion',
  'ADU / Tiny',
] as const

export type ArchitecturalStyle = (typeof ARCHITECTURAL_STYLES)[number]

export const ROOF_STYLES = ['flat', 'gable', 'hip', 'shed', 'mixed'] as const
export type RoofStyleTag = (typeof ROOF_STYLES)[number]

export const HomeMetadataSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9][a-z0-9-]{2,63}$/, 'Slug must be lowercase kebab-case (3-64 chars)'),
  name: z.string().min(3).max(80),
  style: z.enum(ARCHITECTURAL_STYLES),
  author: z.string().min(2).max(48),
  license: z.enum(['MIT', 'CC0-1.0']),
  summary: z.string().min(20).max(320),
  areaSqFt: z.number().int().min(150).max(25000),
  areaSqM: z.number().min(14).max(2500),
  stories: z.number().int().min(1).max(4),
  bedrooms: z.number().int().min(0).max(12),
  bathrooms: z.number().min(1).max(12),
  garageBays: z.number().int().min(0).max(6),
  lotDimensionsM: z.tuple([z.number().positive(), z.number().positive()]),
  roofType: z.enum(ROOF_STYLES),
  climateZones: z.array(z.string().min(2)).min(1),
  tags: z.array(z.string().min(2)).min(2),
  features: z.array(z.string().min(3)).min(3),
  recommendedSkus: z.array(z.string().min(3)).default([]),
  nodeCount: z.number().int().positive(),
  wallCount: z.number().int().positive(),
  roomCount: z.number().int().positive(),
  scenePath: z.string().min(5),
  thumbnailPath: z.string().min(5),
  verified: z.boolean(),
})

export type HomeMetadata = z.infer<typeof HomeMetadataSchema>

export interface PascalSceneGraph {
  rootNodeIds: string[]
  nodes: Record<string, Record<string, unknown>>
}

export interface CommunityHomeBundle {
  meta: HomeMetadata
  graph: PascalSceneGraph
}

export interface HomeCatalogIndex {
  version: string
  generatedAt: string
  totalHomes: number
  homes: HomeMetadata[]
}

export interface HomeValidationIssue {
  level: 'error' | 'warning'
  code: string
  nodeId?: string
  message: string
}

export interface HomeValidationResult {
  slug: string
  ok: boolean
  nodeCount: number
  errors: HomeValidationIssue[]
  warnings: HomeValidationIssue[]
}
