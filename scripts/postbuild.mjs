import { readFileSync, writeFileSync, copyFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const SITE = (process.env.VITE_SITE_URL || 'https://v-seafood.ru').replace(/\/$/, '')
const PROD = ['v-seafood.ru', 'www.v-seafood.ru'].includes(new URL(SITE).hostname)
const dist = 'dist'

const skip = new Set(['thanks', '404', 'en/thanks'])
const routes = []
function walk(dir, rel = '') {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (!statSync(p).isDirectory() || f === 'assets' || f === 'img' || f === 'video') continue
    const route = `${rel}/${f}/`
    if (existsSync(join(p, 'index.html')) && ![...skip].some((s) => route.includes(`/${s}/`) || route.endsWith(`/${s}/`))) {
      routes.push(route)
    }
    walk(p, `${rel}/${f}`)
  }
}
walk(dist)
routes.unshift('/')

const today = new Date().toISOString().slice(0, 10)
const prio = (r) => (r === '/' || r === '/en/' ? '1.0' : r.includes('/products/') ? '0.9' : '0.7')
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod><priority>${prio(r)}</priority></url>`)
  .join('\n')}\n</urlset>\n`
writeFileSync(join(dist, 'sitemap.xml'), xml)

writeFileSync(
  join(dist, 'robots.txt'),
  PROD
    ? `User-agent: *\nAllow: /\nDisallow: /thanks/\nDisallow: /en/thanks/\n\nSitemap: ${SITE}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`,
)

if (existsSync(join(dist, '404', 'index.html'))) copyFileSync(join(dist, '404', 'index.html'), join(dist, '404.html'))
else if (existsSync(join(dist, 'index.html'))) copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))

if (process.env.CNAME) writeFileSync(join(dist, 'CNAME'), process.env.CNAME + '\n')
writeFileSync(join(dist, '.nojekyll'), '')
console.log(`sitemap: ${routes.length} pages, robots: ${PROD ? 'open' : 'closed (staging)'}`)
await import('./seo-extras.mjs')
