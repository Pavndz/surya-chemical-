import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CountUp from './CountUp';

const PILLARS = [
  {
    index: '01 / SCIENCE',
    title: 'Evidence-Led Formulations',
    desc: 'Every product is developed with balanced active ingredients tested for stability, viscosity, and dependable daily performance.',
    image: '/assets/mosaic-editorial-lab.jpg',
    stat: '85+ Tested Formulas',
  },
  {
    index: '02 / SAFETY',
    title: 'Responsible Material Care',
    desc: 'We select clean, well-characterized raw materials so households, clinics, and commercial spaces receive gentle yet effective protection.',
    image: '/assets/mosaic-formulation-craft.jpg',
    stat: '100% Batch Verified',
  },
  {
    index: '03 / SCALE',
    title: 'Sustainable Bulk & Packaging',
    desc: 'High-dilution institutional concentrates (5L–50L) and agile manufacturing at Govindpura reduce single-use plastic waste.',
    image: '/assets/facility.jpg',
    stat: '5L–50L Bulk Ready',
  },
  {
    index: '04 / COMMUNITY',
    title: 'Public Health & Direct Trust',
    desc: 'From vector-control and water sanitation to hands-on leadership accountability, we serve homes and institutions across India.',
    image: '/assets/mosaic-home-luxury.jpg',
    stat: 'Since 1986 Heritage',
  },
];

export default function Purpose() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PILLARS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = PILLARS[activeIdx];
  const prev = () => setActiveIdx((i) => (i - 1 + PILLARS.length) % PILLARS.length);
  const next = () => setActiveIdx((i) => (i + 1) % PILLARS.length);

  return (
    <section
      className="section-pad section-stone"
      id="purpose"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="galaxy-head-row reveal visible">
          <div>
            <div className="galaxy-section-head" style={{ marginBottom: '10px' }}>
              <span className="galaxy-slash" aria-hidden="true">/</span>
              <h2 className="display-heading">
                Making trusted hygiene a <span className="serif">daily</span> standard.
              </h2>
            </div>
            <p className="lead-copy" style={{ maxWidth: '660px' }}>
              Guided by global benchmarks in consumer care, Surya Labs unites disciplined
              laboratory chemistry with responsible manufacturing in Bhopal.
            </p>
          </div>

          <div className="galaxy-controls">
            <span className="galaxy-counter">0{activeIdx + 1} / 04</span>
            <button type="button" className="gallery-nav-btn" onClick={prev} aria-label="Previous standard">
              ←
            </button>
            <button type="button" className="gallery-nav-btn" onClick={next} aria-label="Next standard">
              →
            </button>
          </div>
        </div>

        {/* Auto-Sliding Visual Spotlight + 4 Pillars */}
        <div className="unilever-purpose-layout reveal visible">
          <div className="unilever-spotlight-media">
            <div
              className="galaxy-tile-slider"
              style={{ transform: `translateX(-${activeIdx * 100}%)` }}
            >
              {PILLARS.map((p) => (
                <img key={p.index} src={p.image} alt={p.title} />
              ))}
            </div>
            <div className="unilever-spotlight-scrim" />
            <div className="galaxy-mini-dots" aria-hidden="true">
              {PILLARS.map((_, i) => (
                <span key={i} className={i === activeIdx ? 'active' : ''} />
              ))}
            </div>
            <div className="unilever-spotlight-caption" key={current.index}>
              <span className="unilever-stat-pill">{current.stat}</span>
              <h3>{current.title}</h3>
              <p>{current.desc}</p>
              <Link to="/about" className="galaxy-read-more" style={{ marginTop: '12px' }}>
                READ MORE <span>→</span>
              </Link>
            </div>
          </div>

          <div className="unilever-pillars-stack">
            {PILLARS.map((item, idx) => (
              <button
                type="button"
                key={item.index}
                className={`editorial-pillar unilever-pillar-btn${idx === activeIdx ? ' active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
              >
                <div className="unilever-pillar-top">
                  <span className="pillar-index">{item.index}</span>
                  <span className="unilever-pillar-arrow">→</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Unilever-Style Impact & Sustainability Strip */}
        <div className="unilever-impact-strip reveal">
          <div className="unilever-impact-item">
            <strong><CountUp end={85} suffix="+" /></strong>
            <span>Batch-tested hygiene &amp; care formulations</span>
          </div>
          <div className="unilever-impact-item">
            <strong><CountUp end={100} suffix="%" /></strong>
            <span>pH, viscosity &amp; stability verified</span>
          </div>
          <div className="unilever-impact-item">
            <strong>5L–50L</strong>
            <span>Bulk concentrates reducing plastic waste</span>
          </div>
          <div className="unilever-impact-item">
            <strong><CountUp end={1986} duration={1400} /></strong>
            <span>Surya Group industrial heritage</span>
          </div>
        </div>
      </div>
    </section>
  );
}
