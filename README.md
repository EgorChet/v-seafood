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
