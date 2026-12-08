import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { SECTIONS, DISCOUNT_CODES } from '../data/recommendations';
import './RecommendationsPage.css';

// The six "highlights" along the top, like Instagram story highlights. One section shows at a time.
const CODES_TAB = {
  id: 'discount-codes',
  title: 'My Discount Codes',
  short: 'Codes',
  photo: '/videos/site-picnic-board.webp',
  photoAlt: 'A picnic of cheese and wine',
  tagline: 'Every code in one place',
};
const TABS = [...SECTIONS, CODES_TAB];
const IDS = TABS.map((t) => t.id);
const fromHash = () => {
  const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
  return IDS.includes(h) ? h : IDS[0];
};

// Soft colors the stamp thumbnails rotate through until Emmy adds a photo
const STAMP_TONES = ['rose', 'sage', 'blue', 'butter'];

function external(href) {
  return href && href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

function Item({ item, index }) {
  const [showQr, setShowQr] = useState(false);
  return (
    <article className="dir-item">
      <div className={`dir-stamp tone-${STAMP_TONES[index % STAMP_TONES.length]}`}>
        <div className="dir-stamp-inner">
          {item.image ? <img src={item.image} alt="" loading="lazy" decoding="async" /> : <span aria-hidden="true">{item.name.charAt(0)}</span>}
        </div>
      </div>
      <div className="dir-body">
        <h4>
          {item.name}
          {item.fave && <em className="dir-fave">♡ {item.fave}</em>}
        </h4>
        <p>{item.text}</p>
        {item.offer && (
          <p className="dir-code">
            <span className="dir-code-tag">Perk</span>
            {item.offer}
            {item.code && <> · <strong>{item.code}</strong></>}
          </p>
        )}
        <div className="dir-actions">
          {item.href && (
            <a className="dir-btn" href={item.href} {...external(item.href)}>
              {item.button || 'Visit'} <span aria-hidden="true">→</span>
            </a>
          )}
          {item.qr && (
            <button type="button" className="dir-btn ghost" onClick={() => setShowQr(!showQr)} aria-expanded={showQr}>
              {showQr ? 'Hide QR code' : 'Show QR code'}
            </button>
          )}
        </div>
        {item.qr && showQr && <img className="dir-qr" src={item.qr} alt={`QR code for ${item.name}`} />}
      </div>
    </article>
  );
}

function Group({ group }) {
  return (
    <div className="dir-group">
      {group.title && <h3 className="dir-group-title">{group.title}</h3>}
      {group.intro && group.intro.map((p) => <p className="dir-intro" key={p}>{p}</p>)}
      {group.neighborhoods && (
        <ul className="dir-hoods">
          {group.neighborhoods.map((h, i) => (
            <li key={h.name} className={`tilt-${i % 4}`}>
              <span className="dir-hood-num">{String(i + 1).padStart(2, '0')} · {h.area}</span>
              <strong>{h.name}</strong>
              <span className="dir-hood-text">{h.text}</span>
            </li>
          ))}
        </ul>
      )}
      {group.outro && <p className="dir-intro dir-note">{group.outro}</p>}
      {group.feature && (
        <a className="dir-feature" href={group.feature.href} {...external(group.feature.href)}>
          <span className="dir-feature-pics" aria-hidden="true">
            <img className="tilted" src="/videos/retreat-villa.webp" alt="" loading="lazy" />
            <img className="tilted" src="/videos/site-reddoor.webp" alt="" loading="lazy" />
          </span>
          <span className="dir-feature-copy">
            <span className="dir-feature-kicker">Emmy’s hotel edit</span>
            <span className="dir-feature-text">{group.feature.text}</span>
            <span className="dir-btn">{group.feature.button} <span aria-hidden="true">→</span></span>
          </span>
        </a>
      )}
      {group.items && (
        <div className="dir-items">
          {group.items.map((item, i) => <Item item={item} index={i} key={item.name} />)}
        </div>
      )}
    </div>
  );
}

function SectionHead({ tab }) {
  return (
    <div className="dir-sechead">
      <figure className="dir-snap">
        <img src={tab.photo} alt={tab.photoAlt} />
      </figure>
      <div>
        <p className="dir-script">{tab.tagline}</p>
        <h2>{tab.title}</h2>
      </div>
    </div>
  );
}

function CodeTicket({ c }) {
  const [copied, setCopied] = useState(false);
  const copyable = c.code && c.code !== 'QR code';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      /* clipboard blocked: the code is still on screen to copy by hand */
    }
  };
  return (
    <div className="dir-ticket">
      <div className="dir-ticket-main">
        <span className="dir-ticket-what">{c.what}</span>
        <a className="dir-ticket-brand" href={c.href} {...external(c.href)}>{c.brand}</a>
        <span className="dir-ticket-offer">{c.offer}</span>
      </div>
      <div className="dir-ticket-stub">
        <span className="dir-ticket-code">{c.code}</span>
        {copyable && <button type="button" onClick={copy}>{copied ? 'Copied ♡' : 'Copy code'}</button>}
      </div>
    </div>
  );
}

function RecommendationsPage() {
  // Highlights work as tabs: one section at a time keeps the page short.
  // The address bar keeps the tab (e.g. /recommendations#discount-codes) so links to a section still work.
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
    const el = document.getElementById('dir-content');
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const tab = TABS.find((t) => t.id === active);
  const section = SECTIONS.find((s) => s.id === active);

  return (
    <PageTransition>
      <div className="es es-page-top dirp">
        {/* Scrapbook opening */}
        <header className="dir-hero">
          <div className="dir-hero-copy">
            <p className="dir-script dir-hero-hi">bonjour, friend!</p>
            <h1>My Paris<br />Recommendations</h1>
            <p className="dir-hero-lede">
              The places, people and little luxuries I send my friends to, with my discount codes wherever I have one.
            </p>
            <p className="dir-hero-sign">xx, Emmy</p>
          </div>
          <div className="dir-hero-pics" aria-hidden="true">
            <img className="p1 tilted" src="/videos/site-picnic.webp" alt="" />
            <img className="p2 tilted" src="/videos/site-reddoor.webp" alt="" />
            <img className="p3 tilted" src="/videos/site-escargots.webp" alt="" />
            <span className="dir-hero-note">tap a circle ↓</span>
          </div>
        </header>

        {/* Highlights */}
        <nav className="dir-highlights" aria-label="Recommendation sections" id="dir-content">
          {TABS.map((t) => (
            <a key={t.id} href={`#${t.id}`} onClick={(e) => open(e, t.id)} className={active === t.id ? 'on' : undefined} aria-current={active === t.id ? 'true' : undefined}>
              <span className="ring"><img src={t.photo} alt="" /></span>
              <span className="label">{t.short}</span>
            </a>
          ))}
        </nav>

        <div className="dir" key={active}>
          <SectionHead tab={tab} />
          {section && section.groups.map((g, i) => <Group group={g} key={g.title || i} />)}
          {active === 'discount-codes' && (
            <div className="dir-tickets">
              {DISCOUNT_CODES.map((c) => <CodeTicket c={c} key={c.brand} />)}
            </div>
          )}
        </div>

        <section className="dir-dm">
          <img className="tilted" src="/videos/site-tea.webp" alt="Emmy sipping tea in a Paris salon" loading="lazy" />
          <div>
            <p className="dir-script">still deciding?</p>
            <h2>Ask me anything</h2>
            <p>DM me on Instagram and I’ll help you figure out what works for your trip.</p>
            <a className="dir-btn" href="https://instagram.com/emmyrener" target="_blank" rel="noopener noreferrer">Message @emmyrener <span aria-hidden="true">→</span></a>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default RecommendationsPage;
