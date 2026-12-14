import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="kicker">Contact Surya Labs</span>
          <h1 className="display-heading">
            Connect with our <span className="serif">Bhopal</span> team.
          </h1>
          <p className="lead-copy">
            Visit us at Plot No. 19, FH Sector, Govindpura Industrial Area, Bhopal 462023, or send
            an inquiry directly via Email or WhatsApp.
          </p>
        </div>
      </section>
      <Contact />
    </>
  );
}
