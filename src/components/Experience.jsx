import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
} from 'lucide-react';
import { EXPERIENCE_CARDS } from '../data/experienceData';
import { useMobileCardSwipe } from '../hooks/useMobileCardSwipe';
import ExperienceCard from './ExperienceCard';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const deckRef = useRef(null);

  const slotRefs = useRef([]);
  const scaleARefs = useRef([]);
  const scaleBRefs = useRef([]);

  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const [expandedMobileCard, setExpandedMobileCard] = useState(null);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [modalCollageIndex, setModalCollageIndex] = useState(0);
  const [isCoverflowInView, setIsCoverflowInView] = useState(false);

  const coverflowRef = useRef(null);
  const cfSwipeRef = useRef(false);
  const cfPointerStartRef = useRef(null);
  const cfHoverTimerRef = useRef(null);
  const cfHoverLockUntilRef = useRef(0);
  const modalCloseTimerRef = useRef(null);

  const total = EXPERIENCE_CARDS.length;
  const maxIndex = total - 1;

  const goPrevMobile = () => {
    setSlideDir(-1);
    setActiveMobileIndex((prev) => (prev - 1 + total) % total);
  };

  const goNextMobile = () => {
    setSlideDir(1);
    setActiveMobileIndex((prev) => (prev + 1) % total);
  };

  const openMobileModal = (card) => {
    window.clearTimeout(modalCloseTimerRef.current);
    setIsModalClosing(false);
    setModalCollageIndex(0);
    setExpandedMobileCard(card);
  };

  const closeMobileModal = () => {
    if (!expandedMobileCard || isModalClosing) return;
    setIsModalClosing(true);
    modalCloseTimerRef.current = window.setTimeout(() => {
      setExpandedMobileCard(null);
      setIsModalClosing(false);
    }, 320);
  };

  const cancelCoverflowHover = () => {
    window.clearTimeout(cfHoverTimerRef.current);
    cfHoverTimerRef.current = null;
  };

  const handleCoverflowHover = (e, index) => {
    if (e.pointerType !== 'mouse' || index === activeMobileIndex) return;
    if (cfHoverTimerRef.current || Date.now() < cfHoverLockUntilRef.current) return;

    cfHoverTimerRef.current = window.setTimeout(() => {
      cfHoverTimerRef.current = null;
      cfHoverLockUntilRef.current = Date.now() + 800;
      setSlideDir(index >= activeMobileIndex ? 1 : -1);
      setActiveMobileIndex(index);
    }, 120);
  };

  const handleCoverflowPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    cfPointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleCoverflowPointerUp = (e) => {
    const start = cfPointerStartRef.current;
    cfPointerStartRef.current = null;
    if (!start) return;
    const dx = start.x - e.clientX;
    const dy = start.y - e.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      cfSwipeRef.current = true;
      window.setTimeout(() => {
        cfSwipeRef.current = false;
      }, 350);
      if (dx > 0) {
        goNextMobile();
      } else {
        goPrevMobile();
      }
    }
  };

  useEffect(() => {
    return () => {
      cancelCoverflowHover();
      window.clearTimeout(modalCloseTimerRef.current);
    };
  }, []);

  // Observe coverflow entrance on mobile
  useEffect(() => {
    const el = coverflowRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsCoverflowInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsCoverflowInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Close mobile modal on Escape key or when switching to desktop breakpoint
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMobileModal();
    };
    const mq = window.matchMedia('(min-width: 961px)');
    const handleBreakpoint = (e) => {
      if (e.matches) {
        window.clearTimeout(modalCloseTimerRef.current);
        setExpandedMobileCard(null);
        setIsModalClosing(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    mq.addEventListener('change', handleBreakpoint);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', handleBreakpoint);
    };
  }, [expandedMobileCard, isModalClosing]);

  // Lock background page scroll while mobile modal is open
  useEffect(() => {
    if (!expandedMobileCard) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [expandedMobileCard]);

  const { dragX, isSwiping, slideDir, setSlideDir, swipeHandlers } = useMobileCardSwipe({
    onPrev: () => setActiveMobileIndex((prev) => (prev - 1 + total) % total),
    onNext: () => setActiveMobileIndex((prev) => (prev + 1) % total),
  });

  useEffect(() => {
    const section = sectionRef.current;
    const deck = deckRef.current;
    if (!section || !deck) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Word-by-word heading + label + subtitle reveal
      const words = headerRef.current.querySelectorAll('.exp-word');
      const headerSub = headerRef.current.querySelectorAll('.exp-header-fade');

      const headerTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      headerTl
        .fromTo(
          headerSub[0],
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 }
        )
        .fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.08 },
          0.1
        )
        .fromTo(
          headerSub[1],
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.32
        );

      const mm = gsap.matchMedia();

      // 2. Desktop per-card micro-animations (kept off mobile slider so hidden slides stay full opacity)
      mm.add('(min-width: 961px)', () => {
        slotRefs.current.forEach((slotEl, idx) => {
          if (!slotEl) return;

          const cardEl = slotEl.querySelector('.exp-card');
          const chapterEl = slotEl.querySelector('.exp-card__chapter');
          const animItems = slotEl.querySelectorAll('.exp-anim-item');
          const skillTags = slotEl.querySelectorAll('.exp-card__skill-tag');
          const mediaMasks = slotEl.querySelectorAll('.exp-media-mask');
          const statNodes = slotEl.querySelectorAll('.exp-stat__value');

          // Smooth card entrance from below
          gsap.fromTo(
            cardEl,
            { opacity: 0, y: 44 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: slotEl,
                start: idx === 0 ? 'top 86%' : 'top 88%',
                once: true,
              },
            }
          );

          // Chapter number reveal
          if (chapterEl) {
            gsap.fromTo(
              chapterEl,
              { opacity: 0, y: -18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: slotEl,
                  start: 'top 84%',
                  once: true,
                },
              }
            );
          }

          // Staggered text block entrance
          if (animItems.length) {
            gsap.fromTo(
              animItems,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.58,
                stagger: 0.07,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: slotEl,
                  start: 'top 82%',
                  once: true,
                },
              }
            );
          }

          // Skill tags entrance
          if (skillTags.length) {
            gsap.fromTo(
              skillTags,
              { opacity: 0, y: 12 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.05,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: slotEl,
                  start: 'top 76%',
                  once: true,
                },
              }
            );
          }

          // Smooth image mask reveal
          if (mediaMasks.length) {
            gsap.fromTo(
              mediaMasks,
              { clipPath: 'inset(10% 0% 0% 0% round 14px)', opacity: 0 },
              {
                clipPath: 'inset(0% 0% 0% 0% round 14px)',
                opacity: 1,
                duration: 0.95,
                stagger: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: slotEl,
                  start: 'top 80%',
                  once: true,
                },
              }
            );
          }

          // Count-up animation for Card 03 statistics
          if (statNodes.length) {
            statNodes.forEach((node) => {
              const target = Number(node.dataset.target || 0);
              const suffix = node.dataset.suffix || '';
              const padZero = node.dataset.pad === 'true';
              const counter = { val: 0 };

              gsap.to(counter, {
                val: target,
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: slotEl,
                  start: 'top 78%',
                  once: true,
                },
                onUpdate: () => {
                  const num = Math.round(counter.val);
                  const formatted = padZero && num < 10 ? `0${num}` : `${num}`;
                  node.textContent = `${formatted}${suffix}`;
                },
              });
            });
          }
        });
      });

      // 3. Desktop sticky card-deck stacking animation (scales 1 -> 0.95 -> 0.90)
      mm.add('(min-width: 961px) and (min-height: 700px)', () => {
        const slot2 = slotRefs.current[1];
        const slot3 = slotRefs.current[2];
        const card1ScaleA = scaleARefs.current[0];
        const card1ScaleB = scaleBRefs.current[0];
        const card2ScaleA = scaleARefs.current[1];
        const card1El = slotRefs.current[0]?.querySelector('.exp-card');
        const card2El = slot2?.querySelector('.exp-card');

        if (slot2 && card1ScaleA && card1El) {
          gsap.fromTo(
            card1ScaleA,
            { scale: 1 },
            {
              scale: 0.95,
              ease: 'none',
              scrollTrigger: {
                trigger: slot2,
                start: 'top 88%',
                end: 'top 74px',
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            card1El,
            { filter: 'brightness(1)' },
            {
              filter: 'brightness(0.96)',
              ease: 'none',
              scrollTrigger: {
                trigger: slot2,
                start: 'top 88%',
                end: 'top 74px',
                scrub: true,
              },
            }
          );
        }

        if (slot3 && card1ScaleB && card2ScaleA && card2El) {
          gsap.fromTo(
            card1ScaleB,
            { scale: 1 },
            {
              scale: 0.947368,
              ease: 'none',
              scrollTrigger: {
                trigger: slot3,
                start: 'top 88%',
                end: 'top 92px',
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            card2ScaleA,
            { scale: 1 },
            {
              scale: 0.95,
              ease: 'none',
              scrollTrigger: {
                trigger: slot3,
                start: 'top 88%',
                end: 'top 92px',
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            card2El,
            { filter: 'brightness(1)' },
            {
              filter: 'brightness(0.93)',
              ease: 'none',
              scrollTrigger: {
                trigger: slot3,
                start: 'top 88%',
                end: 'top 92px',
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
    >
      <div className="experience__top-blend" aria-hidden="true" />

      <div className="experience__container">
        <header className="experience__header" ref={headerRef}>
          <p className="experience__eyebrow exp-header-fade">EXPERIENCE</p>

          <h2 id="experience-heading" className="experience__heading">
            <span className="exp-line">
              <span className="exp-word">Experience</span>{' '}
              <span className="exp-word">&amp;</span>
            </span>
            <span className="exp-line">
              <span className="exp-word exp-word--italic">Leadership.</span>
            </span>
          </h2>

          <p className="experience__subtitle exp-header-fade">
            Building safer digital communities through education, leadership and action.
          </p>
        </header>

        <div
          className={`experience__deck${isSwiping ? ' is-swiping' : ''} ${
            slideDir >= 0 ? 'slide-dir-next' : 'slide-dir-prev'
          }`}
          ref={deckRef}
          style={dragX ? { '--mobile-drag-x': `${dragX}px` } : undefined}
          {...swipeHandlers}
        >
          {EXPERIENCE_CARDS.map((card, idx) => (
            <ExperienceCard
              key={card.id}
              card={card}
              index={idx}
              isActiveMobile={idx === activeMobileIndex}
              slotRef={(el) => {
                slotRefs.current[idx] = el;
              }}
              scaleARef={(el) => {
                scaleARefs.current[idx] = el;
              }}
              scaleBRef={(el) => {
                scaleBRefs.current[idx] = el;
              }}
            />
          ))}
        </div>

        {/* Mobile Coverflow Carousel (shown <= 960px; desktop deck stays untouched) */}
        <div className="exp-mobile-coverflow" ref={coverflowRef}>
          <div
            className="exp-cf-viewport"
            onPointerDown={handleCoverflowPointerDown}
            onPointerUp={handleCoverflowPointerUp}
            onPointerCancel={() => {
              cfPointerStartRef.current = null;
            }}
          >
            <div
              className="exp-cf-track"
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  if (e.key === 'ArrowLeft') goPrevMobile();
                  else goNextMobile();
                }
              }}
            >
              {EXPERIENCE_CARDS.map((card, index) => {
                let offset = index - activeMobileIndex;
                if (offset > maxIndex / 2) offset -= total;
                if (offset < -maxIndex / 2) offset += total;
                const isActive = offset === 0;
                const distance = Math.abs(offset);

                const bgSrc =
                  card.mediaType === 'collage' ? card.collage?.[0]?.src : card.image?.src;
                const isLogo = Boolean(card.image?.isLogo);
                const badgeText =
                  card.metaBadge ||
                  (card.stats?.[0]
                    ? `${card.stats[0].target}${card.stats[0].suffix} ${card.stats[0].label}`
                    : card.categoryLabel);

                return (
                  <div
                    key={card.id}
                    className={`exp-cf-card ${isActive ? 'card--active' : ''} ${
                      isCoverflowInView ? 'card--in-view' : 'card--pre-view'
                    }`}
                    style={{
                      '--offset': offset,
                      '--distance': distance,
                      '--scale': 1 - distance * 0.16,
                      '--depth': `${-distance * 240}px`,
                      '--turn': `${-offset * 12}deg`,
                      '--lean': `${offset * 8}deg`,
                      '--stagger-delay': `${distance * 0.12}s`,
                    }}
                    role="button"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`${card.organization} — ${card.categoryLabel}`}
                    onPointerMove={(e) => handleCoverflowHover(e, index)}
                    onPointerLeave={cancelCoverflowHover}
                    onClick={() => {
                      if (cfSwipeRef.current) return;
                      if (isActive) {
                        openMobileModal(card);
                      } else {
                        setSlideDir(index >= activeMobileIndex ? 1 : -1);
                        setActiveMobileIndex(index);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (isActive) {
                          openMobileModal(card);
                        } else {
                          setSlideDir(index >= activeMobileIndex ? 1 : -1);
                          setActiveMobileIndex(index);
                        }
                      }
                    }}
                  >
                    <div className="exp-cf-spotlight" />
                    <div className="exp-cf-shine" />

                    <div
                      className={`exp-cf-card-bg${isLogo ? ' exp-cf-card-bg--logo' : ''}`}
                      style={bgSrc ? { backgroundImage: `url('${bgSrc}')` } : undefined}
                    />
                    <div className="exp-cf-card-gradient" />

                    <div className="exp-cf-top-row">
                      <span className="exp-cf-index-pill">
                        {card.chapter} / 0{total}
                      </span>
                      <span className="exp-cf-expand-btn" aria-hidden="true">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>

                    <div className="exp-cf-bottom-content">
                      <span className="exp-cf-kicker">{card.categoryLabel}</span>
                      <h3 className="exp-cf-title">{card.organization}</h3>
                      <div className="exp-cf-badge-row">
                        <span className="exp-cf-stat-badge">{badgeText}</span>
                        <span className="exp-cf-click-hint">Click to inspect →</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="exp-cf-dots" aria-label="Select experience card">
            {EXPERIENCE_CARDS.map((card, index) => (
              <button
                key={card.id}
                type="button"
                aria-label={`Show ${card.organization}`}
                aria-pressed={index === activeMobileIndex}
                onClick={() => {
                  setSlideDir(index >= activeMobileIndex ? 1 : -1);
                  setActiveMobileIndex(index);
                }}
              />
            ))}
          </div>
        </div>

        {/* Mobile Compact Slider Controls (hidden on desktop) */}
        <div className="exp-mobile-nav" aria-label="Experience card slider controls">
          <span className="exp-mobile-nav__counter">
            0{activeMobileIndex + 1} / 0{total} — EXPERIENCE
          </span>

          <div className="exp-mobile-nav__dots" role="tablist" aria-label="Select experience card">
            {EXPERIENCE_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={idx === activeMobileIndex}
                aria-label={`Show ${card.organization}`}
                className={`exp-mobile-nav__dot${idx === activeMobileIndex ? ' is-active' : ''}`}
                onClick={() => {
                  setSlideDir(idx >= activeMobileIndex ? 1 : -1);
                  setActiveMobileIndex(idx);
                }}
              />
            ))}
          </div>

          <div className="exp-mobile-nav__arrows">
            <button
              type="button"
              className="exp-mobile-nav__btn"
              onClick={goPrevMobile}
              aria-label="Previous experience card"
            >
              <ArrowLeft size={16} strokeWidth={1.7} />
            </button>
            <button
              type="button"
              className="exp-mobile-nav__btn"
              onClick={goNextMobile}
              aria-label="Next experience card"
            >
              <ArrowRight size={16} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>

      {expandedMobileCard &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`exp-split-modal-overlay${isModalClosing ? ' is-closing' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`exp-modal-title-${expandedMobileCard.id}`}
          >
            <div className="exp-split-modal-backdrop" onClick={closeMobileModal} />

            <div className="exp-split-modal-container">
              {(() => {
                const isCollage =
                  expandedMobileCard.mediaType === 'collage' &&
                  expandedMobileCard.collage?.length > 0;
                const activeImageSrc = isCollage
                  ? expandedMobileCard.collage[modalCollageIndex]?.src
                  : expandedMobileCard.image?.src;
                const isLogo = Boolean(expandedMobileCard.image?.isLogo);
                const badgeText =
                  expandedMobileCard.metaBadge ||
                  (expandedMobileCard.stats?.[0]
                    ? `${expandedMobileCard.stats[0].target}${expandedMobileCard.stats[0].suffix} ${expandedMobileCard.stats[0].label}`
                    : expandedMobileCard.categoryLabel);

                return (
                  <>
                    <div
                      className={`exp-split-modal-image-col${isLogo ? ' exp-split-modal-image-col--logo' : ''}`}
                      style={
                        activeImageSrc
                          ? { backgroundImage: `url('${activeImageSrc}')` }
                          : undefined
                      }
                    >
                      <div className="exp-modal-image-gradient" />
                      <div className="exp-modal-image-tag-badge">
                        <span>{badgeText}</span>
                      </div>

                      {isCollage && expandedMobileCard.collage.length > 1 && (
                        <div className="exp-modal-collage-controls">
                          <button
                            type="button"
                            className="exp-modal-collage-btn"
                            aria-label="Previous session photo"
                            onClick={() =>
                              setModalCollageIndex(
                                (prev) =>
                                  (prev - 1 + expandedMobileCard.collage.length) %
                                  expandedMobileCard.collage.length
                              )
                            }
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <div className="exp-modal-collage-dots">
                            {expandedMobileCard.collage.map((photo, pIdx) => (
                              <button
                                key={photo.src}
                                type="button"
                                aria-label={`Show session photo ${pIdx + 1}`}
                                aria-pressed={pIdx === modalCollageIndex}
                                className={pIdx === modalCollageIndex ? 'is-active' : ''}
                                onClick={() => setModalCollageIndex(pIdx)}
                              />
                            ))}
                          </div>
                          <button
                            type="button"
                            className="exp-modal-collage-btn"
                            aria-label="Next session photo"
                            onClick={() =>
                              setModalCollageIndex(
                                (prev) => (prev + 1) % expandedMobileCard.collage.length
                              )
                            }
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="exp-split-modal-content-col">
                      <button
                        type="button"
                        className="exp-modal-close-button"
                        onClick={closeMobileModal}
                        aria-label="Close modal"
                      >
                        <X size={20} />
                      </button>

                      <div className="exp-modal-content-scroll">
                        <span className="exp-modal-kicker">
                          {expandedMobileCard.chapter} · {expandedMobileCard.categoryLabel}
                        </span>

                        <h2
                          id={`exp-modal-title-${expandedMobileCard.id}`}
                          className="exp-modal-title"
                        >
                          {expandedMobileCard.organization}
                        </h2>

                        {(expandedMobileCard.subOrganization || expandedMobileCard.role) && (
                          <p className="exp-modal-tagline">
                            {expandedMobileCard.subOrganization || expandedMobileCard.role}
                          </p>
                        )}

                        <div className="exp-modal-spec-row">
                          <span className="exp-modal-spec-badge">
                            <Sparkles size={13} className="exp-modal-spec-icon" />
                            {badgeText}
                          </span>
                          {expandedMobileCard.role && expandedMobileCard.subOrganization && (
                            <span className="exp-modal-spec-audit">
                              {expandedMobileCard.role}
                            </span>
                          )}
                        </div>

                        <hr className="exp-modal-divider" />

                        {expandedMobileCard.responsibilities && (
                          <div className="exp-modal-features-list">
                            <h4>KEY RESPONSIBILITIES</h4>
                            {expandedMobileCard.responsibilities.map((item) => (
                              <div key={item} className="exp-modal-feature-item">
                                <CheckCircle2 size={16} className="exp-modal-check-icon" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {expandedMobileCard.stats && (
                          <div className="exp-modal-stats-row">
                            {expandedMobileCard.stats.map((stat) => (
                              <div key={stat.label} className="exp-modal-stat-box">
                                <span className="exp-modal-stat-value">
                                  {stat.padZero && stat.target < 10
                                    ? `0${stat.target}`
                                    : `${stat.target}${stat.suffix}`}
                                </span>
                                <span className="exp-modal-stat-label">{stat.label}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {expandedMobileCard.institutions && (
                          <div className="exp-modal-institutions">
                            <h4>INSTITUTIONS ENGAGED</h4>
                            {expandedMobileCard.institutions.map((inst) => (
                              <div key={inst.name} className="exp-modal-inst-item">
                                <p className="exp-modal-inst-name">{inst.name}</p>
                                {inst.subtitle && (
                                  <p className="exp-modal-inst-sub">{inst.subtitle}</p>
                                )}
                                <p className="exp-modal-inst-topic">{inst.topic}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {expandedMobileCard.skills && (
                          <div className="exp-modal-skills">
                            {expandedMobileCard.skills.map((skill) => (
                              <span key={skill} className="exp-modal-skill-tag">
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
