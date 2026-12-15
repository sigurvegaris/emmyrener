import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { INSTAGRAM } from '../components/ContactCards';

function AboutPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="es-section">
          <div className="es-wrap es-split">
            <div className="es-split-pic">
              <img src="/videos/site-about.webp" alt="Emmy Rener in Paris" width="900" height="1200" />
            </div>
            <div className="es-split-copy">
                            <h1 className="es-h1">Hi, I’m Emmy</h1>
              <p className="es-text">
                I’m a California girl who moved to Paris to study abroad in 2024. The city swept me off my feet, and so did my French boyfriend!
              </p>
              <p className="es-text">
                Over numerous trips and now years spent in Paris, I’ve sourced the crème de la crème for you. Whether you're taking a solo trip, coming for a cheese exploration, or looking to fall in love (with Paris of course), I’ve pulled together the highlights for you!
              </p>
              <p className="es-text">
                Follow me, <a className="es-link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@emmyrener</a> on Instagram, for my most up to date advice, and enjoy the most beautiful city in the world!
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default AboutPage;
