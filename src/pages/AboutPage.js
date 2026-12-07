import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { INSTAGRAM } from '../components/ContactCards';

const PHOTOS = [
  { src: '/videos/site-redcar.webp', caption: 'Bonjour', alt: 'Emmy beside a little red Fiat' },
  { src: '/videos/site-reddoor.webp', caption: 'Mon quartier', alt: 'Emmy in front of a red Paris door' },
  { src: '/videos/site-greendoor.webp', caption: 'À bientôt', alt: 'Emmy in front of a green Paris door' },
];

function AboutPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="es-section">
          <div className="es-wrap es-split">
            <div className="es-split-pic">
              <img src="/videos/site-about.webp" alt="Emmy on a staircase lined with blue and white handbags" width="900" height="1200" />
            </div>
            <div className="es-split-copy">
              <p className="es-eyebrow">About me</p>
              <h1 className="es-h1">Bonjour, I’m Emmy</h1>
              <p className="es-text">
                I’m a California girl who moved to Paris to study abroad in 2024. The city swept me off my feet, and so did my French boyfriend!
              </p>
              <p className="es-text">
                Over numerous trips and now years spent in Paris, I’ve sourced the crème de la crème for you. Whether you’re taking a solo trip, coming for a cheese exploration, or looking to fall in love (with Paris, of course), I’ve pulled together the highlights.
              </p>
              <p className="es-text">
                Follow <a className="es-link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@emmyrener</a> on Instagram for the most up to date advice, and enjoy the most beautiful city in the world!
              </p>
              <div className="es-mt" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'inherit' }}>
                <Link className="es-btn" to="/guides">My guides</Link>
                <Link className="es-btn ghost" to="/retreats">Retreats</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="es-section cream" style={{ paddingTop: '3.5rem' }}>
          <div className="es-wrap">
            <div className="es-photos three" style={{ marginTop: 0 }}>
              {PHOTOS.map((p) => (
                <figure key={p.src}>
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
                  <figcaption>{p.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default AboutPage;
