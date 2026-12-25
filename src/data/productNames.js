import { isRedCaviar, productKind } from './visuals.js'

// Английские названия позиций: перевод с сохранением порядка «вид рыбы — разделка — обработка».
const SPECIES = { Форель: 'Trout', форель: 'trout', Форели: 'trout', форели: 'trout', Нерка: 'Sockeye salmon', нерка: 'sockeye salmon', нерки: 'sockeye salmon', Горбуша: 'Pink salmon', горбуша: 'pink salmon', горбуши: 'pink salmon', Кета: 'Chum salmon', кета: 'chum salmon', кеты: 'chum salmon', минтая: 'pollock', палтуса: 'halibut', сельди: 'herring', трески: 'cod' }
const EXACT = {
  Корюшка: 'Smelt',
  'Балык горбуши': 'Pink salmon balyk',
  'Балык нерки': 'Sockeye salmon balyk',
  'Палочки форели вяленые': 'Dried trout sticks',
  'Икра "Имитированная" красная СТМ': 'Imitation red caviar, private label',
  'Икра "Имитированная" черная СТМ': 'Imitation black caviar, private label',
  'Икра лососевая "Авача"': 'Salmon caviar “Avacha”',
  'Икра лососевая "Структурированная"': 'Structured salmon caviar',
  'Икра лососевая зернистая "Авача"': 'Salmon caviar “Avacha”',
  'Икра лососевая зернистая "Корсаков"': 'Salmon caviar “Korsakov”',
  'Икра палтуса "Структурированная"': 'Structured halibut roe',
  'Икра палтуса пробойная соленая (черная)': 'Salted halibut roe (black)',
  'Икра минтая вяленая': 'Dried pollock roe',
  'Икра сельди деликатесная соленая': 'Delicatessen salted herring roe',
}
/** Прямые кавычки в названиях → «ёлочки» (исходное название остаётся ключом). */
export const productNameRu = (name) => name.replace(/"([^"]+)"/g, '«$1»')
const cap = (s) => s[0].toUpperCase() + s.slice(1)

export function productNameEn(name) {
  if (EXACT[name]) return EXACT[name]
  let m
  if ((m = name.match(/^Икра лососевая зернистая (\S+) "Корсаков"$/))) return `${cap(SPECIES[m[1]] || m[1])} caviar “Korsakov”`
  if ((m = name.match(/^Икра (\S+) "Авача"$/))) return `${cap(SPECIES[m[1]] || m[1])} caviar “Avacha”`
  if ((m = name.match(/^Икра (\S+) пробойная соленая$/))) return `Salted ${SPECIES[m[1]] || m[1]} roe`
  if ((m = name.match(/^(\S+) (филе кусок|ломтики|кусочки на коже) (слабосолен\S+|холодного копчения)(.*)$/))) {
    const cut = { 'филе кусок': 'fillet piece', ломтики: 'slices', 'кусочки на коже': 'skin-on pieces' }[m[2]]
    const how = m[3].startsWith('слабо') ? 'lightly salted' : 'cold-smoked'
    return `${SPECIES[m[1]] || m[1]} ${cut}, ${how}${m[4].replace(' СТМ FishHouse', ', FishHouse private label')}`
  }
  return name
}

/** «45 суток при температуре от 1°С до 6°С» → «45 days at 1 to 6 °C» */
export const shelfEn = (s) =>
  s.replace('суток', 'days').replace('месяцев', 'months').replace('при температуре от', 'at').replace(/°С/g, '').replace(' до ', ' to ').replace(/минус /g, '−').replace(/плюс /g, '+').replace(/\s+$/, '') + (/°С/.test(s) ? ' °C' : '')
/** Подпись позиции в заявке на нужном языке; id — «бренд|название|вес|упаковка». */
export function requestTitle(id, isEn, brands) {
  const [brand, name, weight] = id.split('|')
  const b = brands[brand]?.name[isEn ? 'en' : 'ru'] || ''
  const title = `${isEn ? productNameEn(name) : productNameRu(name)}, ${isEn ? weightEn(weight) : weight}`
  return !b || title.includes(b) ? title : `${title} (${b})`
}
export const packEn = (s) =>
  s.replace(/«(.+?)»/g, '“$1”').replace('Вакуумная упаковка', 'Vacuum pack').replace('Стеклянная банка', 'Glass jar').replace('Железная банка', 'Tin can').replace('Пластиковая банка', 'Plastic jar').replace('Крафт', 'Kraft')
export const weightEn = (s) => s.replace(' г', ' g').replace('Весовой', 'By weight')

/** Слова, по которым позицию находит поиск: название и упаковка на обоих языках плюс обиходные названия. */
const COMMON = [
  [/форел/i, 'форелевая'],
  [/нерк/i, 'нерковая'],
  [/кет/i, 'кетовая keta'],
  [/горбуш/i, 'горбушовая'],
  [/сельд/i, 'селедка'],
  [/слабосолен/i, 'соленая малосольная salted'],
  [/копчен/i, 'копченая smoked'],
  [/ломтик/i, 'нарезка slices sliced'],
  [/имитирован/i, 'имитация imitation'],
  [/пробойная|сельди/i, 'частиковая whitefish'],
  [/весовой/i, 'весовая вес развес weight bulk'],
]
export function searchWords(p, brand) {
  const pack = p.details.split('. Срок')[0]
  const all = `${p.name} ${p.weight}`
  const caviar = productKind(p) === 'caviar'
  return [
    p.name, productNameEn(p.name), pack, packEn(pack), brand.name.ru, brand.name.en, brand.name.ru.replace(' ', ''), brand.name.en.replace(' ', ''),
    caviar ? 'икра икорная caviar roe' : 'рыба рыбная fish',
    isRedCaviar(p) ? 'красная лососевая red salmon' : '',
    !caviar && /форел|нерк|горбуш|кет/i.test(p.name) ? 'красная лосось red salmon' : '',
    ...COMMON.filter(([re]) => re.test(all)).map(([, w]) => w),
  ].join(' ')
}
