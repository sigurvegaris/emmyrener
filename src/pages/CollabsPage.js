import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { EMAIL, INSTAGRAM, InstagramIcon, MailIcon } from '../components/ContactCards';
import './CollabsPage.css';

// Split page: a Paris photo on one side, Emmy's own words and big tappable rows on the other.
const PHOTO = '/videos/collabs-emmy.webp';

function CollabsPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="sp">
          <div className="sp-photo" style={{ backgroundImage: `url(${PHOTO})` }} role="img" aria-label="Me with a little red Fiat in Paris" />
          <div className="sp-body">
            <p className="sp-eyebrow">Work with me</p>
            <h1 className="sp-title">Collabs</h1>
            <p className="sp-copy">
              Want to work with me? Contact me at <a className="es-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> for all social media needs including content creation, brand partnerships, user generated content and more!
            </p>
            <ol className="sp-list">
              <li>Content creation</li>
              <li>Brand partnerships</li>
              <li>User generated content</li>
            </ol>
            <div className="sp-rows">
              <a className="sp-row" href={`mailto:${EMAIL}?subject=Collab%20with%20Emmy`}>
                <span className="sp-row-icon"><MailIcon /></span>
                <span className="sp-row-text"><strong>Email me</strong><small>{EMAIL}</small></span>
                <span className="sp-row-arrow" aria-hidden="true">→</span>
              </a>
              <a className="sp-row" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                <span className="sp-row-icon"><InstagramIcon /></span>
                <span className="sp-row-text"><strong>See my Instagram</strong><small>@emmyrener</small></span>
                <span className="sp-row-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default CollabsPage;
