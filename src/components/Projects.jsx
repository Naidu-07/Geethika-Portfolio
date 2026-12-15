import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projectsData';
import { useMobileCardSwipe } from '../hooks/useMobileCardSwipe';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRef = useRef(null);
  const slideContentRef = useRef(null);
  const videoRef = useRef(null);
  const lastPointerTypeRef = useRef('mouse');

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 960px)').matches : false
  );
  const [isVideoPausedOverlay, setIsVideoPausedOverlay] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const isFirstRender = useRef(true);

  const total = PROJECTS_DATA.length;
  const project = PROJECTS_DATA[activeIndex];

  const goPrev = () => {
    setSlideDir(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setSlideDir(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const { dragX, isSwiping, slideDir, setSlideDir, swipeHandlers } = useMobileCardSwipe({
    onPrev: () => setActiveIndex((prev) => (prev - 1 + total) % total),
    onNext: () => setActiveIndex((prev) => (prev + 1) % total),
  });

  const pauseMobileVideo = () => {
    setIsVideoPausedOverlay(true);
    videoRef.current?.pause();
  };

  const resumeMobileVideo = () => {
    setIsVideoPausedOverlay(false);
    const playPromise = videoRef.current?.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  };

  // Track mobile breakpoint (<= 960px) and reset flip state when switching to desktop
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)');
    const onChange = (e) => {
      setIsMobile(e.matches);
      if (!e.matches) {
        setIsFlipped(false);
        resumeMobileVideo();
      }
    };
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Reset mobile flip & overlay when changing project slides
  useEffect(() => {
    setIsFlipped(false);
    setIsVideoPausedOverlay(false);
  }, [activeIndex]);

  // Scroll entrance animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65 }
      ).fromTo(
        cardRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.15
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle slide transition animation on slide change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const el = slideContentRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, x: slideDir * 36 },
      { opacity: 1, x: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity' }
    );

    return () => tween.kill();
  }, [activeIndex]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <section
      id="projects"
      className="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      onKeyDown={handleKeyDown}
    >
      <div className="projects__container">
        {/* Top Editorial Header Row */}
        <header className="projects__header" ref={headerRef}>
          <div>
            <p className="projects__eyebrow">SELECTED ENGINEERING</p>
            <h2 id="projects-heading" className="projects__heading">
              Projects<span className="projects__heading-dot">.</span>
            </h2>
          </div>
          <p className="projects__domains">AI · SECURITY · FINTECH</p>
        </header>

        {/* Main Frosted Glassmorphism Project Slider Card */}
        <article
          className={`proj-slider-card${isSwiping ? ' is-swiping' : ''}`}
          ref={cardRef}
          aria-live="polite"
          aria-label={`Project ${project.indexLabel} of 0${total}: ${project.title}`}
          style={dragX ? { '--mobile-drag-x': `${dragX}px` } : undefined}
          {...swipeHandlers}
        >
          <div className="proj-slider-card__stage" ref={slideContentRef}>
            <div
              className={`proj-slider-card__grid${project.mockup.video ? ' proj-slider-card__grid--video' : ''}${isMobile && isFlipped ? ' is-flipped' : ''}`}
            >
              {/* Left Column on desktop / Back Face on mobile: Editorial Details */}
              <div className="proj-slider-card__info">
                <div className="proj-slider-card__top-row">
                  <p className="proj-slider-card__eyebrow">{project.eyebrow}</p>
                  <button
                    type="button"
                    className="proj-mobile-flip-back"
                    onClick={() => {
                      setIsFlipped(false);
                      resumeMobileVideo();
                    }}
                    aria-label="Back to project video"
                  >
                    <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
                    <span>Video</span>
                  </button>
                </div>
                <h3 className="proj-slider-card__title">{project.title}</h3>
              <p className="proj-slider-card__desc">{project.description}</p>

              <div className="proj-slider-card__block">
                <h4 className="proj-slider-card__label">KEY FEATURES</h4>
                <ul className="proj-slider-card__features">
                  {project.features.map((feat) => (
                    <li key={feat} className="proj-slider-card__feature-item">
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="proj-slider-card__block">
                <h4 className="proj-slider-card__label">TECHNICAL SKILLS</h4>
                <div className="proj-slider-card__skills">
                  {project.skills.map((skill) => (
                    <span key={skill} className="proj-slider-card__skill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="proj-slider-card__cta-wrap">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-slider-card__cta"
                >
                  <span>View GitHub repository</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Conceptual Workspace UI Panel */}
            <div className="proj-slider-card__visual">
              <div className="proj-mockup">
                <div className="proj-mockup__bar">
                  <div className="proj-mockup__dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="proj-mockup__bar-title">{project.mockup.windowTitle}</span>
                </div>

                {project.mockup.video ? (
                  <div
                    className="proj-mockup__video-wrap"
                    onPointerDown={(e) => {
                      lastPointerTypeRef.current = e.pointerType || 'touch';
                      if (!isMobile) e.stopPropagation();
                    }}
                    onPointerEnter={(e) => {
                      if (isMobile && !isFlipped && e.pointerType === 'mouse') {
                        pauseMobileVideo();
                      }
                    }}
                    onPointerLeave={(e) => {
                      if (isMobile && !isFlipped && e.pointerType === 'mouse') {
                        resumeMobileVideo();
                      }
                    }}
                    onClick={() => {
                      if (!isMobile || isFlipped || isSwiping) return;
                      if (isVideoPausedOverlay) {
                        resumeMobileVideo();
                      } else {
                        pauseMobileVideo();
                      }
                    }}
                  >
                    <video
                      ref={videoRef}
                      key={project.mockup.video.src}
                      className="proj-mockup__video"
                      src={project.mockup.video.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls={!isMobile}
                      preload="metadata"
                      aria-label={project.mockup.video.ariaLabel}
                    />
                    <div
                      className={`proj-video-overlay${isMobile && isVideoPausedOverlay && !isFlipped ? ' is-visible' : ''}`}
                    >
                      <button
                        type="button"
                        className="proj-video-overlay__btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          pauseMobileVideo();
                          setIsFlipped(true);
                        }}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="proj-mockup__body">
                    <p className="proj-mockup__heading">{project.mockup.heading}</p>

                    <div className="proj-mockup__metrics">
                      {project.mockup.cards.map((m) => (
                        <div key={m.title} className="proj-mockup__metric">
                          <span className="proj-mockup__metric-title">{m.title}</span>
                          <span className="proj-mockup__metric-status">{m.status}</span>
                        </div>
                      ))}
                    </div>

                    <div className="proj-mockup__chart-box">
                      <span className="proj-mockup__chart-label">{project.mockup.chartLabel}</span>
                      <svg
                        className="proj-mockup__svg"
                        viewBox="0 0 510 88"
                        fill="none"
                        aria-hidden="true"
                      >
                        <line x1="0" y1="24" x2="510" y2="24" stroke="rgba(255,255,255,0.06)" />
                        <line x1="0" y1="52" x2="510" y2="52" stroke="rgba(255,255,255,0.06)" />
                        <line x1="0" y1="80" x2="510" y2="80" stroke="rgba(255,255,255,0.06)" />
                        <polyline
                          points={project.mockup.chartPoints}
                          stroke="#72DDA8"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <div className="proj-mockup__rows">
                      {project.mockup.rows.map((rowLabel) => (
                        <div key={rowLabel} className="proj-mockup__row">
                          <span>{rowLabel}</span>
                          <ArrowUpRight size={13} strokeWidth={1.7} aria-hidden="true" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <p className="proj-mockup__footnote">{project.mockup.footnote}</p>
            </div>
            </div>
          </div>
        </article>

        {/* Bottom Slider Counter & Arrow Controls */}
        <footer className="projects__footer">
          <p className="projects__counter">
            {project.indexLabel} / 0{total} — PROJECTS
          </p>

          <div className="projects__dots" role="tablist" aria-label="Select project slide">
            {PROJECTS_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Show ${item.title}`}
                className={`projects__dot${idx === activeIndex ? ' is-active' : ''}`}
                onClick={() => {
                  setSlideDir(idx >= activeIndex ? 1 : -1);
                  setActiveIndex(idx);
                }}
              />
            ))}
          </div>

          <div className="projects__nav" role="group" aria-label="Project slides">
            <button
              type="button"
              className="projects__nav-btn"
              onClick={goPrev}
              aria-label="Previous project"
            >
              <ArrowLeft size={16} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="projects__nav-btn"
              onClick={goNext}
              aria-label="Next project"
            >
              <ArrowRight size={16} strokeWidth={1.8} />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
