// Поиск по каталогу: не требует точного окончания («форели» находит «Форель»),
// понимает «250г» без пробела и обиходные названия («красная икра», «копчёная рыба»).
const norm = (s) => String(s).toLowerCase().replace(/ё/g, 'е')
const ENDING = /(ами|ями|ого|его|ому|ему|ыми|ими|ая|яя|ое|ее|ый|ий|ой|ей|ые|ие|ую|юю|ых|их|ым|им|ом|ем|ам|ям|ах|ях|ы|и|а|я|у|ю|е|о|ь|й)$/
const stem = (w) => { const s = w.replace(ENDING, ''); return s.length >= 3 ? s : w }
const UNIT = /(\d)\s*(граммов|грамма|грамм|гр|г|g)(?![a-zа-я])/g

/** Запрос → слова: числа сравниваются с весом целиком, остальное — по основе слова. */
export const parseQuery = (q) =>
  norm(q).replace(UNIT, '$1 ').split(/[^a-zа-я0-9]+/).filter(Boolean).map((w) => (/^\d+$/.test(w) ? { n: w } : { t: stem(w) }))

/** Текст позиции для поиска; extra — бренд и обиходные названия. */
export const searchIndex = ({ name, weight, details, extra = '' }) => ({
  text: norm(`${name} ${details} ${extra}`),
  weights: new Set(String(weight).match(/\d+/g) || []),
})

export const matches = (index, words) => words.every((w) => (w.n ? index.weights.has(w.n) : index.text.includes(w.t)))
