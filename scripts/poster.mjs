import sharp from 'sharp'
const D='/tmp/claude-0/s/837213160862/scratchpad/'
await sharp(D+'hf.png').resize({width:1600}).webp({quality:80}).toFile('../public/img/hero-poster.webp')
await sharp(D+'hfm.png').resize({width:800}).webp({quality:80}).toFile('../public/img/hero-poster-mobile.webp')
