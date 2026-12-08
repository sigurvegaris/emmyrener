import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import ReviewList from '../components/ReviewList';

// Emmy's guides for sale. A new guide is one more entry in this list.
const GUIDES = [
  {
    title: '25 Best Bites in Paris',
    tagline: 'A food map you open on your phone',
    image: '/videos/phone1.jpg',
    imageAlt: 'The 25 Best Bites in Paris guide open on a phone',
    blurb: 'I have lived in Paris and tried hundreds of spots. These are the 25 I send to friends before they visit, with exactly where to go and what to order.',
    inside: ['Interactive map with all 25 locations', 'What to order at each spot', 'Price points and the best times to visit'],
    price: '$8.99',
    buyLabel: 'Get the Paris food map',
    href: 'https://emmyrener.gumroad.com/l/parisbyemmy',
    note: 'Instant download · Use on your phone · 11 pages',
  },
];

const MEALS = [
  ['Morning cafés', 'Start your day right'],
  ['Lunch', 'Between sightseeing'],
  ['Dinner', 'Worth planning around'],
  ['Dessert', 'Along the way'],
];

function GuidesPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="es-section">
          <div className="es-narrow">
                        <h1 className="es-h1">My Guides</h1>
            <p className="es-lede">
              After living in Paris and trying hundreds of places, I have pulled together a list of my favorite spots in Paris. It is easy to be swept up in the spots you see on Instagram, or hear about on TikTok, but I pride myself in curating a true list of spots from a local who understands the Paris food scene and wants to bring you the best of the best. A lot of places on this guide you will have never seen me post about on my social media - because I genuinely don't want these places to reach the masses. Some of the best restaurants in Paris only have 16 seats! I hope you enjoy and I am entrusting you with this list of my favorites - so go spoil yourself rotten and order the dessert at breakfast, lunch, and dinner! Bon appetit!
            </p>
          </div>
        </section>

        {GUIDES.map((g) => (
          <section className="es-section cream" key={g.title}>
            <div className="es-wrap es-product">
              <div className="es-phone">
                <img src={g.image} alt={g.imageAlt} width="512" height="724" />
              </div>
              <div>
                <p className="es-eyebrow">Paris · Food</p>
                <h2 className="es-h2" style={{ textAlign: 'inherit' }}>{g.title}</h2>
                <p className="es-script" style={{ fontSize: 'var(--t-lead)', margin: '0 0 1rem' }}>{g.tagline}</p>
                <p className="es-text">{g.blurb}</p>
                <ul className="es-ticks">
                  {g.inside.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="es-price">{g.price}</p>
                <a className="es-btn" href={g.href} target="_blank" rel="noopener noreferrer">{g.buyLabel}</a>
                <p className="es-small" style={{ marginTop: '0.9rem' }}>{g.note}</p>
              </div>
            </div>
          </section>
        ))}

        <section className="es-section">
          <div className="es-wrap">
            <p className="es-eyebrow es-center">Every meal covered</p>
            <h2 className="es-h2">From croissant to nightcap</h2>
            <p className="es-lede">If you only have a few days in Paris, this makes every meal memorable.</p>
            <div className="es-meals">
              {MEALS.map(([name, note]) => (
                <div key={name}>
                  <span className="es-script">{name}</span>
                  <p>{note}</p>
                </div>
              ))}
            </div>
            <p className="es-center es-small es-mt">More guides coming soon.</p>
          </div>
        </section>

        <ReviewList tone="soft" />
        <Footer />
      </div>
    </PageTransition>
  );
}

export default GuidesPage;
