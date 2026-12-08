import React, { useEffect } from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import RetreatSignupForm from '../components/RetreatSignupForm';
import './RetreatsPage.css';

const SITE_TITLE = 'Emmy Rener - Paris Travel Guides';

// TODO(Emmy): a map of the villa's area can go in the stay section once the location is final.
const WEEK = [
  { src: '/videos/retreat-market.webp', label: 'Au marché', alt: 'A cheese stall at a French market' },
  { src: '/videos/retreat-wk-lunch.webp', label: 'À table', alt: 'A table laid for lunch on the grass outside a stone cottage' },
  { src: '/videos/retreat-lavender.webp', label: 'Sur la route', alt: 'Rows of lavender in a Provence field' },
  { src: '/videos/retreat-wk-apero.webp', label: 'À l’apéro', alt: 'Cheese and charcuterie boards with spritzes on a garden table' },
];

const FAQ = [
  ['How much will it cost?', 'We expect it to land between $4,000 and $5,000 per person, with final pricing going to the interest list first. Flights and trains aren’t included.'],
  ['Where will we stay?', 'We’ll stay together in a beautiful private villa in the heart of Provence. The exact location will be shared once our accommodations are finalized.'],
  ['When is it, and for how long?', 'Summer 2027 (ideally the end of May or early June), for 5 nights and 6 days.'],
  ['What’s included?', 'Your stay, most meals, tastings, and the experiences we’ve planned for the week. Depending on the villa’s location, we may also coordinate group transportation from a nearby train station. You’ll receive a full breakdown of what’s included alongside the booking details!'],
  ['Who’s coming?', 'A group of 8 to 10 women who love good food, good wine, and meeting new people. We’re keeping it small on purpose, so spots are limited.'],
  ['Can I come solo?', 'Absolutely! Plenty of women will come on their own, and by the first dinner you won’t feel like it!'],
  ['Does joining the interest list commit me to anything?', 'Not at all. You’ll just hear about dates, pricing, and booking before anyone else.'],
];

function RetreatsPage() {
  useEffect(() => {
    document.title = 'Bon Vivant Summer in Provence | Emmy Rener';
    return () => { document.title = SITE_TITLE; };
  }, []);

  const scrollToForm = (e) => {
    e.preventDefault();
    const el = document.getElementById('interest-list');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageTransition>
      <div className="rt">
        {/* Opening: Emmy's photo collage with the title card set in its empty center */}
        <header className="rt-banner">
          <div className="rt-banner-frame">
            <div className="rt-banner-pic">
            <picture>
              <source
                type="image/webp"
                srcSet="/videos/retreat-collage-960.webp 960w, /videos/retreat-collage-1440.webp 1440w, /videos/retreat-collage-1920.webp 1920w, /videos/retreat-collage-2880.webp 2880w"
                sizes="(min-width: 1600px) 1600px, 100vw"
              />
              <img
                src="/videos/retreat-collage.jpg"
                width="1440"
                height="720"
                fetchPriority="high"
                decoding="async"
                alt="A collage of Provence: Emmy and Hannah in a blue doorway covered in red roses, lavender bundles, a selfie with horses, croissants, a café street, a charcuterie board with wine, a long table set in the vines, strawberries at the market, and pink spritzes"
              />
            </picture>
            <div className="rt-banner-mark" aria-hidden="true">
              <span className="rt-mark-welcome">Welcome to a</span>
              <span className="rt-mark-title">Bon Vivant<br />Summer</span>
            </div>
            </div>
            <div className="rt-banner-copy">
              <p className="rt-welcome">Welcome to a</p>
              <h1 className="rt-title">Bon Vivant Summer</h1>
              <p className="rt-def">
                <em>bon vivant</em> /bɔ̃ viˈvɑ̃/ noun: a person who loves luxury, fine food, good wine, and an active
                social life
              </p>
              <p className="rt-meta">Provence · Summer 2027 · 5 nights / 6 days</p>
              <p className="rt-lede">
                A lively, food-filled week in the South of France for women who want to explore, eat well, meet new
                people, and soak up the Provençal way of life.
              </p>
              <a href="#interest-list" onClick={scrollToForm} className="rt-btn">
                Get on the interest list
              </a>
            </div>
          </div>
        </header>

        {/* Concept: a centered statement, then two photos side by side */}
        <section id="concept" className="retreat-section rt-sec">
          <h2 className="rt-cap">A seat at our table in Provence</h2>
          <div className="rt-concept">
            <div className="rt-prose">
              <p>The more time I spend exploring France, the more I fall in love with it.</p>
              <p>
                Living in France has given me a seat at tables I never imagined my American self would be welcomed to:
                sharing wine from fifth-generation winemakers, lingering over three-hour lunches in the garden, and
                learning to enjoy the moment.
              </p>
              <p>
                I want to bring that feeling to this community. Bon Vivant Summer is a chance to experience Provence
                together through the food, the people, the little discoveries, and the long, laughter-filled meals.
              </p>
              <p>
                I'm bringing in local French makers, chefs, and shop owners I've gotten to know, so you leave with more
                than just a great trip. You leave knowing the people and places that make Provence what it is.
              </p>
            </div>
            <div className="rt-pair">
              <img src="/videos/retreat-pair-garden.webp" width="1000" height="1333" loading="lazy" alt="A garden lunch table under string lights with flowers, tarts and wine" />
              <img src="/videos/retreat-pair-blossom.webp" width="1000" height="1333" loading="lazy" alt="A table set for dinner on the lawn under a blossoming tree" />
            </div>
          </div>
        </section>

        {/* Full-width photo with the rosé line over it */}
        <section className="rt-banner2" aria-label="A toast">
          <picture>
            <source media="(min-width: 900px)" srcSet="/videos/retreat-rose-banner-1800.webp" />
            <img src="/videos/retreat-rose-banner-1000.webp" width="1800" height="900" loading="lazy" alt="Friends clinking glasses of rosé in the sunshine" />
          </picture>
          <p className="rt-banner2-text">
            The South of France is more than rosé all day.
            <br />
            But we will, in fact, have a lot of rosé.
          </p>
        </section>

        {/* Week */}
        <section id="week" className="retreat-section rt-sec">
          <h2 className="rt-cap">What the week might look like</h2>
          <p className="rt-prose rt-prose-one">
            Market mornings, cooking classes, antique finds, wellness, local collaborators, long lunches, free time,
            and a few surprises along the way. The exact itinerary is still taking shape, but the spirit is already
            here: curious, social, and very Provençal.
          </p>
          <div className="rt-week">
            {WEEK.map((w) => (
              <figure key={w.src} className="rt-fig">
                <img src={w.src} loading="lazy" alt={w.alt} width="800" height="1067" />
                <figcaption>{w.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Who */}
        <section id="who" className="retreat-section rt-who">
          <h2 className="rt-cap">Who it's for</h2>
          <p className="rt-big">
            An intimate group of 8 to 10 women of all ages, ready for good food, new friends, and a week that feels like summer
            camp for grown-ups. Come with a friend or come solo.
          </p>
          <div className="rt-who-collage">
            <img className="rt-wc-a" src="/videos/retreat-who-women.webp" width="900" height="1300" loading="lazy" alt="Three women with silver hair toasting with spritzes on the rocks by the sea" />
            <img className="rt-wc-b" src="/videos/retreat-who-hats.webp" width="1200" height="1014" loading="lazy" alt="Friends in sheer summer dresses and giant straw hats dancing on a sunny terrace" />
            <img className="rt-wc-c" src="/videos/retreat-who-toast.webp" width="780" height="1040" loading="lazy" alt="The shadows of two women raising their glasses on a sunlit stone wall" />
            <img className="rt-wc-d" src="/videos/retreat-wk-cards.webp" width="780" height="1040" loading="lazy" alt="Playing cards and a glass of white wine on a sunlit table" />
          </div>
        </section>

        {/* Stay and hosts as two cards */}
        {/* Stay: the whole house, uncropped, beside the details */}
        <section id="stay" className="retreat-section rt-sec rt-stay">
          <img src="/videos/retreat-villa.webp" width="900" height="1200" loading="lazy" alt="A stone villa with shutters and climbing white roses" />
          <div className="rt-stay-text">
            <h2 className="rt-cap">The stay</h2>
            <p className="rt-sub">A private villa in Provence</p>
            <p>
              We'll all stay together in a beautiful private villa in the heart of Provence. We'll share the exact
              location once our accommodations are finalized.
            </p>
          </div>
        </section>

        {/* Hosts: their own full-width spotlight */}
        <section id="hosts" className="retreat-section rt-hosts">
          <div className="rt-hosts-inner">
            <div className="rt-hosts-photo">
              <img src="/videos/retreat-hosts.webp" width="900" height="1200" loading="lazy" alt="Emmy and Hannah in a blue doorway covered in red roses" />
            </div>
            <div className="rt-hosts-text">
              <p className="rt-kicker">Your hosts</p>
              <h2 className="rt-hosts-name">Emmy <span>&amp;</span> Hannah</h2>
              <p className="rt-hosts-last">Rener</p>
              <p className="rt-hosts-lead">California girls at heart, with a soft spot for the South of France.</p>
              <p>
                Emmy brings her love of French food, culture, and the <em>joie de vivre</em> she's embraced since moving
                to Paris, sharing the places, flavors, and experiences that have made her fall in love with life in
                France. Hannah brings years of experience creating memorable moments for luxury and hospitality brands,
                with an eye for the thoughtful details that make every experience feel effortless.
              </p>
              <p>
                Together, these two California-born sisters have combined their love of travel, good food, and bringing
                people together to create a retreat that celebrates the art of French living, where every detail is
                taken care of so all you have to do is say yes to another glass.
              </p>
              <a className="rt-outline" href="#interest-list" onClick={scrollToForm}>Get on the interest list</a>
            </div>
          </div>
        </section>

        {/* FAQ (Emmy & Hannah, 2026-11-23) */}
        <section id="faq" className="retreat-section rt-sec rt-faq">
          <p className="rt-faq-kicker">FAQ</p>
          <h2 className="rt-cap">Good to know</h2>
          <div className="rt-faq-list">
            {FAQ.map(([q, a]) => (
              <details key={q} className="rt-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Interest list */}
        <section id="interest-list" className="retreat-section rt-join">
          <h2 className="rt-cap rt-join-h">Get the first details</h2>
          <p className="rt-join-p">
            We're planning for late May or early June 2027 and the details are coming together. Join the list to be the first to hear
            about dates, location, and booking.
          </p>
          <RetreatSignupForm />
          <p className="rt-fine">Joining the interest list is free and doesn't commit you to booking.</p>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}

export default RetreatsPage;
