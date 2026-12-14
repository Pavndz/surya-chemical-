import { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Contact() {
  const { addInquiry, settings } = useStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'Distributorship & Dealership',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildBody = () =>
    `Name: ${form.name.trim()}\n` +
    `Phone: ${form.phone.trim()}\n` +
    `Email: ${form.email.trim() || 'Not provided'}\n` +
    `Inquiry Type: ${form.interest}\n\n` +
    `Message:\n${form.message.trim()}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    addInquiry(form);
    const subject = encodeURIComponent(`Surya Labs Inquiry: ${form.interest} — ${form.name.trim()}`);
    const body = encodeURIComponent(buildBody());
    setStatusMessage(`Inquiry saved & opening your email client for ${settings.email}...`);
    window.location.href = `mailto:${settings.email}?subject=${subject}&body=${body}`;
  };

  const handleWhatsApp = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setStatusMessage('Please fill in your Name, Phone Number, and Message before sending via WhatsApp.');
      return;
    }
    addInquiry(form);
    const text = encodeURIComponent(`Hello Surya Labs,\n\n${buildBody()}`);
    window.open(`https://wa.me/919303136088?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="section-pad section-stone" id="contact">
      <div className="container contact-layout">
        <div className="contact-panel reveal">
          <span className="kicker">Visit &amp; Connect</span>
          <h2 className="display-heading" style={{ fontSize: '2.1rem' }}>
            Bhopal Facility &amp; Direct Contacts
          </h2>

          <div className="contact-list">
            <div className="contact-row">
              <span className="contact-label">Facility Address</span>
              <div className="contact-value">
                Plot No. 19, FH Sector, Govindpura Industrial Area,
                <br />
                Bhopal, Madhya Pradesh 462023
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-label">Phone Numbers</span>
              <div className="contact-value">
                <a href="tel:+918839698058">+91 88396 98058</a> &nbsp;•&nbsp;{' '}
                <a href="tel:+919303136088">+91 93031 36088</a>
              </div>
            </div>

            <div className="contact-row">
              <span className="contact-label">Official Email</span>
              <div className="contact-value">
                <a href="mailto:Suryalabsofficial@gmail.com">Suryalabsofficial@gmail.com</a>
              </div>
            </div>
          </div>

          <div className="map-embed">
            <iframe
              title="Surya Labs Location - Govindpura Industrial Area, Bhopal"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Govindpura%20Industrial%20Area%2C%20Bhopal%20462023&output=embed"
            />
          </div>
        </div>

        <div className="inquiry-panel reveal">
          <h3>Send a Business Inquiry</h3>
          <p>Share your requirements and our Sales &amp; Marketing team will respond promptly.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXX XXXXX"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                />
              </div>
              <div className="field">
                <label htmlFor="interest">Inquiry Type</label>
                <select id="interest" name="interest" value={form.interest} onChange={handleChange}>
                  <option value="Distributorship & Dealership">Distributorship &amp; Dealership</option>
                  <option value="Bulk / Institutional Supply">Bulk / Institutional Supply</option>
                  <option value="Private Label / Contract Manufacturing">
                    Private Label / Contract Manufacturing
                  </option>
                  <option value="General Product Inquiry">General Product Inquiry</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="message">Message / Requirements *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about the products, quantities, or partnership you are looking for..."
                  required
                />
              </div>
            </div>

            <div className="form-buttons">
              <button type="submit" className="pill-btn pill-btn-primary">
                Send Inquiry via Email
              </button>
              <button type="button" onClick={handleWhatsApp} className="pill-btn pill-btn-outline">
                Send via WhatsApp
              </button>
            </div>
            {statusMessage && (
              <div className="status-banner" role="status">
                {statusMessage}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
