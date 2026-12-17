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
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-editorial">
      {/* Slow-Motion Multi-Scene Laboratory Reel */}
      <div className="hero-bg">
        {HERO_REEL.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`hero-reel-slide${idx === activeSlide ? ' is-active' : ''}`}
          />
        ))}
        <div className="hero-scrim" />
        <div className="hero-ambient-particles" aria-hidden="true">
          <span className="lab-orb orb-1" />
          <span className="lab-orb orb-2" />
          <span className="lab-orb orb-3" />
          <span className="lab-orb orb-4" />
        </div>
      </div>

      <div className="container hero-content-wrap">
        <div className="hero-inner reveal">
          <div className="hero-logo-badge">
            <img src="/assets/logo.png" alt="Surya Labs" />
          </div>
          <span className="hero-eyebrow">Surya Labs • Govindpura Industrial Area, Bhopal</span>
          <h1 className="hero-headline">
            Precision chemistry for <span className="serif">everyday</span> hygiene &amp; care.
          </h1>
          <p className="hero-sub">
            Operating from our research and manufacturing facility in Bhopal, Surya Labs develops
            laboratory-tested home hygiene, personal care, water treatment, and institutional
            formulations engineered for consistent purity and performance.
          </p>
          <div className="hero-actions">
            <Link to="/solutions" className="pill-btn pill-btn-light">
              Explore 85+ Formulations
            </Link>
            <Link to="/contact" className="hero-ghost-btn">
              Request Business Inquiry
            </Link>
          </div>
        </div>

        <div className="hero-bottom-bar reveal">
          <div className="hero-stat">
            <strong>Batch-Verified Quality</strong>
            <span>In-house pH, viscosity &amp; stability testing</span>
          </div>
          <div className="hero-stat">
            <strong>7 Specialized Brands</strong>
            <span>85 formulations across 14 product categories</span>
          </div>
          <div className="hero-stat">
            <strong>Under Surya Group</strong>
            <span>Industrial heritage &amp; trust since 1986</span>
          </div>
        </div>
      </div>
    </section>
  );
}
