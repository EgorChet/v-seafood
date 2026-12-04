import sharp from 'sharp'
const m = await sharp('/tmp/claude-0/s/837213160862/scratchpad/vf45.png').metadata(); console.log(m.width, m.height)
await sharp('/tmp/claude-0/s/837213160862/scratchpad/vf45.png').resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 86 }).toFile('../public/img/products/v_foto45-1.webp')
