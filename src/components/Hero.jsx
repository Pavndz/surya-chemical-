import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HERO_REEL = [
  { src: '/assets/hero-lab.jpg', alt: 'Surya Labs sunlit formulation laboratory' },
  { src: '/assets/lab-glassware.jpg', alt: 'Precision borosilicate laboratory glassware' },
  { src: '/assets/lab-testing.jpg', alt: 'Analytical quality and pH testing bench' },
  { src: '/assets/facility.jpg', alt: 'Surya Labs manufacturing facility in Bhopal' },
];

const MARQUEE_ITEMS = [
  'Surya Hygiene',
  'Surya Luxury',
  'Surya Hygiene Professional',
  'H2O Chlore',
  'Surya Public Health',
  'Surya Essentials',
  '85 Formulations • 14 Categories',
  'Under Surya Group (Since 1986)',
  'Govindpura Industrial Area, Bhopal',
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
    <section className="hero-editorial-arch">
      <div className="hero-blueprint-grid" aria-hidden="true" />
      <div className="container hero-arch-grid">
        <div className="hero-arch-copy reveal visible">
          <div className="hero-tag-row">
            <span className="hero-pulse-dot" />
            <span>Govindpura Industrial Area • Bhopal 462023</span>
          </div>

          <h1 className="hero-arch-title">
            Crafted by <span className="serif">science</span>, <br />
            trusted in every <span className="hero-underline">home</span>.
          </h1>

          <p className="hero-arch-sub">
            From our laboratory and manufacturing hub in Bhopal, Surya Labs formulates 85+
            batch-verified hygiene, personal care, water treatment, and institutional solutions
            under the legacy of <strong>Surya Group (Since 1986)</strong>.
          </p>

          <div className="hero-corp-actions">
            <Link to="/solutions" className="pill-btn pill-btn-primary">
              Explore 85 Formulations →
            </Link>
            <Link to="/contact" className="pill-btn pill-btn-outline">
              Business &amp; Bulk Inquiry
            </Link>
          </div>

          <div className="hero-metric-strip">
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

        <div className="hero-arch-visual reveal visible">
          <div className="hero-arch-frame">
            {HERO_REEL.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className={`hero-reel-slide${idx === activeSlide ? ' is-active' : ''}`}
              />
            ))}
            <div className="hero-arch-caption">
              <span>Live Lab Showcase</span>
              <strong>Batch-Tested Purity &amp; Stability</strong>
            </div>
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
