import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail } from 'lucide-react';
import Navbar from './Navbar';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const EXPERTISE_ITEMS = [
  { label: 'Cybersecurity', active: true },
  { label: 'Governance, Risk & Compliance (GRC)', active: false },
  { label: 'Digital Wellbeing Preacher', active: false },
  { label: 'Security Education', active: false },
];

const HERO_ROLES = [
  'Cybersecurity Student',
  'Certified Cybersecurity Education Professional',
  'Founder of S-Tree Cyber Vikas',
  'Digital Wellbeing Preacher',
];

export default function Hero() {
  const heroRef = useRef(null);
  const bgWordRef = useRef(null);
  const streaksRef = useRef(null);
  const halftoneRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitFloatRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const expertiseRef = useRef(null);

  const [{ index: roleIndex, prevIndex: prevRoleIndex }, setRoleState] = useState({
    index: 0,
    prevIndex: null,
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timerId = setInterval(() => {
      setRoleState((prev) => ({
        index: (prev.index + 1) % HERO_ROLES.length,
        prevIndex: prev.index,
      }));
    }, 2600);

    return () => clearInterval(timerId);
  }, []);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const expertiseNodes = expertiseRef.current
        ? expertiseRef.current.querySelectorAll('.hero__expertise-item')
        : [];

      // Master cinematic entrance timeline (exact timings per spec)
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 0.0 - 0.6s: Background and oversized faded typography appear
      tl.fromTo(
        bgWordRef.current,
        { opacity: 0, y: 18, scale: 1.015 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power2.out' },
        0
      )
        .fromTo(
          [streaksRef.current, halftoneRef.current],
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power2.out' },
          0
        )
        // 0.3 - 1.3s: Portrait reveals through a smooth gradient mask
        .fromTo(
          portraitWrapRef.current,
          {
            opacity: 0,
            y: 22,
            clipPath: 'inset(14% 0% 0% 0%)',
          },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: 'power3.out',
          },
          0.3
        )
        // 0.5 - 1.2s: Main GEETHIKA heading reveals from bottom to top
        .fromTo(
          headingRef.current,
          {
            yPercent: 105,
            opacity: 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
          },
          0.5
        )
        // 0.9 - 1.5s: Description fades upward
        .fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.9
        )
        // 1.2 - 1.8s: CTA buttons appear
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          1.2
        )
        // 1.3 - 2.0s: Right-side expertise text reveals with staggered animation
        .fromTo(
          expertiseNodes,
          { opacity: 0, x: 18 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
          },
          1.3
        );

      // Continuous subtle breathing + gentle 3px floating on the portrait
      gsap.to(portraitFloatRef.current, {
        y: -3,
        scale: 1.007,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.3,
      });

      // Continuous slow drift of diagonal background light streaks
      gsap.to(streaksRef.current, {
        x: 16,
        y: -10,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Subtle scroll depth on desktop
      ScrollTrigger.matchMedia({
        '(min-width: 961px)': () => {
          gsap.to(bgWordRef.current, {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        },
      });
    }, heroRef);

    // Subtle mouse-following parallax (desktop pointer devices only)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    let handlePointerMove = null;
    let handlePointerLeave = null;

    if (isFinePointer) {
      const pxPortrait = gsap.quickTo(portraitWrapRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
      const pyPortrait = gsap.quickTo(portraitWrapRef.current, 'y', { duration: 0.9, ease: 'power3.out' });
      const pxBgWord = gsap.quickTo(bgWordRef.current, 'x', { duration: 1.1, ease: 'power3.out' });
      const pxHalftone = gsap.quickTo(halftoneRef.current, 'x', { duration: 1.0, ease: 'power3.out' });
      const pyHalftone = gsap.quickTo(halftoneRef.current, 'y', { duration: 1.0, ease: 'power3.out' });

      handlePointerMove = (e) => {
        const rect = heroEl.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        pxPortrait(nx * 10);
        pyPortrait(ny * 6);
        pxBgWord(nx * -8);
        pxHalftone(nx * -6);
        pyHalftone(ny * -4);
      };

      handlePointerLeave = () => {
        pxPortrait(0);
        pyPortrait(0);
        pxBgWord(0);
        pxHalftone(0);
        pyHalftone(0);
      };

      heroEl.addEventListener('pointermove', handlePointerMove);
      heroEl.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      ctx.revert();
      if (handlePointerMove) {
        heroEl.removeEventListener('pointermove', handlePointerMove);
        heroEl.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, []);

  const scrollToTarget = (selector) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero" ref={heroRef} aria-label="Geethika Challa Hero">
      {/* Layer 1: Soft blush-pink base & ambient radial lighting */}
      <div className="hero__bg-base" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      {/* Layer 2: Oversized faded GEETHIKA background typography */}
      <div className="hero__bg-word-wrap" aria-hidden="true">
        <span className="hero__bg-word" ref={bgWordRef}>
          GEETHIKA
        </span>
      </div>

      {/* Layer 3: Subtle diagonal pink motion streaks (bottom-left to upper-right) */}
      <div className="hero__streaks" ref={streaksRef} aria-hidden="true">
        <span className="hero__streak hero__streak--1" />
        <span className="hero__streak hero__streak--2" />
        <span className="hero__streak hero__streak--3" />
        <span className="hero__streak hero__streak--4" />
      </div>

      {/* Layer 4: Fine burgundy and pink halftone dots behind the portrait */}
      <div className="hero__halftone" ref={halftoneRef} aria-hidden="true" />

      {/* Navbar */}
      <Navbar onNavigate={scrollToTarget} />

      {/* Layer 5: Cinematic female portrait */}
      <div className="hero__portrait-stage" ref={portraitWrapRef}>
        <div className="hero__portrait-float" ref={portraitFloatRef}>
          <img
            src="/images/geethika-hero.webp"
            alt="Geethika Challa looking upward in a deep burgundy floral traditional outfit"
            className="hero__portrait-img"
            width="789"
            height="961"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>

      {/* Layer 6: Foreground heading, description, buttons and expertise text */}
      <div className="hero__content">
        <div className="hero__heading-clip">
          <h1 className="hero__heading" ref={headingRef}>
            GEETHIKA
          </h1>
        </div>

        <div className="hero__description-group" ref={descRef}>
          <div className="hero__roles" aria-live="polite" aria-label="Roles">
            {HERO_ROLES.map((role, idx) => {
              const stateClass =
                idx === roleIndex
                  ? ' is-active'
                  : idx === prevRoleIndex
                    ? ' is-exiting'
                    : ' is-waiting';
              return (
                <span key={role} className={`hero__role-text${stateClass}`}>
                  {role}
                </span>
              );
            })}
          </div>
          <span className="hero__desc-divider" aria-hidden="true" />
          <p className="hero__mission">
            Empowering individuals and communities through cybersecurity education, digital safety and awareness.
          </p>
        </div>

        <div className="hero__cta-group" ref={ctaRef}>
          <a
            href="/Geethika_Challa_Resume.pdf"
            download="Geethika_Challa_Resume.pdf"
            className="hero__btn-primary"
          >
            <span className="hero__btn-primary-label">// DOWNLOAD RESUME</span>
            <span className="hero__btn-primary-arrow" aria-hidden="true">
              →
            </span>
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=geethikanageswar@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__btn-secondary"
            aria-label="Let's Connect via Gmail"
          >
            <span className="hero__play-circle" aria-hidden="true">
              <Mail size={17} color="#FFFFFF" strokeWidth={2} />
            </span>
            <span className="hero__play-text">LET&apos;S CONNECT</span>
          </a>
        </div>
      </div>

      {/* Right-side expertise list */}
      <aside className="hero__expertise" ref={expertiseRef} aria-label="Areas of expertise">
        {EXPERTISE_ITEMS.map((item) => (
          <p
            key={item.label}
            className={`hero__expertise-item ${item.active ? 'is-active' : ''}`}
          >
            {item.label}
          </p>
        ))}
      </aside>

      {/* Layer 7: Soft gradient at the bottom to blend naturally into the next section */}
      <div className="hero__bottom-blend" aria-hidden="true" />
    </section>
  );
}
