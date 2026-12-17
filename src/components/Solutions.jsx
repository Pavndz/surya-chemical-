import { useState } from 'react';
import { Link } from 'react-router-dom';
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

        <div className="editorial-grid" key={activeFilter}>
          {visible.map((item, idx) => (
            <article
              className="story-card story-card-animated"
              style={{ animationDelay: `${idx * 0.04}s` }}
              key={item.id}
            >
              <div className="story-card-media">
                <img src={item.image} alt={item.title} />
                <span className="story-tag">{item.tag}</span>
                <span className="story-num">0{idx + 1}</span>
              </div>
              <div className="story-card-content">
                <div>
                  <h3>{item.title}</h3>
                  <div className="story-accent-bar" />
                  <p>{item.desc}</p>
                </div>
                <div className="story-card-footer">
                  <div className="story-meta">
                    {item.meta.map((m) => (
                      <span key={m}>• {m}</span>
                    ))}
                  </div>
                  <Link to="/solutions#catalogue" className="story-explore-btn">
                    Explore <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
