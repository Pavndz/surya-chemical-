const PILLARS = [
  {
    index: '01 / SCIENCE',
    title: 'Evidence-Led Formulations',
    desc: 'Every product is developed with balanced active ingredients tested for stability, viscosity, and dependable daily performance.',
  },
  {
    index: '02 / SAFETY',
    title: 'Thoughtful Material Care',
    desc: 'We select clean, well-characterized raw materials so households, clinics, and commercial spaces receive gentle yet effective protection.',
  },
  {
    index: '03 / SCALE',
    title: 'Agile Manufacturing',
    desc: 'Located in Bhopal’s Govindpura Industrial Area, our facility supports branded retail lines as well as scalable bulk supply.',
  },
  {
    index: '04 / TRUST',
    title: 'Direct Accountability',
    desc: 'Hands-on leadership and responsive commercial support ensure transparent pricing, timely dispatch, and lasting partnerships.',
  },
];

export default function Purpose() {
  return (
    <section className="section-pad section-stone" id="purpose">
      <div className="container">
        <div className="purpose-split reveal">
          <div>
            <span className="kicker">Our Purpose</span>
            <h2 className="display-heading">
              Making trusted hygiene a <span className="serif">daily</span> standard.
            </h2>
          </div>
          <p className="lead-copy">
            Guided by global benchmarks in consumer care, Surya Labs unites disciplined laboratory
            chemistry with responsible Indian manufacturing. Every formulation leaving our Bhopal
            facility is crafted to protect homes, elevate personal care, and serve institutional
            partners with unwavering consistency.
          </p>
        </div>

        <div className="editorial-pillars">
          {PILLARS.map((item) => (
            <article className="editorial-pillar reveal" key={item.index}>
              <span className="pillar-index">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
