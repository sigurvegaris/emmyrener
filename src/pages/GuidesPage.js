import React, { useState } from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import ReviewList from '../components/ReviewList';
import './GuidesPage.css';

// Emmy's guides for sale, laid out like a simple product page
// (hero with price, quick stats, what's inside, FAQ, closing buy box).
// A new guide is one more entry in this list.
const GUIDES = [
  {
    id: 'best-bites',
    eyebrow: 'My Paris food map',
    title: '25 Best Bites in Paris',
    headline: ['Eat like you live here.', 'Skip the tourist traps.'],
    sub: 'The 25 spots I send to friends before they visit, with exactly where to go and what to order.',
    image: '/videos/phone1.jpg',
    imageAlt: 'The 25 Best Bites in Paris guide open on a phone',
    price: '$8.99',
    priceNote: 'One time',
    buyLabel: 'Get the food map',
    href: 'https://emmyrener.gumroad.com/l/parisbyemmy',
    stats: [
      ['25', 'spots I love'],
      ['4', 'meals a day covered'],
      ['1', 'interactive map'],
      ['11', 'pages, made for your phone'],
    ],
    insideTitle: 'Open it on your phone. Eat well all trip.',
    inside: [
      ['Interactive map', 'All 25 spots pinned, so you can see what’s near you.'],
      ['What to order', 'The exact dish to get at each place.'],
      ['Prices and timing', 'Price points and the best time to go.'],
      ['Morning cafés', 'Start your day right.'],
      ['Lunch', 'Easy stops between sightseeing.'],
      ['Dinner and dessert', 'Meals worth planning around, and sweets along the way.'],
    ],
    faq: [
      ['How do I get it?', 'You check out on Gumroad and get the download right away.'],
      ['Does it work on my phone?', 'Yes. It’s made to open on your phone while you walk around Paris.'],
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
  return (
    <>
      <section className="gd-hero">
        <div className="gd-hero-inner">
          <div className="gd-hero-copy">
            <p className="gd-eyebrow">{g.eyebrow}</p>
            <h1 className="gd-title">
              {g.headline[0]}
              <em>{g.headline[1]}</em>
            </h1>
            <p className="gd-sub">{g.sub}</p>
            <BuyBox g={g} />
            <p className="gd-note">Instant download · {g.title}</p>
          </div>
          <div className="gd-hero-phone">
            <div className="es-phone">
              <img src={g.image} alt={g.imageAlt} width="512" height="724" />
            </div>
          </div>
        </div>
      </section>

      <section className="gd-stats" aria-label="What you get">
        {g.stats.map(([n, label]) => (
          <div key={label}>
            <strong>{n}</strong>
            <span>{label}</span>
          </div>
        ))}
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
        <h2 className="gd-h2">
          25 bites.
          <em>One delicious trip.</em>
        </h2>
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
