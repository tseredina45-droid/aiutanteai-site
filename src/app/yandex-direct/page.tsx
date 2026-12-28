import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { DirectForm } from './direct-form';
import { Offer } from './offer';
import './yandex-direct.css';

export const metadata: Metadata = constructMetadata({
  title: 'Настройка рекламы в Яндексе с бесплатным аудитом',
  description:
    'Настройка Яндекс Директа для бизнеса: подбор запросов, объявления, учёт заявок и отчёт. Аудит бесплатно.',
  path: '/yandex-direct',
});

export default function YandexDirectPage() {
  return (
    <div className="yd">
  <header className="yd-top"><div className="yd-w">
    {/* eslint-disable @next/next/no-img-element */}
    <a className="yd-logo" href="/"><img className="yd-sign" src="/alutante-logo-sign.webp" alt="" /><img src="/aiutante-logo-brand.webp" alt="Aiutante AI" /></a>
    {/* eslint-enable @next/next/no-img-element */}
    <a className="yd-tg" href={SITE_CONFIG.messengers.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
  </div></header>
  <section className="yd-hero"><div className="yd-w">
    <h1>Настройка рекламы в&nbsp;Яндексе</h1>
    <p>Показываем вашу рекламу тем, кто уже ищет вашу услугу. Аудит бесплатно.</p>
    <Offer />
    <div className="yd-b"><a className="yd-btn" href="#form">Оставить заявку</a><a className="yd-btn yd-alt" href="https://t.me/tatyDos" target="_blank" rel="noopener">Написать в Telegram</a>
      {/* Фирменный попугай: выглядывает из-за кнопки на телефоне и из-за края блока на компьютере */}
      <picture className="yd-parrot">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/images/parrot.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/parrot-anim.webp" width={268} height={380} alt="Попугай Aiutante AI" />
      </picture>
    </div>
  </div></section>

  <section className="yd-s"><div className="yd-w">
    <h2>Результаты в Яндекс Директе</h2>
    <div className="yd-cases">
      <article className="yd-case"><div><h3>Кухни на заказ</h3><p className="yd-sub">Воронеж, 90 дней</p><p>Узкие запросы на поиске, реклама в сетях для тех, кто уже искал мебель, и объявления с фото реальных кухонь.</p></div><dl><div><dt>Расход</dt><dd>6 729 ₽</dd></div><div><dt>Заявки</dt><dd>23</dd></div><div><dt>Цена заявки</dt><dd>293 ₽</dd></div></dl></article>
      <article className="yd-case"><div><h3>Банковская карта рассрочки</h3><p className="yd-sub">Беларусь, два сайта</p><p>Поиск, сети и Мастер кампаний с оплатой за заявки.</p></div><dl><div><dt>Расход</dt><dd>25 649 ₽</dd></div><div><dt>Заявки</dt><dd>172</dd></div><div><dt>Цена заявки</dt><dd>149 ₽</dd></div></dl></article>
    </div>
  </div></section>

  <section className="yd-s yd-soft"><div className="yd-w">
    <h2>Что входит в настройку</h2>
    <div className="yd-g">
      <div><h3>Ключевые фразы</h3><p>Подбираем запросы, по которым ищут именно вашу услугу.</p></div>
      <div><h3>Защита от лишних кликов</h3><p>Исключаем неподходящие запросы и площадки, чтобы бюджет не уходил на случайных людей.</p></div>
      <div><h3>Объявления</h3><p>Пишем тексты под каждую группу запросов и готовим изображения.</p></div>
      <div><h3>Учёт заявок</h3><p>Настраиваем Метрику так, чтобы считались реальные обращения, а не прокрутка страницы.</p></div>
      <div><h3>Яндекс Карты</h3><p>Добавляем компанию на карты, чтобы вас находили рядом.</p></div>
      <div><h3>Понятный отчёт</h3><p>Показываем, сколько потрачено, сколько пришло заявок и что меняем дальше.</p></div>
    </div>
  </div></section>

  <section className="yd-s"><div className="yd-w">
    <h2>Как проходит работа</h2>
    <ol className="yd-steps">
      <li><div><h3>Разбираем вашу задачу</h3><p>Смотрим услугу, сайт и текущую рекламу, если она есть.</p></div></li>
      <li><div><h3>Считаем бюджет</h3><p>Предлагаем план и фиксируем смету в договоре, без скрытых доплат.</p></div></li>
      <li><div><h3>Настраиваем и запускаем</h3><p>Реклама работает в вашем кабинете. Доступ можно отозвать в любой момент.</p></div></li>
      <li><div><h3>Проверяем запросы и улучшаем</h3><p>Смотрим, кто приходит, и убираем лишнее. Если показатели не растут, корректируем стратегию бесплатно.</p></div></li>
    </ol>
  </div></section>

  <section className="yd-s yd-soft"><div className="yd-w yd-price">
    <div><h2>Стоимость настройки</h2><Offer /><p style={{ marginTop: '16px' }}>Рекламный бюджет оплачивается отдельно, напрямую Яндексу. Аудит бесплатный.</p></div>
    <a className="yd-btn" href="#form">Оставить заявку</a>
  </div></section>

  <section className="yd-s"><div className="yd-w">
    <h2 style={{ marginBottom: '28px' }}>Частые вопросы</h2>
    <details><summary>Какой нужен бюджет на рекламу?</summary><p>Зависит от услуги, города и конкуренции. На бесплатном расчёте покажем прогноз и предложим сумму для теста.</p></details>
    <details><summary>Когда пойдут заявки?</summary><p>Реклама начинает показываться после проверки Яндексом. Первые выводы можно делать, когда наберётся около 100 переходов по нужным запросам.</p></details>
    <details><summary>У меня нет сайта. Можно запустить рекламу?</summary><p>Да. Сделаем страницу под вашу услугу или подскажем более простой вариант для старта.</p></details>
    <details><summary>Реклама уже идёт, но заявок мало. Поможете?</summary><p>Да. Проверим запросы, площадки, цели и страницу и покажем, где теряется бюджет.</p></details>
  </div></section>

  <section className="yd-s yd-end" id="form"><div className="yd-w">
    <div>
      <h2>Расскажите о вашем бизнесе</h2>
      <p>Посмотрим рекламу или идею запуска и бесплатно посчитаем рекламный бюджет.</p>
      <div className="yd-b">
        <a className="yd-btn yd-alt" href={SITE_CONFIG.messengers.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
        <a className="yd-btn yd-alt" href={SITE_CONFIG.messengers.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </div>
    <DirectForm />
  </div></section>
  <footer className="yd-foot"><div className="yd-w">
    <span>Aiutante AI, {SITE_CONFIG.phone}</span>
    <a href="/privacy">Политика конфиденциальности</a>
  </div></footer>
</div>
  );
}
