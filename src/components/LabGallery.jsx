import { useRef } from 'react';
import { useStore } from '../context/StoreContext';

export default function LabGallery() {
  const { gallery: LAB_ITEMS } = useStore();
  const trackRef = useRef(null);

  const slideBy = (dir) => {
    if (!trackRef.current) return;
    const step = Math.min(420, trackRef.current.clientWidth * 0.8);
    trackRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section className="section-pad">
      <div className="container">
        <div className="gallery-header reveal visible">
          <div>
            <span className="kicker">Inside Surya Labs</span>
            <h2 className="display-heading">
              Laboratory <span className="serif">precision</span> behind every bottle.
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <p className="lead-copy" style={{ maxWidth: '380px', fontSize: '0.96rem' }}>
              Slide through our calibrated glassware, analytical testing, and product applications.
            </p>
            <div className="gallery-slider-btns">
              <button
                type="button"
                className="gallery-nav-btn"
                onClick={() => slideBy(-1)}
                aria-label="Previous lab photo"
              >
                ←
              </button>
              <button
                type="button"
                className="gallery-nav-btn"
                onClick={() => slideBy(1)}
                aria-label="Next lab photo"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="lab-slider-track" ref={trackRef}>
          {LAB_ITEMS.map((item, idx) => (
            <article
              className="lab-photo-card lab-slide-card reveal visible"
              style={{ animationDelay: `${idx * 0.08}s` }}
              key={item.id || item.title}
            >
              <div className="lab-photo-media">
                <img src={item.image} alt={item.title} />
                <span className="lab-photo-tag">{item.tag}</span>
              </div>
              <div className="lab-photo-body">
                <h3>{item.title}</h3>
                <div className="story-accent-bar" />
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
