import React, { useState } from 'react';
import REVIEWS from '../data/reviews';

const SHORT = 190;

function Review({ review }) {
  const [open, setOpen] = useState(false);
  const long = review.quote.length > SHORT;
  const text = !long || open ? review.quote : review.quote.slice(0, review.quote.lastIndexOf(' ', SHORT)) + '…';
  return (
    <figure className="es-review">
      <div className="es-stars" aria-label="5 stars">★★★★★</div>
      <blockquote>
        <p>
          “{text}”
          {long && (
            <button type="button" onClick={() => setOpen(!open)}>
              {open ? 'less' : 'more'}
            </button>
          )}
        </p>
      </blockquote>
      <figcaption>{review.author} · {review.location}</figcaption>
    </figure>
  );
}

function ReviewList({ title = 'Loved by travelers', tone = 'cream' }) {
  return (
    <section className={`es-section ${tone}`}>
      <div className="es-wrap">
        <p className="es-eyebrow es-center">Kind words</p>
        <h2 className="es-h2">{title}</h2>
        <div className="es-reviews">
          {REVIEWS.map((r) => (
            <Review key={r.author} review={r} />
          ))}
        </div>
        <p className="es-swipe-hint">Swipe for more</p>
      </div>
    </section>
  );
}

export default ReviewList;
