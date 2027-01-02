import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { DirectForm } from '../../yandex-direct/direct-form';
import '../../yandex-direct/yandex-direct.css';
import '../../cards/cards.css';

export const metadata: Metadata = {
  ...constructMetadata({
    title: 'I tuoi abiti sulla modella, senza set fotografico',
    description: 'Foto e video dei tuoi capi su una modella creata per il tuo brand. Prima immagine gratis, in 24 ore.',
    path: '/it/prova-abiti',
  }),
  alternates: { canonical: '/it/prova-abiti', languages: { 'it-IT': '/it/prova-abiti', 'ru-RU': '/primerka' } },
};

const FORM = {
  lang: 'it' as const,
  service: 'Италия, примерка одежды. Товар',
  field: 'Che abbigliamento vendi?',
  button: 'Ricevi l’immagine gratis',
  link: 'Link al tuo sito, negozio o profilo social',
  hello: 'Ciao! Ho lasciato una richiesta per l’immagine gratuita. Ecco la foto del mio capo: ',
  role: 'di Aiutante AI',
  next: 'Per creare l’immagine gratuita, mandami le foto di un capo, davanti e dietro:',
};

/* eslint-disable @next/next/no-img-element */
export default function ProvaAbitiPage() {
  return (
    <div className="yd cd" lang="it">
      <header className="yd-top"><div className="yd-w">
        <a className="yd-logo" href="/"><img className="yd-sign" src="/alutante-logo-sign.webp" alt="" /><img src="/aiutante-logo-brand.webp" alt="Aiutante AI" /></a>
        <a className="yd-tg" href={SITE_CONFIG.messengers.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div></header>

      <section className="yd-hero"><div className="yd-w cd-hero">
        <div>
          <h1>I tuoi abiti sulla modella, senza set fotografico</h1>
          <p className="cd-fast">Prima immagine gratis, in&nbsp;24&nbsp;ore</p>
          <p className="cd-own">Niente modelli pronti: creiamo modella e look sui tuoi capi e nel tuo stile.</p>
          <p>Non devi cercare studio, modella e fotografo, né perdere tempo e soldi in tentativi.</p>
          <div className="yd-b"><a className="yd-btn" href="#form">Ricevi l’immagine</a><a className="yd-btn yd-alt" href="#works">Guarda gli esempi</a></div>
          <p className="yd-note">Le 24 ore partono quando abbiamo la foto del capo e il link al tuo negozio.</p>
        </div>
        <img className="cd-main" src="/images/works/dress-look.webp" width={800} height={1200} alt="Modella creata con l’AI in abito con volant sul lungomare" />
      </div></section>

      <section className="yd-s" id="works"><div className="yd-w">
        <h2>Un abito: dalla foto al video</h2>
        <div className="cd-works cd-tall">
          <figure><img src="/images/works/dress-source.webp" width={640} height={960} loading="lazy" alt="Foto di partenza dell’abito" /><figcaption><strong>Foto del capo</strong>Il punto di partenza</figcaption></figure>
          <figure><img src="/images/works/model.webp" width={640} height={960} loading="lazy" alt="Modella creata con l’AI" /><figcaption><strong>Modella</strong>Creata con l’AI</figcaption></figure>
          <figure><img src="/images/works/dress-look.webp" width={800} height={1200} loading="lazy" alt="Modella in abito sul lungomare" /><figcaption><strong>Look finito</strong>L’abito indossato, al mare</figcaption></figure>
        </div>
        <figure className="cd-wide"><video src="/images/works/dress-video.mp4" poster="/images/works/dress-video.webp" controls playsInline preload="none" aria-label="Video della modella in abito" /><figcaption><strong>Video</strong>Si vede come si muove il tessuto</figcaption></figure>
        <h2 className="cd-next">Una modella, due look</h2>
        <div className="cd-works cd-tall cd-suit">
          <figure><img src="/images/works/suit-model.webp" width={759} height={1350} loading="lazy" alt="Modella creata con l’AI: ritratto, fronte e lato" /><figcaption><strong>Modella</strong>Creata con l’AI</figcaption></figure>
          <figure><img src="/images/works/suit-look.webp" width={760} height={1350} loading="lazy" alt="Modella in giacca nera e gonna a balze" /><figcaption><strong>Figura intera</strong>Ricami e bottoni al loro posto</figcaption></figure>
          <figure><img src="/images/works/suit-sofa.webp" width={759} height={1350} loading="lazy" alt="La stessa modella seduta sul divano" /><figcaption><strong>Immagine per i social</strong>Stessa modella, altra posa</figcaption></figure>
        </div>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2>Cosa puoi ordinare</h2>
        <div className="yd-g">
          <div><h3>La modella del tuo brand</h3><p>Scegliamo età, aspetto e fisico vicini alle tue clienti.</p></div>
          <div><h3>Una modella per tutto il catalogo</h3><p>La stessa persona in tutti i capi, per un negozio coerente.</p></div>
          <div><h3>Qualsiasi luogo</h3><p>Sfondo bianco per il marketplace, città, mare o interni.</p></div>
          <div><h3>Video con i capi</h3><p>La modella cammina e si gira, la cliente vede il capo in movimento.</p></div>
          <div><h3>Immagini con infografica</h3><p>Aggiungiamo misure e composizione per Amazon ed eBay. <a href="/it/schede-prodotto">Guarda gli esempi</a></p></div>
          <div><h3>Contenuti per i social</h3><p>Foto e video per i tuoi post e per la pubblicità.</p></div>
        </div>
      </div></section>

      <section className="yd-s yd-soft"><div className="yd-w yd-audit">
        <div>
          <h2>Contenuti ogni mese con la tua modella</h2>
          <p>Creiamo il volto del tuo brand una volta sola. Poi ogni mese indossa i nuovi capi, prepariamo foto e video e li pubblichiamo sui tuoi social.</p>
          <div className="yd-b"><a className="yd-btn" href="#form">Parliamo dei contenuti</a></div>
        </div>
        <ul>
          <li><strong>Ci mandi le novità:</strong> bastano le foto dei capi</li>
          <li><strong>Prepariamo il piano</strong> del mese e lo approvi tu</li>
          <li><strong>Creiamo foto, video e testi</strong> sempre con la stessa modella</li>
          <li><strong>Pubblichiamo noi,</strong> tu pensi al negozio</li>
        </ul>
      </div></section>

      <section className="yd-s" id="price"><div className="yd-w">
        <h2>Inizia con una sola immagine</h2>
        <div className="cd-prices">
          <div><h3>Prima immagine</h3><p className="cd-sum">Gratis</p><p>Un tuo capo sulla modella. Serve il link al negozio o al profilo social.</p><div className="yd-b"><a className="yd-btn" href="#form">Ricevi l’immagine</a></div></div>
          <div><h3>Prova sulle novità</h3><p className="cd-sum">100 €</p><p>3 capi, 9 foto e un video breve per catalogo e social.</p></div>
          <div><h3>Contenuti del mese</h3><p className="cd-sum">Su preventivo</p><p>8 pubblicazioni con la tua modella, di cui 2 video. Testi e pubblicazione inclusi.</p></div>
        </div>
      </div></section>

      <section className="yd-s yd-soft"><div className="yd-w">
        <h2>Come lavoriamo</h2>
        <ol className="yd-steps">
          <li><div><h3>Creiamo la prima immagine gratis</h3><p>Lasci il link al negozio e mandi la foto di un capo. Va bene anche il telefono.</p></div></li>
          <li><div><h3>Scegliamo quantità e tempi</h3><p>Se l’immagine ti piace, scegli la prova o i contenuti del mese. Prima di iniziare sai quante immagini ricevi, quando e a che prezzo.</p></div></li>
          <li><div><h3>Creiamo modella e look</h3><p>Controlliamo che colore, taglio e dettagli siano come sul capo vero.</p></div></li>
          <li><div><h3>Controlli e scarichi</h3><p>Ricevi foto e video pronti per catalogo, marketplace e social.</p></div></li>
        </ol>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2 style={{ marginBottom: '28px' }}>Domande frequenti</h2>
        <details><summary>Cosa serve per l’immagine gratuita?</summary><p>Il link al tuo sito, negozio o profilo social e la foto di un capo. L’immagine è pronta 24 ore dopo aver ricevuto tutto. Ne facciamo una per negozio e non sei obbligato a ordinare altro.</p></details>
        <details><summary>Quanto costa?</summary><p>La prima immagine è gratis. 3 capi, 9 foto e un video breve costano 100 €. Per altri video, contenuti del mese e cataloghi ti facciamo un preventivo.</p></details>
        <details><summary>Usate modelli pronti?</summary><p>No. Scegliamo modella, luogo e atmosfera per i tuoi capi e le tue clienti. Se hai esempi che ti piacciono, mandaceli con le foto.</p></details>
        <details><summary>Che foto servono?</summary><p>Nitide, davanti e dietro, con buona luce. Fantasie, ricami e tessuti particolari vanno fotografati da vicino.</p></details>
        <details><summary>L’abito sarà come quello vero?</summary><p>Confrontiamo ogni immagine con le tue foto: colore, taglio, fantasia e dettagli. Prima della consegna controlli anche tu.</p></details>
        <details><summary>Aiuta a scegliere la taglia?</summary><p>La foto mostra come sta il capo su una persona. Per la taglia serve la tabella misure, che possiamo aggiungere in un’immagine a parte.</p></details>
        <details><summary>Si può lavorare insieme ogni mese?</summary><p>Sì. La modella resta la stessa, cambiano capi, luoghi e storie. Tu mandi le novità, noi prepariamo e pubblichiamo secondo il piano.</p></details>
        <details><summary>Si può offrire la prova online ai clienti del mio negozio?</summary><p>Sì, configuriamo il servizio su richiesta: il cliente manda una sua foto e si vede con il tuo capo addosso. Scrivici dove vendi e ti diciamo prezzo e tempi.</p></details>
        <details><summary>La modella è una persona vera?</summary><p>No, è creata con l’AI. Per questo non servono studio, fotografo e contratto con la modella.</p></details>
      </div></section>

      <section className="yd-s yd-end" id="form"><div className="yd-w">
        <div>
          <h2>Ricevi la prima immagine gratis</h2>
          <p>Lascia il link al tuo negozio o profilo social. Poi ci mandi la foto di un capo e te lo mostriamo sulla modella.</p>
        </div>
        <DirectForm text={FORM} />
      </div></section>

      <footer className="yd-foot"><div className="yd-w"><span>Aiutante AI</span><a href="/it/schede-prodotto">Immagini prodotto</a><a href="/privacy">Privacy policy</a></div></footer>
    </div>
  );
}
