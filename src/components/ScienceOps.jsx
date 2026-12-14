import { useState } from 'react';

const STAGES = [
  {
    id: 'rnd',
    title: '01. Formulation R&D',
    desc: 'Iterative bench trials balancing active efficacy, skin compatibility, fragrance stability, and shelf life.',
    image: '/assets/hero-lab.jpg',
  },
  {
    id: 'qa',
    title: '02. Quality Assurance',
    desc: 'Every production batch undergoes pH, viscosity, and analytical purity verification before dispatch.',
    image: '/assets/rnd-quality.jpg',
  },
  {
    id: 'facility',
    title: '03. Modern Manufacturing',
    desc: 'Hygienic stainless-steel blending vessels and disciplined packaging lines at Govindpura Industrial Area, Bhopal.',
    image: '/assets/facility.jpg',
  },
];

export default function ScienceOps() {
  const [activeId, setActiveId] = useState('qa');
  const current = STAGES.find((s) => s.id === activeId) || STAGES[1];

  return (
    <section className="split-showcase" id="science">
      <div className="split-media">
        <img src={current.image} alt={current.title} />
      </div>

      <div className="split-body reveal">
        <span className="kicker">Science &amp; Operations</span>
        <h2 className="display-heading">
          Precision in <span className="serif">every</span> batch.
        </h2>
        <p className="lead-copy">
          From raw material verification to final packaging, our Bhopal facility operates with
          structured laboratory discipline.
        </p>

        <div className="stage-list" role="tablist">
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              className={`stage-item${activeId === stage.id ? ' active' : ''}`}
              onClick={() => setActiveId(stage.id)}
            >
              <div className="stage-head">
                <span>{stage.title}</span>
                <span>→</span>
              </div>
              <p>{stage.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
