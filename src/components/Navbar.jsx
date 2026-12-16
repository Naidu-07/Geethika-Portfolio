import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, Mail, Linkedin, Github } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Sessions', href: '#sessions' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const toggleBtnRef = useRef(null);
  const drawerRef = useRef(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    const activeEl = document.activeElement;
    const focusInsideDrawer = Boolean(
      drawerRef.current && activeEl && drawerRef.current.contains(activeEl)
    );

    if (restoreFocus && (focusInsideDrawer || toggleBtnRef.current)) {
      if (focusInsideDrawer && toggleBtnRef.current) {
        toggleBtnRef.current.focus({ preventScroll: true });
      } else if (focusInsideDrawer && activeEl instanceof HTMLElement) {
        activeEl.blur();
      } else if (toggleBtnRef.current && window.innerWidth <= 960) {
        toggleBtnRef.current.focus({ preventScroll: true });
      }
    } else if (focusInsideDrawer && activeEl instanceof HTMLElement) {
      activeEl.blur();
    }

    document.body.style.overflow = '';
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu(true);
      }
    };
    const mq = window.matchMedia('(min-width: 961px)');
    const handleResize = (e) => {
      if (e.matches && menuOpen) {
        closeMenu(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    mq.addEventListener('change', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', handleResize);
    };
  }, [menuOpen, closeMenu]);

  // Track which section is currently in view so the active link highlight stays accurate
  useEffect(() => {
    if (!menuOpen) return;
    const scrollY = window.scrollY + window.innerHeight * 0.35;
    let current = '#home';
    for (const item of NAV_LINKS) {
      const el = document.querySelector(item.href);
      if (el && el.offsetTop <= scrollY) {
        current = item.href;
      }
    }
    setActiveHref(current);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e, href, fromDrawer = false) => {
    e.preventDefault();
    setActiveHref(href);
    if (fromDrawer || menuOpen) {
      closeMenu(true);
    }
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const mobileDrawer = (
    <div
      id="mobile-nav-drawer"
      ref={drawerRef}
      className={`hero-navbar__drawer ${menuOpen ? 'is-open' : ''}`}
      aria-hidden={!menuOpen}
      inert={!menuOpen}
    >
      {/* Very faded cyber shield background */}
      <div className="hero-navbar__drawer-bg" aria-hidden="true" />
      <div className="hero-navbar__drawer-glow" aria-hidden="true" />

      {/* Top row: G. mark + Close button */}
      <div className="hero-navbar__drawer-top">
        <a
          href="#home"
          className="hero-navbar__drawer-brand"
          onClick={(e) => handleLinkClick(e, '#home', true)}
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Geethika Challa Home"
        >
          G.
        </a>
        <button
          type="button"
          className="hero-navbar__drawer-close"
          onClick={() => closeMenu(true)}
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Close navigation menu"
        >
          <X size={20} strokeWidth={1.75} />
        </button>
      </div>

      {/* Centered navigation links */}
      <nav className="hero-navbar__drawer-nav" aria-label="Mobile navigation">
        {NAV_LINKS.map((item, idx) => {
          const isActive = activeHref === item.href;
          return (
            <a
              key={item.label}
              href={item.href}
              className={`hero-navbar__drawer-link${isActive ? ' is-active' : ''}`}
              style={{ '--nav-idx': idx }}
              onClick={(e) => handleLinkClick(e, item.href, true)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Bottom social icons */}
      <div className="hero-navbar__drawer-socials" aria-label="Social links">
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=geethikanageswar@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-navbar__drawer-social"
          aria-label="Email Geethika Challa"
          tabIndex={menuOpen ? 0 : -1}
        >
          <Mail size={18} strokeWidth={1.65} />
        </a>
        <a
          href="https://www.linkedin.com/in/geethikanageswar/"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-navbar__drawer-social"
          aria-label="LinkedIn Profile"
          tabIndex={menuOpen ? 0 : -1}
        >
          <Linkedin size={18} strokeWidth={1.65} />
        </a>
        <a
          href="https://github.com/geethikanageswar-design"
          target="_blank"
          rel="noopener noreferrer"
          className="hero-navbar__drawer-social"
          aria-label="GitHub Profile"
          tabIndex={menuOpen ? 0 : -1}
        >
          <Github size={18} strokeWidth={1.65} />
        </a>
      </div>
    </div>
  );

  return (
    <header className="hero-navbar" role="banner">
      <div className="hero-navbar__inner">
        {/* Left brand: minimal burgundy 8-point star + GEETHIKA */}
        <a
          href="#home"
          className="hero-navbar__brand"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label="Geethika Challa Home"
        >
          <svg
            className="hero-navbar__star"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 2.5V21.5M2.5 12H21.5M5.28 5.28L18.72 18.72M18.72 5.28L5.28 18.72"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
          <span className="hero-navbar__brand-text">GEETHIKA</span>
        </a>

        {/* Centre navigation */}
        <nav className="hero-navbar__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hero-navbar__link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger trigger */}
        <button
          ref={toggleBtnRef}
          type="button"
          className="hero-navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
        >
          <Menu size={22} strokeWidth={2} />
        </button>
      </div>

      {/* Mobile Drawer rendered via portal for smooth, unclipped full-screen transition */}
      {typeof document !== 'undefined' ? createPortal(mobileDrawer, document.body) : null}
    </header>
  );
}
