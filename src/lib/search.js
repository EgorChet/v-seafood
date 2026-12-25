// Поиск по каталогу: не требует точного окончания («форели» находит «Форель»),
// понимает «250г» и «0,5 кг», обиходные названия берутся из searchWords в CatalogPage.
const norm = (s) => String(s).toLowerCase().replace(/ё/g, 'е')
const RU_END = /(ами|ями|ого|его|ому|ему|ыми|ими|ая|яя|ое|ее|ый|ий|ой|ей|ые|ие|ую|юю|ых|их|ым|им|ом|ем|ам|ям|ах|ях|ы|и|а|я|у|ю|е|о|ь|й)$/
const stem = (w) => {
  const s = /[a-z]/.test(w) ? w.replace(/s$/, '') : w.replace(RU_END, '')
  return s.length >= 3 ? s : w
}
const KG = /(\d+(?:[.,]\d+)?)\s*(килограмм[а-я]*|кг|kg)(?![a-zа-я])/g
const GRAM = /(\d)\s*(грамм[а-я]*|гр|г|grams?|gr|g)(?![a-zа-я])/g
const STOP = new Set(['на', 'в', 'из', 'с', 'и', 'от', 'до', 'по', 'для', 'by', 'of', 'in', 'and', 'the', 'with'])
const tokens = (s) => norm(s).split(/[^a-zа-я0-9]+/).filter(Boolean)

const words = (q) => tokens(q).filter((w) => !STOP.has(w)).map((w) => (/^\d+$/.test(w) ? { n: w } : { t: stem(w) }))
/** Запрос → { all: все слова, any: части через запятую }. «форель, нерка» ищется как «или», если вместе ничего нет. */
export const parseQuery = (q) => {
  const s = norm(q).replace(KG, (_, n) => ` ${Math.round(parseFloat(n.replace(',', '.')) * 1000)} `).replace(GRAM, '$1 ')
  return { all: words(s), any: s.split(',').map(words).filter((g) => g.length) }
}

/** Текст позиции для поиска: слова названия и упаковки плюс обиходные названия; вес отдельно. */
export const searchIndex = ({ text, weight }) => ({
  words: tokens(`${text} ${weight}`).filter((w) => !/^\d+$/.test(w)),
  weights: new Set(String(weight).match(/\d+/g) || []),
})

const hit = (index, list) => list.every((w) => (w.n ? index.weights.has(w.n) : index.words.some((x) => x.startsWith(w.t))))
/** Функция-фильтр для набора позиций. */
export function matcher(q, indexes) {
  const { all, any } = parseQuery(q)
  if (!all.length) return () => true
  const strict = (i) => hit(i, all)
  return any.length < 2 || indexes.some(strict) ? strict : (i) => any.some((g) => hit(i, g))
}
