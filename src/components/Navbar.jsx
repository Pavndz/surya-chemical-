import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { categories } = useStore();
  const totalProducts = categories.reduce((sum, c) => sum + c.items.length, 0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeAll = () => setMenuOpen(false);

  return (
    <div ref={navRef} className={`floating-nav-wrap${scrolled ? ' is-scrolled' : ''}`}>
      <header className="floating-nav">
        <Link to="/" className="corp-brand" aria-label="Surya Labs Home" onClick={closeAll}>
          <img src="/assets/logo.png" alt="Surya Labs" />
        </Link>

        <div className="corp-nav-actions">
          <Link to="/contact" className="pill-btn pill-btn-primary pill-btn-sm nav-cta-desktop" onClick={closeAll}>
            Partner With Us
          </Link>
          <button
            type="button"
            className={`three-dot-btn${menuOpen ? ' is-open' : ''}`}
            aria-label="Open Navigation Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav className="three-dot-dropdown" aria-label="Primary Navigation">
          <NavLink to="/" end onClick={closeAll}>
            <span>01</span> Home
          </NavLink>
          <NavLink to="/about" onClick={closeAll}>
            <span>02</span> About &amp; Surya Group
          </NavLink>
          <NavLink to="/solutions" onClick={closeAll}>
            <span>03</span> Solutions ({totalProducts} Products)
          </NavLink>
          <NavLink to="/science" onClick={closeAll}>
            <span>04</span> Science &amp; Lab
          </NavLink>
          <NavLink to="/contact" onClick={closeAll}>
            <span>05</span> Contact
          </NavLink>
          <NavLink to="/admin" onClick={closeAll}>
            <span>06</span> Admin Panel
          </NavLink>
          <Link
            to="/contact"
            className="pill-btn pill-btn-primary pill-btn-sm"
            style={{ justifyContent: 'center', marginTop: '8px' }}
            onClick={closeAll}
          >
            Partner With Us →
          </Link>
        </nav>
      )}
    </div>
  );
}
