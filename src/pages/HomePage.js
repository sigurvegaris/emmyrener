import React, { useEffect, useRef, useState } from 'react';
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

// First landing on Home: Emmy "texts" the visitor (Bonjour, typing, an offer to help),
// then a blue "Yes" reply. Tapping it glides them down to the two main buttons. Once per tab.
function fastScrollTo(top, ms) {
  const start = window.scrollY;
  const dist = top - start;
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / ms);
    window.scrollTo({ top: start + dist * (1 - Math.pow(1 - k, 3)), behavior: 'instant' });
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// steps: 0 nothing, 1 "Bonjour!", 2 typing, 3 help offer, 4 "Y", 5 "Ye", 6 "Yes" in the text box
// ready to send, 7 "Yes" sent
// Remembered in memory for in-site navigation and in sessionStorage for reloads,
// so the chat plays once per visit even where a phone browser blocks storage.
let chatShown = false;
function chatSeen() {
  if (chatShown) return true;
  try { return !!window.sessionStorage.getItem('emmy-guided'); } catch (e) { return false; }
}
function markChatSeen() {
  chatShown = true;
  try { window.sessionStorage.setItem('emmy-guided', '1'); } catch (e) { /* storage blocked */ }
}

function useEmmyChat() {
  const [first] = useState(() => !chatSeen());
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!first) return undefined;
    markChatSeen();
    const timers = [];
    // phones: the card sits low, so bring the whole thread into view first
    timers.push(setTimeout(() => {
      const card = document.querySelector('.es-hero-card');
      if (!card) return;
      const overflow = card.getBoundingClientRect().bottom + 90 - window.innerHeight;
      if (overflow > 0) fastScrollTo(window.scrollY + overflow, 350);
    }, 80));
    [[1, 250], [2, 750], [3, 1600], [4, 2050], [5, 2150], [6, 2250]].forEach(([n, ms]) => timers.push(setTimeout(() => setStep(n), ms)));
    return () => timers.forEach(clearTimeout);
  }, [first]);
  return { first, step, setStep };
}

function HomePage() {
  const navRef = useRef(null);
  const { first, step, setStep } = useEmmyChat();
  const sayYes = () => {
    setStep(7);
    setTimeout(() => {
      if (!navRef.current) return;
      fastScrollTo(navRef.current.getBoundingClientRect().top + window.scrollY - 200, 450);
    }, 250);
  };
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
          {first ? (
            <div className="es-hero-card es-chat">
              <div className="es-chat-head">
                <img className="es-chat-avatar" src="/videos/emmy-avatar.webp" width="160" height="160" alt="Emmy" />
                <h1 className="es-chat-name">Emmy in Paris <span aria-hidden="true">›</span></h1>
              </div>
              <p className="es-chat-time">Today</p>
              <div className="es-chat-thread" role="log" aria-live="polite">
                {step >= 1 && <span className="es-text-bubble">Bonjour!</span>}
                {step === 2 && (
                  <span className="es-text-bubble es-typing" aria-label="Emmy is typing"><i /><i /><i /></span>
                )}
                {step >= 3 && <span className="es-text-bubble">Do you want me to help you find your way around?</span>}
                {step === 7 && <span className="es-text-bubble es-me">Yes</span>}
              </div>
              <div className="es-chat-input">
                <span className={`es-chat-field${step >= 4 && step < 7 ? ' has-text' : ''}`}>
                  {step >= 4 && step < 7 ? 'Yes'.slice(0, step - 3) : 'iMessage'}
                </span>
                <button
                  type="button"
                  className={`es-chat-send${step === 6 ? ' is-ready' : ''}`}
                  onClick={sayYes}
                  disabled={step !== 6}
                  aria-label="Send Yes"
                >
                  <svg viewBox="0 0 24 24" width="19" height="19" style={{ display: 'block' }} aria-hidden="true"><path d="M12 20V4.5M5 11.5 12 4.5l7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="es-hero-card">
              <p className="es-script">Bonjour from</p>
              <h1>Emmy in Paris</h1>
            </div>
          )}
        </header>

        {/* Emmy's promise */}
        <section className="es-section">
          <div className="es-wrap">
            <div className="es-narrow es-intro">
              <p className="es-script es-intro-hi">Hi, I’m Emmy!</p>
              <p className="es-lede">
                I’m an American living in Paris, sharing my favorite places, experiences and things to do. Whether it’s your first visit or your tenth, I’ll help you find a side of Paris you’ll fall in love with.
              </p>
              <div className="es-btn-row" ref={navRef}>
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
