import { useStore } from '../context/StoreContext';

export default function Leadership() {
  const { settings } = useStore();
  const phone1Href = `tel:${settings.phone1.replace(/\s+/g, '')}`;
  const phone2Href = `tel:${settings.phone2.replace(/\s+/g, '')}`;
  const waNumber = settings.phone2.replace(/[^0-9]/g, '');

  return (
    <section className="section-pad" id="leadership">
      <div className="container">
        <div className="reveal" style={{ maxWidth: '680px' }}>
          <span className="kicker">Leadership</span>
          <h2 className="display-heading">
            Guided by <span className="serif">hands-on</span> stewardship.
          </h2>
          <p className="lead-copy" style={{ marginTop: '16px' }}>
            Surya Labs combines experienced operational governance with dedicated commercial
            execution—giving our distributors and institutional partners direct accountability.
          </p>
        </div>

        <div className="leadership-row">
          <article className="leader-editorial reveal">
            <div>
              <div className="leader-top">
                <div className="leader-monogram">RC</div>
                <div>
                  <h3>{settings.leader1}</h3>
                </div>
              </div>
              <p style={{ marginTop: '22px' }}>
                Guiding Surya Labs with experienced operational stewardship, manufacturing
                standards at Govindpura Industrial Area, and long-term quality governance across
                every product line.
              </p>
            </div>
            <div className="leader-actions">
              <a href={phone1Href} className="pill-btn pill-btn-outline pill-btn-sm">
                Call {settings.phone1}
              </a>
              <a
                href={`mailto:${settings.email}`}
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
                  <h3>{settings.leader2}</h3>
                </div>
              </div>
              <p style={{ marginTop: '22px' }}>
                Driving distributor partnerships, institutional bulk supply, private-label
                inquiries, and market expansion for Surya Labs across regional and national
                channels.
              </p>
            </div>
            <div className="leader-actions">
              <a href={phone2Href} className="pill-btn pill-btn-primary pill-btn-sm">
                Call {settings.phone2}
              </a>
              <a
                href={`https://wa.me/${waNumber}?text=Hello%20Surya%20Labs%2C%20I%20would%20like%20to%20inquire%20about%20your%20products.`}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn-outline pill-btn-sm"
              >
                Connect on WhatsApp
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
