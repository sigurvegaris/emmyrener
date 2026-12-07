import React, { useState } from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import RECOMMENDATIONS from '../data/recommendations';

function Rec({ rec }) {
  const [showQr, setShowQr] = useState(false);
  return (
    <article className="es-rec">
      <p className="es-eyebrow">{rec.category}</p>
      <h3>{rec.title}</h3>
      <p>{rec.text}</p>
      {rec.perk && (
        <p className="es-perk">
          {rec.perk}
          {rec.code && <>: <strong>{rec.code}</strong></>}
        </p>
      )}
      <div className="es-rec-foot">
        <a href={rec.href} target="_blank" rel="noopener noreferrer">{rec.linkLabel}</a>
        {rec.qr && (
          <button type="button" onClick={() => setShowQr(!showQr)} aria-expanded={showQr}>
            {showQr ? 'Hide QR code' : 'Show QR code'}
          </button>
        )}
      </div>
      {rec.qr && showQr && <img className="es-rec-qr" src={rec.qr} alt={`QR code for ${rec.perk}`} />}
    </article>
  );
}

function RecommendationsPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="es-section soft">
          <div className="es-wrap">
            <div className="es-narrow">
              <p className="es-eyebrow">Recommendations</p>
              <h1 className="es-h1">Things I love in Paris</h1>
              <p className="es-lede">
                My favorite classes, tastings, walks and shops, with the links to book them and my codes where I have one.
              </p>
            </div>
            <div className="es-recs">
              {RECOMMENDATIONS.map((rec) => (
                <Rec rec={rec} key={rec.title} />
              ))}
            </div>
          </div>
        </section>

        <section className="es-section">
          <div className="es-narrow">
            <h2 className="es-h2">Questions about any of these?</h2>
            <p className="es-lede">DM me on Instagram and I’ll help you figure out what works for your trip.</p>
            <a className="es-btn ghost es-mt" href="https://instagram.com/emmyrener" target="_blank" rel="noopener noreferrer">
              Message @emmyrener
            </a>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default RecommendationsPage;
