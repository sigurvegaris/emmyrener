import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { EMAIL, INSTAGRAM } from '../components/ContactCards';

// TODO(Emmy): swap in your own words, and add brands you've worked with if you'd like a logo row.
const OFFERS = [
  ['Content creation', 'Photo and video for Instagram and TikTok, shot in Paris and around France.'],
  ['Brand partnerships', 'Sponsored posts, stories and longer collaborations with brands I genuinely use.'],
  ['User generated content', 'Natural, real-life content for your own channels and ads.'],
];

function CollabsPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="es-section">
          <div className="es-wrap es-split flip">
            <div className="es-split-pic">
              <img src="/videos/site-reddoor.webp" alt="Emmy in front of a red Paris door" width="900" height="1195" />
            </div>
            <div className="es-split-copy">
              <p className="es-eyebrow">Collabs</p>
              <h1 className="es-h1">Work with me</h1>
              <p className="es-text">
                I share Paris and France through food, travel and the little everyday moments, for an audience that loves to plan their next trip. If your brand fits, I’d love to hear from you.
              </p>
              <p className="es-text">
                Reach me at <a className="es-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> for content creation, brand partnerships, user generated content and more.
              </p>
              <div className="es-mt" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'inherit' }}>
                <a className="es-btn" href={`mailto:${EMAIL}?subject=Collaboration`}>Email me</a>
                <a className="es-btn ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">See my Instagram</a>
              </div>
            </div>
          </div>
        </section>
        <section className="es-section cream">
          <div className="es-wrap">
            <h2 className="es-h2">How we can work together</h2>
            <div className="es-cards three">
              {OFFERS.map(([title, text]) => (
                <div className="es-card" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default CollabsPage;
