// Единый источник фактов о компании. Меняйте здесь — обновится везде.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://v-seafood.ru').replace(/\/$/, '')

export const site = {
  name: { ru: 'Виктория', en: 'Victoria' },
  legalName: 'ООО «Виктория»',
  // TODO: уточнить ИНН / ОГРН / КПП у заказчика — на старом сайте не указаны
  inn: null,
  ogrn: null,
  tagline: {
    ru: 'Рыба и икра собственного производства',
    en: 'Fish and caviar from our own production',
  },
  founded: 1999,
  address: {
    ru: {
      full: '141212, Московская область, Пушкинский район, поселок Лесные Поляны, ул. Центральная, д. 7',
      short: 'МО, Лесные Поляны, Центральная, 7',
      locality: 'Лесные Поляны',
      region: 'Московская область',
      postalCode: '141212',
      country: 'RU',
      street: 'ул. Центральная, д. 7',
    },
    en: {
      full: '141212, Moscow region, Pushkinsky district, Lesniye Polyany village, 7 Tsentralnaya str.',
      short: 'Lesniye Polyany, Tsentralnaya 7',
      locality: 'Lesniye Polyany',
      region: 'Moscow region',
      postalCode: '141212',
      country: 'RU',
      street: '7 Tsentralnaya str.',
    },
  },
  // TODO: точные координаты для JSON-LD / карты (на старом сайте только Yandex Constructor embed)
  geo: null, // { lat: 55.xxxx, lng: 37.xxxx }
  mapEmbed:
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3Abc89c3191e849c66890bc874e2acc9e5584e27d7ffe88d231be6f062e4c75da7&width=100%25&height=420&lang=ru_RU&scroll=false',
  phones: {
    sales: [
      { label: '+7 (495) 419-00-65', href: '+74954190065', intl: '+7 495 419-00-65' },
      { label: '+7 (985) 465-55-75', href: '+79854655575', intl: '+7 985 465-55-75' },
    ],
    quality: { label: '+7 (495) 419-00-65 доб. 117', href: '+74954190065,117', intl: '+7 495 419-00-65 ext. 117' },
  },
  emails: {
    info: 'info@v-seafood.ru',
    sales: 'sales@v-seafood.ru',
    job: 'job@v-seafood.ru',
  },
  social: {
    telegram: 'https://t.me/vseafood',
    vk: 'https://vk.com/vseafood',
  },
  // Только проверяемые факты (на старом сайте цифр не было): год основания и состав каталога.
  stats: [
    { to: 1999, suffix: '', plain: true, label: { ru: 'год основания', en: 'year founded' } },
    { to: 3, suffix: '', label: { ru: 'собственных бренда', en: 'own brands' } },
    { to: 58, suffix: '', label: { ru: 'позиций в каталоге', en: 'products in the catalogue' } },
    { to: 11, suffix: '', label: { ru: 'торговых сетей-партнёров', en: 'retail chain partners' } },
  ],

  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  copyright: {
    ru: '©2024–2026 ООО «Виктория». Все права защищены. Использование материалов этого сайта возможно только со ссылкой на источник.',
    en: '©2024–2026 Victoria LLC. All rights reserved. Use of site materials is allowed only with a link to the source.',
  },
}

export const nav = {
  ru: [
    { to: '/about', label: 'О компании' },
    {
      to: '/products',
      label: 'Продукция',
      children: [
        { to: '/products/all', label: 'Весь каталог' },
        { to: '/products/avacha', label: 'Авача', logo: 'brands/avacha.webp' },
        { to: '/products/korsakov', label: 'Корсаков', logo: 'brands/korsakov.webp' },
        { to: '/products/krasnoe-zoloto', label: 'Красное Золото', logo: 'brands/red-gold.webp' },
      ],
    },
    { to: '/cooperation', label: 'Сотрудничество' },
    { to: '/career', label: 'Вакансии' },
    { to: '/press', label: 'Пресс-центр' },
    { to: '/contacts', label: 'Контакты' },
  ],
  en: [
    { to: '/en/about', label: 'About' },
    {
      to: '/en/products',
      label: 'Products',
      children: [
        { to: '/en/products/all', label: 'Full catalogue' },
        { to: '/en/products/avacha', label: 'Avacha', logo: 'brands/avacha.webp' },
        { to: '/en/products/korsakov', label: 'Korsakov', logo: 'brands/korsakov.webp' },
        { to: '/en/products/red-gold', label: 'Red Gold', logo: 'brands/red-gold.webp' },
      ],
    },
    { to: '/en/cooperation', label: 'Partnership' },
    { to: '/en/career', label: 'Vacancies' },
    { to: '/en/press', label: 'Press' },
    { to: '/en/contacts', label: 'Contacts' },
  ],
}

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
export const video = (name) => `${import.meta.env.BASE_URL}video/${name}`

/** Locale from route path */
export function localeFromPath(path = '/') {
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'ru'
}

/** Switch same page to the other locale */
export function twinPath(path = '/') {
  const map = {
    '/': '/en/',
    '/about': '/en/about',
    '/products': '/en/products',
    '/products/all': '/en/products/all',
    '/products/avacha': '/en/products/avacha',
    '/products/korsakov': '/en/products/korsakov',
    '/products/krasnoe-zoloto': '/en/products/red-gold',
    '/cooperation': '/en/cooperation',
    '/career': '/en/career',
    '/press': '/en/press',
    '/contacts': '/en/contacts',
    '/privacy': '/en/privacy',
    '/thanks': '/en/thanks',
  }
  const reverse = Object.fromEntries(Object.entries(map).map(([a, b]) => [b, a]))
  const clean = path.replace(/\/$/, '') || '/'
  if (map[clean]) return map[clean]
  if (reverse[clean]) return reverse[clean]
  if (reverse[path]) return reverse[path]
  // новости: одинаковый адрес в обоих языках
  if (clean.startsWith('/press/')) return `/en${clean}`
  if (clean.startsWith('/en/press/')) return clean.slice(3)
  return path.startsWith('/en') ? '/' : '/en/'
}
