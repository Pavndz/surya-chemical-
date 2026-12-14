import { useState } from 'react';
import { useStore } from '../context/StoreContext';

const FILTERS = [
  { id: 'all', label: 'All Divisions' },
  { id: 'home', label: 'Home & Hygiene' },
  { id: 'personal', label: 'Personal Care' },
  { id: 'b2b', label: 'Institutional & B2B' },
];

export default function Solutions() {
  const { services: DIVISIONS } = useStore();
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
