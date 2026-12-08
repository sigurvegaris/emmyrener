import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { SECTIONS, DISCOUNT_CODES } from '../data/recommendations';
import './RecommendationsPage.css';

const NAV = [...SECTIONS.map((s) => [s.id, s.title]), ['discount-codes', 'My Discount Codes']];

function external(href) {
  return href && href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

function Item({ item }) {
  const [showQr, setShowQr] = useState(false);
  return (
    <article className="dir-item">
      <div className="dir-thumb">
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" decoding="async" />
        ) : (
          <span aria-hidden="true">{item.name.charAt(0)}</span>
        )}
      </div>
      <div className="dir-body">
        <h4>{item.name}</h4>
        <p>{item.text}</p>
        {item.offer && (
          <p className="dir-code">
            {item.offer}
            {item.code && <> · code <strong>{item.code}</strong></>}
          </p>
        )}
        <div className="dir-actions">
          {item.href && (
            <a className="dir-btn" href={item.href} {...external(item.href)}>
              {item.button || 'Visit'}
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
          {group.neighborhoods.map((n) => <li key={n}>{n}</li>)}
        </ul>
      )}
      {group.outro && <p className="dir-intro">{group.outro}</p>}
      {group.feature && (
        <div className="dir-feature">
          <p>{group.feature.text}</p>
          <a className="dir-btn" href={group.feature.href} {...external(group.feature.href)}>{group.feature.button}</a>
        </div>
      )}
      {group.items && (
        <div className="dir-items">
          {group.items.map((item) => <Item item={item} key={item.name} />)}
        </div>
      )}
    </div>
  );
}

const IDS = NAV.map(([id]) => id);
const fromHash = () => {
  const h = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
  return IDS.includes(h) ? h : IDS[0];
};

function RecommendationsPage() {
  // The top menu works as tabs: one section shows at a time, so the page stays short.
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
    const nav = document.getElementById('dir-nav');
    if (nav && nav.getBoundingClientRect().top < 0) nav.scrollIntoView({ block: 'start' });
  };

  return (
    <PageTransition>
      <div className="es es-page-top">
        <header className="es-section soft dir-head">
          <div className="es-narrow">
            <p className="es-eyebrow">A curated Paris resource</p>
            <h1 className="es-h1">My Paris Recommendations</h1>
            <p className="es-lede">
              The places, people and experiences I recommend to friends visiting Paris, with my discount codes wherever I have one.
            </p>
          </div>
        </header>
        <nav className="dir-nav" id="dir-nav" aria-label="Recommendation sections">
          {NAV.map(([id, title]) => (
            <a key={id} href={`#${id}`} onClick={(e) => open(e, id)} className={active === id ? 'on' : undefined} aria-current={active === id ? 'true' : undefined}>
              {title}
            </a>
          ))}
        </nav>

        <div className="dir">
          {SECTIONS.filter((section) => section.id === active).map((section) => (
            <section className="dir-section" id={section.id} key={section.id}>
              <h2 className="es-h2">{section.title}</h2>
              {section.groups.map((g, i) => <Group group={g} key={g.title || i} />)}
            </section>
          ))}

          {active === 'discount-codes' && (
          <section className="dir-section" id="discount-codes">
            <h2 className="es-h2">My Discount Codes</h2>
            <p className="es-lede">Every code in one place. Tap a brand to book.</p>
            <div className="dir-codes" role="table">
              <div className="dir-codes-row head" role="row">
                <span role="columnheader">Brand</span>
                <span role="columnheader">Offer</span>
                <span role="columnheader">Code</span>
              </div>
              {DISCOUNT_CODES.map((c) => (
                <a className="dir-codes-row" role="row" key={c.brand} href={c.href} {...external(c.href)}
                  onClick={c.href.startsWith('#') ? (e) => open(e, c.href.slice(1)) : undefined}>
                  <span role="cell" className="dir-brand">{c.brand}<small>{c.what}</small></span>
                  <span role="cell">{c.offer}</span>
                  <span role="cell"><strong>{c.code}</strong></span>
                </a>
              ))}
            </div>
          </section>
          )}

          <section className="dir-section dir-last">
            <h2 className="es-h2">Questions about any of these?</h2>
            <p className="es-lede">DM me on Instagram and I’ll help you figure out what works for your trip.</p>
            <p className="es-center">
              <a className="es-btn ghost" href="https://instagram.com/emmyrener" target="_blank" rel="noopener noreferrer">Message @emmyrener</a>
            </p>
          </section>
        </div>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default RecommendationsPage;
