import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, GraduationCap, Target, ChevronDown } from 'lucide-react';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const INTEREST_TAGS = [
  'Cybersecurity',
  'GRC',
  'Digital Safety',
  'Risk Management',
  'Security Awareness',
];

export default function About() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const mediaRef = useRef(null);
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [openAccId, setOpenAccId] = useState(null);

  const toggleAcc = (id) => {
    setOpenAccId((prev) => (prev === id ? null : id));
  };

  // Subtle ambient drifting dust motes on canvas (disabled for reduced motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animId = null;

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.00028,
      vy: -0.00016 - Math.random() * 0.00024,
      alpha: 0.14 + Math.random() * 0.24,
    }));

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;

        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(114, 221, 168, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  // GSAP ScrollTrigger entrance reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          panelRef.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.14
        )
        .fromTo(
          mediaRef.current,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.75 },
          0.24
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about" ref={sectionRef} aria-labelledby="about-heading">
      <div className="about__top-blend" aria-hidden="true" />
      <canvas ref={canvasRef} className="about__canvas" aria-hidden="true" />

      <div className="about__container">
        <header className="about__header" ref={headerRef}>
          <small className="about__eyebrow">
            <svg
              className="about__star"
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 2.5V21.5M2.5 12H21.5M5.28 5.28L18.72 18.72M18.72 5.28L5.28 18.72"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
            <span>GET TO KNOW ME</span>
          </small>
          <h1 id="about-heading" className="about__title">
            About <span className="about__title-italic">Me.</span>
          </h1>
        </header>

        <article className="about__panel" ref={panelRef}>
          <div className="about__info">
            <h2 className="about__panel-heading">Hi, I&apos;m Geethika Challa.</h2>

            <p className="about__text">
              A cybersecurity student and community educator passionate about information security,
              digital safety and Governance, Risk &amp; Compliance (GRC).
            </p>

            <div
              id="about-bio-more"
              className={`about__bio-more${isBioExpanded ? ' is-open' : ''}`}
            >
              <div className="about__bio-more-inner">
                <p className="about__text about__text--more">
                  Through my internship with the Women Safety Wing, Telangana Police, and S-Tree
                  Cyber Vikas, I contributed to cybersecurity awareness and community education.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="about__read-more-btn"
              aria-expanded={isBioExpanded}
              aria-controls="about-bio-more"
              onClick={() => setIsBioExpanded((prev) => !prev)}
            >
              {isBioExpanded ? 'Show less' : 'Read more'}
            </button>

            <div className="about__accordion">
              <div className={`about__acc-item${openAccId === 'interests' ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="about__acc-trigger"
                  aria-expanded={openAccId === 'interests'}
                  aria-controls="about-acc-interests"
                  onClick={() => toggleAcc('interests')}
                >
                  <span className="about__acc-icon" aria-hidden="true">
                    <Compass size={18} strokeWidth={1.7} />
                  </span>
                  <span className="about__subhead">Areas of Interest</span>
                  <span className="about__acc-toggle" aria-hidden="true">
                    <ChevronDown size={14} strokeWidth={2} />
                  </span>
                </button>
                <div
                  id="about-acc-interests"
                  className={`about__acc-body${openAccId === 'interests' ? ' is-open' : ''}`}
                >
                  <div className="about__acc-body-inner">
                    <div className="about__tags">
                      {INTEREST_TAGS.map((tag) => (
                        <span key={tag} className="about__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <hr className="about__divider" />

              <div className={`about__acc-item${openAccId === 'education' ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="about__acc-trigger"
                  aria-expanded={openAccId === 'education'}
                  aria-controls="about-acc-education"
                  onClick={() => toggleAcc('education')}
                >
                  <span className="about__acc-icon" aria-hidden="true">
                    <GraduationCap size={18} strokeWidth={1.7} />
                  </span>
                  <span className="about__subhead">Education</span>
                  <span className="about__acc-toggle" aria-hidden="true">
                    <ChevronDown size={14} strokeWidth={2} />
                  </span>
                </button>
                <div
                  id="about-acc-education"
                  className={`about__acc-body${openAccId === 'education' ? ' is-open' : ''}`}
                >
                  <div className="about__acc-body-inner">
                    <p className="about__meta">
                      B.Tech Cybersecurity · Narsimha Reddy Engineering College, Hyderabad
                    </p>
                  </div>
                </div>
              </div>

              <div className={`about__acc-item${openAccId === 'goal' ? ' is-open' : ''}`}>
                <button
                  type="button"
                  className="about__acc-trigger"
                  aria-expanded={openAccId === 'goal'}
                  aria-controls="about-acc-goal"
                  onClick={() => toggleAcc('goal')}
                >
                  <span className="about__acc-icon" aria-hidden="true">
                    <Target size={18} strokeWidth={1.7} />
                  </span>
                  <span className="about__subhead">Career Goal</span>
                  <span className="about__acc-toggle" aria-hidden="true">
                    <ChevronDown size={14} strokeWidth={2} />
                  </span>
                </button>
                <div
                  id="about-acc-goal"
                  className={`about__acc-body${openAccId === 'goal' ? ' is-open' : ''}`}
                >
                  <div className="about__acc-body-inner">
                    <p className="about__meta">
                      GRC Specialization and community cybersecurity awareness.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="about__media" ref={mediaRef}>
            <div className="about__media-frame">
              <img
                src="/images/geethika-about.webp"
                alt="Geethika Challa cybersecurity portrait"
                className="about__portrait"
                width="1024"
                height="1024"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
