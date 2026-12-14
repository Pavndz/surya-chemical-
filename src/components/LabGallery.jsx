const LAB_ITEMS = [
  {
    image: '/assets/lab-glassware.jpg',
    tag: 'Precision Glassware',
    title: 'Volumetric & Formulation Bench',
    desc: 'Borosilicate Erlenmeyer flasks, graduated cylinders, and calibrated pipettes used for exact active-ingredient dosing.',
  },
  {
    image: '/assets/lab-testing.jpg',
    tag: 'Analytical Testing',
    title: 'Quality & pH Verification',
    desc: 'Micropipette racks, test tubes, petri dishes, and analytical meters verify purity, viscosity, and stability.',
  },
  {
    image: '/assets/pg-lifestyle.jpg',
    tag: 'Everyday Performance',
    title: 'Built for Modern Homes',
    desc: 'Every lab-tested batch translates into brighter fabrics, spotless surfaces, and gentle everyday hygiene.',
  },
];

export default function LabGallery() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="gallery-header reveal">
          <div>
            <span className="kicker">Inside Surya Labs</span>
            <h2 className="display-heading">
              Laboratory <span className="serif">precision</span> behind every bottle.
            </h2>
          </div>
          <p className="lead-copy" style={{ maxWidth: '460px' }}>
            From calibrated glassware and analytical testing to clean, everyday home performance.
          </p>
        </div>

        <div className="lab-gallery-grid">
          {LAB_ITEMS.map((item) => (
            <article className="lab-photo-card reveal" key={item.title}>
              <div className="lab-photo-media">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="lab-photo-body">
                <span className="story-tag" style={{ background: 'var(--accent-tint)', color: 'var(--accent)' }}>
                  {item.tag}
                </span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
