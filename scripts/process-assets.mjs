import sharp from 'sharp'
import { mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const raw = '_audit/raw'
const img = 'public/img'
const video = 'public/video'
mkdirSync(img, { recursive: true })
mkdirSync(join(img, 'partners'), { recursive: true })
mkdirSync(join(img, 'brands'), { recursive: true })
mkdirSync(join(img, 'products'), { recursive: true })
mkdirSync(video, { recursive: true })

async function webp(src, dest, width) {
  if (!existsSync(src)) {
    console.warn('missing', src)
    return
  }
  let pipeline = sharp(src).rotate()
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true })
  await pipeline.webp({ quality: 78 }).toFile(dest)
  console.log('→', dest)
}

const map = [
  ['viktoriya_belyj_1.png', 'logo-white.webp', 512],
  ['cropped-favicon.png', 'favicon.png', 192],
  ['victoria/favicon.png', 'favicon.png', 192],
  ['avacha_logo.png', 'brands/avacha.webp', 480],
  ['korsakov-min.png', 'brands/korsakov.webp', 480],
  ['logo_red-gold-min.png', 'brands/red-gold.webp', 480],
  ['avacha_brand3-min.jpg', 'avacha-cover.webp', 1400],
  ['korsakov_bg2.jpg', 'korsakov-cover.webp', 1400],
  ['kz_bg2-min.jpg', 'red-gold-cover.webp', 1400],
  ['ENloOW4d1Ck.jpg', 'og-cover.webp', 1200],
  ['ab82659ed88ca5033db823b9c396dab8.jpg', 'home-taste.webp', 1200],
  ['v_foto19.jpg', 'home-about.webp', 1200],
  ['v_foto26-min.png', 'about-hero.webp', 1200],
  ['v_foto55-min.jpg', 'coop-hero.webp', 1200],
  ['scenic-view-sea-against-cloudy-sky.jpg', 'hero-poster.webp', 1600],
  ['v_bg11-1.jpg', 'press-avacha.webp', 1200],
  // retail
  ['log15-pxdwa0b1shq3eac64zb9mw6h8jj0nipx74e53uzlu4.png', 'partners/vkusvill.webp', 320],
  ['log16-pxdwa0b1shq3eac64zb9mw6h8jj0nipx74e53uzlu4.png', 'partners/bristol.webp', 320],
  ['log10-pxdwa18vzbrdpwaszhpw7dxxtxedv7tnj91ml4y7nw.png', 'partners/dixy.webp', 320],
  ['log8-pxdwa18vzbrdpwaszhpw7dxxtxedv7tnj91ml4y7nw.png', 'partners/atak.webp', 320],
  ['log18-pxdwa18vzbrdpwaszhpw7dxxtxedv7tnj91ml4y7nw.png', 'partners/pyaterochka.webp', 320],
  ['magnit.png', 'partners/magnit.webp', 320],
  ['spar.png', 'partners/spar.webp', 320],
  ['yarche.png', 'partners/yarche.webp', 320],
  ['da.png', 'partners/da.webp', 320],
  ['ashan.png', 'partners/ashan.webp', 320],
  ['ozon.png', 'partners/ozon.webp', 320],
  // producers
  ['logo_vb.png', 'partners/vb.webp', 320],
  ['logo_m.png', 'partners/maximovsky.webp', 320],
  ['logo_kib.png', 'partners/bekerev.webp', 320],
  ['logo_ul.png', 'partners/ukinsky.webp', 320],
  ['logo_v.png', 'partners/vyvenskoe.webp', 320],
  ['logo_kmp.png', 'partners/kmp.webp', 320],
  ['logo_b.png', 'partners/belorechensk.webp', 320],
  ['logo_h.png', 'partners/hairyuzovsky.webp', 320],
]

for (const [srcName, dest, w] of map) {
  const src = join(raw, srcName.includes('/') ? srcName.split('/').pop() : srcName)
  // favicon special cases
  const candidates = [join(raw, srcName.split('/').pop()), join(raw, srcName)]
  const found = candidates.find((c) => existsSync(c))
  if (!found) {
    console.warn('skip', srcName)
    continue
  }
  if (dest.endsWith('.png')) {
    await sharp(found).resize({ width: w, withoutEnlargement: true }).png().toFile(join(img, dest))
  } else {
    await webp(found, join(img, dest), w)
  }
}

// product photos → public/img/products keep basename as webp
for (const f of readdirSync(raw)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue
  const lower = f.toLowerCase()
  if (
    /avacha_|korsakov|kz_|ikra|caviar|fish|forel|nerka|keta|gorbusha|balik|ryba_kz|mintay|paltus|treska|korushka/.test(
      lower,
    )
  ) {
    const out = join(img, 'products', f.replace(/\.(jpe?g|png)$/i, '.webp'))
    await webp(join(raw, f), out, 640)
  }
}

for (const v of ['video_v1.mp4', 'victoria_video_mob.mp4']) {
  if (existsSync(join(raw, v))) copyFileSync(join(raw, v), join(video, v === 'video_v1.mp4' ? 'hero.mp4' : 'hero-mobile.mp4'))
}

console.log('assets ready')
