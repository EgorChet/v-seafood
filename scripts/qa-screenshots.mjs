import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, existsSync, readFileSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { createServer } from 'node:http'

const ROOT = process.cwd()
const DIST = join(ROOT, 'dist')
const OUT = join(ROOT, '_qa', 'screens')
const WIDTHS = process.env.QA_WIDTHS ? process.env.QA_WIDTHS.split(',').map(Number) : [360, 390, 430, 768, 1024, 1280, 1440, 1920]
const ROUTES = process.env.QA_ROUTES
  ? process.env.QA_ROUTES.split(',')
  : [
      '/',
      '/about',
      '/products',
      '/products/avacha',
      '/products/korsakov',
      '/products/krasnoe-zoloto',
      '/cooperation',
      '/career',
      '/press',
      '/press/avacha-lightly-salted-line',
      '/contacts',
      '/privacy',
      '/thanks',
      '/en/',
      '/en/about',
      '/en/products',
      '/en/products/avacha',
      '/en/cooperation',
      '/en/contacts',
    ]

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
}

function serveDist(port = 4173) {
  const server = createServer((req, res) => {
    let url = decodeURIComponent((req.url || '/').split('?')[0])
    if (url.endsWith('/')) url += 'index.html'
    let file = join(DIST, url)
    if (!existsSync(file) || (existsSync(file) && statSync(file).isDirectory())) {
      const nested = join(DIST, url.replace(/\/?$/, ''), 'index.html')
      if (existsSync(nested)) file = nested
      else if (existsSync(join(DIST, '404.html'))) file = join(DIST, '404.html')
      else {
        res.writeHead(404)
        res.end('404')
        return
      }
    }
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' })
    res.end(readFileSync(file))
  })
  return new Promise((resolve) => server.listen(port, () => resolve(server)))
}

async function measure(page) {
  return page.evaluate(() => {
    const issues = []
    if (document.documentElement.scrollWidth > window.innerWidth + 1) {
      issues.push(`h-scroll: ${document.documentElement.scrollWidth}>${window.innerWidth}`)
    }
    const small = [...document.querySelectorAll('a.btn, button.btn, .burger, .lang-switch, .float-cta__inner')].filter((el) => {
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44)
    })
    if (small.length) issues.push(`small-cta: ${small.length}`)

    const broken = [...document.images].filter((img) => img.complete && img.naturalWidth === 0)
    if (broken.length) issues.push(`broken-imgs: ${broken.length}`)

    const float = document.querySelector('.float-cta:not(.is-hidden)')
    const leads = [...document.querySelectorAll('main .lead, main .js-primary-cta')]
    if (float) {
      const a = float.getBoundingClientRect()
      for (const lead of leads) {
        const b = lead.getBoundingClientRect()
        const overlap = !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom)
        if (overlap) {
          issues.push('float-over-cta')
          break
        }
      }
    }

    const h1 = document.querySelectorAll('h1')
    if (h1.length !== 1) issues.push(`h1-count=${h1.length}`)

    // logo contrast heuristic on solid header
    const header = document.querySelector('.site-header')
    if (header && !header.classList.contains('is-solid') && !header.classList.contains('is-home')) {
      issues.push('header-not-solid-on-inner')
    }

    return { title: document.title, issues }
  })
}

mkdirSync(OUT, { recursive: true })
const server = await serveDist(4173)
const browser = await chromium.launch()
const report = []

for (const width of WIDTHS) {
  for (const route of ROUTES) {
    const page = await browser.newPage({
      viewport: { width, height: width <= 430 ? 844 : 900 },
      deviceScaleFactor: width <= 430 ? 2 : 1,
    })
    const logs = []
    page.on('console', (m) => {
      if (m.type() === 'error') logs.push(m.text())
    })
    page.on('pageerror', (e) => logs.push(e.message))
    try {
      const res = await page.goto(`http://127.0.0.1:4173${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 })
      await page.evaluate(() => document.getElementById('loader')?.remove())
      await new Promise((r) => setTimeout(r, 250))
      // sample scrolled state on home
      if (route === '/' || route === '/en/') {
        await page.evaluate(() => window.scrollTo(0, 600))
        await new Promise((r) => setTimeout(r, 200))
      }
      const slug = `${width}${route.replace(/\//g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '') || 'home'}`
      await page.screenshot({ path: join(OUT, `${slug}.png`), fullPage: true })
      const m = await measure(page)
      const status = res && res.ok() ? 'ok' : `http-${res?.status()}`
      report.push({ width, route, status, ...m, console: logs.slice(0, 10) })
      process.stdout.write('.')
    } catch (e) {
      report.push({ width, route, status: 'error', error: String(e), issues: [], console: logs })
      process.stdout.write('E')
    }
    await page.close()
  }
}

await browser.close()
server.close()
const defects = report.filter((r) => (r.issues && r.issues.length) || r.status !== 'ok' || (r.console && r.console.length))
writeFileSync(join(ROOT, '_qa', 'report.json'), JSON.stringify({ at: new Date().toISOString(), total: report.length, defects: defects.length, report }, null, 2))
writeFileSync(
  join(ROOT, '_qa', 'DEFECTS.md'),
  `# QA defects\n\nshots=${report.length} defects=${defects.length}\n\n` +
    defects.map((d) => `## ${d.width} ${d.route}\n${(d.issues || []).map((i) => `- ${i}`).join('\n')}\n${(d.console || []).map((c) => `- console: ${c}`).join('\n')}\n`).join('\n'),
)
console.log(`\nQA done shots=${report.length} defects=${defects.length}`)
const counts = {}
for (const d of defects) for (const i of d.issues || []) counts[i] = (counts[i] || 0) + 1
console.log(JSON.stringify(counts, null, 2))
