import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { EMAIL, INSTAGRAM, InstagramIcon, MailIcon } from '../components/ContactCards';
import './CollabsPage.css';

// Same split layout as Collabs. Photo: free Unsplash (coffee and croissant, Mathias Reding).
const PHOTO = 'https://images.unsplash.com/photo-1736173985657-a08ba56d5a28?auto=format&fit=crop&w=1400&q=70';

function ContactPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="sp sp-flip">
          <div className="sp-photo" style={{ backgroundImage: `url(${PHOTO})` }} role="img" aria-label="A coffee and a croissant on a café table" />
          <div className="sp-body">
            <p className="sp-eyebrow">Get in touch</p>
            <h1 className="sp-title">Let’s connect</h1>
            <p className="sp-copy">Questions about the guides or the retreat? Want to share your Paris trip? I’d love to hear from you.</p>
            <div className="sp-rows">
              <a className="sp-row" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                <span className="sp-row-icon"><InstagramIcon /></span>
                <span className="sp-row-text"><strong>Instagram</strong><small>Daily Paris tips and the prettiest moments. DMs open.</small></span>
                <span className="sp-row-arrow" aria-hidden="true">→</span>
              </a>
              <a className="sp-row" href={`mailto:${EMAIL}`}>
                <span className="sp-row-icon"><MailIcon /></span>
                <span className="sp-row-text"><strong>Email</strong><small>For collaborations or questions about the guides.</small></span>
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

export default ContactPage;
