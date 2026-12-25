# Виктория (v-seafood) — сайт

Vue 3 + Vite + `vite-ssg` (RU + EN). Статический хостинг на GitHub Pages.

## Запуск

```bash
npm install
node scripts/process-assets.mjs   # один раз после скачивания raw-медиа
npm run dev
npm run build
npm run preview
```

## Где что менять

| Что | Файл |
|---|---|
| Телефоны, адрес, соцсети | `src/data/site.js` |
| Тексты RU/EN, бренды, вакансии, пресса | `src/data/content.js` |
| SKU | `src/data/products.json` |
| Поиск по каталогу (окончания, «250г», «красная икра») | `src/lib/search.js` |
| Фоны под телефон и малые логотипы | `scripts/mobile-crops.mjs` |

## Переменные (GitHub → Settings → Variables)

| Variable | Зачем |
|---|---|
| `CUSTOM_DOMAIN` | `v-seafood.ru` — боевой домен |
| `FORM_ENDPOINT` | POST JSON для заявок; без него — mailto на sales@ |
| `YM_ID` | Яндекс Метрика (пока не подключаем, слой готов) |

## Цели Метрики

`lead_form`, `thanks_page`, `phone_click`, `telegram_click`, `vk_click`, `email_click`, `maps_click`

## TODO от заказчика

- ИНН / ОГРН / КПП
- Точные координаты производства
- Полный юридический текст политики (дословно)
- Актуальность вакансий и прайсов
- Оригинал тёмного логотипа (сейчас только белый PNG)
- Сжатая версия корпоративного шоурила (исходник ~400 MB)

## Запуск: поисковики, нейросети, метрики

Всё подготовлено в коде, счётчики и теги **не подключены** (появятся только после задания переменных ниже).

**Что уже сделано**
- `sitemap.xml`, `robots.txt` (на боевом домене явно разрешены ИИ-краулеры: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Yandex Additional), `llms.txt` (краткое описание для ИИ, шаблон — `scripts/llms.txt`, править при изменении фактов).
- Каждая страница: `canonical`, `hreflang` (где есть EN), Open Graph, JSON-LD (Organization/LocalBusiness, хлебные крошки, товары/списки).
- Источник визита (`utm_*`, `yclid`, реферер: Яндекс/Google/ИИ-сервисы) запоминается на время сессии и **попадает в текст заявки** и в параметры целей, чтобы видеть «Директ / кампания / ключ» по каждой заявке.
- Цели Метрики и клики по контактам — см. «Цели Метрики».

**Переменные репозитория** (Settings → Secrets and variables → Actions → Variables)

| Переменная | Что делает |
|---|---|
| `CUSTOM_DOMAIN` | боевой домен: открывает индексацию, включает `llms.txt` и разрешения для ИИ-ботов |
| `YM_ID` | номер счётчика Яндекс Метрики — подключит счётчик и цели |
| `YANDEX_VERIFICATION` | код из Яндекс Вебмастера (вставится как `<meta name="yandex-verification">`) |
| `GOOGLE_VERIFICATION` | код из Google Search Console |
| `BING_VERIFICATION` | код из Bing Webmaster Tools (понадобится и для части ИИ-поиска) |

**Порядок после переезда на домен**
1. Задать `CUSTOM_DOMAIN`, дождаться деплоя, проверить `/robots.txt`, `/sitemap.xml`, `/llms.txt`.
2. Яндекс Вебмастер: добавить сайт → код в `YANDEX_VERIFICATION` → отправить sitemap, задать регион, проверить «Качество сайта» и «Диагностику». Google Search Console и Bing — то же самое.
3. Создать счётчик Метрики → `YM_ID` → завести цели из таблицы ниже (тип «JavaScript-событие») → включить «Вебвизор» только после баннера cookies и обновления политики.
4. Яндекс Директ: привязать счётчик к кампаниям (включится автометка `yclid`). Шаблон отслеживания ссылок для объявлений:
   `utm_source=yandex&utm_medium=cpc&utm_campaign={campaign_id}&utm_content={ad_id}&utm_term={keyword}`
   Визиты из Директа смотреть в Метрике: «Источники, сводка → Директ» и «Отчёты → Источники → Метки UTM»; конверсии — по цели «Спасибо за заявку».
5. Оценка в поиске и ИИ: Вебмастер → «Поисковые запросы» и «Страницы в поиске»; Search Console → «Эффективность»; ссылки из ИИ-сервисов видны в Метрике как источник «Переходы по ссылкам на сайтах» (подтипы chatgpt.com, perplexity.ai и т.д.).
