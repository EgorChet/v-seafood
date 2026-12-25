// Кадры фонов для телефона: node scripts/mobile-crops.mjs
// Высокий фон на телефоне показывает только середину широкого фото, остальное скачивается зря.
// Вырезаем видимую часть без уменьшения высоты: резкость та же, файл меньше в 1,5–2 раза.
// Кадр грузится, только когда окно не шире 719 px и вытянуто по высоте (PhotoBg.vue).
// pos: горизонтальное object-position из стилей; кадр режется так, что видимая часть совпадает.
import sharp from 'sharp'
import { statSync } from 'node:fs'

const jobs = [
  // [файл, pos %, отношение сторон кадра]
  ['photos/avacha-hero', 50, 0.8],
  ['photos/caviar-dark', 72, 0.8],
  ['photos/kz-salmon', 88, 0.8],
  ...['fish-teal', 'dried', 'jars', 'caviar-bg', 'gold-board', 'kz-smoked'].map((n) => [`photos/${n}`, 72, 1]),
  ['career/hero', 50, 1.6],
  ['coop/price-bg', 50, 0.8, 60], // под затемнением, непрозрачность 0.38
]
for (const [name, pos, ratio, quality = 82] of jobs) {
  const src = `public/img/${name}.webp`
  const { width, height } = await sharp(src).metadata()
  const w = Math.min(width, Math.round(height * ratio))
  const out = `public/img/${name}-m.webp`
  await sharp(src).extract({ left: Math.round(((width - w) * pos) / 100), top: 0, width: w, height }).webp({ quality, effort: 6 }).toFile(out)
  console.log(name, `${width}x${height} → ${w}x${height}`, `${statSync(src).size >> 10} → ${statSync(out).size >> 10} КБ`)
}
// логотипы шапки, подвала и меню: показываются высотой до 78 px, хватает тройного запаса
for (const [name, h] of [['logo-white', 234], ['brands/avacha', 204], ['brands/korsakov', 204], ['brands/red-gold', 204]]) {
  const src = `public/img/${name}.webp`, out = `public/img/${name}-sm.webp`
  await sharp(src).resize({ height: h }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(out)
  console.log(name, `${statSync(src).size >> 10} → ${statSync(out).size >> 10} КБ`)
}
