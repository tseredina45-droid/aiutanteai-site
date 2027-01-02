import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { DirectForm } from '../yandex-direct/direct-form';
import '../yandex-direct/yandex-direct.css';
import './cards.css';

export const metadata: Metadata = constructMetadata({
  title: 'Карточки товара для Wildberries и Ozon',
  description:
    'Набор карточек товара для Wildberries и Ozon за 24 часа. Не шаблон: создаём под ваш товар и стиль.',
  path: '/cards',
});

const FORM = {
  service: 'Карточки товара. Товар',
  field: 'Ваш товар или ссылка на него',
  button: 'Узнать стоимость',
  hello: 'Здравствуйте! Оставил(а) заявку на карточки товара. Мой товар: ',
  role: 'специалист Aiutante AI',
  next: 'Чтобы быстрее назвать стоимость, пришлите фото товара или ссылку на него:',
};

/* eslint-disable @next/next/no-img-element */
export default function CardsPage() {
  return (
    <div className="yd cd">
      <header className="yd-top"><div className="yd-w">
        <a className="yd-logo" href="/"><img className="yd-sign" src="/alutante-logo-sign.webp" alt="" /><img src="/aiutante-logo-brand.webp" alt="Aiutante AI" /></a>
        <a className="yd-tg" href={SITE_CONFIG.messengers.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
      </div></header>

      <section className="yd-hero"><div className="yd-w cd-hero">
        <div>
          <h1>Карточки товара для Wildberries и&nbsp;Ozon</h1>
          <p className="cd-fast">Набор карточек за&nbsp;24&nbsp;часа</p>
          <p className="cd-own">Не шаблон: создаём карточки под ваш товар и точно в вашем стиле.</p>
          <p>Не нужно тратить время и деньги на свои попытки, искать фрилансера и проверять его работу.</p>
          <div className="yd-b"><a className="yd-btn" href="#form">Узнать стоимость</a><a className="yd-btn yd-alt" href="#works">Посмотреть работы</a></div>
          <p className="yd-note">Набор: 4 кадра одного товара. 24 часа считаем с момента, когда получили фото, данные о товаре и оплату.</p>
        </div>
        <img className="cd-main" src="/images/works/card-perfume.webp" width={800} height={1057} alt="Карточка духов Yara с персиками, жасмином и водопадом" />
      </div></section>

      <section className="yd-s" id="works"><div className="yd-w">
        <h2>Посмотрите, что получается</h2>
        <div className="cd-works">
          <figure><img src="/images/works/card-tea.webp" width={800} height={800} loading="lazy" alt="Карточка чайного сервиза «Осень» с инфографикой" /><figcaption><strong>Инфографика</strong>Главное о товаре видно сразу</figcaption></figure>
          <figure><img src="/images/works/card-tea-scene.webp" width={800} height={800} loading="lazy" alt="Чайный сервиз «Осень» на столе у окна" /><figcaption><strong>Сцена</strong>Товар в красивой обстановке</figcaption></figure>
          <figure><video src="/images/works/perfume-video.mp4" poster="/images/works/perfume-video.webp" controls playsInline preload="none" aria-label="Рекламный ролик духов" /><figcaption><strong>Ролик</strong>Короткое видео о товаре</figcaption></figure>
        </div>
        <h2 className="cd-next">Один товар, четыре кадра</h2>
        <p className="cd-lead">Такой набор отвечает на главные вопросы покупателя: как выглядит, чем полезен и как смотрится в жизни.</p>
        <div className="cd-works cd-tall cd-cards">
          <figure><img src="/images/works/set-white.webp" width={900} height={1200} loading="lazy" alt="Зелёная термокружка на белом фоне" /><figcaption><strong>На белом фоне</strong>Товар без лишнего</figcaption></figure>
          <figure><img src="/images/works/set-info.webp" width={900} height={1200} loading="lazy" alt="Инфографика с преимуществами термокружки" /><figcaption><strong>Инфографика</strong>Коротко о преимуществах</figcaption></figure>
          <figure><img src="/images/works/set-person.webp" width={900} height={1200} loading="lazy" alt="Женщина с термокружкой на осенней улице" /><figcaption><strong>С человеком</strong>Понятен размер</figcaption></figure>
          <figure><img src="/images/works/set-interior.webp" width={900} height={1200} loading="lazy" alt="Термокружка на кухне рядом с круассаном" /><figcaption><strong>В интерьере</strong>Товар в жизни</figcaption></figure>
        </div>
        <h2 className="cd-next">Разным товарам нужен разный стиль</h2>
        <p className="cd-lead">Эти карточки и набор с термокружкой мы сделали на придуманных товарах, чтобы показать оформление.</p>
        <div className="cd-works cd-tall cd-cards">
          <figure><img src="/images/works/card-mug.webp" width={900} height={1200} loading="lazy" alt="Карточка термокружки на фоне гор" /><figcaption><strong>Для дома и поездок</strong>Термокружка</figcaption></figure>
          <figure><img src="/images/works/card-cream.webp" width={900} height={1200} loading="lazy" alt="Карточка крема для лица с абрикосами" /><figcaption><strong>Косметика</strong>Крем для лица</figcaption></figure>
          <figure><img src="/images/works/card-toy.webp" width={900} height={1200} loading="lazy" alt="Карточка деревянной радуги" /><figcaption><strong>Детские товары</strong>Радуга из дерева</figcaption></figure>
          <figure><img src="/images/works/card-lamp.webp" width={900} height={1200} loading="lazy" alt="Карточка настольной лампы" /><figcaption><strong>Свет и интерьер</strong>Лампа без провода</figcaption></figure>
        </div>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2>Что можно заказать</h2>
        <div className="yd-g">
          <div><h3>Главный слайд</h3><p>Крупный товар и одна понятная выгода, чтобы карточку заметили в выдаче.</p></div>
          <div><h3>Инфографика</h3><p>Размеры, состав, комплект и ответы на вопросы, которые покупатель задаёт перед заказом.</p></div>
          <div><h3>Сцены с товаром</h3><p>Показываем товар в жизни: дома, на столе, на природе или в праздничной обстановке.</p></div>
          <div><h3>Одежда на модели</h3><p>Создаём модель под ваш бренд. <a href="/primerka">Посмотреть пример</a></p></div>
          <div><h3>Ролик для карточки</h3><p>Оживляем товар в коротком видео для карточки и соцсетей.</p></div>
          <div><h3>Единый стиль</h3><p>Оформляем несколько товаров одинаково, чтобы магазин узнавали.</p></div>
        </div>
      </div></section>

      <section className="yd-s yd-soft"><div className="yd-w">
        <h2>Как проходит работа</h2>
        <ol className="yd-steps">
          <li><div><h3>Вы присылаете товар</h3><p>Подойдут чёткие фото с телефона или ссылка на товар.</p></div></li>
          <li><div><h3>Называем цену</h3><p>До начала работы вы знаете, что войдёт в набор и сколько он стоит.</p></div></li>
          <li><div><h3>Создаём набор за 24 часа</h3><p>Подбираем цвета, шрифты и сцены под ваш бренд. Следим, чтобы форма, цвет и надписи на товаре совпадали с настоящими.</p></div></li>
          <li><div><h3>Вы проверяете и забираете</h3><p>Отдаём готовые файлы, которые можно сразу загрузить в кабинет продавца.</p></div></li>
        </ol>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2 style={{ marginBottom: '28px' }}>Частые вопросы</h2>
        <details><summary>Сколько это стоит?</summary><p>Зависит от числа слайдов, сложности сцен и нужен ли ролик. Пришлите товар, и мы назовём точную сумму до начала работы.</p></details>
        <details><summary>Правда за 24 часа?</summary><p>Да, набор из 4 кадров одного товара готов за 24 часа. Отсчёт начинаем, когда получили фото, данные о товаре и оплату. Если товаров много или нужен ролик, срок назовём заранее.</p></details>
        <details><summary>Это будет шаблон?</summary><p>Нет. Каждый набор создаём с нуля: под ваш товар, покупателя и стиль магазина. Если есть логотип, цвета или любимые примеры, пришлите их вместе с фото.</p></details>
        <details><summary>Какие фото нужны?</summary><p>Чёткие, при хорошем свете, с нескольких сторон. Если на товаре есть надписи или узор, снимите их крупно.</p></details>
        <details><summary>Какого размера будут карточки?</summary><p>Готовим вертикальные изображения 3:4. Такой формат удобен и для Wildberries, и для Ozon.</p></details>
        <details><summary>Можно написать «Хит продаж» или «Скидка»?</summary><p>Не советуем: за рекламные надписи на фото карточку могут заблокировать. Покажем пользу товара другими словами.</p></details>
        <details><summary>Вы гарантируете рост продаж?</summary><p>Нет, на продажи влияют ещё цена, отзывы и наличие. Мы отвечаем за понятную и красивую карточку.</p></details>
      </div></section>

      <section className="yd-s yd-end" id="form"><div className="yd-w">
        <div>
          <h2>Узнайте стоимость карточек</h2>
          <p>Напишите, что продаёте, или вставьте ссылку на товар. Посмотрим и назовём цену. Набор сделаем за 24 часа.</p>
          <div className="yd-b"><a className="yd-btn yd-alt" href={SITE_CONFIG.messengers.telegram} target="_blank" rel="noopener noreferrer">Отправить фото в Telegram</a></div>
        </div>
        <DirectForm text={FORM} />
      </div></section>

      <footer className="yd-foot"><div className="yd-w"><span>Aiutante AI</span><a href="/yandex-direct">Реклама в Яндексе</a><a href="/privacy">Политика конфиденциальности</a></div></footer>
    </div>
  );
}
