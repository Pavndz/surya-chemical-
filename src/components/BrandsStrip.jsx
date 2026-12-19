import { Link } from 'react-router-dom';
import { BRANDS } from '../data/products';

export default function BrandsStrip() {
  return (
    <section className="section-pad section-stone">
      <div className="container">
        <div className="gallery-header reveal">
          <div>
            <span className="kicker">Our Brand Architecture</span>
            <h2 className="display-heading">
              Seven specialized <span className="serif">brands</span>, one quality standard.
            </h2>
          </div>
          <Link to="/solutions" className="pill-btn pill-btn-primary">
            Explore All 85 Products →
          </Link>
        </div>

        <div className="pg-brands-grid">
          {BRANDS.map((brand, idx) => (
            <Link
              to={`/solutions?brand=${encodeURIComponent(brand.name)}`}
              className="pg-brand-tile reveal visible"
              style={{ borderTop: `3px solid ${brand.color}` }}
              key={brand.name}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  className="pg-brand-pill"
                  style={{ color: brand.color, backgroundColor: brand.bg }}
                >
                  {brand.name}
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                  0{idx + 1}
                </span>
              </div>
              <p>{brand.desc}</p>
              <span className="pg-brand-link">View products →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
