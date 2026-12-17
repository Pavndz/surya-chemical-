import Purpose from '../components/Purpose';
import Leadership from '../components/Leadership';

export default function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="kicker">About Surya Labs</span>
          <h1 className="display-heading">
            Science-led stewardship for <span className="serif">trusted</span> everyday care.
          </h1>
          <p className="lead-copy">
            Headquartered at Plot No. 19, FH Sector, Govindpura Industrial Area, Bhopal 462023,
            Surya Labs combines rigorous laboratory standards with hands-on leadership.
          </p>
        </div>
      </section>
      <section className="section-pad" style={{ paddingBottom: '24px' }}>
        <div className="container">
          <div className="parent-enterprise-card reveal">
            <div className="parent-logo-frame">
              <img src="/assets/surya-group-logo.png" alt="Surya Group Since 1986" />
            </div>
            <div className="parent-enterprise-body">
              <span className="kicker" style={{ marginBottom: '8px' }}>Parent Enterprise</span>
              <h3>Under Surya Group</h3>
              <p>
                <strong>Surya Labs</strong> operates under <strong>Surya Group</strong> (Since 1986)
                as a dedicated formulation and manufacturing enterprise specializing in Hygiene,
                Personal Care, Water Treatment, and Specialty Chemicals.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Purpose />
      <Leadership />
    </>
  );
}
