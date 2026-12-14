import { Link } from 'react-router-dom';

export default function Footer() {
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
              <li><Link to="/about">About &amp; Leadership</Link></li>
              <li><Link to="/solutions">Our Solutions</Link></li>
              <li><Link to="/science">Science &amp; R&amp;D</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Leadership</h4>
            <ul>
              <li>
                <strong>Mr. Rajendra Singh Chauhan</strong>
              </li>
              <li>
                <strong>Abhishek Singh Chauhan</strong>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact Details</h4>
            <ul>
              <li>Plot No. 19, FH Sector, Govindpura Industrial Area, Bhopal 462023</li>
              <li><a href="tel:+918839698058">+91 88396 98058</a></li>
              <li><a href="tel:+919303136088">+91 93031 36088</a></li>
              <li><a href="mailto:Suryalabsofficial@gmail.com">Suryalabsofficial@gmail.com</a></li>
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
