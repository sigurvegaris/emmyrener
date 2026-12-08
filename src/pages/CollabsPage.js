import React from 'react';
import Footer from '../components/Footer';
import PageTransition from '../components/PageTransition';
import { EMAIL } from '../components/ContactCards';

function CollabsPage() {
  return (
    <PageTransition>
      <div className="es es-page-top">
        <section className="es-section soft" style={{ minHeight: '55vh', display: 'flex', alignItems: 'center' }}>
          <div className="es-narrow">
            <h1 className="es-h1">Collabs</h1>
            <p className="es-lede">
              Want to work with Emmy? Contact me at <a className="es-link" href={`mailto:${EMAIL}`}>{EMAIL}</a> for all social media needs including content creation, brand partnerships, user generated content and more!
            </p>
          </div>
        </section>
        <Footer />
      </div>
    </PageTransition>
  );
}

export default CollabsPage;
