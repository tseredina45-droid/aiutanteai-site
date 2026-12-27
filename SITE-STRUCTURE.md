# Архитектура сайта и структура URL: Aiutante AI

> **Домен:** `https://aiutanteai.com/`  
> **Тип структуры:** Кластерная модель (Hub & Spoke / Pillar-Cluster Architecture)  
> **Специфика:** SaaS / B2B AI Platform  

---

## 1. Карта URL-иерархии (Site Architecture Tree)

```text
https://aiutanteai.com/
│
├── / (Главная страница экосистемы Aiutante AI)
│
├── /seller (Лендинг: Умный продавец 24/7)
│   ├── /seller/whatsapp (AI-продавец в WhatsApp Business)
│   ├── /seller/telegram (AI-продавец в Telegram)
│   ├── /seller/instagram (AI-продавец в Instagram Direct)
│   └── /seller/avito (AI-продавец в чатах Авито)
│
├── /traffic (Лендинг: Автопилот трафика и лидогенерация)
│   ├── /traffic/meta (Лидогенерация в Facebook & Instagram)
│   ├── /traffic/telegram-ads (Трафик из Telegram Ads и каналов)
│   └── /traffic/cold-outreach (Автоматический холодный аутрич)
│
├── /content (Лендинг: Контент-завод)
│   ├── /content/reels-shorts (Сценарии вирусных коротких видео)
│   ├── /content/articles (AI-статьи и SEO-тексты)
│   └── /content/social-media (Автопостинг и контент-планы)
│
├── /try-on (Лендинг: Виртуальная примерка для бутиков)
│   ├── /try-on/dresses (Примерка платьев и женской одежды)
│   ├── /try-on/shoes (Виртуальная примерка обуви)
│   └── /try-on/accessories (Примерка украшений и очков)
│
├── /solutions (Отраслевые решения / By Industry)
│   ├── /solutions/fashion (Для брендов одежды и шоурумов)
│   ├── /solutions/real-estate (Для застройщиков и агентств недвижимости)
│   ├── /solutions/edtech (Для онлайн-школ и инфобизнеса)
│   ├── /solutions/auto (Для автодилеров и сервисных центров)
│   ├── /solutions/beauty (Для салонов красоты и косметологии)
│   └── /solutions/b2b-services (Для консалтинга и оптовых компаний)
│
├── /integrations (Хаб интеграций)
│   ├── /integrations/amocrm (Связка с amoCRM)
│   ├── /integrations/bitrix24 (Связка с 1С-Битрикс24)
│   ├── /integrations/whatsapp-business (Официальный WhatsApp Cloud API)
│   ├── /integrations/telegram-bot (Интеграция Telegram Bot API)
│   └── /integrations/1c (Интеграция с 1С:Предприятие)
│
├── /compare (Сравнительный хаб / Bottom-of-Funnel)
│   ├── /compare/aiutante-vs-manychat
│   ├── /compare/aiutante-vs-wazzup
│   ├── /compare/aiutante-vs-intercom
│   ├── /compare/manychat-alternatives
│   └── /compare/wazzup-alternatives
│
├── /resources (Центр знаний и ресурсов)
│   ├── /resources/blog (Экспертный B2B блог)
│   ├── /resources/case-studies (Кейсы с подтверждёнными ROI)
│   ├── /resources/roi-calculator (Интерактивный калькулятор экономии)
│   └── /resources/prompts (Библиотека промптов и сценариев продаж)
│
├── /pricing (Тарифные планы и калькулятор подписки)
├── /consultation (Запись на персональный демо-разбор)
└── /privacy (Политика конфиденциальности и GDPR)
```

---

## 2. Стратегия внутренней перелинковки (Internal Linking Strategy)

```mermaid
graph TD
    Home["Главная (aiutanteai.com)"] --> ProductPages["Продукты (/seller, /traffic, /content, /try-on)"]
    ProductPages --> SubProducts["Каналы и фичи (/seller/whatsapp и др.)"]
    ProductPages --> Solutions["Отрасли (/solutions/fashion и др.)"]
    Solutions --> CaseStudies["Кейсы (/resources/case-studies/...)"]
    CaseStudies --> Consultation["Консультация / Демо (/consultation)"]
    Blog["Статьи блога (/resources/blog/...)"] --> Compare["Сравнения (/compare/...)"]
    Compare --> ProductPages
    Blog --> ProductPages
    Integrations["Интеграции (/integrations/...)"] --> ProductPages
```

### Принципы перелинковки:
1. **Pillar -> Cluster:** С каждого главного продукта идут контекстные ссылки на отраслевые кейсы и специфические интеграции.
2. **Blog -> BoFu:** Каждая информационная статья содержит контекстный врез на соответствующую продуктовую страницу или инструмент-сравнение.
3. **Хлебные крошки (Breadcrumbs):** Полноценная навигационная цепочка с микроразметкой `BreadcrumbList` на всех вложенных страницах.
4. **Контекстный футер:** В футере сайта размещаются прямые ссылки на ключевые отраслевые решения и интеграции для быстрого краулинга поисковыми роботами.

---

## 3. Матрица разметки микроданными (Schema.org)

| Тип страницы | Основной тип Schema | Дополнительные сущности Schema |
|---|---|---|
| **Главная (`/`)** | `WebSite`, `Organization` | `SoftwareApplication`, `SiteNavigationElement` |
| **Продукты (`/seller`, `/traffic`, `/content`, `/try-on`)** | `SoftwareApplication` | `Offer`, `AggregateRating`, `FAQPage` |
| **Сравнения (`/compare/*`)** | `Product`, `WebPage` | `ItemList`, `FAQPage` |
| **Отраслевые (`/solutions/*`)** | `Service` | `Offer`, `Review`, `CaseStudy` |
| **Интеграции (`/integrations/*`)** | `TechArticle` | `SoftwareApplication`, `HowTo` |
| **Статьи блога (`/resources/blog/*`)** | `Article` / `BlogPosting` | `Person` (автор), `Organization` (издатель) |
| **Кейсы (`/resources/case-studies/*`)** | `Article` | `Review`, `Rating`, `Organization` (клиент) |
| **Контакты и Консультация (`/consultation`)** | `ContactPage` | `Organization`, `ScheduleAction` |
