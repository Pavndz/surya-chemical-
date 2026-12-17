import { useStore } from '../context/StoreContext';

export default function LabGallery() {
  const { gallery: LAB_ITEMS } = useStore();
  return (
    <section className="section-pad">
      <div className="container">
        <div className="gallery-header reveal">
          <div>
            <span className="kicker">Inside Surya Labs</span>
            <h2 className="display-heading">
              Laboratory <span className="serif">precision</span> behind every bottle.
            </h2>
          </div>
          <p className="lead-copy" style={{ maxWidth: '460px' }}>
            From calibrated glassware and analytical testing to clean, everyday home performance.
          </p>
        </div>

        <div className="lab-gallery-grid">
          {LAB_ITEMS.map((item, idx) => (
            <article
              className="lab-photo-card reveal visible"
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
