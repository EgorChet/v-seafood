import sharp from 'sharp'
await sharp('/tmp/claude-0/s/837213160862/scratchpad/sock.png').resize({width:700,withoutEnlargement:true}).webp({quality:86}).toFile('../public/img/products/sockeye_salmon-1.webp')
