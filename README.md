# NeoLand — сайт сообщества

Статический сайт Discord-сообщества NeoLand: `https://neoland.su`.

Сделан так, чтобы контент менялся **без кода** — через админку `https://neoland.su/admin/`.

## Стек

| Часть | Что используется |
|---|---|
| Генератор | [Astro](https://astro.build) (статическая сборка, ноль JS по умолчанию) |
| Контент | JSON-файлы в `src/data/` |
| Админка | [Sveltia CMS](https://sveltiacms.app) → `/admin/` |
| Хостинг | Netlify (сборка из GitHub) |
| Шрифты | Manrope + Unbounded, локально в `public/fonts/` |

## Быстрый старт

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # сборка в dist/
npm run preview  # проверить собранную версию
```

Нужен Node.js 22+.

## Структура

```
src/
├── data/                 # ← весь контент сайта
│   ├── site.json         # название, ссылки, цифры, цвета, первый экран
│   ├── team.json         # команда
│   ├── games.json        # игровые сервера
│   ├── wall.json         # стена памяти
│   └── history.json      # хронология
├── components/           # Nav, Footer, карточки, иконки
├── layouts/Base.astro    # <head>, мета-теги, подвал, скрипты
├── pages/                # index, servers, team, wall, 404, sitemap
├── styles/               # токены, шрифты, базовые стили
└── icons.ts              # сгенерированный набор SVG-иконок

public/
├── admin/                # Sveltia CMS (config.yml)
├── fonts/                # локальные woff2
├── images/uploads/       # загрузки из админки
├── favicon.svg
├── og-image.png          # превью для Discord/Telegram
└── _redirects            # старые адреса → новые
```

## Как менять контент

Два способа:

1. **Админка** `https://neoland.su/admin/` — формы, загрузка фото, кнопка Publish.
2. **Вручную** — править JSON в `src/data/`. Схема полей совпадает с `public/admin/config.yml`.

После сохранения Sveltia делает коммит в `main`, Netlify пересобирает сайт за 1–2 минуты.

## Авторизация админки

Используется GitHub OAuth через Netlify:

1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App
   - Homepage URL: `https://neoland.su`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
2. Скопировать Client ID и Client Secret.
3. Netlify → Project configuration → Security → OAuth → Install provider → GitHub.
4. Открыть `/admin/` → «Sign in with GitHub».

Альтернатива без OAuth: на экране входа Sveltia есть «Sign in with Token» (personal access token с правами Contents: Read and write).

## Деплой

Netlify читает `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

Важно: в настройках сайта Netlify (Build & deploy) не должно быть старых значений
(`publish = /`, пустая команда) — `netlify.toml` должен победить.

## Discord-онлайн

В `site.json` поле `discordWidgetId`:

1. Discord → Настройки сервера → Виджет → включить, скопировать Server ID.
2. Вставить ID в админке (Настройки сайта → ID Discord-сервера).
3. Сайт будет показывать живой онлайн через `discord.com/api/guilds/{id}/widget.json`.

Если поле пустое — показываются цифры из полей «Участников» и «Онлайн».

## Как добавить страницу

1. Создать `src/pages/название.astro` по образцу существующих.
2. Добавить ссылку в `src/components/Nav.astro` и `src/components/Footer.astro`.
3. Для контента — новый JSON в `src/data/` + коллекция в `public/admin/config.yml`.

## Иконки

Набор иконок генерируется скриптом:

```bash
node scripts/fetch-icons.mjs
```

Добавить новую иконку — дописать имя в массив в скрипте и перезапустить.

## Лицензия

См. `LICENSE`.
