import ScienceOps from '../components/ScienceOps';
import LabGallery from '../components/LabGallery';
import Purpose from '../components/Purpose';

export default function SciencePage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="kicker">Science &amp; Manufacturing</span>
          <h1 className="display-heading">
            Laboratory precision in <span className="serif">every</span> batch.
          </h1>
          <p className="lead-copy">
            Discover how our R&amp;D bench, analytical quality checks, and Govindpura manufacturing
            facility deliver consistent performance.
          </p>
        </div>
      </section>
      <ScienceOps />
      <LabGallery />
      <Purpose />
    </>
  );
}
