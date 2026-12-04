# v-seafood.ru — Audit for full Vue redesign

_Audit date: 2026-12-04 · Method: curl (31 URLs, all HTML saved), Python/BeautifulSoup parsing, Cursor browser (computed styles, video element inspection, screenshot), HEAD-check of 258 media/internal links._
_Raw data: `data/pages.json` (per-page SEO/headings/forms/links), `data/collect.json` (media→pages map), `data/media-urls.txt`, `data/products.json`, `data/status.json` (HTTP status + bytes per asset), `data/html/home-ru.html`._

---

## 0. TL;DR

| Item | Value |
|---|---|
| Platform | WordPress + Elementor (Pro) + ElementsKit + "Liquid/Hub" theme, Polylang (RU/EN), Yoast SEO, WP Fastest Cache. Renamed dirs: `wp-content` → `/viktoria/`, theme → `/victoria/` |
| **Pages** | **29 live pages** = 15 RU + 14 EN (11 requested RU + 11 requested EN + thanks ×2, news post ×2, news category ×2, `sample-page` RU only). All return 200. |
| Phones | Sales: **+7 (495) 419-00-65**, **+7 (985) 465-55-75** · Quality dept: **+7 (495) 419-00-65 доб. 117** |
| Emails | **info@v-seafood.ru** (general), **sales@v-seafood.ru** (sales), **job@v-seafood.ru** (career page only) |
| Address | 141212, Московская область, Пушкинский район, поселок Лесные Поляны, ул. Центральная, д. 7 |
| Social | Telegram https://t.me/vseafood · VK https://vk.com/vseafood (no other socials) |
| **Hero video (desktop)** | **https://v-seafood.ru/viktoria/uploads/2024/12/video_v1.mp4** — 1920×1080, 19.3 s, 8.8 MB, autoplay/muted/loop (Elementor section background video, home only) |
| Hero video (mobile) | https://v-seafood.ru/viktoria/uploads/2024/12/victoria_video_mob.mp4 — 1080×1920, 19.4 s, 8.8 MB |
| "About company" showreel (popup, NOT hero) | https://v-seafood.ru/viktoria/uploads/2024/12/victoria_video.mp4 — **400 MB (!)**, `preload="none"` in a Magnific popup; also used on /about/ |
| Brand colors | Accent orange **#EE6A2A** (buttons, H1 highlight word) · page bg **#ECEEF2** · body text **#485666** · headings **#2B313A** · Elementor kit orange #F27E3F · fonts **Andika** (body/headings) + Poppins |
| Analytics | Yandex.Metrika counter **99204237** (only tracker found; no GA/GTM) |
| Legal | ООО «Виктория»; privacy policy (152-ФЗ) RU + EN; consent checkbox on every form. **No ИНН/ОГРН/legal address anywhere on site** |

---

## 1. Site structure & global elements

### 1.1 URL inventory (all HTTP 200 unless noted)

| # | Lang | URL | Notes |
|---|---|---|---|
| 1 | RU | / | Home |
| 2 | RU | /about/ | |
| 3 | RU | /brands/ | "Продукция". `/products/` **301→ /en/products/** (see issues) |
| 4 | RU | /avacha/ | |
| 5 | RU | /korsakov/ | |
| 6 | RU | /krasnoe-zoloto/ | |
| 7 | RU | /cooperation/ | |
| 8 | RU | /career/ | |
| 9 | RU | /info/ | Press center (1 article) |
| 10 | RU | /contacts/ | |
| 11 | RU | /privacy-policy/ | |
| 12 | RU | /thanks/ | form success page (indexable!) |
| 13 | RU | /sample-page/ | **WordPress default leftover, indexable** |
| 14 | RU | /novaya-linejka-slabosolenoj-lososevoj-ryby-pod-brendom-avacha/ | news post, 16.12.2024 |
| 15 | RU | /category/news/ | news archive |
| 16 | EN | /en/home-page/ (`/en/` 301→ here) | |
| 17 | EN | /en/about-company/ | |
| 18 | EN | /en/products/ | |
| 19 | EN | /en/avacha-brand/ | |
| 20 | EN | /en/korsakov-brand/ | contains Russian text block |
| 21 | EN | /en/red-gold/ | |
| 22 | EN | /en/cooperation-2/ | "-2" slug |
| 23 | EN | /en/vacancies/ | |
| 24 | EN | /en/press-center/ | |
| 25 | EN | /en/contact/ | |
| 26 | EN | /en/privacy-policy-en/ | |
| 27 | EN | /en/thanks-page/ | |
| 28 | EN | /en/new-line-of-lightly-salted-salmon-fish-under-avacha-brand/ | |
| 29 | EN | /en/category/news-en/ | |

Sitemap: `/sitemap_index.xml` (Yoast; `/sitemap.xml`, `/wp-sitemap.xml` 301 to it). It also exposes 8 `liquid-header`/`liquid-footer` template URLs (`?liquid-header=…`) — internal templates leaking into sitemap. `robots.txt` blocks `/wp-admin/`, `/wp-json/`, `/*?`, etc.

### 1.2 Header (all pages, RU/EN mirrored)
- Logo (white PNG, centered, links to `/`): https://v-seafood.ru/viktoria/uploads/2024/10/viktoriya_belyj_1.png (512×451, white-on-transparent; transparent header over hero/dark bg, "sticky" state exists).
- Nav: Главная · О компании · Продукция (dropdown: Авача / Корсаков / Красное Золото) · Сотрудничество · Вакансии · Пресс-центр · Контакты · language switcher (Русский / English, Polylang). Desktop nav is split left/right of centered logo; mobile = hamburger that opens Elementor popup #9511 (RU) / #10296 (EN) with same list.
- Header contains **no CTA button/phone**.

### 1.3 Footer (all pages)
- White logo; "Отдел продаж:" +7 (495) 419-00-65, +7 (985) 465-55-75; "Отдел качества:" +7 (495) 419-00-65 доб. 117; "Электронная почта:" info@ / sales@; "Мы в социальных сетях:" VK + Telegram (icons without text/aria-labels); legal line: **«©2024-2026 ООО «Виктория». Все права защищены. Использование материалов этого сайта возможно только со ссылкой на источник.»**; link "Политика конфиденциальности".
- Global Elementor popups injected into every page (RU form popups #9433, #11035; EN #10241, #11042; "Leave a request" title) — this is why every page HTML has 4–6 `<form>`s.

### 1.4 Global lead form popup ("Оставить заявку" / "Leave a request")
Fields: **Имя** (text) · **Телефон\*** (tel, required) · **Email** · **Город или регион** · consent checkbox (required, "Нажимая кнопку, вы даете согласие на обработку персональных данных в соответствии с политикой конфиденциальности") · hidden honeypot `form_fields[mail]` · button **Отправить / Send**. Submitted via Elementor Pro Forms → `https://v-seafood.ru/wp-admin/admin-ajax.php`, then redirect to `/thanks/` (`/en/thanks-page/`). No visible reCAPTCHA (only theme CSS remnants).

---

## 2. Page-by-page

Legend: "Legal" = privacy/consent text. Phones/emails/socials in the footer are global (§1.3) and not repeated unless page-specific. All pages have the global popup form (§1.4) in the HTML.

### 2.1 RU pages

#### / — Home
- **Title:** Виктория - Рыба и икра · **Meta desc:** «Компания "Виктория" - производитель высококачественной рыбы и икры. Соленая, вяленая рыба, красная икра оптом. Бренды "Авача" и "Корсаков".»
- **H1:** «Откройте вкус настоящих морских деликатесов» (**duplicated** — one H1 in desktop section, one in mobile section; both in DOM)
- **Sections:** (1) Hero w/ fullscreen background video (desktop `video_v1.mp4` / mobile `victoria_video_mob.mp4`), orange highlighted word «вкус»; (2) «Традиции и качество в одной компании» — "основана в 1999 году…" + video-popup play button (`victoria_video.mp4`, "Видео о нашей компании") + feature list (Соленая рыба / Красная икра / Красная икра Премиум / Продукция) + image «Вкус, вдохновлённый морем»; (3) brand teaser cards Avacha / Korsakov; (4) «Качество, которому доверяют» — 5 bullet claims (own production sites; raw material from Far East & Karelia; quality control; certification docs; present in almost all federal retail chains); (5) «Наши партнеры» — 11 retail logos.
- **CTAs:** «О компании» → /about/; «Продукция» → /avacha/; «Продукция» → /korsakov/; video play popup.
- **Forms:** global popup only. **Outbound:** t.me, vk.com. **Legal:** footer line + privacy link.

#### /about/ — О компании
- **Title:** О компании - Виктория · **Desc:** present · **H1:** «О компании»
- **Sections:** intro «ВИКТОРИЯ» + "Проиграть видео" (400 MB showreel popup); «Лидеры на рынке морепродуктов» — stats **25 лет · 2000 тонн · 150 экспертов · 70 регионов**; «От чистых вод до вашего стола» (3 tabs/cards: Только свежие морепродукты, Широкий ассортимент, Польза для здоровья); «Наши ключевые ценности» (quality standards, ecology, innovation, consumer care); «Наши партнеры» → «Торговые сети» + «Добывающие компании» (8 Kamchatka/Far East producer logos).
- **CTAs:** none beyond video. **Forms:** popup only.

#### /brands/ — Продукция (EN equiv. /en/products/)
- **Title:** Продукция - Виктория · **Desc: MISSING** · **H1:** «Продукция»
- **Sections:** «Наши бренды» intro (3 brands); 3 brand blocks — «Авача — настоящие морепродукты», «Корсаков — премиальная красная икра», «Красное Золото — премиальная красная рыба», each with logo + **«Продукция»** button → brand page; «От чистых вод до вашего стола» (same 3 cards as /about/); «Виды рыбы» — comparison Форель / Нерка / Кета / Горбуша (Вкус / Цвет / Структура).

#### /avacha/ — Продукция бренда Авача
- **Title:** Продукция бренда Авача - Виктория · **Desc** present · **H1:** «Продукция бренда Авача»
- **Sections:** Красная рыба (intro); Соленая рыба (intro); product groups «Продукция из Форели / Нерки / Горбуши / Кеты» (each: product cards w/ photo, weight, name, package, shelf life 45 суток at +1…+6 °C; includes private-label SKUs «СТМ FishHouse»); «Вяленая продукция» → «Линейка продукции» (икра минтая вяленая, палочки форели вяленые, корюшка, балык горбуши, балык нерки); «Икорная продукция» (икра «Авача» 80–140 г glass/tin, структурированная икра, имитация икры, частиковая икра). ≈ 30 SKUs (see §5).
- **CTAs:** none (no price/lead button on this page). Images open in lightbox (link to full-size JPG).

#### /korsakov/ — Продукция бренда Корсаков
- **Title:** Продукция бренда Корсаков - Виктория · **H1:** «Продукция бренда Корсаков»
- **Sections:** «Красная икра» (×2 duplicated section — desktop/mobile variants); **Состав / пищевая ценность** (икра лососевых рыб, соль, масло растительное, E200, E211; per 100 g: белки 31 г, жиры 12 г, 232 ккал (971 кДж); vitamins A, B1…B12, D, E; minerals); «Корсаков — премиальная красная икра»; «Линейка продукции» — **14 SKUs** of "Икра лососевая зернистая «Корсаков»" (горбуша / кета / форель / нерка; 80/90/160/180/280/450 г; стеклянная банка «Twist Off»). Hero tagline "Корсаков 1853".

#### /krasnoe-zoloto/ — Продукция бренда Красное Золото
- **Title:** Продукция бренда Красное Золото - Виктория · **H1:** «Продукция бренда Красное Золото»
- **Sections:** hero with CTA **«Получить предложение»** (opens popup #11035); «Премиальный стандарт качества»; «Слабосоленая рыба» (+ **«Получить прайс»**); «Линейка продукции» (5 SKUs, shelf life 50 суток); «Рыба холодного копчения» (+ **«Получить прайс»**); «Линейка продукции» (7 SKUs, 45 суток); «Получите актуальный прайс-лист и каталог» **inline form** (Имя, Телефон*, Email, consent → button; label in popup "Получить").
- **Forms:** inline price-list form (4 fields + consent + honeypot).

#### /cooperation/ — "Рыба и икра оптом от производителя"
- **Title:** Рыба и икра оптом от производителя - Виктория · **H1:** «Рыба и икра оптом от производителя» (only H1 differs from menu label)
- **Sections:** hero «Сертифицированная продукция высокого качества собственного производства» + CTA **«Оставить заявку»**; 4 USP tiles (Более 25 лет на рынке · Быстрая доставка по всей РФ · Выпускаем более 2000 тонн · Широкая линейка); «Наша продукция» — 4 cards (Красная икра · Икорная продукция · Соленая рыба · Вяленая продукция, each «В наличии» + **«Получить прайс»**); «Получите актуальный прайс-лист и каталог» inline form; «О компании» teaser; «Почему с нами выгодно и надежно?» (4 reasons); «Получите индивидуальное предложение» — **B2B form**.
- **Forms:** (a) price-list: Имя, Телефон*, Email, consent, button «Получить»; (b) offer form: Имя, Телефон*, Email, **select «Юр. лицо / ИП / Физ. лицо»**, Город или регион (type=tel in markup — bug), Сообщение (textarea), consent, button «Отправить».
- Mentions only Avacha & Korsakov (no Красное Золото) → outdated.

#### /career/ — Вакансии
- **Title:** Вакансии - Виктория · **H1:** «Вакансии»
- **Sections:** «Вместе создаем качество и доверие»; «Карьера в компании»; «Мы предлагаем» (Стабильность, Достойная зарплата, Социальные гарантии…); «Вакансии компании» — 3 jobs: **Оператор системы «Честный знак» (от 100 000 ₽)**, **Менеджер по продажам рыбы и морепродуктов (от 150 000 ₽)**, **Оператор производственной линии (от 100 000 ₽)** — each with duties/requirements/conditions; «Начните свою карьеру с нами!» + **job@v-seafood.ru** + **«Откликнуться»** (popup).
- **Form (apply):** ФИО, Телефон*, Email* (required), Сообщение, **file upload (CV)**, consent, honeypot.
- No hreflang alternate (RU↔EN link missing in head, though switcher exists).

#### /info/ — Пресс-центр
- **Title:** Пресс-центр - Виктория · **H1:** «Пресс-центр» · single card: «Новая линейка слабосоленой лососевой рыбы под брендом АВАЧА» · 16.12.2024 · «Подробнее »». **No og:image.**
- Article page (`/novaya-linejka-…/`): mentions Kamchatka suppliers ООО «Восточный Берег», ООО «РПЗ Максимовский», АО «Колхоз имени Бекерева», ООО «Укинский лиман»; sections: Высокое качество и свежесть / Экологичность / Полезность. No meta description.

#### /contacts/ — Контакты
- **Title:** Контакты - Виктория · **Desc:** «…Отдел продаж: +7 (495) 419-00-65, +7 (985) 465-55-75. Адрес: МО, Пушкинский р-н, п. Лесные Поляны, ул. Центральная, д. 7» · **H1:** «Контакты»
- **Content:** Отдел продаж (2 phones) · Отдел качества (+7(495)419-00-65 доб. 117) · Email: info@ (общая), sales@ (продажи) · Адрес: 141212, Московская область, Пушкинский район, поселок Лесные Поляны, ул. Центральная, д. 7 · **Yandex Maps constructor embed** (`https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3Abc89c3191e849c66890bc874e2acc9e5584e27d7ffe88d231be6f062e4c75da7&width=100%25&height=380&lang=ru_RU&scroll=false`; 380 px tall) · button «Связаться с нами».
- **Form:** Имя, Телефон*, Email, Сообщение, consent, honeypot `form_fields[phone]`.

#### /privacy-policy/ — Политика конфиденциальности
- H1 «Политика конфиденциальности»; body title «Политика в отношении обработки персональных данных», 12 numbered sections, per 152-ФЗ, operator ООО «Виктория», contact info@v-seafood.ru, canonical copy at https://v-seafood.ru/privacy-policy/. No meta description. No operator address/ИНН/date of publication. Only collects name, email, phones (cookies/Metrika not mentioned).

#### /thanks/ — «Спасибо за заявку» (H1 «Спасибо за заявку»; thank-you page; should be noindex)
#### /sample-page/ — «Пример страницы» (WP default; **delete**)
#### /category/news/ — «Новости» archive (H1 «Новости»; one post)

### 2.2 EN pages (structure identical to RU twin; only differences noted)

| EN URL | Title | H1 | Notes |
|---|---|---|---|
| /en/home-page/ | Victoria - Fish and Red caviar | Discover the taste of authentic seafood delicacies (×2) | Same sections; H2: Tradition and quality in one company / Quality that is trusted / Our partners |
| /en/about-company/ | About company - Victoria | About company | H2: Leaders in the seafood market / From clean water to your desk / Our key values / Our partners |
| /en/products/ | Products - Victoria | Products | **No meta desc**; H2: Our brands / Avacha — authentic seafood / Korsakov — premium red caviar / Red Gold — premium red fish / From clean water to your desk. («desk» typo → «table») / Types of fish |
| /en/avacha-brand/ | Products of the Avacha brand… (Avacha brand) | see data/pages.json | RU twin content translated |
| /en/korsakov-brand/ | Korsakov brand - Victoria (34 chars) | Products of the Korsakov brand | **Contains untranslated Russian block** («Красная икра. Икра — это настоящий источник полезных веществ…») |
| /en/red-gold/ | Red Gold brand - Victoria | Red Gold brand products | Popup form labels in Russian («Имя», «Телефон») |
| /en/cooperation-2/ | Wholesale fish and caviar… (58 chars) | Wholesale of fish and caviar from the manufacturer | B2B form identical; Russian field labels leak («Имя», «Телефон», «Город или регион», «Сообщение») |
| /en/vacancies/ | Vacancies - Victoria | Vacancies | 3 jobs translated; form labels partly Russian («ФИО», «Сообщение») |
| /en/press-center/ | Press Center - Victoria | Press Center | 1 article (16.12.2024); no og:image |
| /en/contact/ | Contacts - Victoria | Contacts | Meta desc has EN address: "Moscow region, Pushkinsky district, Lesniye Polyany village, 7, Tsentralnaya str."; Russian labels in form |
| /en/privacy-policy-en/ | Privacy Policy - Victoria | Privacy Policy | translated; still contains «ООО «Виктория»»; no meta desc |
| /en/thanks-page/ | Thanks page - Victoria | Thank you for your request | indexable, no desc |
| /en/new-line-of-lightly-salted-salmon-fish-under-avacha-brand/ | New line of lightly salted salmon fish under AVACHA brand - Victoria | same | |
| /en/category/news-en/ | **Архивы News** - Victoria | News | Russian word "Архивы" in EN title |

Company name in EN = **"Victoria"** (RU «Виктория»; brand names transliterated as Avacha / Korsakov / Red Gold). EN form popups: "Leave a request", button "Send", consent text translated, but placeholders/field labels remain Russian in several forms.

### 2.3 Forms summary (all unique forms)

| Form | Where | Fields | Button | Required |
|---|---|---|---|---|
| Lead popup | global (#9433/#11035 RU; #10241/#11042 EN) | Имя, Телефон, Email, Город или регион | Отправить / Send | Телефон + consent |
| Price-list inline | /krasnoe-zoloto/, /cooperation/ | Имя, Телефон, Email | Получить | Телефон + consent |
| B2B offer | /cooperation/ (+EN) | Имя, Телефон, Email, тип (Юр. лицо / ИП / Физ. лицо), Город/регион, Сообщение | Отправить | Телефон + consent |
| Contact | /contacts/ (+EN) | Имя, Телефон, Email, Сообщение | Отправить | Телефон + consent |
| Job application | /career/ (+EN) | ФИО, Телефон, Email, Сообщение, **файл (резюме)** | Откликнуться/Отправить | Телефон, Email, consent |

All include honeypot (`form_fields[mail]` / `[phone]`) and consent checkbox linking to privacy policy. Endpoint `wp-admin/admin-ajax.php` (Elementor Pro action), success → /thanks/.

### 2.4 Outbound links (site-wide, complete list)
- https://t.me/vseafood (HTTP 200)
- https://vk.com/vseafood (HTTP 418 to bots — anti-bot, link itself fine)
- https://api-maps.yandex.ru/… (map embed, /contacts/ only), https://mc.yandex.ru/watch/99204237 (Metrika), Google Fonts (Poppins, Andika)
- No other external links (no marketplaces, no catalog PDF downloads, no certificates).

---

## 3. Media inventory (absolute URLs)

Total: **226 asset URLs on HTML** (143 unique originals + WordPress resized variants `-WxH`); all return HTTP 200. Format mix: 130 JPG, 93 PNG, 3 MP4, **0 WebP/SVG/AVIF**. Original uploads total ≈ 29 MB excluding the 400 MB showreel.

### 3.1 Videos
| Role | URL | Size | Spec |
|---|---|---|---|
| **Hero desktop** (home, `elementor-hidden-tablet/mobile` section `8d33a9f`; autoplay muted playsinline loop; no poster) | https://v-seafood.ru/viktoria/uploads/2024/12/video_v1.mp4 | 8.8 MB | 1920×1080, 19.3 s |
| **Hero mobile** (home, section `2399ccc`) | https://v-seafood.ru/viktoria/uploads/2024/12/victoria_video_mob.mp4 | 8.8 MB | 1080×1920, 19.38 s |
| Company showreel (popup via ElementsKit `ekit-video-popup`, `preload=none`; home + /about/ + EN twins) | https://v-seafood.ru/viktoria/uploads/2024/12/victoria_video.mp4 | **400 MB** | not playable on mobile networks; needs re-encode (H.264 ≤ 15 MB 1080p + HLS/WebM) |

Hero visual: full-bleed close-up of salmon fillet on black, white H1 left-bottom, orange accent word «вкус», white logo + split nav on top (screenshot checked).

### 3.2 Logos & favicons
- Company logo (white): https://v-seafood.ru/viktoria/uploads/2024/10/viktoriya_belyj_1.png (512×451). **No dark-variant or SVG found** — the same white PNG is used in header and footer. Text on logo: "ВИКТОРИЯ 1999" with Kamchatka volcano emblem.
- Favicon: https://v-seafood.ru/victoria/favicon.png · https://v-seafood.ru/viktoria/uploads/2024/12/cropped-favicon-32x32.png · -192x192.png · -180x180.png (apple-touch) · -270x270.png · original https://v-seafood.ru/viktoria/uploads/2024/12/cropped-favicon.png
- Brand logos: Авача https://v-seafood.ru/viktoria/uploads/2024/12/avacha_logo.png (567×425) · Корсаков https://v-seafood.ru/viktoria/uploads/2024/10/korsakov-min.png (567×425) · Красное Золото https://v-seafood.ru/viktoria/uploads/2025/04/logo_red-gold-min.png

### 3.3 Partner logos
Retail chains (home + EN; 220×110 PNG, white background baked in):
- ВкусВилл https://v-seafood.ru/viktoria/uploads/2024/10/log15-pxdwa0b1shq3eac64zb9mw6h8jj0nipx74e53uzlu4.png
- Бристоль https://v-seafood.ru/viktoria/uploads/2024/10/log16-pxdwa0b1shq3eac64zb9mw6h8jj0nipx74e53uzlu4.png
- Дикси https://v-seafood.ru/viktoria/uploads/2024/10/log10-pxdwa18vzbrdpwaszhpw7dxxtxedv7tnj91ml4y7nw.png
- Атак https://v-seafood.ru/viktoria/uploads/2024/10/log8-pxdwa18vzbrdpwaszhpw7dxxtxedv7tnj91ml4y7nw.png
- Пятёрочка https://v-seafood.ru/viktoria/uploads/2024/10/log18-pxdwa18vzbrdpwaszhpw7dxxtxedv7tnj91ml4y7nw.png
- Магнит https://v-seafood.ru/viktoria/uploads/2024/12/magnit.png · SPAR https://v-seafood.ru/viktoria/uploads/2024/12/spar.png · Ярче! https://v-seafood.ru/viktoria/uploads/2024/12/yarche.png · «Да!» https://v-seafood.ru/viktoria/uploads/2024/12/da.png · Ашан https://v-seafood.ru/viktoria/uploads/2025/06/ashan.png · Ozon https://v-seafood.ru/viktoria/uploads/2025/06/ozon.png

Raw-material producers (/about/, 220×114 PNG):
- Восточный Берег https://v-seafood.ru/viktoria/uploads/2025/01/logo_vb.png
- РПЗ Максимовский https://v-seafood.ru/viktoria/uploads/2025/01/logo_m.png
- Колхоз им. Бекерева https://v-seafood.ru/viktoria/uploads/2025/01/logo_kib.png
- Укинский лиман https://v-seafood.ru/viktoria/uploads/2025/01/logo_ul.png
- ООО «Вывенское» https://v-seafood.ru/viktoria/uploads/2025/01/logo_v.png
- Корякморепродукт https://v-seafood.ru/viktoria/uploads/2025/01/logo_kmp.png
- РА «Белореченск» https://v-seafood.ru/viktoria/uploads/2025/01/logo_b.png
- РКЗ «Хайрюзовский» https://v-seafood.ru/viktoria/uploads/2025/01/logo_h.png

### 3.4 Backgrounds / section images (JPG; used as Elementor CSS backgrounds)
- https://v-seafood.ru/viktoria/uploads/2024/11/avacha_bg4.jpg (319 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/avacha_bg6.jpg (856 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/avacha_bg7.jpg (612 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/bg_v2-1.jpg (350 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/bg_v3.jpg (528 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/korsakov_bg2.jpg (449 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/scenic-view-sea-against-cloudy-sky.jpg (396 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/v_bg11-1.jpg (363 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/v_bg2.jpg (83 KB)
- https://v-seafood.ru/viktoria/uploads/2025/04/kz_bg2-min.jpg (722 KB)
- https://v-seafood.ru/viktoria/uploads/2025/04/kz_bg3-min.jpg (976 KB)
- https://v-seafood.ru/viktoria/uploads/2025/04/kz_bg5-min.jpg (455 KB)

### 3.5 Photos & illustrations (lifestyle, section imagery, icons)
(og:image for home: `2024/10/ENloOW4d1Ck.jpg`; about: `v_foto26-min.png`; cooperation: `v_foto55-min.jpg`; career: `growth.png`)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_foto14.jpg (77 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_foto15.jpg (171 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_foto19.jpg (93 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_foto20.jpg (209 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_foto21-1.jpg (190 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_foto7.jpg (42 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/growth.png (5 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/star.png (11 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/success.png (14 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/team-building.png (19 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto23-1.jpg (262 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto26-min.png (184 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto34-1.jpg (223 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto37_1.png (171 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto40-min.png (207 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto41.jpg (174 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto42.jpg (146 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto45.jpg (154 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_foto46.jpg (123 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_brand3-min.jpg (462 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/fish_en.png (203 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/keta2.png (24 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/sockeye_salmon-1.png (20 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/v_foto45-1.png (199 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/v_foto47-1.jpg (70 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/v_foto53-min.jpg (115 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/v_foto55-min.jpg (124 KB)
- https://v-seafood.ru/viktoria/uploads/2025/01/v_foto498-min.jpg (86 KB)
- https://v-seafood.ru/viktoria/uploads/2025/05/ryba_kz_1-min.png (239 KB)
- https://v-seafood.ru/viktoria/uploads/2025/05/ryba_kz_2-min.png (236 KB)
Additional home images (not matched by my category regex): https://v-seafood.ru/viktoria/uploads/2024/10/ENloOW4d1Ck.jpg (960×960), https://v-seafood.ru/viktoria/uploads/2024/10/ab82659ed88ca5033db823b9c396dab8.jpg (1125×1125) – both are lazy-loaded section photos with empty alt.

### 3.6 Product photos (74 originals; every URL returns 200)
- https://v-seafood.ru/viktoria/uploads/2024/10/ENloOW4d1Ck.jpg (73 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/ab82659ed88ca5033db823b9c396dab8.jpg (132 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/korsakov-min.png (107 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_caviar1-min.jpg (254 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/v_fish1-min.jpg (182 KB)
- https://v-seafood.ru/viktoria/uploads/2024/10/water-waves.png (10 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/230.jpg (189 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/avacha_keta1.jpg (21 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/business.png (15 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/v_red_caviar-1.png (232 KB)
- https://v-seafood.ru/viktoria/uploads/2024/11/wallet.png (14 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_chast_ikra_mintay2_130.jpg (23 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_chast_ikra_paltus2_100.jpg (37 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_chast_ikra_treska2_130.jpg (24 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_ffh_new-min.jpg (35 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_forel.jpg (27 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_ikra_chern_imit_ctm_200-1.jpg (27 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_ikra_new2_95-min.jpg (33 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_ikra_new_250-min.jpg (21 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_ikra_new_500-min.jpg (29 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_ikra_st_new2_95-min.jpg (28 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_keta.jpg (25 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_kfh_new-min.jpg (32 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_nerka.jpg (26 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/avacha_paltus_new_80-min.jpg (37 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/balik_gorbusha-min.jpg (76 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/balik_nerka-min.jpg (65 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/forel.png (25 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/forel2-1.png (32 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/gorbusha2-1.png (26 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/gorbusha4-1.png (20 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/keta.png (26 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/korushka_300.jpg (18 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/nerka2.png (26 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/redcaviar_en.png (229 KB)
- https://v-seafood.ru/viktoria/uploads/2024/12/v_price1-1.png (132 KB)
- https://v-seafood.ru/viktoria/uploads/2025/01/forel_lomtiki100.jpg (86 KB)
- https://v-seafood.ru/viktoria/uploads/2025/01/gorbusha_lomtiki100.jpg (85 KB)
- https://v-seafood.ru/viktoria/uploads/2025/01/ikra_vyalenaya.jpg (65 KB)
- https://v-seafood.ru/viktoria/uploads/2025/01/keta_lomtiki100.jpg (86 KB)
- https://v-seafood.ru/viktoria/uploads/2025/01/losos_vyal.jpg (71 KB)
- https://v-seafood.ru/viktoria/uploads/2025/01/nerka_lomtiki100.jpg (86 KB)
- https://v-seafood.ru/viktoria/uploads/2025/03/avacha_200-min.jpg (58 KB)
- https://v-seafood.ru/viktoria/uploads/2025/03/korsakov_180-min.jpg (69 KB)
- https://v-seafood.ru/viktoria/uploads/2025/05/nerka_kz_lomtiki_hk_100-min.jpg (89 KB)
- https://v-seafood.ru/viktoria/uploads/2025/06/ikra_seldi_avacha1.jpg (133 KB)
- https://v-seafood.ru/viktoria/uploads/2025/09/avacha_ikra140-min.jpg (72 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/160g_korsakov_153.jpg (186 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/180g_korsakov_153.jpg (185 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/280g_korsakov_153.jpg (173 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/450g_korsakov_153.jpg (189 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/avacha-140g-keta-2.jpg (113 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/forel_kz_hk_150_153.jpg (35 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/forel_kz_lomtiki_hk_100_153.jpg (38 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/forel_kz_lomtiki_ss_100_153.jpg (40 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/forel_kz_ss_150_153.jpg (34 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/gorbusha_kz_lomtiki_hk_100_153.jpg (42 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/gorbusha_kz_lomtiki_ss_100_153.jpg (33 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_forel_korsakov_80_153.jpg (152 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_forel_korsakov_90_153.jpg (163 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_gorbushi_avacha_90.jpg (28 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_gorbushi_korsakov_80_153.jpg (150 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_gorbushi_korsakov_90_153.jpg (160 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_keta_korsakov_80_153.jpg (157 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_keta_korsakov_90_153.jpg (160 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_kety_avacha_80.jpg (29 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_lososevaya_struktur_avacha_80.jpg (27 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/ikra_nerka_korsakov_90_153.jpg (157 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/keta_kz_hk_150_153.jpg (35 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/keta_kz_lomtiki_hk_100_153.jpg (36 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/nerka_kz_hk_150_153-1.jpg (123 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/nerka_kz_lomtiki_hk_100_153.jpg (37 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/nerka_kz_lomtiki_ss_100_153.jpg (33 KB)
- https://v-seafood.ru/viktoria/uploads/2026/11/nerka_kz_ss_150_153.jpg (31 KB)

Full list of all 226 URLs (incl. resized variants): `data/media-urls.txt`; asset→page map: `data/collect.json`.

### 3.7 Heaviest assets (optimise first)
`victoria_video.mp4` 400 MB · `video_v1.mp4` 8.8 MB · `victoria_video_mob.mp4` 8.8 MB · `kz_bg3-min.jpg` 976 KB · `avacha_bg6.jpg` 856 KB · `kz_bg2-min.jpg` 722 KB · `v_foto37_1-760x760.png` 666 KB · `v_foto40-min-760x760.png` 628 KB · `avacha_bg7.jpg` 612 KB · `bg_v3.jpg` 528 KB. PNG photos (v_foto26/37/40) should be WebP/AVIF.

---

## 4. Brand & design tokens (from computed styles + Elementor CSS vars)

| Token | Value | Source |
|---|---|---|
| **Accent orange** | **#EE6A2A** (rgb 238,106,42) | computed: solid buttons (bg), H1 highlighted word |
| Elementor kit "primary"/"accent" | #F27E3F | `--e-global-color-primary/accent` (slightly different orange, used in some widgets) |
| Page / section background | **#ECEEF2** (rgb 236,238,242) | computed `body` and light sections |
| Body text | #485666 (rgb 72,86,102), 15 px, Andika 400 | computed |
| Heading dark | #2B313A (rgb 43,49,58), H2 70 px / 700 | computed |
| Heading on hero | #FFFFFF, H1 75 px / 600, accent word 700 | computed |
| Button | bg #EE6A2A, text #FFF, radius 5 px, 15 px/700, 'btn btn-solid btn-sm' (theme) | computed |
| Ghost/link buttons | transparent, #FFF text, radius 3 px, 17 px/500 (Elementor) | computed |
| Secondary text | #54595F / #7A7A7A (Elementor kit secondary/text) | CSS vars |
| Navy | #002352 | `--e-global-color-47ccdb1` (unused on site visually) |
| Dark teal | #0E524A | `--e-global-color-49b6a3d` (unused) |
| Blue / red extras | #007FFF / #FF4D54 (gradient start/stop), link blue rgb(91,123,251) | theme defaults — **not brand**, drop them |
| Dark (video/black sections) | #000 / #101010 / #0d0d0d | CSS frequency |
| **Fonts** | **Andika** (body + headings, cyrillic subset) + **Poppins** 100–900 (all weights loaded from Google Fonts!) | Google Fonts URL |
| Radii | 5 px (buttons) / 3 px | computed |

Suggested Vue tokens: `--c-accent:#EE6A2A; --c-bg:#ECEEF2; --c-text:#485666; --c-heading:#2B313A; --c-dark:#0d0d0d;`. Logo is white-only → design needs dark hero/header overlay or a new dark logo variant.

---

## 5. Product catalogue (approximate, for data model)

`data/products.json` (56 parsed lines: Avacha 30, Korsakov 14, Красное Золото 12). Pattern: `weight · name · package · shelf-life`. Parsed automatically from the RU brand pages — verify against the source before seeding a DB.

| Brand | Weight | Name | Details |
|---|---|---|---|
| avacha | 150 / 200 г | Форель филе кусок слабосоленый | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 100 / 500 г | Форель ломтики слабосоленые | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 100 г | Форель ломтики слабосоленые СТМ FishHouse | Вакуумная упаковка |
| avacha | 150 г | Нерка филе кусок слабосоленый | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 100 / 500 г | Нерка ломтики слабосоленые | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 100 г | Горбуша ломтики слабосоленые | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 150 г | Кета филе кусок слабосоленый | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 100 г | Кета ломтики слабосоленые | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 70 г | Кета кусочки на коже холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| avacha | 100 г | Кета ломтики слабосоленые СТМ FishHouse | Вакуумная упаковка |
| avacha | 50 г | Икра минтая вяленая | Вакуумная упаковка. Срок годности: 6 месяцев при температуре от минус 5°С до плюс 20°С. |
| avacha | 50 / 80 г | Палочки форели вяленые | Вакуумная упаковка. Срок годности: 6 месяцев при температуре от 6°С до 20°С. |
| avacha | 300 г | Корюшка | Вакуумная упаковка Весовой Балык горбуши |
| avacha | 80 г | Икра кеты "Авача" | Стеклянная банка |
| avacha | 90 г | Икра горбуши "Авача" | Стеклянная банка |
| avacha | 95 г | Икра лососевая "Авача" | Железная банка |
| avacha | 130 г | Икра лососевая "Авача" | Железная банка |
| avacha | 140 г | Икра горбуши "Авача" | Стеклянная банка |
| avacha | 140 г | Икра кеты "Авача" | Стеклянная банка |
| avacha | 250 г | Икра лососевая зернистая "Авача" | Пластиковая банка |
| avacha | 500 г | Икра лососевая зернистая "Авача" | Пластиковая банка Структурированная икра |
| avacha | 80 г | Икра палтуса "Структурированная" | Стеклянная банка. Срок годности: 12 месяцев при температуре от минус 3°С до плюс 6°С. |
| avacha | 80 г | Икра лососевая "Структурированная" | Стеклянная банка. Срок годности: 12 месяцев при температуре от минус 3°С до плюс 6°С. |
| avacha | 95 г | Икра лососевая "Структурированная" | Железная банка. Срок годности: 12 месяцев при температуре от минус 5°С до плюс 5°С. |
| avacha | 200 г | Икра "Имитированная" красная СТМ | Стеклянная банка |
| avacha | 200 г | Икра "Имитированная" черная СТМ | Стеклянная банка Икра частиковых |
| avacha | 130 г | Икра минтая пробойная соленая | Железная банка. Срок годности: 10 месяцев при температуре от минус 4°С до плюс 4°С. |
| avacha | 130 г | Икра трески пробойная соленая | Железная банка. Срок годности: 10 месяцев при температуре от минус 4°С до плюс 4°С. |
| avacha | 100 г | Икра палтуса пробойная соленая (черная) | Стеклянная банка. Срок годности: 10 месяцев при температуре от минус 1°С до плюс 6°С. |
| avacha | 130 г | Икра сельди деликатесная соленая | Железная банка. Срок годности: 10 месяцев при температуре от минус 4°С до плюс 4°С. Loading... |
| korsakov | 80 г | Икра лососевая зернистая горбуша "Корсаков" | Стеклянная банка «Twist Off» |
| korsakov | 80 г | Икра лососевая зернистая кета "Корсаков" | Стеклянная банка «Twist Off» |
| korsakov | 80 г | Икра лососевая зернистая форель "Корсаков" | Стеклянная банка «Twist Off» |
| korsakov | 90 г | Икра лососевая зернистая горбуша "Корсаков" | Стеклянная банка «Twist Off» |
| korsakov | 90 г | Икра лососевая зернистая кета "Корсаков" | Стеклянная банка «Twist Off» |
| korsakov | 90 г | Икра лососевая зернистая форель "Корсаков" | Стеклянная банка «Twist Off» |
| korsakov | 90 г | Икра лососевая зернистая нерка "Корсаков" | Стеклянная банка «Twist Off» |
| korsakov | 160 г | Икра лососевая зернистая горбуша "Корсаков" | Стеклянная банка «Twist Off» Крафт |
| korsakov | 180 г | Икра лососевая зернистая кета "Корсаков" | Стеклянная банка «Twist Off» Крафт |
| korsakov | 180 г | Икра лососевая зернистая форель "Корсаков" | Стеклянная банка «Twist Off» Крафт |
| korsakov | 180 г | Икра лососевая зернистая нерка "Корсаков" | Стеклянная банка «Twist Off» Крафт |
| korsakov | 280 г | Икра лососевая зернистая кета "Корсаков" | Стеклянная банка «Twist Off» Крафт |
| korsakov | 280 г | Икра лососевая зернистая нерка "Корсаков" | Стеклянная банка «Twist Off» Крафт |
| korsakov | 450 г | Икра лососевая зернистая "Корсаков" | Стеклянная банка «Twist Off» Крафт Loading... × |
| krasnoe-zoloto | 150 г | Форель филе кусок слабосоленый | Вакуумная упаковка. Срок годности: 50 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 100 г | Форель ломтики слабосоленые | Вакуумная упаковка. Срок годности: 50 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 150 г | Нерка филе кусок слабосоленый | Вакуумная упаковка. Срок годности: 50 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 100 г | Нерка ломтики слабосоленые | Вакуумная упаковка. Срок годности: 50 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 100 г | Горбуша ломтики слабосоленые | Вакуумная упаковка. Срок годности: 50 суток при температуре от 1°С до 6°С. Рыба |
| krasnoe-zoloto | 150 г | Форель филе кусок холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 100 г | Форель ломтики холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 150 г | Нерка филе кусок холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 100 г | Нерка ломтики холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 150 г | Кета филе кусок холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 100 г | Кета ломтики холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |
| krasnoe-zoloto | 100 г | Горбуша ломтики холодного копчения | Вакуумная упаковка. Срок годности: 45 суток при температуре от 1°С до 6°С. |

---

## 6. Issues & findings

### 6.1 Broken links
- **None hard-broken.** All 31 page URLs, 8 resized/unlinked image URLs and 258 HEAD-checked assets/internal links → 200 (first pass had sporadic timeouts from parallel requests — server rate-limits bursts; second pass with 4 threads: 257×200).
- `https://vk.com/vseafood` → 418 for bots (anti-bot), manual check recommended.
- **Redirect bug:** `/products/` (the "RU" slug named in the brief) 301-redirects to **`/en/products/`** (Polylang slug collision) — RU products page is `/brands/`; any old inbound links to `/products/` land on English.
- `/en/` → 301 → `/en/home-page/`; `http://` and `www.` → 301 → `https://v-seafood.ru/` (good). Unknown URL → 404 (OK; check custom 404 design). `/feed/` 302 → `/`.
- Product photos link to raw full-size JPG (lightbox) — fine but ties design to those URLs.

### 6.2 SEO
- **Missing meta description (12 pages):** /brands/, /privacy-policy/, /thanks/, /sample-page/, news post RU+EN, /category/news/ (RU+EN), /en/products/, /en/privacy-policy-en/, /en/thanks-page/.
- **Duplicate H1 on home (RU+EN):** one per responsive variant (desktop/mobile sections both rendered). Same pattern duplicates sections on /korsakov/ ("Красная икра" ×2) → duplicated content in DOM.
- **Heading hierarchy:** brand pages jump H1 → H2 → H3 inside carousel items with repeated product H3s; /cooperation/ uses H3 for USP tiles before the first H2.
- **Thin/indexable utility pages:** /thanks/, /en/thanks-page/ and **/sample-page/** are `index, follow` — set `noindex` / delete. Robots meta is `index, follow, max-image-preview:large` everywhere.
- Titles are short and generic (`О компании - Виктория`); cooperation pages are the only keyword-rich ones. No title < 18 chars issues, but no unique value props. Title/H1 mismatch on Cooperation (menu "Сотрудничество", H1 "Рыба и икра оптом от производителя").
- **hreflang:** present in `<link rel=alternate>` on most pages (RU↔EN, no x-default) but **missing on /career/ and /en/vacancies/**, and missing on /sample-page/.
- **og:image missing:** /info/, /contacts/, /privacy-policy/, /thanks/, category pages, EN press/contact/privacy. Only `twitter:card` is set; 1 JSON-LD block (Yoast graph: WebPage/BreadcrumbList/WebSite/SearchAction) — no `Organization`/`LocalBusiness`, no `Product`, no `JobPosting` (3 live vacancies!), no address/phone schema.
- EN title for news archive: "**Архивы** News - Victoria" (Russian word).
- EN slugs are non-semantic: `cooperation-2`, `home-page`, `thanks-page`, `privacy-policy-en`.
- Meta description of home/cooperation mention only "Авача" and "Корсаков" (omits «Красное Золото»).
- `robots.txt` disallows `/*?` and `/?`, `/wp-json/` — a Vue SPA calling WP REST API would be blocked for crawlers; prefer SSR/SSG (Nuxt) or prerender.
- Sitemap lists template URLs `?liquid-header=…`, `?liquid-footer=…` (remove).
- Canonical correct everywhere; viewport OK; `lang` = ru-RU / en-US.

### 6.3 Accessibility / images
- **468 content images scanned: 351 (75 %) have empty `alt=""`; 117 have alt = raw filename** (e.g. `avacha_forel`, `nerka_lomtiki100`). None have a meaningful description — including product photos, logos (partner chains), hero images. Home: 28/28 empty.
- Social icons (VK/Telegram) in footer have no accessible name; video-popup button has `aria-label="video-popup"` only; header `<a>` logo/hamburger without names; the contact email "buttons" in a11y tree are `role=button`, not links (`mailto:` missing in footer — emails are plain text/JS, only `job@` is a `mailto:`).
- Auto-playing background video with no reduced-motion handling/poster; 1 phone input uses `type=text` for city (`type=tel` on city field in /cooperation/ B2B form).
- Skip links exist ("Skip to primary navigation / content") but are English on RU pages.

### 6.4 Performance
- Home HTML 281 KB, brand pages 350+ KB (Elementor markup + duplicated desktop/mobile sections + 4–6 forms/popups per page); 22 CSS files; Poppins loaded in **18 weights/italics** + Andika; jQuery/Elementor stack.
- 400 MB showreel (see §3.1); PNG photos; no WebP/AVIF; no `srcset` observed on lazy images for hero-like backgrounds (CSS backgrounds up to ~1 MB).
- Hero video has no poster → black flash.

### 6.5 Content: outdated / inconsistent
- **"25 лет на рынке"** (home/about/cooperation/career) but founded **1999** → 27 years in 2026. Numbers 2000 тонн / 150 экспертов / 70 регионов have no date/source. Career page says "25-летним опытом".
- Footer **©2024-2026**; Press center has **a single article dated 16.12.2024** (2 years old) — news section is effectively dead; EN too.
- Cooperation page and homepage/meta description ignore the third brand **«Красное Золото»** (added 2025). Home brand teasers show only Avacha + Korsakov.
- Brand names/spelling: "Виктория" (RU) / "Victoria" (EN) but domain "v-seafood"; company legal name appears only in footer & policy.
- Different phone formatting: `+7 (495) 419-00-65` vs `+7(495)419-00-65 доб. 117` (contacts page).
- EN translation issues: "From clean water to your desk" (should be *table*); Russian text in /en/korsakov-brand/; Russian field labels on EN forms; "Archives" in RU; EN meta title lengths inconsistent.
- Vacancies: salaries/vacancy list undated; employment info may be stale (page last modified 2026-10-07).
- `/sample-page/` WP boilerplate; `/thanks/` pages reachable directly.
- No: certificates/quality docs pages, catalog/price PDF (price is lead-gated by form), production photos, team, reviews, FAQ, cookie banner (a word "cookie" appears only in scripts; Metrika is loaded without consent), ИНН/ОГРН/legal address, requisites.
- Page `lastmod` (Yoast): home 2025-06-09, about 2026-07-05, brands 2025-07-15, cooperation/career 2026-10-07, brand pages 2026-11-21…27 — brand pages recently edited (new product photos in `uploads/2026/11/`).

### 6.6 Security / infra notes
- No `Strict-Transport-Security`, `X-Frame-Options`, `CSP`, `X-Content-Type-Options` headers observed (nginx-reuseport, PHP/8.4 exposed via `X-Powered-By`). gzip on.
- `/wp-admin/` is linked in HTML (found in link crawl: https://v-seafood.ru/wp-admin/) — login surface exposed; `?s=` search disallowed in robots but SearchAction in JSON-LD.
- Forms rely on honeypot only (no reCAPTCHA token seen) → spam risk; Metrika without consent banner (152-ФЗ/ cookies).

---

## 7. Recommendations for the Vue redesign (derived from audit)

1. **Routing / i18n:** `/` and `/en/`; clean slugs (`/products`, `/products/avacha`, `/products/korsakov`, `/products/red-gold`, `/cooperation`, `/careers`, `/press`, `/contacts`, `/privacy`); 301-map every old URL (list in §1.1, esp. `/brands/`, `/info/`, `/en/*-2`, `/products/`→RU). Keep hreflang + x-default. Use Nuxt (SSR/SSG) for SEO since content is static.
2. **Content model:** brands (3) → product groups → SKUs (weight, package, shelf-life, image) from `data/products.json`; stats; partners (retail 11, producers 8); vacancies (3) with `JobPosting` schema; news; contacts/requisites. Move all copy to RU/EN JSON.
3. **Media:** re-encode hero video (keep 1080p ≈ 9 MB; add 720p + poster + `prefers-reduced-motion` fallback); replace 400 MB showreel with HLS/MP4 ≤ 20 MB or YouTube/RuTube embed; convert PNG/JPG → WebP/AVIF with srcset; obtain SVG/dark logo; write real alt texts (list in `data/collect.json`).
4. **Forms:** single reusable `LeadForm` (name, phone*, email, city, type, message, consent) + CV upload variant; backend endpoint replacing `admin-ajax.php`; add captcha (Yandex SmartCaptcha) + success page `noindex`.
5. **Legal:** add requisites (ИНН/ОГРН/legal address), cookie/Metrika consent, update policy (cookies, analytics), fix ©/years ("27 лет" or computed from 1999).
6. **Design tokens:** §4; unify one orange (#EE6A2A), one bg (#ECEEF2); drop template colours (#2575FC, #5BC0DE etc. exist in theme CSS).
7. **Analytics:** keep Yandex.Metrika 99204237 goals for each form (popup, price-list, B2B, contact, career).

---

## 8. Appendix — per-page SEO snapshot

| URL | Title | Meta desc | OG img | #H1 |
|---|---|---|---|---|
| / | Виктория - Рыба и икра | yes | yes | 2 |
| /about/ | О компании - Виктория | yes | yes | 1 |
| /brands/ | Продукция - Виктория | **no** | yes | 1 |
| /avacha/ | Продукция бренда Авача - Виктория | yes | yes | 1 |
| /korsakov/ | Продукция бренда Корсаков - Виктория | yes | yes | 1 |
| /krasnoe-zoloto/ | Продукция бренда Красное Золото - Виктория | yes | yes | 1 |
| /cooperation/ | Рыба и икра оптом от производителя - Виктория | yes | yes | 1 |
| /career/ | Вакансии - Виктория | yes | yes | 1 |
| /info/ | Пресс-центр - Виктория | yes | **no** | 1 |
| /contacts/ | Контакты - Виктория | yes | **no** | 1 |
| /privacy-policy/ | Политика конфиденциальности - Виктория | **no** | **no** | 1 |
| /thanks/ | Спасибо - Виктория | **no** | **no** | 1 |
| /sample-page/ | Пример страницы - Виктория | **no** | **no** | 1 |
| /novaya-linejka-slabosolenoj-lososevoj-ryby-pod-brendom-avacha/ | Новая линейка слабосоленой лососевой рыбы под брендом АВАЧА - Виктория | **no** | yes | 1 |
| /category/news/ | Архивы Новости - Виктория | **no** | **no** | 1 |
| /products/ | Products - Victoria | **no** | yes | 1 |
| /en/ | Victoria - Fish and Red caviar | yes | yes | 2 |
| /en/home-page/ | Victoria - Fish and Red caviar | yes | yes | 2 |
| /en/about-company/ | About company - Victoria | yes | yes | 1 |
| /en/products/ | Products - Victoria | **no** | yes | 1 |
| /en/avacha-brand/ | Avacha brand products - Victoria | yes | yes | 1 |
| /en/korsakov-brand/ | Korsakov brand products - Victoria | yes | yes | 1 |
| /en/red-gold/ | Red Gold brand products - Victoria | yes | yes | 1 |
| /en/cooperation-2/ | Fish and caviar wholesale from the manufacturer - Victoria | yes | yes | 1 |
| /en/vacancies/ | Vacancies - Victoria | yes | yes | 1 |
| /en/press-center/ | Press Center - Victoria | yes | **no** | 1 |
| /en/contact/ | Contacts - Victoria | yes | **no** | 1 |
| /en/privacy-policy-en/ | Privacy Policy - Victoria | **no** | **no** | 1 |
| /en/thanks-page/ | Thanks page - Victoria | **no** | **no** | 1 |
| /en/new-line-of-lightly-salted-salmon-fish-under-avacha-brand/ | New line of lightly salted salmon fish under AVACHA brand - Victoria | **no** | yes | 1 |
| /en/category/news-en/ | Архивы News - Victoria | **no** | **no** | 1 |
