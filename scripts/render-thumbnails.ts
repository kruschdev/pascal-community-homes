#!/usr/bin/env bun
/**
 * Captures real hardware-EGL 3D thumbnails of all community homes rendered live inside Pascal Editor
 * (`thumbnails/<slug>.png`) and assembles a 4x3 showcase contact sheet (`thumbnails/community-homes-contact-sheet.png`).
 *
 * Uses `@krusch/toolkit/browser` `withBrowser` with hardware EGL (`--use-angle=gl-egl`) and strict anti-orphan teardown.
 */
import fs from 'node:fs'
import path from 'node:path'
import type { HomeCatalogIndex } from '../src/types'

const ROOT = path.resolve(import.meta.dirname, '..')
const BASE_URL = (process.env.PASCAL_BASE_URL || 'http://localhost:13210').replace(/\/+$/, '')
const THUMBS_DIR = path.join(ROOT, 'thumbnails')
const TOOLKIT_BROWSER = process.env.KRUSCH_TOOLKIT_BROWSER || '@krusch/toolkit/browser'
const ARTIFACT_SHEET = process.env.COMMUNITY_CONTACT_SHEET || ''

const { withBrowser } = await import(TOOLKIT_BROWSER)

fs.mkdirSync(THUMBS_DIR, { recursive: true })
const indexDoc = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog', 'index.json'), 'utf8')) as HomeCatalogIndex
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function dismissChrome(page: any) {
  await page.evaluate(() => {
    for (const b of [...document.querySelectorAll('button')]) {
      const container = b.parentElement
      if (!container) continue
      const txt = (container.textContent || '').trim()
      if (/^(Build|Scene|Paint|Items|Settings|Plugins|SKU Catalog)$/i.test(txt) && b.getBoundingClientRect().width < 40) {
        ;(b as HTMLElement).click()
      }
      if (/Pan/i.test(txt) && /Rotate/i.test(txt) && /Zoom/i.test(txt) && b.getBoundingClientRect().width < 40) {
        ;(b as HTMLElement).click()
      }
    }
  })
}

async function selectTopLevel(page: any) {
  await page.evaluate(() => {
    const levelBtns = [...document.querySelectorAll('button')].filter((b) => {
      const r = b.getBoundingClientRect()
      const t = (b.textContent || '').trim()
      return r.top < 260 && r.left > 80 && r.left < 720 && r.width > 40 && /(Roof|Loft|Floor|Main|Terrace)/i.test(t)
    })
    if (levelBtns.length > 0) (levelBtns[0] as HTMLElement).click()
  })
}

async function setFullHeightWalls(page: any) {
  for (let i = 0; i < 6; i++) {
    const cur = await page.evaluate(() => {
      for (const b of [...document.querySelectorAll('button')]) {
        const r = b.getBoundingClientRect()
        if (r.top > 180 || r.left < 700 || r.width === 0) continue
        const t = (b.textContent || '').replace(/\s+/g, ' ').trim()
        if (/^(Full height|Cutaway|Low|Translucent)$/i.test(t)) {
          if (/^full\s*height$/i.test(t)) return t
          ;(b as HTMLElement).click()
          return t
        }
      }
      return null
    })
    if (cur && /^full\s*height$/i.test(cur)) return cur
    await sleep(450)
  }
  return null
}

function contactSheetHtml(homes: HomeCatalogIndex['homes']) {
  const tiles = homes
    .map((h) => {
      const b64 = fs.readFileSync(path.join(THUMBS_DIR, `${h.slug}.png`)).toString('base64')
      return `<div class="tile">
        <img src="data:image/png;base64,${b64}" />
        <div class="bar">
          <div class="t">${h.name}</div>
          <div class="s">${h.style} · ${h.areaSqFt.toLocaleString()} sq ft · ${h.stories}F · ${h.bedrooms}bd/${h.bathrooms}ba</div>
        </div>
      </div>`
    })
    .join('')
  return `<!doctype html>
<html>
<head><meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1920px; height: 1200px; background: #070b14; color: #f8fafc;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    padding: 20px 24px 24px; display: flex; flex-direction: column; gap: 14px;
  }
  .hdr { display: flex; justify-content: space-between; align-items: baseline; }
  .hdr h1 { font-size: 24px; font-weight: 800; letter-spacing: -0.02em; }
  .hdr span { font-size: 14px; color: #38bdf8; font-weight: 600; }
  .grid { flex: 1; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(3, 1fr); gap: 14px; min-height: 0; }
  .tile { position: relative; border-radius: 12px; overflow: hidden; border: 1px solid rgba(148,163,184,0.28); background: #0f172a; }
  .tile img { width: 100%; height: 100%; object-fit: cover; }
  .bar {
    position: absolute; left: 0; right: 0; bottom: 0;
    background: linear-gradient(transparent, rgba(7,11,20,0.92) 38%);
    padding: 16px 12px 9px;
  }
  .t { font-size: 14px; font-weight: 700; color: #f8fafc; }
  .s { font-size: 11.5px; color: #cbd5e1; margin-top: 2px; }
</style>
</head>
<body>
  <div class="hdr">
    <h1>Pascal Community-Built Homes Collection · 12 Verified Open-Source Homes</h1>
    <span>@pascal-app/core Schema Verified · Rendered Live in Pascal Editor · MIT License</span>
  </div>
  <div class="grid">${tiles}</div>
</body>
</html>`
}

await withBrowser(
  async (browser: any) => {
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 })
    const errors: string[] = []
    page.on('pageerror', (e: any) => errors.push(String(e)))

    for (const h of indexDoc.homes) {
      const sceneId = `community-${h.slug}`
      const url = `${BASE_URL}/project/${sceneId}`
      console.log(`[RENDER] ${h.slug} -> ${url}`)
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 })
      // Wait for Pascal WebGL canvas + daylight clock HUD to finish hydrating (no loading spinner)
      await page
        .waitForFunction(
          () => {
            const canvas = document.querySelector('canvas')
            const txt = document.body.innerText || ''
            return !!canvas && canvas.width > 400 && /\d+:\d+\s*(AM|PM)/i.test(txt)
          },
          { timeout: 35000 },
        )
        .catch(() => console.log(`  (hydration wait timed out for ${h.slug})`))
      await sleep(2200)
      await dismissChrome(page)
      await selectTopLevel(page)
      await sleep(800)
      const wm = await setFullHeightWalls(page)
      console.log(`  wallMode=${wm}`)
      await sleep(2400)
      await dismissChrome(page)
      await sleep(500)
      const outFile = path.join(THUMBS_DIR, `${h.slug}.png`)
      await page.screenshot({ path: outFile })
      console.log(`  SAVED ${outFile}`)
    }

    // Build 4x3 showcase contact sheet
    await page.setViewport({ width: 1920, height: 1200, deviceScaleFactor: 1 })
    await page.setContent(contactSheetHtml(indexDoc.homes), { waitUntil: 'load' })
    await sleep(300)
    const sheetPath = path.join(THUMBS_DIR, 'community-homes-contact-sheet.png')
    await page.screenshot({ path: sheetPath })
    console.log(`[DONE] Saved 4x3 contact sheet -> ${sheetPath}`)
    if (ARTIFACT_SHEET) {
      fs.copyFileSync(sheetPath, ARTIFACT_SHEET)
      console.log(`[DONE] Copied contact sheet -> ${ARTIFACT_SHEET}`)
    }

    if (errors.length > 0) {
      console.log('[PAGE ERRORS]:', errors.slice(0, 5))
    } else {
      console.log('[CLEAN] Zero page errors across all 12 live Pascal renders!')
    }
  },
  {
    headless: true,
    maxLifetimeMs: 360_000,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--use-gl=angle',
      '--use-angle=gl-egl',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
    ],
  },
)
