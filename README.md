# AlterEgo Way — лендинг студии похудения

Студия похудения для женщин в Альметьевске и онлайн (Lena Pavlova, самозанятая).

**Live (preview):** https://alteregoway-ru-landing.forestwater59.workers.dev/
**Production:** https://alteregoway.ru

## Стек

- **Standalone HTML + JSX через Babel-в-браузере** (MVP, Stage 1)
- **React 18.3.1 dev** (UMD), **@babel/standalone 7.29.0**
- **Hosting:** Cloudflare Workers Static Assets
- **Шрифты:** Cormorant Garamond, Playfair Display, PT Serif, Inter (Google Fonts)

## Структура

```
alteregoway-ru-landing/
├── index.html             # Bundle-loader (Babel + 3 JSX)
├── alterego-ui.jsx        # Базовые UI (кнопки, разделители)
├── alterego-sections.jsx  # 12 секций лендинга
├── alterego-app.jsx       # Главное приложение
├── privacy.html           # Политика обработки ПД (152-ФЗ + спецкатегория здоровье)
├── terms.html             # Пользовательское соглашение + ФЗ-323 дисклеймер
├── uploads/               # 17 фото + 3 видео
├── _archive/              # Старые версии и bundle-копии (исключено через .assetsignore)
├── wrangler.jsonc         # CF Workers конфиг
├── .assetsignore          # Что не деплоить
└── .gitignore
```

## Деплой

### Локальный wrangler deploy

```powershell
npx wrangler deploy
```

Wrangler читает `wrangler.jsonc`, отдаёт всё из `./` как Static Assets, исключая патерны из `.assetsignore`.

### Через GitHub + CF Workers Builds

После `git push` Cloudflare билдит автоматически (если репо подключён).

## 152-ФЗ соответствие

- `privacy.html` — оператор ПД, цели, сроки, спецкатегория «состояние здоровья»
- `terms.html` — публичная оферта + дисклеймер о здоровье (ФЗ-323)
- Чекбокс согласия в QuizModal перед отправкой формы

⚠️ **TBD:** ИНН и e-mail оператора ПД (плейсхолдеры в privacy.html / terms.html — заполняет Marseille).

## Stage 2 (план)

Migrate to Vite + React production build когда Lighthouse Mobile проседает или клиент хочет SEO-эдж. Текущий dev React + Babel — это MVP.

## Связанные файлы

- [`Web-sites_auto_creation/clients/alterego/`](../Web-sites_auto_creation/clients/alterego/) — клиентская папка
- [`docs/domain-migration-alteregoway.md`](../Web-sites_auto_creation/docs/domain-migration-alteregoway.md) — лог переезда домена с Beget на Cloudflare
