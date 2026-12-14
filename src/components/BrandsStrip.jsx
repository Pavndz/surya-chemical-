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
          {BRANDS.map((brand) => (
            <Link
              to={`/solutions?brand=${encodeURIComponent(brand.name)}`}
              className="pg-brand-tile reveal"
              key={brand.name}
            >
              <span
                className="pg-brand-pill"
                style={{ color: brand.color, backgroundColor: brand.bg }}
              >
                {brand.name}
              </span>
              <p>{brand.desc}</p>
              <span className="pg-brand-link">View products →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
