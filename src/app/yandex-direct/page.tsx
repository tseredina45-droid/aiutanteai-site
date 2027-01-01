import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { DirectForm } from './direct-form';
import { FormParrot } from './flight';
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
    <p>Показываем вашу рекламу тем, кто уже ищет вашу услугу. Начнём с бесплатного аудита.</p>
    <Offer />
    <div className="yd-b"><a className="yd-btn" href="#form">Получить бесплатный аудит</a><a className="yd-btn yd-alt" href="https://t.me/tatyDos" target="_blank" rel="noopener">Написать в Telegram</a>
      <a className="yd-say yd-invite" href="#form">Полетели за бесплатным аудитом?</a>
      {/* Фирменный попугай на жёрдочке справа от цены */}
      <picture className="yd-parrot">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/images/parrot.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/parrot-anim.webp" width={327} height={962} alt="Попугай Aiutante AI" />
      </picture>
    </div>
    <p className="yd-note">Запускаем за 7 рабочих дней после оплаты и доступов. Если не запустим за 2 недели, вернём всю сумму.</p>
  </div></section>

  <section className="yd-s"><div className="yd-w">
    <h2>Результаты в Яндекс Директе</h2>
    <div className="yd-cases">
      <article className="yd-case"><div><h3>Кухни на заказ</h3><p className="yd-sub">Воронеж, 90 дней</p><p>Узкие запросы на поиске, реклама в сетях для тех, кто уже искал мебель, и объявления с фото реальных кухонь.</p></div><dl><div><dt>Расход</dt><dd>6 729 ₽</dd></div><div><dt>Заявки</dt><dd>23</dd></div><div><dt>Цена заявки</dt><dd>293 ₽</dd></div></dl></article>
      <article className="yd-case"><div><h3>Банковская карта рассрочки</h3><p className="yd-sub">Беларусь, два сайта</p><p>Поиск, сети и Мастер кампаний с оплатой за заявки.</p></div><dl><div><dt>Расход</dt><dd>25 649 ₽</dd></div><div><dt>Заявки</dt><dd>172</dd></div><div><dt>Цена заявки</dt><dd>149 ₽</dd></div></dl></article>
    </div>
  </div></section>

  <section className="yd-s"><div className="yd-w yd-audit">
    <div>
      <h2>Сначала бесплатный аудит</h2>
      <p>За 2 рабочих дня разберём вашу рекламу или идею запуска. Результат останется у вас, даже если не закажете настройку.</p>
      <div className="yd-b"><a className="yd-btn" href="#form">Получить аудит</a></div>
    </div>
    <ul>
      <li><strong>Список ошибок</strong> сайта и рекламы, которые мешают получать заявки</li>
      <li><strong>Запросы ваших клиентов:</strong> что они пишут в Яндексе</li>
      <li><strong>Расчёт бюджета</strong> для вашей темы и города</li>
    </ul>
  </div></section>

  <section className="yd-s yd-soft"><div className="yd-w">
    <h2>Что входит в настройку</h2>
    <div className="yd-g">
      <div><h3>Ключевые фразы</h3><p>Подбираем запросы, по которым ищут именно вашу услугу, и собираем кампанию на Поиске.</p></div>
      <div><h3>Защита от лишних кликов</h3><p>Исключаем неподходящие запросы, чтобы бюджет не уходил на случайных людей.</p></div>
      <div><h3>Объявления</h3><p>Пишем до 5 объявлений с заголовками под ваши запросы.</p></div>
      <div><h3>Учёт заявок</h3><p>Настраиваем Метрику так, чтобы считались реальные обращения, а не прокрутка страницы.</p></div>
      <div><h3>Месяц сопровождения</h3><p>Месяц после запуска смотрим, кто приходит, и сами вносим правки.</p></div>
      <div><h3>Понятный отчёт</h3><p>Показываем, сколько потрачено, сколько пришло заявок и что меняем дальше.</p></div>
    </div>
  </div></section>

  <section className="yd-s"><div className="yd-w">
    <h2>Как проходит работа</h2>
    <ol className="yd-steps">
      <li><div><h3>Делаем бесплатный аудит</h3><p>Смотрим услугу, сайт и текущую рекламу, если она есть. Это занимает 2 рабочих дня.</p></div></li>
      <li><div><h3>Считаем бюджет</h3><p>Предлагаем план и заключаем договор. Цена в нём фиксированная, без скрытых доплат.</p></div></li>
      <li><div><h3>Настраиваем и запускаем</h3><p>До 7 рабочих дней после оплаты и доступов. Реклама работает в вашем кабинете, доступ можно отозвать в любой момент.</p></div></li>
      <li><div><h3>Проверяем запросы и улучшаем</h3><p>Месяц после запуска смотрим, кто приходит, убираем лишнее и вносим правки. Это уже входит в стоимость.</p></div></li>
    </ol>
  </div></section>

  <section className="yd-s yd-soft"><div className="yd-w yd-price">
    <div><h2>Стоимость настройки</h2><Offer /><p style={{ marginTop: '16px' }}>Рекламный бюджет оплачивается отдельно, напрямую Яндексу.</p></div>
    <div className="yd-guard"><h3>Работаем по договору</h3><p>Запускаем за 7 рабочих дней. Если не запустим рекламу за 2 недели после оплаты и доступов, вернём всю сумму.</p><div className="yd-b"><a className="yd-btn" href="#form">Начать с аудита</a></div></div>
  </div></section>

  <section className="yd-s"><div className="yd-w">
    <h2 style={{ marginBottom: '28px' }}>Частые вопросы</h2>
    <details><summary>Какой нужен бюджет на рекламу?</summary><p>Зависит от услуги, города и конкуренции. На бесплатном расчёте покажем прогноз и предложим сумму для теста.</p></details>
    <details><summary>Когда пойдут заявки?</summary><p>Точный день не обещаем, это было бы нечестно. Рекламу запустим за 7 рабочих дней, а первые выводы можно делать, когда наберётся около 100 переходов по нужным запросам.</p></details>
    <details><summary>У меня нет сайта. Можно запустить рекламу?</summary><p>Да. Сделаем страницу под вашу услугу или подскажем более простой вариант для старта.</p></details>
    <details><summary>Реклама уже идёт, но заявок мало. Поможете?</summary><p>Да. Проверим запросы, площадки, цели и страницу и покажем, где теряется бюджет.</p></details>
  </div></section>

  <section className="yd-s yd-end" id="form"><div className="yd-w">
    <div>
      <h2>Получите бесплатный аудит</h2>
      <p>За 2 рабочих дня пришлём список ошибок, запросы ваших клиентов и расчёт бюджета.</p>
      <div className="yd-b">
        <a className="yd-btn yd-alt" href={SITE_CONFIG.messengers.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
      </div>
    </div>
    <div className="yd-formcol">
      <FormParrot />
      <DirectForm />
    </div>
  </div></section>
  <footer className="yd-foot"><div className="yd-w">
    <span>Aiutante AI</span>
    <a href="/privacy">Политика конфиденциальности</a>
  </div></footer>
</div>
  );
}
