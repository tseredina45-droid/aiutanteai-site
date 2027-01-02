import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { DirectForm } from '../../yandex-direct/direct-form';
import '../../yandex-direct/yandex-direct.css';
import '../../cards/cards.css';

export const metadata: Metadata = {
  ...constructMetadata({
    title: 'Immagini prodotto per Amazon ed eBay',
    description: 'Set di 4 immagini prodotto per Amazon ed eBay in 24 ore a 30 €. Niente modelli pronti: creiamo tutto sul tuo prodotto e sul tuo stile.',
    path: '/it/schede-prodotto',
  }),
  alternates: { canonical: '/it/schede-prodotto', languages: { 'it-IT': '/it/schede-prodotto', 'ru-RU': '/cards' } },
};

const FORM = {
  lang: 'it' as const,
  service: 'Италия, карточки товара. Товар',
  field: 'Il tuo prodotto o il link',
  button: 'Ordina il set',
  hello: 'Ciao! Vorrei un set di immagini prodotto. Il mio prodotto: ',
  role: 'di Aiutante AI',
  next: 'Per iniziare, mandami le foto del prodotto o il link:',
};

/* eslint-disable @next/next/no-img-element */
export default function SchedeProdottoPage() {
  return (
    <div className="yd cd" lang="it">
      <header className="yd-top"><div className="yd-w">
        <a className="yd-logo" href="/"><img className="yd-sign" src="/alutante-logo-sign.webp" alt="" /><img src="/aiutante-logo-brand.webp" alt="Aiutante AI" /></a>
        <a className="yd-tg" href={SITE_CONFIG.messengers.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div></header>

      <section className="yd-hero"><div className="yd-w cd-hero">
        <div>
          <h1>Immagini prodotto per Amazon ed&nbsp;eBay</h1>
          <p className="cd-fast">4 immagini in&nbsp;24&nbsp;ore a&nbsp;30&nbsp;€</p>
          <p className="cd-own">Niente modelli pronti: creiamo le immagini sul tuo prodotto e nel tuo stile.</p>
          <p>Non devi perdere tempo e soldi in tentativi, cercare un freelance e controllare il suo lavoro.</p>
          <div className="yd-b"><a className="yd-btn" href="#form">Ordina il set</a><a className="yd-btn yd-alt" href="#works">Guarda gli esempi</a></div>
          <p className="yd-note">Il set comprende 4 immagini di un prodotto. Le 24 ore partono quando abbiamo foto, dati del prodotto e pagamento.</p>
        </div>
        <img className="cd-main" src="/images/works/it-card-cream.webp" width={900} height={1200} alt="Immagine di una crema viso con albicocche" />
      </div></section>

      <section className="yd-s" id="works"><div className="yd-w">
        <h2>Un prodotto, quattro immagini</h2>
        <p className="cd-lead">Il set risponde alle domande di chi compra: com’è, perché è utile e come sta nella vita reale.</p>
        <div className="cd-works cd-tall cd-cards">
          <figure><img src="/images/works/set-white.webp" width={900} height={1200} loading="lazy" alt="Tazza termica verde su sfondo bianco" /><figcaption><strong>Su sfondo bianco</strong>Solo il prodotto</figcaption></figure>
          <figure><img src="/images/works/it-set-info.webp" width={900} height={1200} loading="lazy" alt="Infografica con i vantaggi della tazza termica" /><figcaption><strong>Infografica</strong>I vantaggi in breve</figcaption></figure>
          <figure><img src="/images/works/set-person.webp" width={900} height={1200} loading="lazy" alt="Donna con la tazza termica in una strada autunnale" /><figcaption><strong>Con una persona</strong>Si capisce la misura</figcaption></figure>
          <figure><img src="/images/works/set-interior.webp" width={900} height={1200} loading="lazy" alt="Tazza termica in cucina accanto a un cornetto" /><figcaption><strong>Ambientata</strong>Il prodotto in casa</figcaption></figure>
        </div>
        <h2 className="cd-next">Ogni prodotto ha il suo stile</h2>
        <p className="cd-lead">Gli esempi in questa pagina mostrano prodotti di fantasia: servono a far vedere la grafica.</p>
        <div className="cd-works cd-tall cd-cards">
          <figure><img src="/images/works/it-card-mug.webp" width={900} height={1200} loading="lazy" alt="Immagine di una tazza termica in montagna" /><figcaption><strong>Casa e viaggio</strong>Tazza termica</figcaption></figure>
          <figure><img src="/images/works/it-card-cream.webp" width={900} height={1200} loading="lazy" alt="Immagine di una crema viso" /><figcaption><strong>Cosmetica</strong>Crema viso</figcaption></figure>
          <figure><img src="/images/works/it-card-toy.webp" width={900} height={1200} loading="lazy" alt="Immagine di un arcobaleno in legno" /><figcaption><strong>Bambini</strong>Arcobaleno in legno</figcaption></figure>
          <figure><img src="/images/works/it-card-lamp.webp" width={900} height={1200} loading="lazy" alt="Immagine di una lampada da tavolo" /><figcaption><strong>Luce e arredo</strong>Lampada senza fili</figcaption></figure>
        </div>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2>Cosa puoi ordinare</h2>
        <div className="yd-g">
          <div><h3>Immagine principale</h3><p>Prodotto grande su sfondo bianco, senza scritte.</p></div>
          <div><h3>Infografica</h3><p>Misure, materiali, contenuto e risposte alle domande prima dell’acquisto.</p></div>
          <div><h3>Scene con il prodotto</h3><p>Il prodotto in casa, in tavola, all’aperto o in un’atmosfera di festa.</p></div>
          <div><h3>Abiti sulla modella</h3><p>Creiamo una modella per il tuo brand. <a href="/it/prova-abiti">Guarda un esempio</a></p></div>
          <div><h3>Video del prodotto</h3><p>Un video breve per la scheda e per i social, con preventivo sulla tua idea.</p></div>
          <div><h3>Stile unico</h3><p>Più prodotti con la stessa grafica, così il negozio si riconosce.</p></div>
        </div>
      </div></section>

      <section className="yd-s yd-soft"><div className="yd-w">
        <h2>Come lavoriamo</h2>
        <ol className="yd-steps">
          <li><div><h3>Ci mandi il prodotto</h3><p>Bastano foto nitide fatte col telefono o il link al prodotto.</p></div></li>
          <li><div><h3>Confermiamo il set</h3><p>4 immagini di un prodotto costano 30 €. Se vuoi un video, ti diciamo prima il prezzo.</p></div></li>
          <li><div><h3>Creiamo il set in 24 ore</h3><p>Scegliamo colori, caratteri e scene per il tuo brand. Controlliamo che forma, colore e scritte siano come sul prodotto vero.</p></div></li>
          <li><div><h3>Controlli e scarichi</h3><p>Ricevi i file pronti da caricare nel tuo account venditore.</p></div></li>
        </ol>
      </div></section>

      <section className="yd-s"><div className="yd-w">
        <h2 style={{ marginBottom: '28px' }}>Domande frequenti</h2>
        <details><summary>Quanto costa?</summary><p>Il set di 4 immagini di un prodotto costa 30 €. Il prezzo del video dipende da cosa deve mostrare: raccontaci l’idea e ti facciamo un preventivo.</p></details>
        <details><summary>Davvero in 24 ore?</summary><p>Sì, il set di 4 immagini di un prodotto è pronto in 24 ore. Contiamo da quando abbiamo foto, dati del prodotto e pagamento. Per molti prodotti o per un video ti diciamo prima i tempi.</p></details>
        <details><summary>Usate modelli pronti?</summary><p>No. Creiamo ogni set da zero per il tuo prodotto, i tuoi clienti e il tuo negozio. Se hai logo, colori o esempi che ti piacciono, mandaceli con le foto.</p></details>
        <details><summary>Che foto servono?</summary><p>Foto nitide, con buona luce, da più lati. Se ci sono scritte o disegni, fotografali da vicino.</p></details>
        <details><summary>Che formato hanno le immagini?</summary><p>Quadrato o verticale, come preferisci. Per Amazon l’immagine principale è su sfondo bianco e senza scritte, l’infografica va tra le immagini successive.</p></details>
        <details><summary>Posso scrivere «Bestseller» o «Sconto»?</summary><p>Meglio di no: Amazon non ammette scritte promozionali sulle immagini. Mostriamo i vantaggi del prodotto in altro modo.</p></details>
        <details><summary>Garantite più vendite?</summary><p>No. Contano anche prezzo, recensioni e disponibilità. Noi rispondiamo di immagini chiare e curate.</p></details>
      </div></section>

      <section className="yd-s yd-end" id="form"><div className="yd-w">
        <div>
          <h2>Ordina il tuo set a 30 €</h2>
          <p>Scrivi cosa vendi o incolla il link al prodotto. Ti contattiamo e prepariamo le 4 immagini in 24 ore.</p>
          <div className="yd-b"><a className="yd-btn yd-alt" href={SITE_CONFIG.messengers.whatsapp} target="_blank" rel="noopener noreferrer">Manda le foto su WhatsApp</a></div>
        </div>
        <DirectForm text={FORM} />
      </div></section>

      <footer className="yd-foot"><div className="yd-w"><span>Aiutante AI</span><a href="/it/prova-abiti">Abiti sulla modella</a><a href="/privacy">Privacy policy</a></div></footer>
    </div>
  );
}
