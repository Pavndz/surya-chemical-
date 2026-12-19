import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { categories, settings } = useStore();
  const totalProducts = categories.reduce((sum, c) => sum + c.items.length, 0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeAll = () => setMenuOpen(false);

  return (
    <>
      <header className={`sleek-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container sleek-header-inner">
          <Link to="/" className="corp-brand" aria-label="Surya Labs Home" onClick={closeAll}>
            <img src="/assets/logo.png" alt="Surya Labs" />
          </Link>

          <div className="corp-nav-actions">
            <Link to="/solutions" className="sleek-quick-link" onClick={closeAll}>
              Our Products
            </Link>
            <Link to="/contact" className="pill-btn pill-btn-primary pill-btn-sm nav-cta-desktop" onClick={closeAll}>
              Partner With Us
            </Link>
            <button
              type="button"
              className={`menu-pill-trigger${menuOpen ? ' is-open' : ''}`}
              aria-label="Open Navigation Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h12" />
                  </>
                )}
              </svg>
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer-backdrop" onClick={closeAll} aria-hidden="true" />
      )}

      <aside className={`slide-drawer${menuOpen ? ' open' : ''}`} aria-label="Site Navigation">
        <div className="slide-drawer-head">
          <span className="slide-drawer-kicker">Surya Labs Navigation</span>
          <button type="button" className="slide-drawer-close" onClick={closeAll} aria-label="Close Menu">
            ✕
          </button>
        </div>

        <nav className="slide-drawer-links">
          <NavLink to="/" end onClick={closeAll}>
            <span>01</span>
            <strong>Home</strong>
          </NavLink>
          <NavLink to="/about" onClick={closeAll}>
            <span>02</span>
            <strong>About &amp; Surya Group</strong>
          </NavLink>
          <NavLink to="/solutions" onClick={closeAll}>
            <span>03</span>
            <strong>Products &amp; Solutions ({totalProducts})</strong>
          </NavLink>
          <NavLink to="/science" onClick={closeAll}>
            <span>04</span>
            <strong>Science &amp; Quality</strong>
          </NavLink>
          <NavLink to="/contact" onClick={closeAll}>
            <span>05</span>
            <strong>Contact Us</strong>
          </NavLink>
          <NavLink to="/admin" onClick={closeAll}>
            <span>06</span>
            <strong>Admin Panel</strong>
          </NavLink>
        </nav>

        <div className="slide-drawer-foot">
          <p>{settings.address}</p>
          <div className="slide-drawer-contacts">
            <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`}>{settings.phone1}</a>
            <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`}>{settings.phone2}</a>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </div>
          <Link
            to="/contact"
            className="pill-btn pill-btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '14px' }}
            onClick={closeAll}
          >
            Partner With Us →
          </Link>
        </div>
      </aside>
    </>
  );
}
