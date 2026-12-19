import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { settings } = useStore();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-logo-box">
              <img src="/assets/logo.png" alt="Surya Labs" />
            </div>
            <p style={{ maxWidth: '320px', fontSize: '0.92rem', lineHeight: '1.7' }}>
              Science-backed hygiene, personal care, and specialty formulations manufactured with
              precision at Govindpura Industrial Area, Bhopal.
            </p>
          </div>

          <div>
            <h4>Pages</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About &amp; Surya Group</Link></li>
              <li><Link to="/solutions">Products &amp; Solutions</Link></li>
              <li><Link to="/science">Science &amp; Quality</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/admin">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h4>Leadership</h4>
            <ul>
              <li>
                <strong>{settings.leader1}</strong>
              </li>
              <li>
                <strong>{settings.leader2}</strong>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact Details</h4>
            <ul>
              <li>{settings.address}</li>
              <li><a href={`tel:${settings.phone1.replace(/\s+/g, '')}`}>{settings.phone1}</a></li>
              <li><a href={`tel:${settings.phone2.replace(/\s+/g, '')}`}>{settings.phone2}</a></li>
              <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Surya Labs. All rights reserved.</span>
          <span>Govindpura Industrial Area, Bhopal 462023</span>
        </div>
      </div>
    </footer>
  );
}
