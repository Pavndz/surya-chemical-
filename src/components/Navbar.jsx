import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { categories, settings } = useStore();
  const totalProducts = categories.reduce((sum, c) => sum + c.items.length, 0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeAll = () => setMobileOpen(false);

  return (
    <>
      <div className="corp-top-strip">
        <div className="container corp-strip-inner">
          <span>Under Surya Group (Since 1986) • Govindpura Industrial Area, Bhopal</span>
          <div className="corp-strip-links">
            <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`}>{settings.phone1}</a>
            <span>•</span>
            <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`}>{settings.phone2}</a>
            <span>•</span>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </div>
        </div>
      </div>

      <header className={`corp-navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container corp-nav-inner">
          <Link to="/" className="corp-brand" aria-label="Surya Labs Home" onClick={closeAll}>
            <img src="/assets/logo.png" alt="Surya Labs" />
          </Link>

          <nav className="corp-nav-desktop" aria-label="Primary Navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/solutions">Products ({totalProducts})</NavLink>
            <NavLink to="/science">Science &amp; R&amp;D</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/admin">Admin</NavLink>
          </nav>

          <div className="corp-nav-actions">
            <Link to="/contact" className="pill-btn pill-btn-primary pill-btn-sm nav-cta-desktop">
              Partner With Us
            </Link>
            <button
              type="button"
              className="corp-mobile-toggle"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="corp-mobile-drawer">
            <NavLink to="/" end onClick={closeAll}>Home</NavLink>
            <NavLink to="/about" onClick={closeAll}>About &amp; Surya Group</NavLink>
            <NavLink to="/solutions" onClick={closeAll}>Products &amp; Solutions ({totalProducts})</NavLink>
            <NavLink to="/science" onClick={closeAll}>Science &amp; R&amp;D</NavLink>
            <NavLink to="/contact" onClick={closeAll}>Contact Us</NavLink>
            <NavLink to="/admin" onClick={closeAll}>Admin Panel</NavLink>
            <Link
              to="/contact"
              className="pill-btn pill-btn-primary"
              style={{ justifyContent: 'center', marginTop: '8px' }}
              onClick={closeAll}
            >
              Partner With Us
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
