import { Link } from 'react-router-dom';

const MARQUEE_ITEMS = [
  'Surya Hygiene',
  'Surya Luxury',
  'Surya Hygiene Professional',
  'H2O Chlore',
  'Surya Public Health',
  'Surya Essentials',
  '85+ Formulations • 14 Categories',
  'Under Surya Group (Since 1986)',
  'Govindpura Industrial Area, Bhopal',
];

export default function Hero() {
  return (
    <section className="hero-fullbleed">
      {/* Full-Bleed HTML5 Laboratory Video */}
      <div className="hero-fullbleed-bg">
        <video
          className="hero-video-bg"
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/hero-lab.jpg"
        >
          <source src="/assets/hero-lab-video.webm" type="video/webm" />
        </video>
        <div className="hero-fullbleed-scrim" />
      </div>

      <div className="container hero-fullbleed-content">
        <div className="hero-fullbleed-inner reveal visible">
          <div className="hero-tag-row hero-tag-glass">
            <span className="hero-pulse-dot" />
            <span>Govindpura Industrial Area • Bhopal 462023</span>
          </div>

          <h1 className="hero-arch-title" style={{ color: '#ffffff' }}>
            Crafted by{' '}
            <span className="serif" style={{ color: '#5eead4', WebkitTextFillColor: '#5eead4' }}>
              science
            </span>
            , <br />
            trusted in every <span className="hero-underline-light">home</span>.
          </h1>

          <p className="hero-arch-sub" style={{ color: 'rgba(255, 255, 255, 0.88)' }}>
            From our laboratory and manufacturing hub in Bhopal, Surya Labs formulates 85+
            batch-verified hygiene, personal care, water treatment, and institutional solutions
            under the legacy of <strong>Surya Group (Since 1986)</strong>.
          </p>

          <div className="hero-corp-actions">
            <Link to="/solutions" className="pill-btn pill-btn-primary">
              Explore Our Products →
            </Link>
            <Link to="/contact" className="hero-ghost-dark-btn">
              Request a Quote
            </Link>
          </div>
        </div>

        <div className="hero-metric-strip hero-metric-glass reveal visible">
          <div>
            <strong>85+</strong>
            <span>Formulations</span>
          </div>
          <div>
            <strong>14</strong>
            <span>Categories</span>
          </div>
          <div>
            <strong>07</strong>
            <span>Specialized Brands</span>
          </div>
          <div>
            <strong>1986</strong>
            <span>Surya Group Legacy</span>
          </div>
        </div>
      </div>

      {/* Editorial Marquee Ticker */}
      <div className="editorial-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span className="marquee-item" key={`${item}-${idx}`}>
              <span className="marquee-dot">✦</span> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
