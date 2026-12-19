import Hero from '../components/Hero';
import Purpose from '../components/Purpose';
import Solutions from '../components/Solutions';
import BrandsStrip from '../components/BrandsStrip';
import ScienceOps from '../components/ScienceOps';
import LabGallery from '../components/LabGallery';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Purpose />
      <section className="pg-impact-band">
        <div className="container pg-impact-grid">
          <div className="reveal">
            <span className="kicker">Our Commitment</span>
            <h2 className="display-heading">
              Everyday care backed by{' '}
              <span className="serif" style={{ color: '#5eead4', WebkitTextFillColor: '#5eead4' }}>
                Surya Group
              </span>{' '}
              trust.
            </h2>
            <p className="lead-copy">
              Operating under the legacy of Surya Group (Since 1986), Surya Labs delivers
              dependable hygiene, personal care, and specialty formulations from our Bhopal
              manufacturing facility.
            </p>
          </div>

          <div className="pg-stats-grid reveal">
            <div className="pg-stat-box">
              <strong>1986</strong>
              <span>Surya Group heritage &amp; industrial trust</span>
            </div>
            <div className="pg-stat-box">
              <strong>100%</strong>
              <span>In-house batch quality verification</span>
            </div>
            <div className="pg-stat-box">
              <strong>4 Divisions</strong>
              <span>Home, Personal, Institutional &amp; Private Label</span>
            </div>
            <div className="pg-stat-box">
              <strong>Bhopal</strong>
              <span>Plot 19, FH Sector, Govindpura Industrial Area</span>
            </div>
          </div>
        </div>
      </section>
      <Solutions />
      <BrandsStrip />
      <LabGallery />
      <ScienceOps />
    </>
  );
}
