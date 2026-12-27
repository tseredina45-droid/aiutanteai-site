# Техническое задание (ТЗ) на разработку веб-сайта

---

## 1. Общие сведения и цели проекта

### 1.1. Название и назначение
* **Название проекта:** Alutante
* **Тип проекта:** Современный высокопроизводительный веб-сайт с гибридным рендерингом, интерактивными интерфейсами и интеграцией с облачной Serverless-базой данных.
* **Основная цель:** Создание масштабируемого, быстрого, SEO-оптимизированного веб-ресурса с премиальным эко-дизайном, высокой конверсией и безупречным пользовательским опытом (UX) на всех устройствах.

### 1.2. Ключевые бизнес- и технические задачи
1. Обеспечить максимальную скорость загрузки страниц (Core Web Vitals в «зелёной зоне»: PageSpeed > 90/100).
2. Реализовать современный адаптивный интерфейс на базе эко-палитры (оттенки камня, зелени, песка).
3. Обеспечить глубокую SEO-оптимизацию через серверный рендеринг (SSR / SSG / ISR) и разметку Schema.org (JSON-LD).
4. Настроить отказоустойчивое сохранение заявок и управление данными через Neon PostgreSQL с серверлесс-пулом соединений.
5. Заложить чистую модульную архитектуру для простоты масштабирования и долгосрочной поддержки.

---

## 2. Технологический стек

| Слой / Компонент | Технология | Версия / Пакет | Описание и роль в проекте |
| :--- | :--- | :--- | :--- |
| **Базовый фреймворк** | **Next.js** (React 18.3) | `14.2.x` (App Router) | Архитектура `src/app`, поддержка React Server Components (RSC) и Client Components, Server Actions, встроенная оптимизация изображений и шрифтов. |
| **Язык разработки** | **TypeScript** | `5.5.x` | Строгая статическая типизация (`"strict": true`, `"noImplicitAny": true`), автогенерация контрактов данных. |
| **Стилизация & Дизайн** | **Tailwind CSS + PostCSS** | `3.4.x` | Утилитарные стили с кастомной дизайн-системой, CSS-переменными для эко-палитры (камня, мха/зелени, песка). |
| **UI-примитивы** | **Radix UI** | `@radix-ui/react-*` | Доступные (WAI-ARIA), нестилизованные интерактивные компоненты (Dialog, Popover, Dropdown, Accordion, Tooltip, Select). |
| **Утилиты стилизации** | **clsx + tailwind-merge + cva** | `clsx`, `tailwind-merge`, `class-variance-authority` | Безопасная композиция и разрешение конфликтов классов Tailwind (паттерн `cn()`), типобезопасные варианты компонентов. |
| **Иконки** | **Lucide React** | `lucide-react` | Единая векторная библиотека иконок с оптимизацией tree-shaking. |
| **База данных** | **Neon PostgreSQL** | `@neondatabase/serverless` | Serverless Postgres в AWS с мгновенным холодным стартом, пулом соединений поверх HTTP/WebSocket. |
| **Валидация & Формы** | **Zod + React Hook Form** | `zod`, `react-hook-form`, `@hookform/resolvers` | Клиентская и серверная валидация схем данных (DTO, формы обратной связи). |
| **Менеджер пакетов** | **pnpm / npm** | Node.js LTS (>= 20.x) | Детерминированное разрешение зависимостей. |

---

## 3. Архитектура проекта и файловая структура

### 3.1. Структура директорий (`src/`)

```text
Alutante/
├── public/                     # Статические ассеты (svg, webp, favicons, robots.txt, og-images)
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (site)/             # Группа публичных маршрутов
│   │   │   ├── layout.tsx      # Корневой лейаут публичной части (Header, Footer, Providers)
│   │   │   ├── page.tsx        # Главная страница
│   │   │   ├── about/          # Страница «О компании / Проекте»
│   │   │   ├── catalog/        # Каталог / Услуги / Продукция
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx
│   │   │   ├── contacts/       # Контакты и форма связи
│   │   │   └── privacy/        # Политика конфиденциальности
│   │   ├── api/                # API Route Handlers (вебхуки, healthcheck)
│   │   │   ├── health/route.ts
│   │   │   └── webhooks/route.ts
│   │   ├── global-error.tsx    # Глобальный перехватчик критических ошибок
│   │   ├── not-found.tsx       # Страница 404
│   │   ├── sitemap.ts          # Динамическая генерация sitemap.xml
│   │   ├── robots.ts           # Генерация robots.txt
│   │   └── layout.tsx          # Базовый HTML-каркас (шрифты, метатеги, lang)
│   ├── components/
│   │   ├── ui/                 # Атомарные UI-компоненты (button, input, dialog, card, badge и т.д.)
│   │   ├── common/             # Переиспользуемые секции (Header, Footer, MobileNav, CookieBanner)
│   │   ├── sections/           # Специфичные секции страниц (HeroSection, Features, FAQ, CTA)
│   │   └── forms/              # Интерактивные формы с валидацией (ContactForm, LeadModalForm)
│   ├── config/                 # Конфигурационные файлы (siteConfig, navigation, seo)
│   ├── db/                     # Слой работы с базой данных Neon Postgres
│   │   ├── index.ts            # Инициализация клиента (@neondatabase/serverless)
│   │   ├── schema.ts           # DDL-схемы таблиц и типы
│   │   └── queries/            # Типизированные запросы к БД
│   ├── hooks/                  # Кастомные React-хуки (useMediaQuery, useScroll, useToast)
│   ├── lib/                    # Вспомогательные утилиты (cn, formatters, rate-limit, telegram)
│   │   ├── utils.ts            # Функция cn (clsx + tailwind-merge)
│   │   └── validators/         # Zod-схемы валидации
│   ├── server/
│   │   └── actions/            # Next.js Server Actions (submitLead, subscribeNewsletter)
│   ├── styles/
│   │   └── globals.css         # Базовые стили Tailwind, CSS-переменные эко-палитры
│   └── types/                  # Глобальные TypeScript интерфейсы и типы
├── .env.example                # Шаблон переменных окружения
├── .gitignore
├── next.config.mjs             # Конфигурация Next.js
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts          # Конфигурация дизайн-токенов и темы
└── tsconfig.json               # Строгая конфигурация TypeScript
```

### 3.2. Принципы разделения компонентов
1. **Server Components (RSC) по умолчанию:** Все страницы (`page.tsx`), лейауты (`layout.tsx`) и контентные блоки рендерятся на сервере без отправки JavaScript-бандла клиенту.
2. **Client Components (`'use client'`):** Используются исключительно там, где требуется браузерный интерактив (состояние форм, анимации, хуки жизненного цикла, модальные окна Radix UI).
3. **Server Actions (`'use server'`):** Обработка отправки форм и мутации данных выполняются напрямую на сервере без необходимости ручного создания REST-эндпоинтов для внутренних форм.

---

## 4. Дизайн-система и UI/UX требования

### 4.1. Эко-палитра (Цветовая система)
Стилизация базируется на спокойной природной палитре: оттенки камня, мха/леса, песка и нейтрального фона.

* **Stone (Камень / Нейтральная основа):**
  * `stone-50` (`#fafaf9`) — Светлый фон карточек/подложек
  * `stone-100` (`#f5f5f4`) — Фон второстепенных блоков
  * `stone-200` (`#e7e5e4`) — Границы и разделители
  * `stone-700` (`#44403c`) — Второстепенный текст / иконки
  * `stone-900` (`#1c1917`) — Основной глубокий контрастный текст
* **Forest / Moss (Зелень / Акцент):**
  * `moss-50` (`#f2f7f4`) — Мягкий фон бейджей
  * `moss-600` (`#2d5a3f`) — Основной акцентный цвет (кнопки, активные ссылки, акценты)
  * `moss-700` (`#234731`) — Hover-состояние для кнопок и ссылок
* **Sand (Песок / Тёплый акцент):**
  * `sand-50` (`#fbf8f3`) — Базовый теплый фон страниц
  * `sand-200` (`#ebdccb`) — Рамки акцентных карточек
  * `sand-500` (`#c29f6b`) — Вторичные маркеры, декоративные элементы
* **Background & Foreground:**
  * Фоновый цвет по умолчанию: тёплый песочно-каменный оттенок `sand-50` / `stone-50`.
  * Текст по умолчанию: `stone-900` для максимальной читаемости.

### 4.2. Типографика
* **Шрифты:** Оптимизированное подключение через `next/font/google`:
  * Основной текст (Sans): **Inter** или **Plus Jakarta Sans** (высокая читаемость, переменная плотность).
  * Заголовки (Display/Serif): **Lora** / **Cormorant Garamond** или чистый гротеск **Cabinet Grotesk** для поддержания эстетики премиального эко-бренда.
* **Иерархия:** Четкие масштабы заголовков `h1`–`h6`, фиксированный line-height для предотвращения сдвигов макета (CLS = 0).

### 4.3. Требования к UI-компонентам (Radix + Tailwind)
* **Button:** Варианты `default` (зеленый мох), `secondary` (камень), `outline` (тонкая рамка), `ghost`, `link`. Поддержка состояний `loading`, `disabled`, `focus-visible`.
* **Input / Textarea:** Фокусное кольцо в оттенке мха (`ring-moss-600`), плавная подсветка ошибок валидации, поддержка иконок Lucide слева/справа.
* **Modal / Dialog:** Доступные всплывающие окна на базе `@radix-ui/react-dialog` с блокировкой скролла и плавной анимацией появления.
* **Toast-уведомления:** Оповещения об успешной отправке заявки или ошибках.
* **Accordion:** Интерактивный блок «Вопрос-Ответ» (FAQ) на базе `@radix-ui/react-accordion`.

### 4.4. Адаптивность и доступность (a11y)
* **Mobile-first подход:** Полноценный адаптив для экранов от 360px до 4K (брейкпоинты `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`).
* **Доступность (WCAG 2.1 AA):** Контрастность текста не менее 4.5:1, наличие атрибутов `aria-label`, навигация с клавиатуры (`focus-visible`), корректная семантика (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).

---

## 5. Функциональные требования и структура страниц

### 5.1. Карта страниц сайта

1. **Главная страница (`/`)**
   * **Header:** Логотип, навигационное меню, кнопка вызова формы заявки / контакты, переключатель языка (при необходимости).
   * **Hero Section:** Сильный УТП-заголовок, подзаголовок, фоновое оптимизированное изображение/паттерн, CTA-кнопки («Получить консультацию», «Смотреть каталог»).
   * **Блок преимуществ (Features / Value Proposition):** Карточки с иконками Lucide и описанием ключевых достоинств.
   * **Витрина / Популярные направления:** Интерактивные карточки с фильтрацией или ссылками вглубь сайта.
   * **О проекте / Философия качества:** Блок доверия с цифрами, сертификатами или историей бренда.
   * **Интерактивный FAQ:** Аккордеон с частыми вопросами.
   * **Форма захвата лидов (CTA Section):** Быстрая форма отправки контактов с маской телефона и мгновенной валидацией.
   * **Footer:** Карта сайта, контакты, соцсети, реквизиты, ссылки на правовые документы.

2. **Страница каталога / услуг (`/catalog` и `/catalog/[slug]`)**
   * Список категорий и карточек с предпросмотром.
   * Детальная страница элемента с галереей, характеристиками, описанием и кнопкой целевого действия.

3. **Страница «О компании» (`/about`)**
   * Миссия, ценности, команда, этапы работы.

4. **Страница контактов (`/contacts`)**
   * Интерактивная карта (или статическая заглушка с переходом на Яндекс/Google Карты), телефоны, мессенджеры, график работы, расширенная форма обратной связи.

5. **Служебные страницы:**
   * `/privacy` — Политика обработки персональных данных (соответствие регламенту GDPR).
   * `/not-found` — Кастомная страница 404 с кнопкой возврата на главную.

### 5.2. Обработка и сохранение заявок (Лид-менеджмент)
* Форма принимает: Имя, Телефон (с маской и валидацией международного формата), Email (опционально), Сообщение/комментарий, чекбокс согласия с политикой конфиденциальности.
* **Защита от спама:** Honeypot-поле + Rate Limiting по IP-адресу на уровне Next.js Middleware или Server Action.
* **Пайплайн обработки:**
  1. Валидация на клиенте (React Hook Form + Zod).
  2. Передача в Server Action `submitLead(formData)`.
  3. Повторная серверная валидация схем Zod.
  4. Сохранение в базу данных Neon PostgreSQL (таблица `leads`).
  5. Отправка моментального уведомления в Telegram-канал / бот администратора (через Telegram Bot API).
  6. Возврат понятного статуса пользователю (Toast / Экран успешной отправки).

---

## 6. База данных и схема данных (Neon PostgreSQL)

### 6.1. Подключение к Neon Postgres
* Использование драйвера `@neondatabase/serverless`.
* Подключение через Connection String с пулингом (PgBouncer/WebSocket): `DATABASE_URL=postgres://.../neondb?sslmode=require`.
* Поддержка быстрых запросов внутри Serverless Functions без утечки соединений.

### 6.2. Базовая схема таблиц (SQL DDL)

```sql
-- Таблица заявок / лидов
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255),
    message TEXT,
    source_url VARCHAR(500),
    status VARCHAR(50) DEFAULT 'new' NOT NULL, -- 'new', 'in_progress', 'completed', 'spam'
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),
    ip_address VARCHAR(45),
    user_agent TEXT
);

-- Индексы для быстрой фильтрации
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);

-- Таблица подписчиков / рассылки (при необходимости)
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL
);

-- Таблица для контентных элементов / каталога (если хранится в БД)
CREATE TABLE IF NOT EXISTS catalog_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    content TEXT,
    price NUMERIC(12, 2),
    images JSONB DEFAULT '[]'::jsonb,
    is_published BOOLEAN DEFAULT TRUE NOT NULL,
    order_index INT DEFAULT 0 NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_catalog_slug ON catalog_items(slug);
CREATE INDEX IF NOT EXISTS idx_catalog_published ON catalog_items(is_published);
```

---

## 7. Нефункциональные требования

### 7.1. Производительность (Performance & Web Vitals)
* **LCP (Largest Contentful Paint):** < 2.0 сек.
* **CLS (Cumulative Layout Shift):** < 0.05.
* **FID / INP (Interaction to Next Paint):** < 150 мс.
* Использование `next/image` для автоматической конвертации в AVIF/WebP, задания `sizes` и `priority` для первого экрана.
* Оптимизация шрифтов через `next/font` с нулевым FOUT/FOIT.

### 7.2. Поисковая оптимизация (SEO)
* Генерация статических и динамических метатегов с помощью Next.js Metadata API (`title`, `description`, `keywords`, `canonical`).
* Настройка OpenGraph и Twitter Card для привлекательных превью в соцсетях и мессенджерах.
* Разметка структурированных данных Schema.org (JSON-LD: `Organization`, `WebSite`, `Product` / `Service`, `BreadcrumbList`).
* Автоматическая генерация `sitemap.xml` и `robots.txt` через App Router.

### 7.3. Безопасность
* Валидация и санитизация всех входящих параметров через Zod.
* Защита заголовков HTTP (HSTS, X-Content-Type-Options, X-Frame-Options, CSP).
* Изоляция приватных переменных окружения (доступны только на сервере без префикса `NEXT_PUBLIC_`).
* Ограничение частоты запросов (Rate Limiting) для форм и API.

---

## 8. Переменные окружения (`.env.example`)

```env
# Node Environment
NODE_ENV=development

# URL сайта
NEXT_PUBLIC_SITE_URL=https://alutante.ru

# База данных Neon PostgreSQL
DATABASE_URL=postgresql://user:password@ep-sample-123456.eu-central-1.aws.neon.tech/neondb?sslmode=require

# Telegram уведомления (для администратора)
TELEGRAM_BOT_TOKEN=123456789:AAExampleBotToken
TELEGRAM_CHAT_ID=-1001234567890

# Настройки безопасности
RATE_LIMIT_MAX=5
RATE_LIMIT_WINDOW_MS=60000
```

---

## 9. План и этапы разработки

| Этап | Задачи | Результат |
| :--- | :--- | :--- |
| **Этап 1: Инициализация и дизайн-система** | • Разворачивание Next.js 14.2 + TS 5.5 + Tailwind 3.4.<br>• Настройка токенов эко-палитры в `tailwind.config.ts` и `globals.css`.<br>• Создание базовых UI-примитивов (Button, Input, Dialog, Toast, Accordion) с Radix UI и Lucide. | Готовый UI-кит и настроенная дизайн-система. |
| **Этап 2: База данных и серверный слой** | • Создание БД в Neon PostgreSQL, выполнение миграций (DDL).<br>• Настройка подключения `@neondatabase/serverless`.<br>• Реализация Server Actions и Zod-валидации для заявок.<br>• Интеграция с Telegram Bot API для уведомлений. | Рабочий бэкенд-слой и сохранение данных. |
| **Этап 3: Верстка публичных страниц** | • Верстка Главной страницы (Hero, Features, FAQ, CTA, Footer).<br>• Верстка страниц «О компании», «Каталог/Услуги», «Контакты».<br>• Адаптивная мобильная навигация (Mobile Drawer/Sheet). | Полностью сверстанные адаптивные страницы. |
| **Этап 4: Интеграция, интерактив и формы** | • Подключение форм захвата к Server Actions.<br>• Интерактивные фильтры/галереи.<br>• Обработка состояний загрузки (Skeleton UI, Suspense) и ошибок (Error Boundaries). | Полностью функциональный веб-сайт. |
| **Этап 5: SEO, Оптимизация и Тестирование** | • Настройка Metadata, OpenGraph, JSON-LD микроразметки.<br>• Генерация `sitemap.xml`, `robots.txt`.<br>• Аудит Core Web Vitals, кроссбраузерное тестирование. | Готовый к релизу и продакшн-деплою проект. |

---

## 10. Критерии приемки (Definition of Done)

1. **Кодовая база:** Полное отсутствие ошибок TypeScript (`tsc --noEmit`), линтера (`next lint`) и чистый билд (`next build`).
2. **Адаптивность:** Корректное отображение на смартфонах (iOS / Android), планшетах и десктопах (от 360px до 2560px).
3. **Функционал лидогенерации:** Тестовая заявка успешно валидируется, сохраняется в Neon Postgres и в течение 2 секунд доставляется в Telegram.
4. **Скорость и SEO:** Оценка производительности PageSpeed Insights (Mobile >= 85, Desktop >= 95), корректно валидируемая микроразметка Schema.org.
