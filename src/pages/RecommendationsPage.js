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
  // no photo: the codes chapter gets a gold monogram arch instead
  tagline: 'Every code, in one place',
};
const TABS = [...SECTIONS, CODES_TAB];
const IDS = TABS.map((t) => t.id);
const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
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

function Pick({ item }) {
  const [showQr, setShowQr] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  return (
    <article className="cx-pick">
      <div className="cx-arch-sm">
        {item.image && imgOk ? <img src={item.image} alt={item.imageAlt || ''} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setImgOk(false)} /> : <span aria-hidden="true">{item.name.charAt(0)}</span>}
      </div>
      <div className="cx-pick-body">
        <div className="cx-line">
          <h4>{item.name}</h4>
          <span className="cx-dots" aria-hidden="true" />
          {item.code ? <span className="cx-line-code">{item.code}</span> : item.fave ? <span className="cx-line-fave">One of my favorites</span> : null}
        </div>
        {item.code && item.fave && <p className="cx-fave">One of my favorites</p>}
        <p className="cx-text">{item.text}</p>
        {item.offer && <p className="cx-offer">{item.offer}{item.code ? ` · code ${item.code}` : ''}</p>}
        <div className="cx-actions">
          {item.href && <a className="cx-link" href={item.href} {...external(item.href)}>{item.button || 'Visit'}</a>}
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
              <span className="cx-hood-num">{NUMERALS[i]}</span>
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
          {group.items.map((item) => <Pick item={item} key={item.name} />)}
        </div>
      )}
    </div>
  );
}

function CodeRow({ c }) {
  const [copied, setCopied] = useState(false);
  const copyable = c.code && c.code !== 'QR code';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      /* clipboard blocked: the code stays on screen to copy by hand */
    }
  };
  return (
    <li className="cx-code">
      <div className="cx-line">
        <a className="cx-code-brand" href={c.href} {...external(c.href)}>{c.brand}</a>
        <span className="cx-dots" aria-hidden="true" />
        {copyable ? (
          <button type="button" className="cx-line-code cx-copy" onClick={copy} title="Copy code">
            {copied ? 'Copied' : c.code}
          </button>
        ) : (
          <span className="cx-line-code">{c.code}</span>
        )}
      </div>
      <p className="cx-code-meta">{c.what} · {c.offer}</p>
    </li>
  );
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
        <header className="cx-open">
          <div className="cx-arches">
            {OPENING.map((p, i) => (
              <div className={`cx-arch a${i}`} key={p.src}><img src={p.src} alt={p.alt} /></div>
            ))}
          </div>
          <div className="cx-title">
            <p className="cx-eyebrow">Le carnet d’adresses</p>
            <h1>My Paris Recommendations</h1>
            <p className="cx-lede">The places I send my friends from home to, from an American who lives here: where to stay, what to eat and do, and my discount codes wherever I have one.</p>
          </div>
        </header>

        {/* Contents */}
        <nav className="cx-contents" id="cx-contents" aria-label="Recommendation chapters">
          {TABS.map((t, i) => (
            <a key={t.id} href={`#${t.id}`} onClick={(e) => open(e, t.id)} className={active === t.id ? 'on' : undefined} aria-current={active === t.id ? 'true' : undefined}>
              <span className="n">{NUMERALS[i]}</span>
              <span className="t">{t.short || t.title}</span>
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
              <p className="cx-eyebrow">Chapter {NUMERALS[index]}</p>
              <h2>{tab.title}</h2>
              <p className="cx-tagline">{tab.tagline}</p>
            </div>
          </div>
          <div className="cx-chapter-body">
            {section && section.groups.map((g, i) => <Group group={g} key={g.title || i} />)}
            {active === 'discount-codes' && (
              <>
                <ul className="cx-codes">{DISCOUNT_CODES.map((c) => <CodeRow c={c} key={c.brand} />)}</ul>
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
          <p>Planning your first (or fifth) trip? DM me on Instagram and I’ll help you figure out what works for you.</p>
          <a className="cx-btn ghost" href="https://instagram.com/emmyrener" target="_blank" rel="noopener noreferrer">Message @emmyrener</a>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default RecommendationsPage;
