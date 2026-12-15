import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
  const total = EXPERIENCE_CARDS.length;

  const goPrevMobile = () => {
    setSlideDir(-1);
    setActiveMobileIndex((prev) => (prev - 1 + total) % total);
  };

  const goNextMobile = () => {
    setSlideDir(1);
    setActiveMobileIndex((prev) => (prev + 1) % total);
  };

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
    </section>
  );
}
