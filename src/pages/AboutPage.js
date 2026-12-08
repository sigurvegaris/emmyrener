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
                            <h1 className="es-h1">About Emmy</h1>
              <p className="es-text">
                Emmy Rener is a California girl who moved to Paris to study abroad in 2024. The city swept her off her feet, and so did her French boyfriend!
              </p>
              <p className="es-text">
                Over numerous trips and now years spent in Paris, she has sourced the crème de la crème for you. Whether you're taking a solo trip, coming for a cheese exploration, or looking to fall in love (with Paris of course) she has pulled together the highlights for you!
              </p>
              <p className="es-text">
                Follow <a className="es-link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@emmyrener</a> on Instagram for the most up to date advice, and enjoy the most beautiful city in the world!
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
