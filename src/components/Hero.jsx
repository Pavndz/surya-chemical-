import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero-editorial">
      <div className="hero-bg">
        <img src="/assets/hero-lab.jpg" alt="Surya Labs modern research and formulation laboratory" />
        <div className="hero-scrim" />
      </div>

      <div className="container hero-content-wrap">
        <div className="hero-inner reveal">
          <div className="hero-logo-badge">
            <img src="/assets/logo.png" alt="Surya Labs" />
          </div>
          <span className="hero-eyebrow">Surya Labs • Bhopal, India</span>
          <h1 className="hero-headline">
            Science-led care for <span className="serif">everyday</span> life.
          </h1>
          <p className="hero-sub">
            From our laboratory and manufacturing facility in Govindpura Industrial Area, Bhopal,
            we formulate trusted home hygiene, personal care, and institutional solutions built on
            purity and consistency.
          </p>
          <div className="hero-actions">
            <Link to="/solutions" className="pill-btn pill-btn-light">
              Explore Our Solutions
            </Link>
            <Link to="/contact" className="hero-ghost-btn">
              Connect With Sales
            </Link>
          </div>
        </div>

        <div className="hero-bottom-bar reveal">
          <div className="hero-stat">
            <strong>Batch-Tested Purity</strong>
            <span>Disciplined in-house lab verification</span>
          </div>
          <div className="hero-stat">
            <strong>B2B &amp; Consumer Ready</strong>
            <span>Retail, institutional &amp; private label</span>
          </div>
          <div className="hero-stat">
            <strong>Plot 19, FH Sector</strong>
            <span>Govindpura Industrial Area, Bhopal 462023</span>
          </div>
        </div>
      </div>
    </section>
  );
}
