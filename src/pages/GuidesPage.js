import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import ReviewList from '../components/ReviewList';
import './GuidesPage.css';

// Emmy's guides for sale, laid out like a simple product page
// (hero with price, what's inside, FAQ, closing buy box).
// A new guide is one more entry in this list.
const GUIDES = [
  {
    id: 'best-bites',
    eyebrow: '25 Best Bites in Paris',
    title: '25 Best Bites in Paris',
    headline: 'You’ll remember these places as much as I do.',
    sub: 'My food map has the 25 spots I send friends before they visit, with exactly where to go and what to order.',
    image: '/videos/phone1.jpg',
    imageAlt: 'The 25 Best Bites in Paris guide open on a phone',
    // The phone in the hero flips through these: the guide, then the
    // same spots as pins in Google Maps and Apple Maps (names hidden).
    screens: [
      { label: 'The guide', src: '/videos/phone1.jpg', alt: 'The 25 Best Bites in Paris guide open on a phone' },
      { label: 'Google Maps', src: '/videos/guide-map-google-pins.webp', alt: 'The guide’s spots pinned on Google Maps, color coded for breakfast, lunch, dinner and dessert', map: true },
      { label: 'Apple Maps', src: '/videos/guide-map-apple-pins.webp', alt: 'The guide’s spots pinned on Apple Maps across Paris', map: true },
    ],
    price: '$8.99',
    priceNote: 'One time',
    buyLabel: 'Get the food map',
    href: 'https://emmyrener.gumroad.com/l/parisbyemmy',
    insideTitle: 'Open it on your phone. Eat well all trip.',
    inside: [
      ['Google Maps and Apple Maps', 'Every spot pinned in the maps app you already use, so you can see what’s near you.'],
      ['What to order', 'The exact dish to get at each place.'],
      ['Prices and timing', 'Price points and the best time to go.'],
      ['Morning cafés', 'Start your day right.'],
      ['Lunch', 'Easy stops between sightseeing.'],
      ['Dinner and dessert', 'Meals worth planning around, and sweets along the way.'],
    ],
    faq: [
      ['How do I get it?', 'You check out on Gumroad and get the download right away.'],
      ['Does it work on my phone?', 'Yes. It’s made to open on your phone while you walk around Paris.'],
      ['Can I see the spots on my map?', 'Yes. Your download includes links for Google Maps and Apple Maps. Tap one and every spot shows up as a pin, sorted by breakfast, lunch, dinner and dessert.'],
      ['Are these spots on your Instagram?', 'Many aren’t. Some of the best places here only have 16 seats, so I keep them for the guide.'],
      ['Is it a subscription?', 'No. You pay once and it’s yours.'],
    ],
  },
];

function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="gd-faq">
      {items.map(([q, a], i) => (
        <div className={`gd-faq-item${open === i ? ' on' : ''}`} key={q}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{q}</span>
            <span className="gd-faq-sign" aria-hidden="true">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  );
}

function BuyBox({ g }) {
  return (
    <div className="gd-buy">
      <p className="gd-price">
        {g.price}
        <small>{g.priceNote}</small>
      </p>
      <a className="gd-btn" href={g.href} target="_blank" rel="noopener noreferrer">{g.buyLabel} · {g.price}</a>
    </div>
  );
}

function Guide({ g }) {
  const [shot, setShot] = useState(0);
  const [auto, setAuto] = useState(true);
  const screens = g.screens || [{ label: g.title, src: g.image, alt: g.imageAlt }];
  useEffect(() => {
    if (!auto || screens.length < 2) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setShot((n) => (n + 1) % screens.length), 3800);
    return () => clearInterval(t);
  }, [auto, screens.length]);
  return (
    <>
      <section className="gd-hero">
        <div className="gd-hero-inner">
          <div className="gd-hero-copy">
            <p className="gd-eyebrow">{g.eyebrow}</p>
            <h1 className="gd-title">{g.headline}</h1>
            <p className="gd-sub">{g.sub}</p>
            <BuyBox g={g} />
            <p className="gd-note">Instant download · Opens on your phone</p>
          </div>
          <div className="gd-hero-phone">
            <div className="gd-iphone">
              <span className="gd-btn-action" aria-hidden="true" />
              <span className="gd-btn-vol1" aria-hidden="true" />
              <span className="gd-btn-vol2" aria-hidden="true" />
              <span className="gd-btn-power" aria-hidden="true" />
              <div className="gd-screen">
                <div className="gd-status" aria-hidden="true">
                  <span className="gd-time">9:41</span>
                  <span className="gd-island" />
                  <span className="gd-icons">
                    <svg viewBox="0 0 18 12" width="17" height="11"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
                    <svg viewBox="0 0 16 12" width="15" height="11"><path d="M8 2.2c2.4 0 4.6.9 6.2 2.5l1.3-1.4A10.6 10.6 0 0 0 8 .3 10.6 10.6 0 0 0 .5 3.3l1.3 1.4A8.7 8.7 0 0 1 8 2.2Zm0 3.7c1.4 0 2.7.5 3.6 1.4l1.3-1.4A7 7 0 0 0 8 4a7 7 0 0 0-4.9 1.9l1.3 1.4c1-.9 2.2-1.4 3.6-1.4Zm0 3.6c-.6 0-1.1.2-1.5.6L8 11.7l1.5-1.6c-.4-.4-.9-.6-1.5-.6Z" /></svg>
                    <span className="gd-battery"><span /></span>
                  </span>
                </div>
                {screens.map((sc, n) => (
                  <img
                    key={sc.src}
                    src={sc.src}
                    alt={sc.alt}
                    className={`gd-shot${sc.map ? ' gd-shot-map' : ''}${n === shot ? ' on' : ''}`}
                    aria-hidden={n === shot ? undefined : 'true'}
                  />
                ))}
                <span className={`gd-lock${screens[shot] && screens[shot].map ? ' on' : ''}`} aria-hidden="true">
                  <svg viewBox="0 0 12 14" width="11" height="13"><path d="M3 6V4a3 3 0 0 1 6 0v2h.5A1.5 1.5 0 0 1 11 7.5v5A1.5 1.5 0 0 1 9.5 14h-7A1.5 1.5 0 0 1 1 12.5v-5A1.5 1.5 0 0 1 2.5 6H3Zm1.5 0h3V4a1.5 1.5 0 0 0-3 0v2Z" /></svg>
                  Full map unlocks with the guide
                </span>
                <span className="gd-home" aria-hidden="true" />
              </div>
            </div>
            {screens.length > 1 && (
              <div className="gd-shot-tabs" role="group" aria-label="What’s on the phone">
                {screens.map((sc, n) => (
                  <button
                    type="button"
                    key={sc.label}
                    className={n === shot ? 'on' : ''}
                    aria-pressed={n === shot}
                    onClick={() => { setShot(n); setAuto(false); }}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="gd-section">
        <p className="gd-eyebrow gd-center">Inside the guide</p>
        <h2 className="gd-h2">{g.insideTitle}</h2>
        <div className="gd-cards">
          {g.inside.map(([name, text]) => (
            <div className="gd-card" key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <ReviewList tone="soft" />

      <section className="gd-section">
        <p className="gd-eyebrow gd-center">FAQ</p>
        <h2 className="gd-h2">Before you buy</h2>
        <Faq items={g.faq} />
      </section>

      <section className="gd-close">
        <h2 className="gd-h2">Let’s see if one of these becomes the best thing you’ve ever eaten, ’cause I think one might.</h2>
        <BuyBox g={g} />
        <p className="gd-note">More guides coming soon.</p>
      </section>
    </>
  );
}

function GuidesPage() {
  return (
    <PageTransition>
      <div className="es es-page-top gd">
        {GUIDES.map((g) => <Guide g={g} key={g.id} />)}
        <Footer />
      </div>
    </PageTransition>
  );
}

export default GuidesPage;
