# Pascal Community-Built Homes (`AGENTS.md`)

> Open-source community collection of 12+ `@pascal-app/core`-validated 3D residential homes for Pascal Editor (`@kruschdev/pascal-community-homes`).

## Hazards and Non-Negotiable Invariants

1. **Zero Private Addresses / PII**: Never include real private street addresses, personal names, or local filesystem paths in `meta.json`, `scene.pascal.json`, or scripts. Enforced by `PRIVATE_PII_RE` in `src/validator.ts`.
2. **Strict `@pascal-app/core` Schema Fidelity**: Every node in every `homes/<slug>/scene.pascal.json` must pass `AnyNode.safeParse()` with valid typed ID prefixes (`site_`, `building_`, `level_`, `wall_`, `slab_`, `roof_`, `rseg_`, `door_`, `window_`, `zone_`, `column_`, `fence_`, `stair_`, `sseg_`, `chimney_`), symmetric `parentId <-> children` links, and zero orphan nodes.
3. **Inline MaterialSchema Shape**: Always pass PBR materials as `{ properties: { color, roughness, metalness } }` (not top-level `{ color }`, which `MaterialSchema` strips).
4. **Zero-XSS Gallery HTML (`src/catalog.ts`)**: Never build gallery cards via `innerHTML`; construct every DOM element with `document.createElement` + `textContent`.

## Commands

```bash
bun run check          # tsc --noEmit + build:homes + validate + bun test
bun run push -- --all  # Push all verified community homes to a running Pascal Editor
```
