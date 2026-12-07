import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { EMAIL, INSTAGRAM, InstagramIcon, MailIcon } from '../components/ContactCards';

function ContactPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="es-section soft" style={{ minHeight: '60vh' }}>
          <div className="es-narrow">
            <p className="es-eyebrow">Get in touch</p>
            <h1 className="es-h1">Let’s connect</h1>
            <p className="es-lede">Questions about the guides or the retreat? Want to share your Paris trip? I’d love to hear from you.</p>
          </div>
          <div className="es-cards">
            <a className="es-card" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <InstagramIcon />
              <h3>Instagram</h3>
              <p>Daily Paris tips and the prettiest moments. DMs open.</p>
              <span className="es-card-link">@emmyrener</span>
            </a>
            <a className="es-card" href={`mailto:${EMAIL}`}>
              <MailIcon />
              <h3>Email</h3>
              <p>For collaborations or questions about the guides.</p>
              <span className="es-card-link">{EMAIL}</span>
            </a>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default ContactPage;
