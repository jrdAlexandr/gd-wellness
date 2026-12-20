# GD Wellness — лендинги «Хлеб на закваске» и «ЗОЖ-клуб»

Сайт: https://www.gdwellness.net (деплой на Vercel из ветки `main`).

## Запуск

Нужен Node.js 20.19+ или 22.12+.

```bash
npm install
npm run dev      # локальная разработка
npm run build    # сборка в dist/
```

## Страницы

| Адрес | Страница | HTML | Код |
|---|---|---|---|
| `/`, `/bread` | Хлеб на закваске | `index.html` | `src/pages/bread/` |
| `/healthy-club` | ЗОЖ-клуб | `healthy-club/index.html` | `src/pages/club/` |

Адреса без `.html` настроены в `vercel.json` (на Vercel) и в `vite.config.ts` (локально).

## Где что лежит

```
src/
  constants/links.ts   все ссылки: оплата Tribute, бот клуба, поддержка, соцсети, адреса страниц
  constants/fonts.ts   шрифты
  components/          общее для обеих страниц: навигация сверху, подвал, логотип, иконки
  hooks/useLightbox.ts просмотр фото во весь экран (стрелки, Esc, блокировка прокрутки)
  pages/
    bread/             страница хлеба
    club/              страница клуба
      main.tsx         точка входа
      *Page.tsx        порядок секций на странице
      sections/        по файлу на каждую секцию: разметка и её стили
      content.tsx      тексты, списки, фото, вопросы-ответы
      ui.ts            общие элементы секций: заголовки, кнопки
      GlobalStyle.ts   базовые стили страницы
      theme.ts         палитра (клуб)
  assets/              фото: MyBread, Reviews (хлеб), club (клуб)
public/                файлы без обработки: фон и превью ссылок, QR-код бота, иконки сайта
```

Что где менять:

- **Ссылки** (оплата, бот, соцсети, поддержка) — только `src/constants/links.ts`.
- **Тексты, вопросы, отзывы** — `content.tsx` нужной страницы.
- **Вид секции** — файл в `sections/`.
- **Порядок секций** — `BreadPage.tsx` / `ClubPage.tsx`.

Фото хлеба: полную версию положите в `src/assets/MyBread/optimized/`,
превью (до 560px) — в `src/assets/MyBread/thumbs/` с тем же именем и расширением `.jpg`,
и допишите имя файла в `breadPhotoFiles` в `src/pages/bread/content.tsx`. Отзывы — так же, в `Reviews/`.

Прочее: `public/hero.jpg` — фон первого экрана хлеба, `public/og-image.jpg` и `public/og-club.jpg` — превью ссылок (1200×630),
`vercel.json` — адреса страниц и долгий кэш для файлов сборки.

Папка `_source/` (выгрузки из Telegram, исходные скриншоты) — только локально, в git не попадает.
