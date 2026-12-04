import sharp from 'sharp'
const D='/tmp/claude-0/s/837213160862/scratchpad/aboutimg/'
const m={'v_foto34-1.jpg':[1400,'video-poster'],'scenic-view-sea-against-cloudy-sky.jpg':[1920,'leaders-bg'],'v_foto26-min.png':[900,'slide1'],'v_foto40-min.png':[900,'slide2'],'v_foto37_1.png':[900,'slide3'],'water-waves.png':[96,'waves'],'v_foto41.jpg':[1000,'val1'],'v_foto45.jpg':[1000,'val2'],'v_foto46.jpg':[1000,'val3'],'v_foto42.jpg':[1000,'val4']}
for (const [f,[w,n]] of Object.entries(m)) await sharp(D+f).resize({width:w,withoutEnlargement:true}).webp({quality:84}).toFile(`../public/img/about/${n}.webp`)
