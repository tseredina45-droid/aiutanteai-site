import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { DirectForm } from '../yandex-direct/direct-form';
import '../yandex-direct/yandex-direct.css';
import '../cards/cards.css';

export const metadata: Metadata = constructMetadata({
  title: 'Фото одежды на модели без фотосъёмки',
  description:
    'Ваша одежда на созданной модели: фото и видео для каталога, маркетплейса и соцсетей. Не шаблон, а образ под ваш стиль. Первая картинка бесплатно и за 24 часа.',
  path: '/primerka',
});

const FORM = {
  service: 'Примерка одежды. Товар',
  field: 'Какую одежду вы продаёте?',
  button: 'Получить картинку бесплатно',
  link: 'Ссылка на ваш сайт, магазин или соцсеть',
  hello: 'Здравствуйте! Оставил(а) заявку на бесплатную картинку. Вот фото моей вещи: ',
  role: 'специалист Aiutante AI',
  next: 'Чтобы сделать бесплатную картинку, пришлите фото одной вещи, спереди и сзади:',
};

/* eslint-disable @next/next/no-img-element */
export default function FittingPage() {
  return (
    <div className="yd cd">
      <header className="yd-top"><div className="yd-w">
        <a className="yd-logo" href="/"><img className="yd-sign" src="/alutante-logo-sign.webp" alt="" /><img src="/aiutante-logo-brand.webp" alt="Aiutante AI" /></a>
        <a className="yd-tg" href={SITE_CONFIG.messengers.telegram} target="_blank" rel="noopener noreferrer">Telegram</a>
      </div></header>

      <section className="yd-hero"><div className="yd-w cd-hero">
        <div>
          <h1>Ваша одежда на&nbsp;модели без фотосъёмки</h1>
          <p className="cd-fast">Первая картинка бесплатно и за&nbsp;24&nbsp;часа</p>
          <p className="cd-own">Не шаблон: создаём модель и образ под вашу одежду и точно в вашем стиле.</p>
          <p>Не нужно искать студию, модель и фотографа или тратить время и деньги на свои попытки.</p>
          <div className="yd-b"><a className="yd-btn" href="#form">Получить картинку</a><a className="yd-btn yd-alt" href="#works">Посмотреть примеры</a></div>
          <p className="yd-note">24 часа считаем с момента, когда получили фото вещи и ссылку на ваш магазин.</p>
        </div>
        <img className="cd-main" src="/images/works/dress-look.webp" width={800} height={1200} alt="Созданная модель в платье с воланами на набережной" />
      </div></section>

      <section className="yd-s" id="works"><div className="yd-w">
        <h2>Одно платье: от фото товара до видео</h2>
        <div className="cd-works cd-tall">
          <figure><img src="/images/works/dress-source.webp" width={640} height={960} loading="lazy" alt="Исходное фото платья" /><figcaption><strong>Фото товара</strong>То, что было в начале</figcaption></figure>
          <figure><img src="/images/works/model.webp" width={640} height={960} loading="lazy" alt="Модель, созданная нейросетью" /><figcaption><strong>Модель</strong>Создали нейросетью</figcaption></figure>
          <figure><img src="/images/works/dress-look.webp" width={800} height={1200} loading="lazy" alt="Модель в платье на набережной" /><figcaption><strong>Готовый образ</strong>Платье на модели у моря</figcaption></figure>
        </div>
        <figure className="cd-wide"><video src="/images/works/dress-video.mp4" poster="/images/works/dress-video.webp" controls playsInline preload="none" aria-label="Видео с моделью в платье" /><figcaption><strong>Видео</strong>Видно, как вещь двигается при ходьбе</figcaption></figure>
        <h2 className="cd-next">Одна модель: два образа в костюме</h2>
        <div className="cd-works cd-tall cd-suit">
          <figure><img src="/images/works/suit-model.webp" width={759} height={1350} loading="lazy" alt="Модель, созданная нейросетью: портрет, вид спереди и сбоку" /><figcaption><strong>Модель</strong>Создали нейросетью</figcaption></figure>
          <figure><img src="/images/works/suit-look.webp" width={760} height={1350} loading="lazy" alt="Модель в чёрном жакете и многослойной юбке в холле" /><figcaption><strong>Образ в полный рост</strong>Вышивка и пуговицы на месте</figcaption></figure>
          <figure><img src="/images/works/suit-sofa.webp" width={759} height={1350} loading="lazy" alt="Та же модель в том же костюме на диване" /><figcaption><strong>Кадр для соцсетей</strong>Та же модель, другая поза</figcaption></figure>
        </div>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2>Что можно заказать</h2>
        <div className="yd-g">
          <div><h3>Модель под ваш бренд</h3><p>Выбираем возраст, внешность и типаж, близкие вашим покупателям.</p></div>
          <div><h3>Одна модель для каталога</h3><p>Один и тот же человек во всех вещах, чтобы магазин выглядел цельно.</p></div>
          <div><h3>Любое место</h3><p>Белый фон для маркетплейса, город, море или интерьер.</p></div>
          <div><h3>Видео с одеждой</h3><p>Модель идёт и поворачивается, покупатель видит вещь в движении.</p></div>
          <div><h3>Карточки с инфографикой</h3><p>Добавляем размеры и состав для Wildberries и Ozon. <a href="/cards">Посмотреть карточки</a></p></div>
          <div><h3>Кадры для соцсетей</h3><p>Готовим фото и ролики под ваши публикации и рекламу.</p></div>
        </div>
      </div></section>

      <section className="yd-s yd-soft"><div className="yd-w yd-audit">
        <div>
          <h2>Постоянный контент с вашей моделью</h2>
          <p>Создаём лицо вашего бренда один раз. Дальше каждый месяц надеваем на него новые вещи, готовим фото и видео и сами публикуем в ваших соцсетях.</p>
          <div className="yd-b"><a className="yd-btn" href="#form">Обсудить контент на месяц</a></div>
        </div>
        <ul>
          <li><strong>Вы присылаете новинки:</strong> достаточно фото вещей</li>
          <li><strong>Мы составляем план</strong> публикаций на месяц и согласуем его с вами</li>
          <li><strong>Делаем фото, видео и тексты</strong> с одной и той же моделью</li>
          <li><strong>Публикуем по плану,</strong> а вы занимаетесь магазином</li>
        </ul>
      </div></section>

      <section className="yd-s" id="price"><div className="yd-w">
        <h2>Начните с одной картинки</h2>
        <div className="cd-prices">
          <div><h3>Первая картинка</h3><p className="cd-sum">Бесплатно</p><p>Одна ваша вещь на модели. Нужна ссылка на магазин или соцсеть.</p><div className="yd-b"><a className="yd-btn" href="#form">Получить картинку</a></div></div>
          <div><h3>Проба на новинках</h3><p className="cd-sum">4 900 ₽</p><p>3 вещи, 9 кадров и одно короткое видео для каталога и соцсетей.</p></div>
          <div><h3>Контент на месяц</h3><p className="cd-sum">от 19 900 ₽</p><p>8 публикаций с вашей моделью, из них 2 видео. Тексты и размещение входят.</p></div>
        </div>
      </div></section>

      <section className="yd-s yd-soft"><div className="yd-w">
        <h2>Как проходит работа</h2>
        <ol className="yd-steps">
          <li><div><h3>Делаем первую картинку бесплатно</h3><p>Вы оставляете ссылку на магазин и присылаете фото одной вещи. Можно снять на телефон.</p></div></li>
          <li><div><h3>Выбираем объём и срок</h3><p>Если картинка понравилась, берёте пробу или контент на месяц. До начала работы вы знаете, сколько кадров получите, когда и за какую сумму.</p></div></li>
          <li><div><h3>Создаём модель и образы</h3><p>Следим, чтобы цвет, крой и детали совпадали с настоящей вещью.</p></div></li>
          <li><div><h3>Вы проверяете и забираете</h3><p>Отдаём готовые фото и видео для каталога, маркетплейса и соцсетей.</p></div></li>
        </ol>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2 style={{ marginBottom: '28px' }}>Частые вопросы</h2>
        <details><summary>Что нужно для бесплатной картинки?</summary><p>Ссылка на ваш сайт, магазин или соцсеть и фото одной вещи. Картинка готова за 24 часа после того, как мы всё получили. Делаем одну на магазин. Заказывать что-то после неё не обязательно.</p></details>
        <details><summary>Сколько это стоит?</summary><p>Первая картинка бесплатно. 3 вещи, 9 кадров и видео стоят 4 900 ₽, контент на месяц от 19 900 ₽. Для большого каталога посчитаем отдельно.</p></details>
        <details><summary>Это будет шаблон?</summary><p>Нет. Модель, место и настроение подбираем под вашу одежду и покупателей. Если есть любимые примеры или стиль магазина, пришлите их вместе с фото.</p></details>
        <details><summary>Какие фото нужны?</summary><p>Чёткие, спереди и сзади, при хорошем свете. Узор, вышивку и необычную ткань лучше снять крупно.</p></details>
        <details><summary>Одежда будет похожа на настоящую?</summary><p>Мы сверяем каждый кадр с вашими фото: цвет, крой, узор и детали. Перед сдачей вы тоже всё проверяете.</p></details>
        <details><summary>Поможет ли это покупателю выбрать размер?</summary><p>Фото показывает, как вещь выглядит на человеке. Размер лучше выбирать по таблице с замерами, её можно добавить на отдельный слайд.</p></details>
        <details><summary>Можно работать с вами каждый месяц?</summary><p>Да. Модель остаётся той же, меняются вещи, места и сюжеты. Вы присылаете новинки, мы готовим и публикуем контент по согласованному плану.</p></details>
        <details><summary>Можно сделать примерку для клиентов моего магазина?</summary><p>Да, настроим такой сервис по запросу: клиент присылает своё фото и видит вашу вещь на себе. Напишите, где вы продаёте, и мы назовём стоимость и срок.</p></details>
        <details><summary>Модель настоящая?</summary><p>Нет, её создаёт нейросеть. Поэтому не нужны студия, фотограф и договор с моделью.</p></details>
      </div></section>

      <section className="yd-s yd-end" id="form"><div className="yd-w">
        <div>
          <h2>Получите первую картинку бесплатно</h2>
          <p>Оставьте ссылку на ваш магазин или соцсеть. Потом пришлёте фото одной вещи, и мы покажем её на модели.</p>
        </div>
        <DirectForm text={FORM} />
      </div></section>

      <footer className="yd-foot"><div className="yd-w"><span>Aiutante AI</span><a href="/cards">Карточки товара</a><a href="/privacy">Политика конфиденциальности</a></div></footer>
    </div>
  );
}
