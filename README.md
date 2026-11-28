# Pascal Community-Built Homes (`@kruschdev/pascal-community-homes`)

I built `@kruschdev/pascal-community-homes` as an open-source, community-extensible library of **12 schema-verified, architecturally diverse 3D residential homes** for [Pascal Editor](https://github.com/pascalorg/editor). Every home is built directly against `@pascal-app/core` Zod schemas, validated for tree integrity, non-degenerate geometry, and opening containment, and cross-linked to real-world building product SKUs from [`@kruschdev/pascal-plugin-catalog`](https://github.com/kruschdev/pascal-plugin-catalog).

![Pascal Community-Built Homes 4x3 Showcase Contact Sheet](thumbnails/community-homes-contact-sheet.png)

## Included Community Homes (`12` Verified Architectures)

| Home | Style | Area | Stories | Beds / Baths | Garage | Roof |
|------|-------|-----:|--------:|-------------:|-------:|------|
| **Desert Courtyard Modern** (`desert-courtyard-modern`) | Modern | 2,480 sq ft | 1F | 3 bd / 2.5 ba | 2-car | Flat parapet + lap pool |
| **Pacific Northwest A-Frame Cabin** (`pacific-northwest-aframe`) | A-Frame / Cabin | 1,420 sq ft | 2F | 2 bd / 2 ba | 0 | 56° standing-seam gable |
| **Mid-Century California Ranch** (`california-midcentury-ranch`) | Mid-Century Modern | 1,980 sq ft | 1F | 3 bd / 2 ba | 2-car | Low-slope 18° hip |
| **Modern Backyard Studio ADU** (`backyard-studio-adu`) | ADU / Tiny | 640 sq ft | 1F | 1 bd / 1 ba | 0 | Mono-pitch shed |
| **American Craftsman Bungalow** (`craftsman-bungalow`) | Craftsman | 1,780 sq ft | 1F | 3 bd / 2 ba | 0 | Nested front-porch gable |
| **Two-Story Modern Farmhouse** (`modern-farmhouse-2story`) | Modern Farmhouse | 2,890 sq ft | 2F | 4 bd / 3 ba | 2-car | Standing-seam metal gable |
| **Nordic Timber Barnhouse** (`nordic-minimalist-barnhouse`) | Nordic Minimalist | 2,150 sq ft | 2F | 3 bd / 2.5 ba | 0 | Flush-eave 40° gable |
| **Narrow-Lot Urban Row Townhouse** (`urban-row-townhouse`) | Urban Townhouse | 2,060 sq ft | 3F | 3 bd / 2.5 ba | 1-car | Flat roof terrace |
| **Mediterranean Courtyard Villa** (`spanish-mediterranean-villa`) | Mediterranean | 2,720 sq ft | 1F | 3 bd / 3 ba | 0 | Terracotta hip + arches |
| **Coastal Elevated Beach House** (`coastal-stilted-beach-house`) | Coastal | 2,120 sq ft | 2F | 3 bd / 2.5 ba | 2-car | Hurricane hip on pilings |
| **Japanese Engawa Timber Pavilion** (`japanese-engawa-pavilion`) | Japanese Pavilion | 1,580 sq ft | 1F | 2 bd / 2 ba | 0 | Deep-eave 22° gable |
| **Off-Grid Tiny House Cabin** (`compact-tiny-cabin`) | ADU / Tiny | 385 sq ft | 1F | 1 bd / 1 ba | 0 | Solar-ready 16° shed |

## Quick Start

```bash
bun install

# List all verified community homes
bun run list

# Build/regenerate homes/<slug>/{scene.pascal.json,meta.json}, catalog/index.json & gallery/index.html
bun run build:homes

# Validate every home against @pascal-app/core Zod schemas + geometry & zero-PII gates
bun run validate

# Push one home (or --all) directly into a running Pascal Editor instance
bun run push -- --slug desert-courtyard-modern --url http://127.0.0.1:3000
bun run push -- --all --url http://127.0.0.1:3000

# Run full check gate (tsc + build + validate + bun test)
bun run check
```

Open `gallery/index.html` in any browser to filter homes by architectural style, story count, or keyword, inspect floor-plan highlights, and download `.pascal.json` files directly.

## Contributing a Community Home

Every home lives in `homes/<slug>/` with two files (`scene.pascal.json` and `meta.json`) plus an optional `thumbnails/<slug>.png` screenshot. To submit a home:

1. Export your Pascal scene JSON into `homes/<your-slug>/scene.pascal.json`.
2. Add `homes/<your-slug>/meta.json` matching `HomeMetadataSchema` in `src/types.ts` (MIT or CC0-1.0, zero private street addresses).
3. Run `bun run validate && bun test` to verify `@pascal-app/core` schema compliance, referential integrity, opening bounds, and zero-PII checks, then open a PR.

## License

MIT. Built for `pascalorg/editor` (MIT) and designed to pair with `@kruschdev/pascal-plugin-catalog` (MIT) and `@kruschdev/solidcraft-glb-forge` (MIT).
