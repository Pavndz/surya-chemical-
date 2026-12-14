import { useState } from 'react';

const FILTERS = [
  { id: 'all', label: 'All Divisions' },
  { id: 'home', label: 'Home & Hygiene' },
  { id: 'personal', label: 'Personal Care' },
  { id: 'b2b', label: 'Institutional & B2B' },
];

const DIVISIONS = [
  {
    id: 'home-hygiene',
    category: 'home',
    image: '/assets/home-hygiene.jpg',
    tag: 'Home & Surface',
    title: 'Home Hygiene & Surface Care',
    desc: 'High-efficacy disinfectants, multi-surface cleaners, and fabric care liquids engineered for spotless, fresh living spaces.',
    meta: ['Surface & floor sanitizers', 'Kitchen & glass care', 'Botanical freshness'],
  },
  {
    id: 'personal-care',
    category: 'personal',
    image: '/assets/products-care.jpg',
    tag: 'Personal Wellness',
    title: 'Skin & Personal Care',
    desc: 'pH-balanced cleansers, moisturizing liquid hand washes, and gentle daily formulations crafted for everyday skin comfort.',
    meta: ['pH-balanced bases', 'Gentle hydration', 'Refined fragrances'],
  },
  {
    id: 'institutional-care',
    category: 'b2b',
    image: '/assets/institutional-care.jpg',
    tag: 'Commercial Grade',
    title: 'Institutional & Hospitality',
    desc: 'Concentrated hygiene systems tailored for hospitals, corporate offices, campuses, and hospitality partners.',
    meta: ['High-dilution efficiency', '5L to 50L bulk packs', 'Reliable dispatch'],
  },
  {
    id: 'private-label',
    category: 'b2b',
    image: '/assets/private-label.jpg',
    tag: 'Custom R&D',
    title: 'Contract & Private Label',
    desc: 'End-to-end bespoke formulation, stability testing, and turnkey manufacturing for emerging and established brands.',
    meta: ['Custom formula R&D', 'Batch documentation', 'Flexible MOQ'],
  },
];

export default function Solutions() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visible =
    activeFilter === 'all'
      ? DIVISIONS
      : DIVISIONS.filter((d) => d.category === activeFilter);

  return (
    <section className="section-pad" id="solutions">
      <div className="container">
        <div className="gallery-header reveal">
          <div>
            <span className="kicker">Our Solutions</span>
            <h2 className="display-heading">
              Formulations for <span className="serif">modern</span> living.
            </h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter product divisions">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-tab${activeFilter === f.id ? ' active' : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-grid">
          {visible.map((item) => (
            <article className="story-card reveal visible" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="story-card-scrim" />
              <div className="story-card-content">
                <span className="story-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="story-meta">
                  {item.meta.map((m) => (
                    <span key={m}>• {m}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
