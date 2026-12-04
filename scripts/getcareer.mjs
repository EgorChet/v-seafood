import sharp from 'sharp'
const D='/tmp/claude-0/s/837213160862/scratchpad/careerimg/'
const files={'v_foto23-1.jpg':[1920,'hero'],'230.jpg':[1600,'photo'],'growth.png':[128,'growth'],'wallet.png':[128,'wallet'],'business.png':[128,'business'],'success.png':[128,'success'],'team-building.png':[128,'team'],'star.png':[128,'star']}
for (const [f,[w,n]] of Object.entries(files)) await sharp(D+f).resize({width:w,withoutEnlargement:true}).webp({quality:84}).toFile(`../public/img/career/${n}.webp`)
