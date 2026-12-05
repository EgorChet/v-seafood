/**
 * One-shot: fuzzy-match products.json entries to public/img/products/*.webp
 * Run: node scripts/map-product-images.mjs [--write]
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const productsPath = path.join(root, 'src/data/products.json')
const imgDir = path.join(root, 'public/img/products')

const DECORATIVE = /(?:^|_)(?:bg\d*|bg|logo|brand\d*|fish_en|redcaviar_en|_en\.webp$)/i
const GENERIC_SKIP = /^(?:v_fish|v_caviar|v_red|forel2|keta2|nerka2|gorbusha[24]|korsakov-min|korsakov_180-min|forel\.webp|keta\.webp)$/i

const SPECIES = [
  ['палтус', 'paltus'],
  ['горбуш', 'gorbush'],
  ['форел', 'forel'],
  ['нерк', 'nerka'],
  ['кет', 'keta'],
  ['корюшк', 'korushk'],
  ['минта', 'mintay'],
  ['треск', 'tresk'],
  ['сельд', 'seld'],
  ['лососев', 'losos'],
]

function tokensFromName(name) {
  const n = name.toLowerCase()
  const out = new Set()
  for (const [ru, lat] of SPECIES) {
    if (n.includes(ru)) out.add(lat)
  }
  if (/\bикра\b/i.test(name)) out.add('ikra')
  if (/ломтик/i.test(name)) {
    out.add('lomtik')
    out.add('lomtiki')
  }
  if (/филе/i.test(name) || /кусок/i.test(name)) out.add('kz')
  if (/слабосол/i.test(name)) out.add('ss')
  if (/холодн/i.test(name) || /копчен/i.test(name)) out.add('hk')
  if (/вялен/i.test(name)) {
    out.add('vyalen')
    out.add('vyalenaya')
  }
  if (/палочк/i.test(name)) out.add('palochki')
  if (/структур/i.test(name)) out.add('struktur')
  if (/имитир/i.test(name)) out.add('imit')
  if (/черн/i.test(name)) out.add('chern')
  if (/пробойн|частиков/i.test(name)) {
    out.add('chast')
    out.add('prob')
  }
  if (/зернист/i.test(name)) out.add('zern')
  if (/балык/i.test(name)) out.add('balik')
  return out
}

function weightsFromProduct(weight) {
  const nums = [...String(weight).matchAll(/\d+/g)].map((m) => Number(m[0]))
  return [...new Set(nums)]
}

function brandAllowsFile(brand, base) {
  const b = base.toLowerCase()
  if (brand === 'korsakov') {
    return b.includes('korsakov') || /^\d+g_korsakov/.test(b)
  }
  if (brand === 'krasnoe-zoloto') {
    if (b.includes('korsakov') || b.includes('avacha')) return false
    return b.includes('_kz_') || b.startsWith('ryba_kz') || b.startsWith('balik_')
  }
  // avacha — fish SKUs often share forel_kz_* / forel_lomtiki* assets with Красное Золото
  if (b.includes('korsakov')) return false
  if (b.includes('avacha')) return true
  if (b.startsWith('ikra_') && !b.includes('korsakov')) return true
  if (/^(forel|nerka|keta|gorbusha|korushka|ikra_)/.test(b)) return true
  if (b.startsWith('balik_')) return true
  return false
}

function primarySpeciesKey(name) {
  const n = name.toLowerCase()
  for (const [ru, lat] of SPECIES) {
    if (n.includes(ru)) return lat
  }
  return null
}

function stemHasSpecies(stem, key) {
  if (!key) return true
  if (key === 'keta') return /keta|kety/.test(stem)
  if (key === 'gorbush') return /gorbush/.test(stem)
  if (key === 'tresk') return /tresk/.test(stem)
  return stem.includes(key)
}

function stemFishMarkers(stem) {
  const keys = ['forel', 'nerka', 'keta', 'kety', 'gorbush', 'paltus', 'mintay', 'tresk', 'seld', 'korushk']
  return keys.filter((k) => stem.includes(k))
}

function isDecorative(base) {
  const stem = base.replace(/\.webp$/i, '')
  if (DECORATIVE.test(stem)) return true
  if (GENERIC_SKIP.test(stem)) return true
  if (/fish_en|redcaviar_en/.test(stem)) return true
  return false
}

function scoreMatch(product, base) {
  if (isDecorative(base)) return -Infinity
  if (!brandAllowsFile(product.brand, base)) return -Infinity

  const stem = base.replace(/\.webp$/i, '').toLowerCase()
  const nameTokens = tokensFromName(product.name)
  const weights = weightsFromProduct(product.weight)
  const n = product.name.toLowerCase()
  const species = primarySpeciesKey(product.name)
  let score = 0

  const craft = stem.match(/^(\d+)g_korsakov/)
  if (craft) {
    const jarW = Number(craft[1])
    const pw = weights[0]
    if (pw && jarW !== pw) score -= 70
    else if (pw && jarW === pw) score += 45
  }

  if (n.includes('икра')) {
    const korsakovCraft = product.brand === 'korsakov' && /^\d+g_korsakov/.test(stem)
    const ikraAsset = /ikra|avacha_ikra|avacha-\d+g-keta|avacha_paltus/.test(stem) || korsakovCraft
    if (!ikraAsset) score -= 120
  }

  if (species) {
    const markers = stemFishMarkers(stem)
    if (markers.length && !stemHasSpecies(stem, species)) score -= 90
    else if (stemHasSpecies(stem, species) && !n.includes('икра')) score += 35
  }

  if (product.brand === 'avacha' && /^(forel|nerka|keta|gorbusha)_lomtiki\d+/.test(stem)) score += 12
  if (product.brand === 'avacha' && species && !n.includes('икра') && stem.includes('_kz_')) score -= 8
  if (product.brand === 'krasnoe-zoloto' && !stem.includes('_kz_') && !stem.startsWith('balik_')) score -= 40

  if (/минта/.test(n) && /вялен/.test(n) && stem.includes('vyalenaya')) score += 40
  if (/палочк/.test(n) && stem.includes('forel') && !stem.includes('ikra')) score += 25
  if (/сельд/.test(n) && stem.includes('seldi')) score += 40

  for (const t of nameTokens) {
    if (stem.includes(t)) score += 12
  }

  // Caviar species in ikra filenames
  if (n.includes('икра') && n.includes('горбуш')) {
    if (stem.includes('gorbush')) score += 25
  }
  if (n.includes('икра') && n.includes('кет')) {
    if (stem.includes('keta') || stem.includes('kety')) score += 25
  }
  if (n.includes('икра') && n.includes('форел')) {
    if (stem.includes('forel')) score += 25
  }
  if (n.includes('икра') && n.includes('нерк')) {
    if (stem.includes('nerka')) score += 25
  }

  const primaryWeight = weights[0]
  for (const w of weights) {
    const ws = String(w)
    if (stem.includes(`_${ws}_`) || stem.includes(`_${ws}-`) || stem.match(new RegExp(`${ws}g`))) score += 22
    else if (stem.includes(ws)) score += 6
  }
  if (primaryWeight && !stem.includes(String(primaryWeight)) && !craft) score -= 8
  if (n.includes('икра') && primaryWeight === 130 && stem.includes('130')) score += 30

  // Penalize wrong processing / species
  if (nameTokens.has('palochki') && stem.includes('paltus')) score -= 50
  if (nameTokens.has('ss') && stem.includes('_hk_')) score -= 55
  if (nameTokens.has('hk') && stem.includes('_ss_')) score -= 55
  if (nameTokens.has('lomtiki') && stem.includes('_kz_') && !stem.includes('lomtiki')) score -= 15
  if (!n.includes('икра') && /avacha_ikra|ikra_/.test(stem) && !/vyalenaya/.test(stem)) score -= 20
  if (n.includes('икра') && stem.includes('avacha_200')) score -= 40
  if (/филе|кусок/.test(n) && stem.includes('lomtiki') && !stem.includes('kz')) score -= 25
  if (/имитир/.test(n) && /красн/i.test(product.name) && stem.includes('chern')) score -= 25

  if (stem.includes('ikra') && n.includes('икра')) score += 5

  // Slight penalty for very short/generic stems
  if (stem.length < 8) score -= 5

  return score
}

function pickImage(product, files) {
  let best = null
  let bestScore = 0
  for (const f of files) {
    const s = scoreMatch(product, f)
    if (s > bestScore) {
      bestScore = s
      best = f
    }
  }
  if (bestScore < 15) return null
  return `products/${best}`
}

const write = process.argv.includes('--write')
const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'))
const files = fs.readdirSync(imgDir).filter((f) => f.endsWith('.webp'))

const unmatched = []
let matched = 0

/** Exact fallbacks when fuzzy match fails or assets are generic jars */
const MANUAL = [
  { brand: 'avacha', weight: '150 г', name: 'Кета филе кусок слабосоленый', image: 'products/avacha_keta1.webp' },
  { brand: 'avacha', weight: '70 г', name: 'Кета кусочки на коже холодного копчения', image: 'products/keta_kz_lomtiki_hk_100_153.webp' },
  { brand: 'avacha', weight: '50 / 80 г', name: 'Палочки форели вяленые', image: 'products/avacha_forel.webp' },
  { brand: 'avacha', weight: '80 г', name: 'Икра кеты "Авача"', image: 'products/ikra_kety_avacha_80.webp' },
  { brand: 'avacha', weight: '140 г', name: 'Икра горбуши "Авача"', image: 'products/avacha_ikra140-min.webp' },
  { brand: 'avacha', weight: '130 г', name: 'Икра лососевая "Авача"', image: 'products/avacha_ikra_st_new2_95-min.webp' },
  { brand: 'avacha', weight: '130 г', name: 'Икра сельди деликатесная соленая', image: 'products/ikra_seldi_avacha1.webp' },
  { brand: 'avacha', weight: '200 г', name: 'Икра "Имитированная" красная СТМ', image: 'products/avacha_ikra_chern_imit_ctm_200-1.webp' },
]

function manualImage(p) {
  const hit = MANUAL.find((m) => m.brand === p.brand && m.name === p.name && m.weight === p.weight)
  return hit?.image ?? null
}

const updated = products.map((p) => {
  let image = manualImage(p) || pickImage(p, files)
  if (image) {
    matched++
    return { ...p, image }
  }
  unmatched.push({ brand: p.brand, name: p.name, weight: p.weight })
  return p
})

console.log(`Matched ${matched}/${products.length}`)
if (unmatched.length) {
  console.log('\nUnmatched:')
  for (const u of unmatched) console.log(`  [${u.brand}] ${u.name} (${u.weight})`)
}

if (write) {
  fs.writeFileSync(productsPath, JSON.stringify(updated, null, 1) + '\n', 'utf8')
  console.log('\nWrote', productsPath)
} else {
  console.log('\nDry run — pass --write to update products.json')
  for (const p of updated.filter((x) => x.image)) {
    console.log(`  ${p.name.slice(0, 40)} → ${p.image}`)
  }
}