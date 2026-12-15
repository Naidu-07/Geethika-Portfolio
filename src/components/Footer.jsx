import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Recent Sessions', href: '#sessions' },
];

function LinkedInIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.35 8.22 13.38 9.21 12.92 9.95V8.5H9.56C9.6 9.52 9.56 19.5 9.56 19.5H12.92V13.36C12.92 13.02 12.95 12.69 13.05 12.45C13.32 11.78 13.94 11.09 14.98 11.09C16.34 11.09 17.06 12.13 17.06 13.65V19.5H20.44V13.02Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017C2 16.442 4.865 20.18 8.839 21.504C9.339 21.596 9.521 21.287 9.521 21.022C9.521 20.785 9.513 20.156 9.508 19.322C6.726 19.927 6.139 17.979 6.139 17.979C5.684 16.822 5.029 16.514 5.029 16.514C4.121 15.893 5.098 15.905 5.098 15.905C6.101 15.976 6.629 16.936 6.629 16.936C7.521 18.466 8.97 18.024 9.541 17.767C9.631 17.121 9.889 16.68 10.175 16.43C7.954 16.178 5.62 15.318 5.62 11.477C5.62 10.383 6.01 9.488 6.649 8.787C6.546 8.534 6.203 7.517 6.747 6.14C6.747 6.14 7.587 5.87 9.497 7.166C10.295 6.944 11.15 6.833 12 6.829C12.85 6.833 13.705 6.944 14.505 7.166C16.413 5.87 17.251 6.14 17.251 6.14C17.797 7.517 17.454 8.534 17.351 8.787C17.991 9.488 18.379 10.383 18.379 11.477C18.379 15.328 16.041 16.175 13.814 16.422C14.172 16.731 14.492 17.341 14.492 18.274C14.492 19.612 14.48 20.692 14.48 21.022C14.48 21.289 14.66 21.601 15.168 21.503C19.138 20.176 22 16.44 22 12.017C22 6.484 17.523 2 12 2Z"
      />
    </svg>
  );
}

function ShieldLockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.75L4.75 5.9V11.35C4.75 16.08 7.84 20.43 12 21.75C16.16 20.43 19.25 16.08 19.25 11.35V5.9L12 2.75Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <rect x="9.35" y="10.9" width="5.3" height="4.2" rx="1" stroke="currentColor" strokeWidth="1.45" />
      <path
        d="M10.45 10.9V9.65C10.45 8.8 11.14 8.1 12 8.1C12.86 8.1 13.55 8.8 13.55 9.65V10.9"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.footer-card', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.footer-visual-wrap', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleAnchorClick = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" ref={footerRef} className="footer-section" aria-label="Contact and footer">
      <div className="footer-container">
        <div className="footer-card-stage">
          <div className="footer-card">
            <div className="footer-card-glow" aria-hidden="true" />

            <div className="footer-content">
              <div className="footer-eyebrow">
                <span className="footer-eyebrow-line" aria-hidden="true" />
                <span>CONTACT</span>
              </div>

              <h2 className="footer-heading">
                Get in <span>Touch.</span>
              </h2>

              <p className="footer-subtitle">
                Let&apos;s connect and build a safer digital world.
              </p>

              <div className="footer-links-grid">
                <nav className="footer-nav-col" aria-label="Footer quick navigation">
                  {FOOTER_NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="footer-nav-link"
                      onClick={(e) => handleAnchorClick(e, link.href)}
                    >
                      <ArrowRight size={15} className="footer-nav-arrow" aria-hidden="true" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </nav>

                <div className="footer-links-divider" aria-hidden="true" />

                <div className="footer-social-col" aria-label="Direct contact channels">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=geethikanageswar@gmail.com"
                    target="_blank"
                    className="footer-social-link"
                    title="geethikanageswar@gmail.com"
                  >
                    <span className="footer-social-icon" aria-hidden="true">
                      <Mail size={16} strokeWidth={1.85} />
                    </span>
                    <span>Email</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} className="footer-social-ext" aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/geethikanageswar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                  >
                    <span className="footer-social-icon" aria-hidden="true">
                      <LinkedInIcon />
                    </span>
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} className="footer-social-ext" aria-hidden="true" />
                  </a>

                  <a
                    href="https://github.com/geethikanageswar-design"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                  >
                    <span className="footer-social-icon" aria-hidden="true">
                      <GitHubIcon />
                    </span>
                    <span>GitHub</span>
                    <ArrowUpRight size={13} strokeWidth={1.8} className="footer-social-ext" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-visual-wrap" aria-hidden="true">
            <img
              src="/images/geethika-footer.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="footer-visual-img"
            />
          </div>
        </div>

        <div className="footer-bottom-bar">
          <a
            href="#home"
            className="footer-brand"
            onClick={(e) => {
              e.preventDefault();
              handleBackToTop();
            }}
          >
            <span className="footer-brand-badge" aria-hidden="true">
              <ShieldLockIcon />
            </span>
            <span>Geethika Challa</span>
          </a>

          <button type="button" className="footer-top-btn" onClick={handleBackToTop}>
            <span>Back to Top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
