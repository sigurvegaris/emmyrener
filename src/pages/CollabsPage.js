import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { EMAIL, INSTAGRAM } from '../components/ContactCards';
import './CollabsPage.css';

// Line icons for the three kinds of work Emmy names in her copy
const ICONS = {
  camera: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="3.5" /></svg>
  ),
  partner: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M10.5 18.5h3" /></svg>
  ),
};

const WORK = [
  { icon: 'camera', label: 'Content creation' },
  { icon: 'partner', label: 'Brand partnerships' },
  { icon: 'phone', label: 'User generated content' },
];

function CollabsPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section
          className="cb cb-photo"
          style={{ backgroundImage: 'linear-gradient(rgba(239, 220, 212, 0.35), rgba(239, 220, 212, 0.35)), url(https://images.unsplash.com/photo-1754403389630-92f0cd97cd79?auto=format&fit=crop&w=1920&q=70)' }}
        >
          <div className="cb-card">
            <p className="cb-eyebrow">Work with me</p>
            <h1 className="es-h1">Collabs</h1>
            <p className="es-lede">
              Want to work with me? Contact me at <a className="es-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> for all social media needs including content creation, brand partnerships, user generated content and more!
            </p>
            <ul className="cb-work">
              {WORK.map((w) => (
                <li key={w.label}>
                  <span className="cb-icon">{ICONS[w.icon]}</span>
                  {w.label}
                </li>
              ))}
            </ul>
            <div className="cb-actions">
              <a className="cb-btn" href={`mailto:${EMAIL}?subject=Collab%20with%20Emmy`}>Email me</a>
              <a className="cb-btn cb-btn-line" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">See my Instagram</a>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default CollabsPage;
