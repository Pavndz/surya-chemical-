export default function Leadership() {
  return (
    <section className="section-pad" id="leadership">
      <div className="container">
        <div className="reveal" style={{ maxWidth: '680px' }}>
          <span className="kicker">Leadership</span>
          <h2 className="display-heading">
            Guided by <span className="serif">hands-on</span> stewardship.
          </h2>
          <p className="lead-copy" style={{ marginTop: '16px' }}>
            Surya Labs pairs experienced operational governance with dedicated sales and market
            development—giving partners direct, responsive communication.
          </p>
        </div>

        <div className="leadership-row">
          <article className="leader-editorial reveal">
            <div>
              <div className="leader-top">
                <div className="leader-monogram">RC</div>
                <div>
                  <h3>Mr. Rajendra Singh Chauhan</h3>
                </div>
              </div>
              <p style={{ marginTop: '22px' }}>
                Guiding Surya Labs with experienced operational stewardship, manufacturing
                standards in Govindpura Industrial Area, and long-term quality governance across all
                product lines.
              </p>
            </div>
            <div className="leader-actions">
              <a href="tel:+918839698058" className="pill-btn pill-btn-outline pill-btn-sm">
                Call +91 88396 98058
              </a>
              <a
                href="mailto:Suryalabsofficial@gmail.com"
                className="pill-btn pill-btn-outline pill-btn-sm"
              >
                Email Office
              </a>
            </div>
          </article>

          <article className="leader-editorial reveal">
            <div>
              <div className="leader-top">
                <div className="leader-monogram">AC</div>
                <div>
                  <h3>Abhishek Singh Chauhan</h3>
                </div>
              </div>
              <p style={{ marginTop: '22px' }}>
                Driving distributor partnerships, institutional supply, private-label inquiries,
                and brand expansion for Surya Labs across regional and national markets.
              </p>
            </div>
            <div className="leader-actions">
              <a href="tel:+919303136088" className="pill-btn pill-btn-primary pill-btn-sm">
                Call +91 93031 36088
              </a>
              <a
                href="https://wa.me/919303136088?text=Hello%20Surya%20Labs%2C%20I%20would%20like%20to%20inquire%20about%20your%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn-outline pill-btn-sm"
              >
                WhatsApp Sales
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
