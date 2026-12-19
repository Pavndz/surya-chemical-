import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HERO_REEL = [
  { src: '/assets/hero-lab.jpg', alt: 'Surya Labs sunlit formulation laboratory' },
  { src: '/assets/lab-glassware.jpg', alt: 'Precision borosilicate laboratory glassware' },
  { src: '/assets/lab-testing.jpg', alt: 'Analytical quality and pH testing bench' },
  { src: '/assets/facility.jpg', alt: 'Surya Labs manufacturing facility in Bhopal' },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_REEL.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-corp">
      <div className="container hero-corp-grid">
        <div className="hero-corp-copy reveal visible">
          <span className="kicker">Govindpura Industrial Area • Bhopal</span>
          <h1 className="hero-corp-title">
            Precision chemistry for <span className="serif">everyday</span> hygiene &amp; care.
          </h1>
          <p className="hero-corp-sub">
            Operating from our research and manufacturing facility in Bhopal, Surya Labs develops
            laboratory-tested home hygiene, personal care, water treatment, and institutional
            formulations engineered for consistent purity and performance.
          </p>
          <div className="hero-corp-actions">
            <Link to="/solutions" className="pill-btn pill-btn-primary">
              Explore 85+ Formulations
            </Link>
            <Link to="/contact" className="pill-btn pill-btn-outline">
              Request Business Inquiry
            </Link>
          </div>

          <div className="hero-corp-stats">
            <div className="hero-corp-stat">
              <strong>Batch-Verified Quality</strong>
              <span>In-house pH, viscosity &amp; stability checks</span>
            </div>
            <div className="hero-corp-stat">
              <strong>7 Specialized Brands</strong>
              <span>85 formulations across 14 categories</span>
            </div>
            <div className="hero-corp-stat">
              <strong>Under Surya Group</strong>
              <span>Industrial heritage since 1986</span>
            </div>
          </div>
        </div>

        <div className="hero-corp-media reveal visible">
          <div className="hero-corp-frame">
            {HERO_REEL.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className={`hero-reel-slide${idx === activeSlide ? ' is-active' : ''}`}
              />
            ))}
          </div>
          <div className="hero-corp-badge">
            <div className="hero-badge-dot" />
            <div>
              <strong>Bhopal R&amp;D &amp; Manufacturing</strong>
              <span>Plot 19, FH Sector • Govindpura</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
