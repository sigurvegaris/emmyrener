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
            <Link to="/guides" className="es-btn light">View my guides</Link>
          </div>
        </header>

        {/* Emmy's promise */}
        <section className="es-section">
          <div className="es-wrap">
            <div className="es-narrow es-intro">
              <p className="es-script es-intro-hi">Hi, I’m Emmy!</p>
              <p className="es-lede">
                I’m an American living in Paris, and I’ve spent the past few years curating a collection of my favorite places, experiences, and things to do in the city. Whether it’s your first visit or your tenth, I’m here to help you discover a side of Paris you’ll fall in love with.
              </p>
              <div className="es-btn-row">
                <Link to="/guides" className="es-btn">My Paris Guides</Link>
                <Link to="/recommendations" className="es-btn">My Paris Recommendations</Link>
              </div>
            </div>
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

        <ReviewList tone="cream" />

        <Footer />
      </div>
    </PageTransition>
  );
}

export default HomePage;
