import sharp from 'sharp'
const D='/tmp/claude-0/s/837213160862/scratchpad/coopimg/'
const m={'v_foto55-min.jpg':[700,'p-red'],'v_foto53-min.jpg':[700,'p-caviar'],'v_foto47-1.jpg':[700,'p-salted'],'v_foto498-min.jpg':[700,'p-dried'],'v_bg11-1.jpg':[1920,'price-bg'],'v_price1-1.png':[600,'price-cover'],'v_foto21-1.jpg':[1920,'why-bg']}
for (const [f,[w,n]] of Object.entries(m)) await sharp(D+f).resize({width:w,withoutEnlargement:true}).webp({quality:84}).toFile(`../public/img/coop/${n}.webp`)
