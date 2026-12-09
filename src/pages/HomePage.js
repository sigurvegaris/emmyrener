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

// Remembered in memory for in-site navigation and in sessionStorage for reloads,
// so the welcome plays once per visit even where a phone browser blocks storage.
let chatShown = false;
function chatSeen() {
  if (chatShown) return true;
  try { return !!window.sessionStorage.getItem('emmy-guided'); } catch (e) { return false; }
}
function markChatSeen() {
  chatShown = true;
  try { window.sessionStorage.setItem('emmy-guided', '1'); } catch (e) { /* storage blocked */ }
}

// What Emmy offers after "Yes, I found it" and after "No"
const YES_LINKS = [
  { to: '/guides', label: 'Eat your way through Paris with my food map' },
  { to: '/retreats', label: 'Come to Provence with me' },
  { to: '/recommendations#discount-codes', label: 'Grab my discount codes' },
];
const NO_LINKS = [
  { to: '/guides', label: 'Where to eat' },
  { to: '/recommendations', label: 'Where to stay and what to do' },
  { to: '/recommendations#discount-codes', label: 'My discount codes' },
  { to: '/retreats', label: 'My Provence retreat' },
  { to: '/collabs', label: 'Working with me' },
  { to: '/contact', label: 'Something else? Message me' },
];
const WELCOME = ['Bonjour!', 'Do you want me to help you find your way around?'];

// A tiny iMessage thread with Emmy. First landing: she offers help and "Yes" types itself.
// Coming back to Home: the thread is still there and she checks in with Yes / No replies.
function useEmmyChat(navRef) {
  const [first] = useState(() => !chatSeen());
  const [msgs, setMsgs] = useState(() => (first ? [] : [...WELCOME.map((t) => ({ from: 'emmy', t })), { from: 'me', t: 'Yes' }]));
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [choices, setChoices] = useState(null); // ['Yes', 'No'] while waiting on a reply
  const [links, setLinks] = useState(null);
  const timers = useRef([]);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const emmySays = (t, delay, typeFor = 650) => {
    later(() => setTyping(true), delay);
    later(() => { setTyping(false); setMsgs((m) => [...m, { from: 'emmy', t }]); }, delay + typeFor);
  };
  const typeDraft = (word, start) => {
    for (let i = 1; i <= word.length; i += 1) later(() => setDraft(word.slice(0, i)), start + i * 90);
  };

  useEffect(() => {
    const list = timers.current;
    // wait for the loading screen (public/index.html) to lift so the chat isn't played behind it
    const run = () => {
    // phones: the card sits low, so bring the thread into view
    later(() => {
      const card = document.querySelector('.es-chat');
      if (!card) return;
      const overflow = card.getBoundingClientRect().bottom + 90 - window.innerHeight;
      if (overflow > 0) fastScrollTo(window.scrollY + overflow, 350);
    }, 80);
    if (first) {
      markChatSeen();
      later(() => setMsgs([{ from: 'emmy', t: WELCOME[0] }]), 250);
      emmySays(WELCOME[1], 750, 850);
      typeDraft('Yes', 1950);
    } else {
      emmySays('Did you find what you needed?', 350, 800);
      later(() => setChoices(['Yes', 'No']), 1250);
    }
    };
    if (window.__emmyLoading) window.addEventListener('emmy-ready', run, { once: true });
    else run();
    return () => { window.removeEventListener('emmy-ready', run); list.forEach(clearTimeout); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (word) => {
    setChoices(null);
    setDraft('');
    typeDraft(word, 0);
  };
  const send = () => {
    const word = draft;
    if (!word) return;
    setDraft('');
    setMsgs((m) => [...m, { from: 'me', t: word }]);
    if (first) {
      later(() => {
        if (navRef.current) fastScrollTo(navRef.current.getBoundingClientRect().top + window.scrollY - 200, 450);
      }, 250);
    } else if (word === 'Yes') {
      emmySays('Yay, that makes me so happy! 🥐', 300, 700);
      emmySays('Before you go, here are a few of my favorite things:', 1200, 700);
      later(() => setLinks(YES_LINKS), 2000);
    } else {
      emmySays('No worries, I’ve got you!', 300, 600);
      emmySays('What are you looking for?', 1100, 600);
      later(() => setLinks(NO_LINKS), 1800);
    }
  };
  return { msgs, typing, draft, choices, links, pick, send };
}

function HomePage() {
  const navRef = useRef(null);
  const chat = useEmmyChat(navRef);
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
          <div className="es-hero-card es-chat">
            <div className="es-chat-head">
              <img className="es-chat-avatar" src="/videos/emmy-avatar.webp" width="160" height="160" alt="Emmy" />
              <h1 className="es-chat-name">Emmy in Paris <span aria-hidden="true">›</span></h1>
            </div>
            <p className="es-chat-time">Today</p>
            <div className="es-chat-thread" role="log" aria-live="polite">
              {chat.msgs.map((m, i) => (
                <span key={i} className={`es-text-bubble${m.from === 'me' ? ' es-me' : ''}`}>{m.t}</span>
              ))}
              {chat.typing && (
                <span className="es-text-bubble es-typing" aria-label="Emmy is typing"><i /><i /><i /></span>
              )}
              {chat.links && (
                <div className="es-chat-links">
                  {chat.links.map((l) => (
                    <Link key={l.label} to={l.to} className="es-chat-link">{l.label} <span aria-hidden="true">→</span></Link>
                  ))}
                </div>
              )}
            </div>
            {chat.choices && (
              <div className="es-chat-choices">
                {chat.choices.map((c) => (
                  <button type="button" key={c} className="es-chat-choice" onClick={() => chat.pick(c)}>{c}</button>
                ))}
              </div>
            )}
            <div className="es-chat-input">
              <span className={`es-chat-field${chat.draft ? ' has-text' : ''}`}>{chat.draft || 'iMessage'}</span>
              <button
                type="button"
                className={`es-chat-send${chat.draft ? ' is-ready' : ''}`}
                onClick={chat.send}
                disabled={!chat.draft}
                aria-label={chat.draft ? `Send ${chat.draft}` : 'Send'}
              >
                <svg viewBox="0 0 24 24" width="19" height="19" style={{ display: 'block' }} aria-hidden="true"><path d="M12 20V4.5M5 11.5 12 4.5l7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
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
