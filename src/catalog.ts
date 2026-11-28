/**
 * Framework-free Community Homes catalog search, faceting, and XSS-safe offline HTML gallery builder.
 */
import type { ArchitecturalStyle, HomeMetadata, RoofStyleTag } from './types'

export interface HomeSearchFilter {
  query?: string
  style?: ArchitecturalStyle | ''
  roofType?: RoofStyleTag | ''
  minBeds?: number
  stories?: number
  minSqFt?: number
  maxSqFt?: number
  hasGarage?: boolean
}

export function searchHomes(homes: readonly HomeMetadata[], filter: HomeSearchFilter = {}): HomeMetadata[] {
  const q = (filter.query ?? '').trim().toLowerCase()
  return homes.filter((h) => {
    if (filter.style && h.style !== filter.style) return false
    if (filter.roofType && h.roofType !== filter.roofType) return false
    if (filter.minBeds !== undefined && h.bedrooms < filter.minBeds) return false
    if (filter.stories !== undefined && h.stories !== filter.stories) return false
    if (filter.minSqFt !== undefined && h.areaSqFt < filter.minSqFt) return false
    if (filter.maxSqFt !== undefined && h.areaSqFt > filter.maxSqFt) return false
    if (filter.hasGarage === true && h.garageBays === 0) return false
    if (q) {
      const hay = [h.slug, h.name, h.style, h.summary, ...h.tags, ...h.features].join(' ').toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
}

export function getHomeFacets(homes: readonly HomeMetadata[]) {
  const byStyle: Record<string, number> = Object.create(null)
  const byRoof: Record<string, number> = Object.create(null)
  const byStories: Record<string, number> = Object.create(null)
  let totalSqFt = 0
  let totalNodes = 0

  for (const h of homes) {
    byStyle[h.style] = (byStyle[h.style] ?? 0) + 1
    byRoof[h.roofType] = (byRoof[h.roofType] ?? 0) + 1
    const sKey = `${h.stories}-story`
    byStories[sKey] = (byStories[sKey] ?? 0) + 1
    totalSqFt += h.areaSqFt
    totalNodes += h.nodeCount
  }

  return {
    totalHomes: homes.length,
    avgSqFt: homes.length > 0 ? Math.round(totalSqFt / homes.length) : 0,
    totalNodes,
    byStyle,
    byRoof,
    byStories,
  }
}

/**
 * Generates a self-contained, zero-`innerHTML` DOM XSS-safe interactive Community Homes gallery HTML page.
 */
export function generateCommunityGalleryHtml(homes: readonly HomeMetadata[]): string {
  const safeJson = JSON.stringify(homes).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Pascal Community-Built Homes Gallery (${homes.length} Verified Homes)</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #070b14; color: #f8fafc;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      padding: 28px 32px 60px; line-height: 1.45;
    }
    .wrap { max-width: 1320px; margin: 0 auto; display: flex; flex-direction: column; gap: 22px; }
    header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; border-bottom: 1px solid rgba(148,163,184,0.2); padding-bottom: 18px; }
    h1 { font-size: 28px; font-weight: 800; letter-spacing: -0.02em; }
    .sub { color: #94a3b8; font-size: 14px; margin-top: 4px; }
    .controls { display: flex; flex-wrap: wrap; gap: 10px; }
    input, select {
      background: #0f172a; color: #f8fafc; border: 1px solid rgba(148,163,184,0.28);
      border-radius: 8px; padding: 8px 12px; font-size: 13px;
    }
    input { min-width: 260px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 18px; }
    .card {
      background: #0f172a; border: 1px solid rgba(148,163,184,0.2); border-radius: 14px;
      overflow: hidden; display: flex; flex-direction: column; transition: border-color 0.15s;
    }
    .card:hover { border-color: rgba(56,189,248,0.65); }
    .thumb { width: 100%; aspect-ratio: 16/10; background: #1e293b; object-fit: cover; display: block; }
    .body { padding: 15px 17px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
    .row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .title { font-size: 17px; font-weight: 700; }
    .pill {
      font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px;
      background: rgba(56,189,248,0.16); color: #7dd3fc; border: 1px solid rgba(56,189,248,0.4);
      white-space: nowrap;
    }
    .stats { font-size: 12.5px; color: #cbd5e1; font-weight: 600; }
    .desc { font-size: 12.5px; color: #94a3b8; flex: 1; }
    .tags { display: flex; flex-wrap: wrap; gap: 5px; }
    .tag { font-size: 11px; padding: 2px 7px; border-radius: 6px; background: rgba(148,163,184,0.14); color: #cbd5e1; }
    .actions { display: flex; justify-content: space-between; align-items: center; padding-top: 8px; border-top: 1px solid rgba(148,163,184,0.14); font-size: 12px; }
    .btn {
      text-decoration: none; color: #38bdf8; font-weight: 700; padding: 5px 10px;
      border-radius: 6px; border: 1px solid rgba(56,189,248,0.45); background: rgba(56,189,248,0.12);
    }
    .cmd { font-family: ui-monospace, monospace; font-size: 11px; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>Pascal Community-Built Homes</h1>
        <div class="sub" id="summary"></div>
      </div>
      <div class="controls">
        <input id="q" type="search" placeholder="Search style, pool, ADU, A-frame, garage..." />
        <select id="style"><option value="">All Styles</option></select>
        <select id="stories">
          <option value="">Any Stories</option>
          <option value="1">1-Story</option>
          <option value="2">2-Story</option>
          <option value="3">3-Story</option>
        </select>
      </div>
    </header>
    <div class="grid" id="grid"></div>
  </div>
  <script>
    const HOMES = ${safeJson};
    const grid = document.getElementById('grid');
    const summary = document.getElementById('summary');
    const qEl = document.getElementById('q');
    const styleEl = document.getElementById('style');
    const storiesEl = document.getElementById('stories');

    const styles = [...new Set(HOMES.map(h => h.style))].sort();
    for (const s of styles) {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = s;
      styleEl.appendChild(opt);
    }

    function render() {
      const q = qEl.value.trim().toLowerCase();
      const st = styleEl.value;
      const fl = storiesEl.value ? Number(storiesEl.value) : 0;
      const filtered = HOMES.filter(h => {
        if (st && h.style !== st) return false;
        if (fl && h.stories !== fl) return false;
        if (q) {
          const hay = [h.slug, h.name, h.style, h.summary, ...h.tags, ...h.features].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      summary.textContent = filtered.length + ' of ' + HOMES.length + ' schema-verified MIT homes ready for Pascal Editor';
      grid.replaceChildren();

      for (const h of filtered) {
        const card = document.createElement('article');
        card.className = 'card';

        const img = document.createElement('img');
        img.className = 'thumb';
        img.src = '../' + h.thumbnailPath;
        img.alt = h.name + ' 3D render';
        img.loading = 'lazy';
        card.appendChild(img);

        const body = document.createElement('div');
        body.className = 'body';

        const row = document.createElement('div');
        row.className = 'row';
        const title = document.createElement('div');
        title.className = 'title';
        title.textContent = h.name;
        const pill = document.createElement('span');
        pill.className = 'pill';
        pill.textContent = h.style;
        row.appendChild(title);
        row.appendChild(pill);
        body.appendChild(row);

        const stats = document.createElement('div');
        stats.className = 'stats';
        stats.textContent = h.areaSqFt.toLocaleString() + ' sq ft · ' + h.stories + 'F · ' + h.bedrooms + ' bd / ' + h.bathrooms + ' ba' + (h.garageBays ? ' · ' + h.garageBays + '-car garage' : '');
        body.appendChild(stats);

        const desc = document.createElement('p');
        desc.className = 'desc';
        desc.textContent = h.summary;
        body.appendChild(desc);

        const tags = document.createElement('div');
        tags.className = 'tags';
        for (const t of h.tags.slice(0, 5)) {
          const span = document.createElement('span');
          span.className = 'tag';
          span.textContent = t;
          tags.appendChild(span);
        }
        body.appendChild(tags);

        const actions = document.createElement('div');
        actions.className = 'actions';
        const cmd = document.createElement('span');
        cmd.className = 'cmd';
        cmd.textContent = 'bun run push -- --slug ' + h.slug;
        const link = document.createElement('a');
        link.className = 'btn';
        link.href = '../' + h.scenePath;
        link.download = h.slug + '.pascal.json';
        link.textContent = 'Download JSON';
        actions.appendChild(cmd);
        actions.appendChild(link);
        body.appendChild(actions);

        card.appendChild(body);
        grid.appendChild(card);
      }
    }

    qEl.addEventListener('input', render);
    styleEl.addEventListener('change', render);
    storiesEl.addEventListener('change', render);
    render();
  </script>
</body>
</html>
`
}
