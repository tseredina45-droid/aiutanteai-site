# План комплексной оптимизации веб-платформы Aiutante AI (Core Web Vitals, Mobile Performance, Accessibility, SEO)

## 1. Введение и цели
На основе официального полевого и лабораторного аудита Google PageSpeed Insights (Lighthouse 13.6.0) выявлены конкретные точки роста платформы [https://aiutanteai.com/](https://aiutanteai.com/):
- **Текущие показатели (Mobile)**: Performance: 56, Accessibility: 82, Best Practices: 92, SEO: 92.
- **Целевые показатели (Mobile)**: Performance: 90+, Accessibility: 95+, Best Practices: 100, SEO: 100.
- **Главные проблемы производительности**:
  - LCP: `5.3 s` (норма: `<= 2.5 s`)
  - TBT: `1,060 ms` (норма: `<= 200 ms`)
  - Общий объем сети: `2,921 KiB`
  - Неиспользуемый JavaScript: `~1,250 KiB`

---

## 2. Архитектурный скоуп работ

### [U-01] Оптимизация загрузки Chat Widget и PostHog (TBT & Unused JS)
- **Проблема**: Скрипт виджета `https://nro.bz/embed/...` инжектируется через `strategy="afterInteractive"` сразу при старте страницы. Внутри iframe грузится собственный бандл PostHog (`posthog-recorder.js`, `exception-autocapture.js`), который блокирует главный поток мобильного процессора на 1.7 секунды и съедает более 1 МБ трафика во время FCP/LCP.
- **Решение**:
  1. Перевести инициализацию виджета в отложенный режим (Idle / RequestIdleCallback или первый пользовательский жест `scroll` / `touchstart` / `mousemove` с таймаутом в 3.5 секунды).
  2. Добавить атрибут `title="Aiutante AI Assistant Chat"` в создаваемый iframe, устранив ошибку доступности `[frame-title]`.
  3. Добавить `loading="lazy"` для фрейма до момента его открытия.
- **Файлы**: `src/app/layout.tsx`.

### [U-02] Оптимизация LCP и видео/изображений (Hero & Service Banners)
- **Проблема**:
  - Видео-постеры и фоновые медиа весят до 300+ КБ (`service_content_factory.webp` и hero banner).
  - Элементы LCP в мобильной версии ожидают отрисовки тяжелых графических ассетов.
- **Решение**:
  1. Для главного Hero-изображения настроить `priority={true}` и корректный `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"`, предотвратив загрузку избыточных десктопных разрешений на смартфонах.
  2. Добавить `preload` для ключевого LCP-ресурса.
  3. Для фоновых видео в секциях добавить атрибут `preload="none"` (или `preload="metadata"`), чтобы не блокировать загрузку первого экрана.
- **Файлы**: `src/components/sections/hero.tsx`, `src/components/sections/services.tsx`, `next.config.mjs`.

### [U-03] Доступность (Accessibility): Ссылки «LEARN MORE» и контрастность
- **Проблема**:
  - Аудит `[link-text]`: Ссылки «LEARN MORE» в блоке `services.tsx` не содержат контекста назначения (`/seller`, `/traffic`, `/content`, `/try-on`).
  - Аудит `[color-contrast]`: Бейджи с текстом синего цвета `#0171fe` на светлом фоне имеют коэффициент 4.02:1 при норме 4.5:1.
  - Аудит `[label]`: Слайдер калькулятора `<input type="range" class="calculator-slider">` не имеет связанного `<label>` или `aria-label`.
  - Аудит `[target-size]`: Точки пагинации слайдера (10x10px) имеют недостаточную область нажатия (нужно минимум 24x24px / 48x48px с учетом padding).
  - Аудит `[heading-order]`: Заголовки перескакивают с `h2` сразу на `h4`.
- **Решение**:
  1. В `src/components/sections/services.tsx` для ссылок добавить атрибут `aria-label`: например, `${t.common.learnMoreBtn}: ${service.title}`.
  2. Заменить вложенный тег `<button>` внутри `<Link>` на стилизованный `Link` (устранение гидратационных предупреждений и лишней обертки).
  3. Для синего акцентного текста мелких лейблов использовать `#0158c7` либо фирменный темный `#03103b` для обеспечения контрастности > 4.5:1.
  4. Для слайдеров калькулятора добавить `aria-label="Volume / Budget"` и явные лейблы.
  5. Для точек слайдера увеличить интерактивный padding (`p-2 -m-2`) для выполнения нормы Touch Target Size.
  6. Выровнять иерархию заголовков (`h2 -> h3 -> h4`).
- **Файлы**: `src/components/sections/services.tsx`, `src/components/sections/calculator.tsx`, `src/components/sections/cases.tsx`.

### [U-04] Безопасность и заголовки (Security & Best Practices)
- **Проблема**:
  - Аудит `clickjacking-mitigation`: Отсутствуют заголовки `X-Frame-Options` или CSP `frame-ancestors`.
  - Отсутствуют директивы Permissions-Policy.
- **Решение**:
  1. В `next.config.mjs` настроить блок `headers()`:
     - `X-Frame-Options: SAMEORIGIN`
     - `X-Content-Type-Options: nosniff`
     - `Referrer-Policy: strict-origin-when-cross-origin`
     - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Файлы**: `next.config.mjs`.

---

## 3. Чек-лист проверки качества (Quality Gate)
1. `npm run typecheck` — отсутствие ошибок TypeScript.
2. `npm run build` — успешный продакшен-билд Next.js без предупреждений.
3. Повторный запуск аудита через `/seo google pagespeed https://aiutanteai.com/ --json` в ветке `main` после деплоя:
   - Performance (Mobile) >= 80+
   - Accessibility >= 95+
   - SEO = 100
   - Best Practices >= 96+
