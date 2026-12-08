import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { EMAIL, INSTAGRAM, InstagramIcon, MailIcon } from '../components/ContactCards';
import './CollabsPage.css';

function ContactPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        {/* Same rosé band and framed card as Collabs */}
        <section className="cb">
          <div className="cb-card">
            <p className="cb-eyebrow">Get in touch</p>
            <h1 className="es-h1">Let’s connect</h1>
            <p className="es-lede">Questions about the guides or the retreat? Want to share your Paris trip? I’d love to hear from you.</p>
            <div className="cb-ways">
              <a className="cb-way" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                <span className="cb-icon"><InstagramIcon /></span>
                <h3>Instagram</h3>
                <p>Daily Paris tips and the prettiest moments. DMs open.</p>
                <span className="cb-way-link">@emmyrener</span>
              </a>
              <a className="cb-way" href={`mailto:${EMAIL}`}>
                <span className="cb-icon"><MailIcon /></span>
                <h3>Email</h3>
                <p>For collaborations or questions about the guides.</p>
                <span className="cb-way-link">{EMAIL}</span>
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
