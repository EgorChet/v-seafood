// Картинки каталога и визуальные блоки. Всё, что можно сопоставить с фото упаковки, получает фото.
const P = (f) => `products/${f}.webp`

const fish = (n) => (/форел/i.test(n) ? 'forel' : /нерк/i.test(n) ? 'nerka' : /горбуш/i.test(n) ? 'gorbusha' : /кет/i.test(n) ? 'keta' : '')

export function productImage(p) {
  if (p.image) return p.image // точное соответствие со старым сайтом
  const n = p.name
  const w = parseInt(p.weight, 10)
  const f = fish(n)
  const slices = /ломтик/i.test(n)
  if (p.brand === 'korsakov') {
    const sp = { 'горбуш': 'gorbushi', 'кет': 'keta', 'форел': 'forel', 'нерк': 'nerka' }
    const key = Object.keys(sp).find((k) => new RegExp(k, 'i').test(n))
    if (w === 80 || w === 90) return P(`ikra_${key ? sp[key] : 'keta'}_korsakov_${w}_153`)
    return P(`${[160, 180, 280, 450].includes(w) ? w : 180}g_korsakov_153`)
  }
  if (p.brand === 'krasnoe-zoloto') {
    const sp = f === 'gorbusha' || f === 'keta' || f === 'nerka' || f === 'forel' ? f : 'forel'
    const smoke = /копчен/i.test(n) ? 'hk' : 'ss'
    if (sp === 'keta' && smoke === 'ss') return P('keta_lomtiki100')
    if (sp === 'nerka' && smoke === 'hk' && !slices) return P('nerka_kz_hk_150_153-1')
    return P(slices ? `${sp}_kz_lomtiki_${smoke}_100_153` : `${sp}_kz_${smoke}_150_153`)
  }
  // Авача
  if (/Балык горбуш/i.test(n)) return P('balik_gorbusha-min')
  if (/Балык нерк/i.test(n)) return P('balik_nerka-min')
  if (/кусочки на коже/i.test(n)) return P('keta2')
  if (/корюшк/i.test(n)) return P('korushka_300')
  if (/Палочки/i.test(n)) return P('forel2-1')
  if (/минтая вялен/i.test(n)) return P('ikra_vyalenaya')
  if (/минтая пробойн/i.test(n)) return P('avacha_chast_ikra_mintay2_130')
  if (/трески/i.test(n)) return P('avacha_chast_ikra_treska2_130')
  if (/палтуса пробойн/i.test(n)) return P('avacha_chast_ikra_paltus2_100')
  if (/палтуса/i.test(n)) return P('avacha_paltus_new_80-min')
  if (/сельди/i.test(n)) return P('ikra_seldi_avacha1')
  if (/Имитированн.+черн/i.test(n)) return P('avacha_ikra_chern_imit_ctm_200-1')
  if (/Имитированн/i.test(n)) return P('avacha_200-min')
  if (/Структурирован/i.test(n)) return w >= 95 ? P('avacha_ikra_st_new2_95-min') : P('ikra_lososevaya_struktur_avacha_80')
  if (/Икра/i.test(n)) {
    if (w >= 500) return P('avacha_ikra_new_500-min')
    if (w >= 250) return P('avacha_ikra_new_250-min')
    if (w === 80 && /кет/i.test(n)) return P('ikra_kety_avacha_80')
    if (w === 90) return P('ikra_gorbushi_avacha_90')
    if (w === 95) return P('avacha_ikra_new2_95-min')
    return P('avacha_ikra140-min')
  }
  if (f === 'forel') return P(slices ? 'forel_lomtiki100' : 'avacha_forel')
  if (f === 'nerka') return P(slices ? 'nerka_lomtiki100' : 'nerka2')
  if (f === 'gorbusha') return P(slices ? 'gorbusha_lomtiki100' : 'gorbusha2-1')
  if (f === 'keta') return P(slices ? 'keta_lomtiki100' : 'keta')
  return P('avacha_brand3-min')
}

export function productKind(p) {
  return /икра/i.test(p.name) && !/Палочки/i.test(p.name) ? 'caviar' : 'fish'
}

/** Красная (лососёвая) икра: зернистая, без имитированной и структурированной — как в разделах бренда. */
export const isRedCaviar = (p) => productKind(p) === 'caviar' && (p.brand === 'korsakov' || /"Авача"/.test(p.name))

export const brandVisuals = {
  avacha: {
    bg: 'photos/avacha-hero.webp',
    accent: '#2f7fd1', logoBg: 'transparent', shade: 'linear-gradient(90deg, #163851 40%, rgba(23,23,23,0) 70%)', pos: 'top center', posM: 'top center',
    tag: { ru: 'Солёная рыба · красная икра', en: 'Salted fish · red caviar' },
    cta: { ru: 'Смотреть продукцию', en: 'View products' },
  },
  korsakov: {
    bg: 'photos/caviar-dark.webp',
    accent: '#b3262f', logoBg: 'transparent', shade: 'linear-gradient(90deg, #1e2023 40%, rgba(23,23,23,0) 70%)', pos: 'top center', posM: '72% center',
    tag: { ru: 'Красная икра · премиум', en: 'Red caviar · premium' },
    cta: { ru: 'Смотреть продукцию', en: 'View products' },
  },
  'krasnoe-zoloto': {
    bg: 'photos/kz-salmon.webp',
    accent: '#d9a441', logoBg: 'transparent', shade: 'linear-gradient(90deg, rgba(0,0,0,.64) 40%, rgba(23,23,23,.31) 70%)', pos: 'center', posM: '88% center',
    tag: { ru: 'Красная рыба · премиум', en: 'Red fish · premium' },
    cta: { ru: 'Смотреть продукцию', en: 'View products' },
  },
}

export const qualityTiles = [
  { img: 'photos/production.webp', t: { ru: 'Производство', en: 'Production' }, d: { ru: 'Собственные производственные площадки с современным оборудованием', en: 'Own production sites with modern equipment' } },
  { img: 'photos/raw.webp', t: { ru: 'Сырьё', en: 'Raw materials' }, d: { ru: 'Лучшее сырьё от ведущих специалистов по добыче рыбы с Дальнего Востока и Карелии', en: 'Best raw materials from leading Far East and Karelia fisheries' } },
  { img: 'photos/quality.webp', t: { ru: 'Контроль качества', en: 'Quality control' }, d: { ru: 'Строгий контроль качества и безопасности продукции на всех этапах', en: 'Strict quality and safety control at every stage' } },
  { img: 'photos/certified.webp', t: { ru: 'Сертифицированная продукция', en: 'Certified products' }, d: { ru: 'Наличие всей необходимой сопроводительной документации и сертификации', en: 'Full accompanying documentation and certification' } },
  { img: 'photos/russia.webp', t: { ru: 'По всей России', en: 'Across Russia' }, d: { ru: 'Продукция представлена практически во всех федеральных сетях по всей России', en: 'Products available in nearly all federal retail chains across Russia' } },
]

export const fishCards = {
  ru: [
    { name: 'Форель', whole: 'products/forel.webp', cut: 'products/forel2-1.webp', taste: 'Нежный, мягкий, с лёгкой сладостью. Часто считается деликатесной и универсальной.', color: 'Розово-оранжевый, равномерный. Может быть ярким, особенно у выращенной на ферме.', structure: 'Нежная, маслянистая, с высокой жирностью. Легко разделяется на волокна.' },
    { name: 'Нерка', whole: 'products/sockeye_salmon-1.webp', cut: 'products/nerka2.webp', taste: 'Яркий, насыщенный, с выраженными рыбными нотками. Один из самых ароматных видов.', color: 'Глубокий красно-оранжевый, насыщенный и яркий. Отличительный и очень выразительный.', structure: 'Плотная, мясистая, с выраженной текстурой. Наименее жирная, но очень сочная при готовке.' },
    { name: 'Кета', whole: 'products/keta.webp', cut: 'products/keta2.webp', taste: 'Умеренно насыщенный, мягкий, с легкой \"морской\" ноткой. Менее жирная, чем форель.', color: 'Светло-оранжевый, более пастельный, чем у форели и нерки.', structure: 'Средней плотности, более сухая по сравнению с форелью. Легко разделяется на крупные куски.' },
    { name: 'Горбуша', whole: 'products/gorbusha4-1.webp', cut: 'products/gorbusha2-1.webp', taste: 'Менее насыщенный, чем у других видов. Иногда может быть суховатым.', color: 'Светло-розовый, иногда ближе к белесому. Наименее яркая среди перечисленных рыб.', structure: 'Мясо суховатое, менее жирное, чем у других видов. Может показаться плотным.' },
  ],
  en: [
    { name: 'Trout', whole: 'products/forel.webp', cut: 'products/forel2-1.webp', taste: 'Delicate, mild, with a slight sweetness. Often considered a delicacy and very versatile.', color: 'Pink-orange, uniform. Can be bright, especially in farm-raised fish.', structure: 'Tender and buttery, high in fat. Separates easily into fibers.' },
    { name: 'Sockeye salmon', whole: 'products/sockeye_salmon-1.webp', cut: 'products/nerka2.webp', taste: 'Bright, rich, with pronounced fishy notes. One of the most flavorful species.', color: 'Deep red-orange, rich and vibrant. Distinctive and very expressive.', structure: 'Dense, fleshy, with a distinct texture. The least fatty, but very juicy when cooked.' },
    { name: 'Chum salmon', whole: 'products/keta.webp', cut: 'products/keta2.webp', taste: 'Moderately rich, mild, with a slight “sea” note. Less oily than trout.', color: 'Light orange, more pastel than trout and sockeye.', structure: 'Medium density, drier than trout. Easy to break into large pieces.' },
    { name: 'Pink salmon', whole: 'products/gorbusha4-1.webp', cut: 'products/gorbusha2-1.webp', taste: 'Less rich than other species. Can sometimes be a little dry.', color: 'Light pink, sometimes closer to whitish. The least colorful of the fish listed.', structure: 'The meat is dry and less fatty than in other species. May seem dense.' },
  ],
}

export const featured = [
  { brand: 'korsakov', name: 'Икра лососевая зернистая кета "Корсаков"', weight: '180 г' },
  { brand: 'krasnoe-zoloto', name: 'Форель филе кусок слабосоленый', weight: '150 г' },
  { brand: 'avacha', name: 'Икра лососевая зернистая "Авача"', weight: '250 г' },
  { brand: 'krasnoe-zoloto', name: 'Нерка ломтики холодного копчения', weight: '100 г' },
  { brand: 'korsakov', name: 'Икра лососевая зернистая форель "Корсаков"', weight: '90 г' },
  { brand: 'avacha', name: 'Нерка филе кусок слабосоленый', weight: '150 г' },
  { brand: 'avacha', name: 'Икра кеты "Авача"', weight: '80 г' },
  { brand: 'korsakov', name: 'Икра лососевая зернистая нерка "Корсаков"', weight: '280 г' },
]

// Деление каталога бренда на смысловые блоки (как на старом сайте) + рассказ о бренде.
const inRange = (list, a, b) => list.slice(a, b)
export function brandSections(brand, items, loc) {
  const en = loc === 'en'
  const T = (ru, e) => (en ? e : ru)
  const by = (fn) => items.filter(fn)
  if (brand === 'avacha') {
    const salted = by((p) => /слабосол/i.test(p.name))
    const dried = by((p) => /вялен|Палочки|Корюшк|Балык/i.test(p.name))
    const caviar = by((p) => productKind(p) === 'caviar' && !/вялен/i.test(p.name))
    const fish = by((p) => !dried.includes(p) && !caviar.includes(p))
    const g = (ru, e, fn, src) => ({ title: T(ru, e), items: src.filter(fn) })
    return [
      {
        id: 'salted', title: T('Солёная рыба', 'Salted fish'), img: 'photos/fish-teal.webp',
        groups: [
          g('Продукция из Форели', 'Trout products', (p) => /^Форель/.test(p.name), fish),
          g('Продукция из Нерки', 'Sockeye products', (p) => /^Нерка/.test(p.name), fish),
          g('Продукция из Горбуши', 'Pink salmon products', (p) => /^Горбуша/.test(p.name), fish),
          g('Продукция из Кеты', 'Chum products', (p) => /^Кета/.test(p.name), fish),
        ].filter((x) => x.items.length),
        text: T('Солёная рыба бренда «Авача» производится из свежего улова, добытого в чистых водах Дальнего Востока. Щадящие технологии обработки и традиционные рецепты позволяют сохранить натуральный вкус, нежную текстуру и всю пользу рыбы, чтобы каждая порция радовала своим качеством.', 'Avacha salted fish is made from fresh catch from the clean waters of the Far East. Gentle processing and traditional recipes preserve the natural taste, tender texture and all the benefits of the fish.'),
        items: fish,
      },
      {
        id: 'dried', title: T('Вяленая продукция', 'Dried products'), img: 'photos/dried.webp',
        text: T('Вяленая продукция бренда «Авача» изготавливается из отборной рыбы, добытой в экологически чистых водах Камчатки. Традиционные методы вяления и минимальная обработка позволяют сохранить насыщенный вкус, плотную текстуру и полезные свойства рыбы, делая её идеальной закуской для истинных ценителей.', 'Avacha dried products are made from selected fish caught in the ecologically clean waters of Kamchatka. Traditional drying and minimal processing keep the rich taste, firm texture and natural benefits.'),
        groups: [g('Линейка продукции', 'Product line', () => true, dried)],
        items: dried,
      },
      {
        id: 'caviar', title: T('Икорная продукция', 'Caviar products'), img: 'photos/jars.webp',
        text: T('Икра бренда «Авача» отличается исключительным качеством и природным вкусом благодаря традиционным методам сбора и особой технологии приготовления. Каждая баночка сохраняет нежную текстуру и богатый аромат, идеально дополняя блюда и делая любое застолье особенным.', 'Avacha caviar stands out for exceptional quality and natural taste thanks to traditional collection methods and a special recipe. Every jar keeps a delicate texture and rich aroma.'),
        groups: [
          g('Красная икра', 'Red caviar', (p) => /"Авача"/.test(p.name), caviar),
          g('Структурированная икра', 'Structured caviar', (p) => /Структурированная|Имитированная/.test(p.name), caviar),
          g('Икра частиковых рыб', 'Whitefish roe', (p) => /пробойная|сельди/.test(p.name), caviar),
        ].filter((x) => x.items.length),
        items: caviar,
      },
    ]
  }
  if (brand === 'korsakov') {
    return [
      {
        id: 'caviar', title: T('Красная икра', 'Red caviar'), img: 'photos/caviar-bg.webp',
        text: T('Икра — это настоящий источник полезных веществ и энергии, подаренный самой природой. Она не только украшает праздничный стол, но и является одним из самых ценных в пищевом отношении продуктов. Красная икра добывается из лососевых рыб и сочетает в себе богатый вкус, уникальный состав и питательную ценность.', 'Caviar is a true source of nutrients and energy given by nature. It decorates the festive table and is among the most valuable foods. Red caviar comes from salmon and combines rich taste, unique composition and nutritional value.'),
        items,
      },
    ]
  }
  const salted = by((p) => /слабосол/i.test(p.name))
  const smoked = by((p) => /копчен/i.test(p.name))
  return [
    {
      id: 'salted', title: T('Слабосолёная рыба', 'Lightly salted fish'), img: 'photos/gold-board.webp',
      text: T('Слабосолёная рыба «Красное Золото» — это гармония природного вкуса, высочайшего качества и бережной обработки. Мы используем только отборную нерку и форель, выловленную в экологически чистых водах, сохраняя их природную пользу и насыщенный вкус.', 'Red Gold lightly salted fish is a harmony of natural taste, top quality and careful processing. Only selected sockeye and trout from ecologically clean waters.'),
      items: salted,
    },
    {
      id: 'smoked', title: T('Рыба холодного копчения', 'Cold-smoked fish'), img: 'photos/kz-smoked.webp',
      text: T('Нерка, кета, горбуша и форель проходят деликатное холодное копчение на натуральных древесных опилках, сохраняя нежность и природную сочность. Безупречное качество и тонкий копчёный аромат делают продукцию «Красное Золото» настоящим гастрономическим наслаждением.', 'Sockeye, chum, pink salmon and trout are gently cold-smoked on natural wood chips, keeping tenderness and juiciness. Flawless quality and a fine smoky aroma.'),
      items: smoked,
    },
  ]
}

export const brandStory = {
  avacha: {
    h1: { ru: 'Продукция бренда Авача', en: 'Avacha brand products' },
    introTitle: { ru: 'Красная рыба', en: 'Red fish' },
    intro: { ru: 'Красная рыба сочетает в себе нежный вкус, уникальный состав витаминов и минералов, а также высокую питательную ценность. Этот деликатес богат белками, омега-3 жирными кислотами и антиоксидантами, которые способствуют укреплению здоровья и поддержанию красоты. Красная рыба идеально подходит как для повседневного рациона, так и для праздничных блюд.', en: 'Red fish combines a delicate taste, a unique set of vitamins and minerals and high nutritional value. Rich in protein, omega-3 fatty acids and antioxidants, it suits both everyday meals and festive dishes.' },
    infoImg: { ru: 'products/v_foto45-1.webp', en: 'products/fish_en.webp' },
    facts: [
      { k: { ru: 'Виды рыб', en: 'Types of fish' }, v: { ru: 'В ассортименте изысканные виды красной рыбы: филе форели, горбуши, кеты и нерки', en: 'The range includes exquisite types of red fish: trout, pink salmon, chum salmon and sockeye salmon fillets' } },
      { k: { ru: 'В 100 г содержится', en: '100 g contains' }, v: { ru: 'Белки — 20 г, жиры — 13 г. Энергетическая ценность — 208 кКал (871 кДж)', en: 'Proteins 20 g, fats 13 g. Energy value 208 kcal (871 kJ)' } },
      { k: { ru: 'Витамины и минералы', en: 'Vitamins and minerals' }, v: { ru: 'A, D, E, B1, B2, B6, B12, магний, фосфор, калий, кальций, селен и железо', en: 'A, D, E, B1, B2, B6, B12, magnesium, phosphorus, potassium, calcium, selenium and iron' } },
    ],
  },
  korsakov: {
    h1: { ru: 'Продукция бренда Корсаков', en: 'Korsakov brand products' },
    introTitle: { ru: 'Красная икра', en: 'Red caviar' },
    bandTitle: { ru: 'Корсаков — премиальная красная икра', en: 'Korsakov — premium red caviar' },
    intro: { ru: 'Бренд «Корсаков» — это красная икра премиум-класса для истинных ценителей. Мы отбираем только лучшие икринки, чтобы гарантировать богатый вкус, идеальную текстуру и высочайшее качество. Каждая баночка «Корсакова» станет украшением вашего стола и подарит незабываемые впечатления.', en: 'Korsakov is premium-class red caviar for true connoisseurs. We select only the best eggs to guarantee rich taste, perfect texture and the highest quality.' },
    infoImg: { ru: 'products/v_red_caviar-1.webp', en: 'products/redcaviar_en.webp' },
    facts: [
      { k: { ru: 'Состав', en: 'Ingredients' }, v: { ru: 'Икра лососевых рыб, соль пищевая, масло растительное, консерванты Е200, Е211', en: 'Salmon caviar, edible salt, vegetable oil, preservatives E200, E211' } },
      { k: { ru: 'В 100 г содержится', en: '100 g contains' }, v: { ru: 'Белки — 31 г, жиры — 12 г. Энергетическая ценность — 232 кКал (971 кДж)', en: 'Proteins 31 g, fats 12 g. Energy value 232 kcal (971 kJ)' } },
      { k: { ru: 'Витамины и минералы', en: 'Vitamins and minerals' }, v: { ru: 'A, B1, B2, B5, B6, B9, B12, D, E, холин, кальций, магний, фосфор, железо, медь', en: 'A, B1, B2, B5, B6, B9, B12, D, E, choline, calcium, magnesium, phosphorus, iron, copper' } },
    ],
  },
  'krasnoe-zoloto': {
    h1: { ru: 'Продукция Красное Золото', en: 'Red Gold products' },
    introTitle: { ru: 'Премиальный стандарт качества', en: 'Premium quality standard' },
    intro: { ru: 'Красное Золото – это продукция эталонного качества, которая проходит усиленный контроль с участием ведущих специалистов.\n\nВ производстве продукции используется только отборное сырьё, современные технологии обработки и строгие стандарты качества.\n\nДля выпуска продукции компания «Виктория» сотрудничает с ведущими добывающими предприятиями Камчатки: ООО «Восточный Берег», ООО «РПЗ Максимовский», АО «Колхоз имени Бекерева», ООО «Укинский лиман», ООО «Вывенское», ООО «Корякморепродукт», РКЗ «Хайрюзовский», РА «Белореченск».', en: 'Red Gold is reference-quality produce under enhanced control by leading specialists.\n\nOnly selected raw materials, modern processing technology and strict quality standards are used in production.\n\nVictoria works with the leading Kamchatka fishing companies: Vostochny Bereg, RPZ Maximovsky, Kolkhoz named after Bekerev, Ukinsky Liman, Vyvenskoe, Koryakmoreprodukt, RKZ Khairyuzovsky, RA Belorechensk.' },
    infoImg: { ru: 'products/ryba_kz_1-min.webp', en: 'products/ryba_kz_2-min.webp' },
    facts: [
      { k: { ru: 'Премиальное сырьё', en: 'Premium raw materials' }, v: { ru: 'Только отборная красная рыба, выловленная в экологически чистых водах', en: 'Only selected red fish caught in ecologically clean waters' } },
      { k: { ru: 'Безупречная рецептура', en: 'Impeccable recipe' }, v: { ru: 'Традиционные технологии слабосоления и холодного копчения с сохранением естественного вкуса', en: 'Traditional technologies of light salting and cold smoking while preserving natural taste' } },
      { k: { ru: 'Контроль качества', en: 'Quality control' }, v: { ru: 'Продукция проходит дополнительную проверку экспертами ГК «Красное Золото»', en: 'The products undergo additional testing by experts from the Red Gold Group' } },
    ],
  },
}

// Тексты блока «Наши бренды» на странице «Продукция» (по оригиналу)
export const brandsIntro = {
  title: { ru: 'Наши бренды', en: 'Our brands' },
  text: {
    ru: 'Компания «Виктория» представляет три уникальных бренда — «Авача», «Корсаков» и «Красное Золото», каждый из которых создан для того, чтобы дарить вам лучшие морские деликатесы. Мы тщательно следим за качеством нашей продукции, чтобы каждый продукт соответствовал самым высоким стандартам.',
    en: 'Victoria presents three unique brands — Avacha, Korsakov and Red Gold, each created to give you the best seafood delicacies. We carefully monitor the quality of our products so that every product meets the highest standards.',
  },
  bands: {
    avacha: {
      title: { ru: 'Авача — настоящие морепродукты', en: 'Avacha — real seafood' },
      text: { ru: 'Под брендом «Авача» мы производим широкий ассортимент натуральных морепродуктов. Это идеальный выбор для тех, кто ценит качество, свежесть и богатый вкус. «Авача» сочетает традиционные рецепты и современные технологии, чтобы каждый продукт приносил удовольствие.', en: 'Under the Avacha brand we produce a wide range of natural seafood. It is the ideal choice for those who value quality, freshness and rich taste. Avacha combines traditional recipes and modern technology so that every product brings pleasure.' },
    },
    korsakov: {
      title: { ru: 'Корсаков — премиальная красная икра', en: 'Korsakov — premium red caviar' },
      text: { ru: '«Корсаков» — это бренд, специализирующийся на красной икре премиум-класса. Мы отбираем только лучшие икринки, чтобы гарантировать уникальный вкус, качество и свежесть, для истинных ценителей роскошных деликатесов.', en: 'Korsakov is a brand specialising in premium red caviar. We select only the best eggs to guarantee unique taste, quality and freshness for true connoisseurs of luxury delicacies.' },
    },
    'krasnoe-zoloto': {
      title: { ru: 'Красное Золото — премиальная красная рыба', en: 'Red Gold — premium red fish' },
      text: { ru: '«Красное Золото» — это премиальная линейка продукции из отборной красной рыбы лососевых пород. Под этим брендом мы предлагаем слабосолёную и рыбу холодного копчения, изготовленную по традиционным рецептам с использованием щадящих технологий.', en: 'Red Gold is a premium line made from selected red salmon fish. Under this brand we offer lightly salted and cold-smoked fish made to traditional recipes using gentle technologies.' },
    },
  },
}
