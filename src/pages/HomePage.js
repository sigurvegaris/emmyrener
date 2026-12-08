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

// When someone lands on Home, Emmy "texts" them under the hero title, then glides
// them down to the two main buttons and the photo row. Once per tab.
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

function useGuidedScroll(targetRef) {
  // first landing in this tab: show Emmy's text thread instead of the title card
  const [first] = useState(() => !sessionStorage.getItem('emmy-guided'));
  const [note, setNote] = useState(false); // false | 'typing' | 'sent'
  useEffect(() => {
    if (!first) return undefined;
    sessionStorage.setItem('emmy-guided', '1');
    const timers = [];
    let glided = false;
    const glide = () => {
      if (glided || !targetRef.current) return;
      glided = true;
      remove();
      const top = targetRef.current.getBoundingClientRect().top + window.scrollY - 200;
      fastScrollTo(top, 450);
    };
    // if they start scrolling on their own, go straight there
    const onWheel = (e) => { if (e.deltaY > 0) glide(); };
    const onTouch = () => glide();
    const remove = () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', onTouch);
    };
    // phones: the title card sits low, so first bring it and the bubble into view
    timers.push(setTimeout(() => {
      const card = document.querySelector('.es-hero-card');
      if (!card) return;
      const overflow = card.getBoundingClientRect().bottom + 24 - window.innerHeight;
      if (overflow > 0) fastScrollTo(window.scrollY + overflow, 350);
    }, 100));
    timers.push(setTimeout(() => setNote('typing'), 400));
    timers.push(setTimeout(() => setNote('sent'), 750));
    timers.push(setTimeout(() => {
      window.addEventListener('wheel', onWheel, { passive: true });
      window.addEventListener('touchmove', onTouch, { passive: true });
    }, 750));
    timers.push(setTimeout(glide, 2200));
    return () => {
      remove();
      timers.forEach(clearTimeout);
    };
  }, [targetRef, first]);
  return { first, note };
}

function HomePage() {
  const navRef = useRef(null);
  const { first, note } = useGuidedScroll(navRef);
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
                <h1 className="es-chat-name">Bonjour from Emmy <span aria-hidden="true">›</span></h1>
              </div>
              <p className="es-chat-time">Today</p>
              <div className="es-chat-thread" role="status" aria-live="polite">
                {note === 'typing' && (
                  <span className="es-text-bubble es-typing" aria-hidden="true"><i /><i /><i /></span>
                )}
                {note === 'sent' && (
                  <span className="es-text-bubble">Hi! Let me help you find your way around.</span>
                )}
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
