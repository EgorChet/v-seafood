import products from './products.json'

const retailPartners = [
  { name: 'ВкусВилл', file: 'partners/vkusvill.webp' },
  { name: 'Бристоль', file: 'partners/bristol.webp' },
  { name: 'Дикси', file: 'partners/dixy.webp' },
  { name: 'Атак', file: 'partners/atak.webp' },
  { name: 'Пятёрочка', file: 'partners/pyaterochka.webp' },
  { name: 'Магнит', file: 'partners/magnit.webp' },
  { name: 'SPAR', file: 'partners/spar.webp' },
  { name: 'Ярче!', file: 'partners/yarche.webp' },
  { name: 'Да!', file: 'partners/da.webp' },
  { name: 'Ашан', file: 'partners/ashan.webp' },
  { name: 'Ozon', file: 'partners/ozon.webp' },
]

const producers = [
  { name: 'Восточный Берег', file: 'partners/vb.webp' },
  { name: 'РПЗ Максимовский', file: 'partners/maximovsky.webp' },
  { name: 'Колхоз им. Бекерева', file: 'partners/bekerev.webp' },
  { name: 'Укинский лиман', file: 'partners/ukinsky.webp' },
  { name: 'Вывенское', file: 'partners/vyvenskoe.webp' },
  { name: 'Корякморепродукт', file: 'partners/kmp.webp' },
  { name: 'РА Белореченск', file: 'partners/belorechensk.webp' },
  { name: 'РКЗ Хайрюзовский', file: 'partners/hairyuzovsky.webp' },
]

const brands = {
  avacha: {
    slug: 'avacha',
    slugEn: 'avacha',
    logo: 'brands/avacha.webp',
    cover: 'avacha-cover.webp',
    name: { ru: 'Авача', en: 'Avacha' },
    title: { ru: 'Авача — настоящие морепродукты', en: 'Avacha — authentic seafood' },
    blurb: {
      ru: 'Солёная и вяленая рыба, икорная продукция для федеральных сетей и СТМ.',
      en: 'Salted and dried fish, caviar products for federal retail and private label.',
    },
  },
  korsakov: {
    slug: 'korsakov',
    slugEn: 'korsakov',
    logo: 'brands/korsakov.webp',
    cover: 'korsakov-cover.webp',
    name: { ru: 'Корсаков', en: 'Korsakov' },
    title: { ru: 'Корсаков — премиальная красная икра', en: 'Korsakov — premium red caviar' },
    blurb: {
      ru: 'Зернистая лососёвая икра в стеклянной банке Twist Off. Наследие «Корсаков 1853».',
      en: 'Grainy salmon caviar in Twist Off glass jars. Heritage of “Korsakov 1853”.',
    },
  },
  'krasnoe-zoloto': {
    slug: 'krasnoe-zoloto',
    slugEn: 'red-gold',
    logo: 'brands/red-gold.webp',
    cover: 'red-gold-cover.webp',
    name: { ru: 'Красное Золото', en: 'Red Gold' },
    title: { ru: 'Красное Золото — премиальная красная рыба', en: 'Red Gold — premium red fish' },
    blurb: {
      ru: 'Слабосолёная рыба и рыба холодного копчения премиального стандарта.',
      en: 'Lightly salted and cold-smoked fish to a premium standard.',
    },
  },
}

const qualityPoints = {
  ru: [
    'Собственные производственные площадки с современным оборудованием',
    'Лучшее сырьё от ведущих специалистов по добыче рыбы с Дальнего Востока и Карелии',
    'Строгий контроль качества и безопасности продукции на всех этапах',
    'Наличие всей необходимой сопроводительной документации и сертификации',
    'Продукция представлена практически во всех федеральных сетях по всей России',
  ],
  en: [
    'Own production sites with modern equipment',
    'Best raw materials from leading Far East and Karelia fisheries',
    'Strict quality and safety control at every stage',
    'Full accompanying documentation and certification',
    'Products available in nearly all federal retail chains across Russia',
  ],
}

const jobs = {
  ru: [
    {
      title: 'Оператор системы «Честный знак»',
      salary: 'от 100 000 ₽',
      duties: 'Работа с системой маркировки, контроль нанесения кодов, взаимодействие с производством.',
      // TODO: полный текст обязанностей/требований со старой страницы при обновлении вакансий
    },
    {
      title: 'Менеджер по продажам рыбы и морепродуктов',
      salary: 'от 150 000 ₽',
      duties: 'Развитие клиентской базы, переговоры с сетями и оптовиками, выполнение плана продаж.',
    },
    {
      title: 'Оператор производственной линии',
      salary: 'от 100 000 ₽',
      duties: 'Работа на линии переработки, соблюдение технологий и санитарных норм.',
    },
  ],
  en: [
    {
      title: 'Honest Sign system operator',
      salary: 'from RUB 100,000',
      duties: 'Marking system operations, code application control, production coordination.',
    },
    {
      title: 'Fish and seafood sales manager',
      salary: 'from RUB 150,000',
      duties: 'Client development, retail and wholesale negotiations, sales targets.',
    },
    {
      title: 'Production line operator',
      salary: 'from RUB 100,000',
      duties: 'Line processing work, technology and sanitary compliance.',
    },
  ],
}

const press = [
  {
    slug: 'avacha-lightly-salted-line',
    date: '16.12.2024',
    image: 'products/avacha_brand3-min.webp',
    title: {
      ru: 'Новая линейка слабосолёной лососёвой рыбы под брендом АВАЧА',
      en: 'New line of lightly salted salmon fish under the AVACHA brand',
    },
    excerpt: {
      ru: 'С удовольствием представляем вам нашу новую линейку слабосоленой лососевой рыбы — истинного деликатеса для гурманов! Горбуша, нерка и кета.',
      en: 'We are pleased to present our new line of lightly salted salmon — a true delicacy for gourmets! Pink salmon, sockeye and chum.',
    },
    body: {
      ru: [
        'С удовольствием представляем вам нашу новую линейку слабосоленой лососевой рыбы — истинного деликатеса для гурманов! В этой категории вы найдете разнообразные виды, такие как горбуша, нерка и кета. Продукция ООО «Виктория» под брендом АВАЧА создается в тесном сотрудничестве с ведущими предприятиями Камчатки, в числе которых — ООО «Восточный Берег», ООО «РПЗ Максимовский», АО «Колхоз имени Бекерева», ООО «Укинский лиман».',
        'Мы гордимся тем, что можем предложить потребителям продукцию, которая является лидером по высокому качеству на рынке, обеспечивая великолепный вкус, свежесть и высокие питательные свойства. Насладитесь истинным вкусом моря с нашей лососевой рыбой!',
        '## Высокое качество и свежесть',
        'Каждое филе слабосоленой лососевой рыбы, выходящей с нашего завода, проходит строгую систему контроля качества. Мы используем только отборные экземпляры рыбы, пойманные в экологически чистых водах Тихого океана. Благодаря современным технологиям переработки и соления, мы сохраняем все полезные вещества и насыщенный вкус, за который ценится лосось.',
        '## Экологичность и забота о природе',
        'Мы строго соблюдаем принципы устойчивого рыболовства, сотрудничая лишь с проверенными партнерами, которые разделяют наше уважительное отношение к природе. Мы следим за тем, чтобы каждая партия рыбы была добыта с соблюдением всех экологических норм, что подтверждается соответствующими сертификатами.',
        '## Полезность лососевой рыбы',
        'Слабосоленая горбуша, нерка и кета являются настоящими кладезями витаминов и полезных микроэлементов. Они содержат высокое количество Омега-3 и Омега-6 жирных кислот, что положительно сказывается на сердечно-сосудистой системе и общем состоянии здоровья. Наша продукция не только порадует ваш вкус, но и станет настоящим дополнением к здоровому питанию вашей семьи.',
        '## Уникальность нашей продукции',
        'Каждый вид лососевой рыбы обладает своими уникальными вкусовыми характеристиками: горбуша отличается мягким, нежным вкусом, нерка радует насыщенным цветом и ароматом, а кета — удивительной текстурой и теми же полезными свойствами. Погрузитесь в мир изысканных вкусов! Насладитесь разнообразием нашей слабосоленой рыбы, которая привнесет в ваше меню нотки невероятной свежести и превосходного качества.',
      ],
      en: [
        'We are pleased to present our new line of lightly salted salmon — a true delicacy for gourmets! In this category you will find pink salmon, sockeye and chum. Victoria products under the AVACHA brand are made in close cooperation with the leading Kamchatka enterprises, including Vostochny Bereg, RPZ Maximovsky, Kolkhoz named after Bekerev and Ukinsky Liman.',
        'We are proud to offer consumers a product that leads the market in quality, with excellent taste, freshness and high nutritional value. Enjoy the true taste of the sea with our salmon!',
        '## High quality and freshness',
        'Every fillet of lightly salted salmon leaving our plant goes through a strict quality control system. We use only selected fish caught in the ecologically clean waters of the Pacific Ocean. Thanks to modern processing and salting technologies we preserve all the beneficial substances and the rich taste salmon is valued for.',
        '## Sustainability and care for nature',
        'We strictly follow the principles of sustainable fishing, working only with trusted partners who share our respect for nature. We make sure every batch is caught in compliance with all environmental standards, confirmed by the relevant certificates.',
        '## Benefits of salmon',
        'Lightly salted pink salmon, sockeye and chum are real treasure troves of vitamins and trace elements. They contain high amounts of Omega-3 and Omega-6 fatty acids, which benefit the cardiovascular system and overall health.',
        '## Uniqueness of our products',
        'Each type of salmon has its own taste: pink salmon is soft and delicate, sockeye delights with rich colour and aroma, and chum with its remarkable texture. Dive into the world of refined flavours!',
      ],
    },
  },
]

const ui = {
  ru: {
    ctaLead: 'Оставить заявку',
    ctaPrice: 'Получить прайс',
    ctaOffer: 'Получить предложение',
    ctaContact: 'Связаться с нами',
    ctaApply: 'Откликнуться',
    ctaMore: 'Подробнее',
    ctaProducts: 'Продукция',
    ctaAbout: 'О компании',
    watchVideo: 'Видео о нашей компании',
    sales: 'Отдел продаж',
    quality: 'Отдел качества',
    email: 'Электронная почта',
    social: 'Мы в социальных сетях',
    partners: 'Наши партнёры',
    retailers: 'Торговые сети',
    producers: 'Добывающие компании',
    privacy: 'Политика конфиденциальности',
    lang: 'EN',
    home: 'Главная',
    formName: 'Имя',
    formPhone: 'Телефон',
    formEmail: 'Email',
    formCity: 'Город или регион',
    formMessage: 'Сообщение',
    formType: 'Тип клиента',
    formTypes: ['Юр. лицо', 'ИП', 'Физ. лицо'],
    formSend: 'Отправить',
    formConsent: 'Нажимая кнопку, вы даёте согласие на обработку персональных данных в соответствии с',
    formConsentLink: 'политикой конфиденциальности',
    floatCta: 'Получить персональное предложение',
    thanksTitle: 'Спасибо за заявку',
    thanksText: 'Мы свяжемся с вами в ближайшее время.',
    notFound: 'Страница не найдена',
    backHome: 'На главную',
  },
  en: {
    ctaLead: 'Leave a request',
    ctaPrice: 'Get a price list',
    ctaOffer: 'Get an offer',
    ctaContact: 'Contact us',
    ctaApply: 'Apply',
    ctaMore: 'Learn more',
    ctaProducts: 'Products',
    ctaAbout: 'About us',
    watchVideo: 'Watch our company video',
    sales: 'Sales department',
    quality: 'Quality department',
    email: 'Email',
    social: 'Social media',
    partners: 'Our partners',
    retailers: 'Retail chains',
    producers: 'Fishing companies',
    privacy: 'Privacy policy',
    lang: 'RU',
    home: 'Home',
    formName: 'Name',
    formPhone: 'Phone',
    formEmail: 'Email',
    formCity: 'City or region',
    formMessage: 'Message',
    formType: 'Client type',
    formTypes: ['Legal entity', 'Sole proprietor', 'Individual'],
    formSend: 'Send',
    formConsent: 'By clicking the button, you agree to the processing of personal data in accordance with the',
    formConsentLink: 'privacy policy',
    floatCta: 'Get a personal offer',
    thanksTitle: 'Thank you for your request',
    thanksText: 'We will contact you shortly.',
    notFound: 'Page not found',
    backHome: 'Back home',
  },
}

const pages = {
  home: {
    ru: {
      title: 'Виктория — рыба и икра',
      description:
        'Компания «Виктория» — производитель высококачественной рыбы и икры. Солёная, вяленая рыба, красная икра оптом. Бренды «Авача» и «Корсаков».',
      h1: 'Откройте вкус настоящих морских деликатесов',
      h1Accent: 'вкус',
      aboutTitle: 'Традиции и качество в одной компании',
      aboutText:
        'Компания «Виктория» была основана в 1999 году как производственное предприятие по переработке и производству икры и рыбы различных видов. За эти годы она завоевала доверие покупателей, заняв лидирующие позиции на рынке.',
      tasteTitle: 'Вкус, вдохновлённый морем',
      qualityTitle: 'Качество, которому доверяют',
      qualityText:
        'Мы предлагаем только свежие и натуральные морепродукты, сохраняя их природную пользу и вкус, гарантируя высокие стандарты качества, чтобы вы наслаждались лучшим.',
      chips: ['Солёная рыба', 'Красная икра', 'Красная икра премиум', 'Продукция'],
    },
    en: {
      title: 'Victoria — fish and red caviar',
      description:
        'Victoria is a producer of high-quality fish and caviar. Salted and dried fish, red caviar wholesale. Avacha and Korsakov brands.',
      h1: 'Discover the taste of authentic seafood delicacies',
      h1Accent: 'taste',
      aboutTitle: 'Tradition and quality in one company',
      aboutText:
        'Victoria was founded in 1999 as a production company for processing and producing caviar and various fish. Over the years it earned customer trust and leading market positions.',
      tasteTitle: 'Taste inspired by the sea',
      qualityTitle: 'Quality you can trust',
      qualityText:
        'We offer only fresh, natural seafood, preserving its natural benefits and taste and guaranteeing high quality standards so you enjoy the best.',
      chips: ['Salted fish', 'Red caviar', 'Premium red caviar', 'Products'],
    },
  },
  about: {
    ru: {
      title: 'О компании — Виктория',
      description: 'ООО «Виктория» — более 25 лет на рынке морепродуктов. Производство, контроль качества, партнёры по всей России.',
      h1: 'О компании',
      leadTitle: 'Лидеры на рынке морепродуктов',
      valuesTitle: 'Наши ключевые ценности',
      values: [
        { t: 'Стандарты качества', d: 'Контроль на всех этапах — от сырья до полки.' },
        { t: 'Экология', d: 'Ответственный подход к сырью и производству.' },
        { t: 'Инновации', d: 'Современное оборудование и развитие ассортимента.' },
        { t: 'Забота о потребителе', d: 'Стабильный вкус и прозрачная документация.' },
      ],
      journeyTitle: 'От чистых вод до вашего стола',
      journey: [
        { t: 'Только свежие морепродукты', d: 'Сырьё с Дальнего Востока и Карелии.' },
        { t: 'Широкий ассортимент', d: 'Солёная, вяленая рыба и икорная продукция.' },
        { t: 'Польза для здоровья', d: 'Натуральный состав и бережная переработка.' },
      ],
    },
    en: {
      title: 'About company — Victoria',
      description: 'Victoria LLC — over 25 years in seafood. Production, quality control, partners across Russia.',
      h1: 'About company',
      leadTitle: 'Leaders in the seafood market',
      valuesTitle: 'Our key values',
      values: [
        { t: 'Quality standards', d: 'Control at every stage — from raw materials to shelf.' },
        { t: 'Ecology', d: 'Responsible approach to sourcing and production.' },
        { t: 'Innovation', d: 'Modern equipment and assortment development.' },
        { t: 'Consumer care', d: 'Consistent taste and transparent documentation.' },
      ],
      journeyTitle: 'From clean waters to your table',
      journey: [
        { t: 'Only fresh seafood', d: 'Raw materials from the Far East and Karelia.' },
        { t: 'Wide assortment', d: 'Salted, dried fish and caviar products.' },
        { t: 'Health benefits', d: 'Natural composition and careful processing.' },
      ],
    },
  },
  products: {
    ru: {
      title: 'Продукция — Виктория',
      description: 'Бренды Авача, Корсаков и Красное Золото — рыба и икра собственного производства.',
      h1: 'Продукция',
      brandsTitle: 'Наши бренды',
      fishTypesTitle: 'Виды рыбы',
      fishTypes: [
        { name: 'Форель', taste: 'Нежный', color: 'Розовый', structure: 'Плотная' },
        { name: 'Нерка', taste: 'Насыщенный', color: 'Красный', structure: 'Упругая' },
        { name: 'Кета', taste: 'Выраженный', color: 'Оранжево-красный', structure: 'Плотная' },
        { name: 'Горбуша', taste: 'Мягкий', color: 'Светло-розовый', structure: 'Нежная' },
      ],
    },
    en: {
      title: 'Products — Victoria',
      description: 'Avacha, Korsakov and Red Gold brands — fish and caviar from our own production.',
      h1: 'Products',
      brandsTitle: 'Our brands',
      fishTypesTitle: 'Types of fish',
      fishTypes: [
        { name: 'Trout', taste: 'Delicate', color: 'Pink', structure: 'Firm' },
        { name: 'Sockeye', taste: 'Rich', color: 'Red', structure: 'Elastic' },
        { name: 'Chum', taste: 'Pronounced', color: 'Orange-red', structure: 'Firm' },
        { name: 'Pink salmon', taste: 'Mild', color: 'Light pink', structure: 'Tender' },
      ],
    },
  },
  cooperation: {
    ru: {
      title: 'Рыба и икра оптом от производителя — Виктория',
      description: 'Оптовые поставки сертифицированной рыбы и икры собственного производства по всей России.',
      h1: 'Рыба и икра оптом от производителя',
      hero: 'Сертифицированная продукция высокого качества собственного производства',
      usps: [
        { t: 'Более 25 лет на рынке', d: 'Стабильный партнёр для сетей и опта' },
        { t: 'Быстрая доставка по всей РФ', d: 'Логистика под ваш график' },
        { t: 'Более 2000 тонн', d: 'Производственные мощности' },
        { t: 'Широкая линейка', d: 'Икра, солёная и вяленая продукция' },
      ],
      whyTitle: 'Почему с нами выгодно и надёжно?',
      formTitle: 'Получите актуальный прайс-лист и каталог',
      offerTitle: 'Получите индивидуальное предложение',
    },
    en: {
      title: 'Wholesale fish and caviar from the manufacturer — Victoria',
      description: 'Wholesale certified fish and caviar from our own production across Russia.',
      h1: 'Wholesale of fish and caviar from the manufacturer',
      hero: 'Certified high-quality products from our own production',
      usps: [
        { t: 'Over 25 years on the market', d: 'A stable partner for retail and wholesale' },
        { t: 'Fast delivery across Russia', d: 'Logistics around your schedule' },
        { t: 'Over 2,000 tons', d: 'Production capacity' },
        { t: 'Wide range', d: 'Caviar, salted and dried products' },
      ],
      whyTitle: 'Why partner with us?',
      formTitle: 'Get the current price list and catalogue',
      offerTitle: 'Get a personalised offer',
    },
  },
  career: {
    ru: {
      title: 'Вакансии — Виктория',
      description: 'Карьера в компании «Виктория»: производство, продажи, маркировка. Стабильность и соцгарантии.',
      h1: 'Вакансии',
      lead: 'Вместе создаём качество и доверие',
      offerTitle: 'Мы предлагаем',
      offers: ['Стабильность', 'Достойная зарплата', 'Социальные гарантии', 'Развитие внутри компании'],
      jobsTitle: 'Вакансии компании',
      cta: 'Начните свою карьеру с нами!',
    },
    en: {
      title: 'Vacancies — Victoria',
      description: 'Careers at Victoria: production, sales, marking. Stability and social benefits.',
      h1: 'Vacancies',
      lead: 'Together we create quality and trust',
      offerTitle: 'We offer',
      offers: ['Stability', 'Competitive salary', 'Social benefits', 'Internal growth'],
      jobsTitle: 'Open roles',
      cta: 'Start your career with us!',
    },
  },
  press: {
    ru: { title: 'Пресс-центр — Виктория', description: 'Новости компании «Виктория»: новые линейки рыбы и икры под брендами «Авача», «Корсаков» и «Красное Золото».', h1: 'Пресс-центр' },
    en: { title: 'Press Center — Victoria', description: 'Victoria company news: new fish and caviar lines under the Avacha, Korsakov and Red Gold brands.', h1: 'Press Center' },
  },
  contacts: {
    ru: {
      title: 'Контакты — Виктория',
      description:
        'Контакты ООО «Виктория». Отдел продаж: +7 (495) 419-00-65, +7 (985) 465-55-75. Адрес: МО, Пушкинский р-н, п. Лесные Поляны, ул. Центральная, д. 7',
      h1: 'Контакты',
    },
    en: {
      title: 'Contacts — Victoria',
      description:
        'Victoria LLC contacts. Sales: +7 495 419-00-65, +7 985 465-55-75. Address: Moscow region, Pushkinsky district, Lesniye Polyany, 7 Tsentralnaya str.',
      h1: 'Contacts',
    },
  },
  privacy: {
    ru: { title: 'Политика конфиденциальности — Виктория', description: 'Политика в отношении обработки персональных данных ООО «Виктория».', h1: 'Политика конфиденциальности' },
    en: { title: 'Privacy Policy — Victoria', description: 'Personal data processing policy of Victoria LLC: what the website forms collect and why.', h1: 'Privacy Policy' },
  },
}

export function t(dict, locale) {
  return dict?.[locale] ?? dict?.ru ?? dict
}

export function brandPath(brand, locale) {
  const b = brands[brand] || Object.values(brands).find((x) => x.slugEn === brand)
  if (!b) return locale === 'en' ? '/en/products' : '/products'
  return locale === 'en' ? `/en/products/${b.slugEn}` : `/products/${b.slug}`
}

export function productsFor(brandKey) {
  const key = brandKey === 'red-gold' ? 'krasnoe-zoloto' : brandKey
  return products.filter((p) => p.brand === key || p.brand === brandKey)
}

export const content = {
  brands,
  retailPartners,
  producers,
  qualityPoints,
  jobs,
  press,
  ui,
  pages,
  products,
}
