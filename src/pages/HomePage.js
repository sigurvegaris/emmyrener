import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import ReviewList from '../components/ReviewList';

// Photo row under the quote. Each opens the Guides page.
const PARIS_PHOTOS = [
  { src: '/videos/site-escargots.webp', caption: 'Sunday in Le Marais', alt: 'Escargots at a Paris bistro' },
  { src: '/videos/site-louvre.webp', caption: 'Where I take friends', alt: 'The Louvre glowing at sunset' },
  { src: '/videos/site-picnic-board.webp', caption: 'Picnic hour', alt: 'A picnic of cheese and wine on the grass' },
  { src: '/videos/site-croissants.webp', caption: 'Something sweet', alt: 'Croissants and pastries on a plate' },
];

// The three ways into the site
const PATHS = [
  {
    to: '/guides',
    src: '/videos/site-picnic.webp',
    alt: 'Emmy picnicking on the grass in front of the Eiffel Tower',
    eyebrow: 'Guides',
    title: 'Eat like a local',
    text: 'My 25 best bites in Paris, as a food map you open on your phone.',
    more: 'See the guide',
  },
  {
    to: '/retreats',
    src: '/videos/retreat-hosts.webp',
    alt: 'Emmy and her sister Hannah',
    eyebrow: 'Retreats',
    title: 'Bon Vivant Summer',
    text: 'A food-filled week in Provence with a small group of women, summer 2027.',
    more: 'Join the interest list',
  },
  {
    to: '/recommendations',
    src: '/videos/site-greendoor.webp',
    alt: 'Emmy in front of a green Paris door',
    eyebrow: 'Recommendations',
    title: 'Things to do',
    text: 'Classes, tastings, walks and shops I send my friends to, with my codes.',
    more: 'Browse my picks',
  },
];

function HomePage() {
  return (
    <PageTransition>
      <div className="es">
        {/* Opening: Emmy's Paris collage with a cream title card */}
        <header className="es-hero">
          <div className="es-hero-pic">
            <picture>
              <source media="(max-width: 899.98px)" srcSet="/videos/scrapbookhero-mobile1.jpg" />
              <img
                src="/videos/hero-desktop.jpg"
                width="2400"
                height="1350"
                fetchPriority="high"
                alt="A collage of Emmy's Paris: croissants, a red Fiat, red and green doors, a picnic by the Eiffel Tower, and a Métro sign"
              />
            </picture>
          </div>
          <div className="es-hero-card">
            <p className="es-script">Bonjour from</p>
            <h1>Emmy in Paris</h1>
            <p className="es-hero-lede">The cafés, tables and little corners of Paris I send my friends to.</p>
            <Link to="/guides" className="es-btn">View my guides</Link>
          </div>
        </header>

        {/* Emmy's promise */}
        <section className="es-section">
          <div className="es-wrap">
            <figure className="es-quote es-narrow">
              <blockquote>
                <p>“If a friend asked me where to go in Paris, this is exactly what I’d send them.”</p>
              </blockquote>
              <figcaption>Emmy</figcaption>
            </figure>
            <div className="es-photos">
              {PARIS_PHOTOS.map((p) => (
                <Link to="/guides" key={p.src}>
                  <figure>
                    <img src={p.src} alt={p.alt} loading="lazy" decoding="async" width="900" height="1200" />
                    <figcaption>{p.caption}</figcaption>
                  </figure>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Where to start */}
        <section className="es-section soft">
          <div className="es-wrap">
            <p className="es-eyebrow es-center">Where to begin</p>
            <h2 className="es-h2">Paris, my way</h2>
            <div className="es-paths">
              {PATHS.map((p) => (
                <Link to={p.to} className="es-path" key={p.to}>
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
                  <p className="es-eyebrow">{p.eyebrow}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <span className="es-more">{p.more}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Retreats teaser */}
        <section className="es-banner">
          <picture>
            <source media="(min-width: 900px)" srcSet="/videos/retreat-rose-banner-1800.webp" />
            <img src="/videos/retreat-rose-banner-1000.webp" width="1800" height="900" loading="lazy" alt="Friends clinking glasses of rosé in the sunshine" />
          </picture>
          <div className="es-banner-copy">
            <div className="es-banner-card">
              <p className="es-eyebrow">Provence · Summer 2027</p>
              <h2>Bon Vivant Summer</h2>
              <p className="es-banner-text">Five nights of markets, long lunches and rosé with a small group of women. Spots are limited.</p>
              <Link to="/retreats" className="es-btn">Get on the interest list</Link>
            </div>
          </div>
        </section>

        <ReviewList tone="" />

        {/* ShopMy collection */}
        <section className="es-section cream">
          <div className="es-wrap es-split">
            <div className="es-split-pic">
              <img src="/videos/site-orangerie.webp" alt="Emmy viewing Monet's Water Lilies at the Musée de l'Orangerie" loading="lazy" decoding="async" />
            </div>
            <div className="es-split-copy">
              <p className="es-eyebrow">Emmy’s collection</p>
              <h2 className="es-h2">Thoughtfully chosen</h2>
              <p className="es-text">
                Beyond my Paris guides, I’ve gathered the pieces and finds that have earned a permanent place in my life, whether found in a Parisian boutique or a trusted source back home.
              </p>
              <p className="es-text">
                No algorithm here, only things that bring me joy and have passed the test of time. Use code <strong>EMMY15</strong> for a discount on your first order.
              </p>
              <a
                className="es-btn es-mt"
                href="https://shopmy.us/shop/emmyrener?Section_id=2787730&tab=collections"
                target="_blank"
                rel="noopener noreferrer"
              >
                Shop the collection
              </a>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default HomePage;
