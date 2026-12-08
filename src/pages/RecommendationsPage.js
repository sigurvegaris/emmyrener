import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { SECTIONS, DISCOUNT_CODES } from '../data/recommendations';
import './RecommendationsPage.css';

// Emmy's Paris "carnet d'adresses": an editorial directory in the same type and colors as the Retreats page.
// The contents menu works as tabs, so one chapter shows at a time and the page stays short.
const CODES_TAB = {
  id: 'discount-codes',
  title: 'My Discount Codes',
  short: 'Discount Codes',
  photo: '/videos/rec-codes-emmy.webp',
  photoAlt: 'Me on the spiral staircase at La Galerie Dior',
  tagline: 'Every code, in one place',
};
const TABS = [...SECTIONS, CODES_TAB];
const IDS = TABS.map((t) => t.id);
const fromHash = () => {
  const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
  return IDS.includes(h) ? h : IDS[0];
};

// Every photo on this page appears once, and none repeat the Home page's photo row.
const OPENING = [
  { src: '/videos/site-reddoor.webp', alt: 'Emmy in front of a red Paris door' },
  { src: '/videos/site-picnic.webp', alt: 'Emmy picnicking in front of the Eiffel Tower' },
  { src: '/videos/site-orangerie.webp', alt: 'Emmy looking at Monet’s Water Lilies at the Orangerie' },
]

function external(href) {
  return href && href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

const igHandle = (url) => `@${url.replace(/\/+$/, '').split('/').pop()}`;

function Row({ item }) {
  const [showQr, setShowQr] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      /* clipboard blocked: the code stays readable on the pill */
    }
  };
  const offer = item.offer && item.offer.length > 22 ? item.offer.replace(/ when you use my name at checkout/, '') : item.offer;
  return (
    <div className="cx-row-wrap">
      <article className="cx-row">
        <div className="cx-row-img">
          {item.image && imgOk ? <img src={item.image} alt={item.imageAlt || ''} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setImgOk(false)} /> : <span aria-hidden="true">{item.name.charAt(0)}</span>}
        </div>
        <div className="cx-row-body">
          <h4>
            {item.href ? <a className="cx-row-link" href={item.href} {...external(item.href)}>{item.name}</a> : item.name}
          </h4>
          <p className="cx-row-short">{item.short || item.text}</p>
          {item.ig && <a className="cx-row-ig" href={item.ig} {...external(item.ig)}>{igHandle(item.ig)} on Instagram</a>}
          {item.code && (
            <button type="button" className="cx-pill" onClick={copy} aria-label={`Copy code ${item.code}`}>
              {copied ? 'Copied!' : `${item.code} · ${offer}`}
            </button>
          )}
          {!item.code && item.qr && (
            <button type="button" className="cx-pill" onClick={() => setShowQr(!showQr)} aria-expanded={showQr}>
              {showQr ? 'Hide my QR code' : 'QR code · in-store discount'}
            </button>
          )}
        </div>
        {item.href && <span className="cx-row-arrow" aria-hidden="true">→</span>}
      </article>
      {item.qr && showQr && <img className="cx-qr" src={item.qr} alt={`QR code for ${item.name}`} />}
    </div>
  );
}

function CodePill({ code, offer }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      /* clipboard blocked: the code stays readable on the pill */
    }
  };
  const short = offer && offer.length > 22 ? offer.replace(/ when you use my name at checkout/, '') : offer;
  return (
    <button type="button" className="cx-pill" onClick={copy} aria-label={`Copy code ${code}`}>
      {copied ? 'Copied!' : `${code} · ${short || 'My discount'}`}
    </button>
  );
}

function Pick({ item }) {
  const [showQr, setShowQr] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  return (
    <article className={`cx-card${item.fave ? ' is-fave' : ''}`}>
      <div className="cx-card-img">
        {item.image && imgOk ? <img src={item.image} alt={item.imageAlt || ''} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setImgOk(false)} /> : <span aria-hidden="true">{item.name.charAt(0)}</span>}
      </div>
      <div className="cx-card-body">
        {item.fave && <p className="cx-eyebrow cx-fave-tag">♥ One of my favorites</p>}
        <h4>{item.name}</h4>
        <p className="cx-text">{item.text}</p>
        {item.code ? <CodePill offer={item.offer} code={item.code} /> : item.offer && <p className="cx-perk">{item.offer}</p>}
        <div className="cx-actions">
          {item.href && <a className="cx-btn cx-btn-sm" href={item.href} {...external(item.href)}>{item.button || 'Visit'}</a>}
          {item.ig && <a className="cx-link" href={item.ig} {...external(item.ig)}>{igHandle(item.ig)}</a>}
          {item.qr && (
            <button type="button" className="cx-link" onClick={() => setShowQr(!showQr)} aria-expanded={showQr}>
              {showQr ? 'Hide QR code' : 'Show QR code'}
            </button>
          )}
        </div>
        {item.qr && showQr && <img className="cx-qr" src={item.qr} alt={`QR code for ${item.name}`} />}
      </div>
    </article>
  );
}

function Group({ group }) {
  return (
    <div className="cx-group">
      {group.title && <h3 className="cx-group-title"><span>{group.title}</span></h3>}
      {group.intro && group.intro.map((p) => <p className="cx-intro" key={p}>{p}</p>)}
      {group.neighborhoods && (
        <ol className="cx-hoods">
          {group.neighborhoods.map((h, i) => (
            <li key={h.name}>
              
              <h4>{h.name}</h4>
              <span className="cx-hood-area">{h.area} arrondissement</span>
              <p>{h.text}</p>
            </li>
          ))}
        </ol>
      )}
      {group.outro && <p className="cx-aside">{group.outro}</p>}
      {group.feature && (
        <div className="cx-feature">
          <div className="cx-feature-copy">
            <p className="cx-eyebrow">My hotel collection</p>
            <p className="cx-feature-text">{group.feature.text}</p>
            <a className="cx-btn" href={group.feature.href} {...external(group.feature.href)}>{group.feature.button}</a>
          </div>
        </div>
      )}
      {group.items && (
        <div className="cx-picks">
          {[...group.items].sort((a, b) => (b.fave ? 1 : 0) - (a.fave ? 1 : 0)).map((item) => (item.fave ? <Pick item={item} key={item.name} /> : <Row item={item} key={item.name} />))}
        </div>
      )}
    </div>
  );
}

const ALL_ITEMS = SECTIONS.flatMap((sec) => sec.groups.flatMap((g) => g.items || []));

// A codes-table entry shown as a row, borrowing the matching pick's photo and one-liner.
function codeItem(c) {
  const match = ALL_ITEMS.find((it) => it.name === c.brand || it.name.startsWith(c.brand)) || {};
  const qr = c.code === 'QR code';
  return {
    name: c.brand,
    image: c.image || match.image,
    imageAlt: c.imageAlt || match.imageAlt,
    short: match.short || c.what,
    href: c.href,
    code: qr ? undefined : c.code,
    offer: c.offer,
    qr: qr ? match.qr : undefined,
  };
}

function RecommendationsPage() {
  const [active, setActive] = useState(fromHash);
  useEffect(() => {
    const onHash = () => setActive(fromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const open = (e, id) => {
    e.preventDefault();
    setActive(id);
    window.history.replaceState(null, '', `#${id}`);
    const el = document.getElementById('cx-contents');
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const index = IDS.indexOf(active);
  const tab = TABS[index];
  const section = SECTIONS.find((s) => s.id === active);

  return (
    <PageTransition>
      <div className="es es-page-top cx">
        {/* Opening: a row of arched Parisian windows */}
        <header className="cx-open" style={{ backgroundImage: 'linear-gradient(rgba(242, 236, 226, 0.55), rgba(242, 236, 226, 0.55)), url(/videos/footer-toile.webp)' }}>
          <div className="cx-arches">
            {OPENING.map((p, i) => (
              <div className={`cx-arch a${i}`} key={p.src}><img src={p.src} alt={p.alt} /></div>
            ))}
          </div>
          <div className="cx-title">
            <p className="cx-eyebrow">Le carnet d’adresses</p>
            <h1>My Paris Recommendations</h1>
            <p className="cx-lede">Where to stay, what to do and my discount codes, from an American who lives here.</p>
          </div>
        </header>

        {/* Contents */}
        <nav className="cx-contents" id="cx-contents" aria-label="Recommendation chapters">
          {TABS.map((t, i) => (
            <a key={t.id} href={`#${t.id}`} onClick={(e) => open(e, t.id)} className={active === t.id ? 'on' : undefined} aria-current={active === t.id ? 'true' : undefined}>
              {t.title}
            </a>
          ))}
        </nav>

        {/* Chapter */}
        <section className="cx-chapter" key={active}>
          <div className="cx-chapter-head">
            <div className={`cx-arch cx-arch-lg${tab.photo ? '' : ' cx-monogram'}`}>
              {tab.photo ? <img src={tab.photo} alt={tab.photoAlt} /> : <span aria-hidden="true">ER</span>}
            </div>
            <div className="cx-chapter-copy">
              <h2>{tab.title}</h2>
              <p className="cx-tagline">{tab.tagline}</p>
            </div>
          </div>
          <div className="cx-chapter-body">
            {section && section.groups.map((g, i) => <Group group={g} key={g.title || i} />)}
            {active === 'discount-codes' && (
              <>
                <div className="cx-picks cx-code-rows">{DISCOUNT_CODES.map((c) => <Row item={codeItem(c)} key={c.brand} />)}</div>
              </>
            )}
            {index < TABS.length - 1 && (
              <p className="cx-next">
                <a href={`#${TABS[index + 1].id}`} onClick={(e) => open(e, TABS[index + 1].id)}>
                  Next · {TABS[index + 1].title}
                </a>
              </p>
            )}
          </div>
        </section>

        {/* Retreats, so the two pages flow together */}
        <section className="cx-retreat">
          <img src="/videos/retreat-wk-vines.webp" alt="Walking through the vines in Provence with a glass of wine" loading="lazy" />
          <div className="cx-retreat-card">
            <p className="cx-eyebrow">Provence · Summer 2027</p>
            <h2>Bon Vivant Summer</h2>
            <p>If you love Paris, come to Provence with me: five nights of markets, long lunches and rosé, with a small group of women.</p>
            <a className="cx-btn" href="/retreats">Get on the interest list</a>
          </div>
        </section>

        <section className="cx-dm">
          <p className="cx-eyebrow">Still deciding?</p>
          <h2>Ask me anything</h2>
          <p>Planning a trip? DM me on Instagram.</p>
          <a className="cx-btn ghost" href="https://instagram.com/emmyrener" target="_blank" rel="noopener noreferrer">Message @emmyrener</a>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default RecommendationsPage;
