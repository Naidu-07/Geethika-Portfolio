import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mic, Users, BookOpen, Heart, ChevronDown } from 'lucide-react';
import { IMPACT_CARDS } from '../data/impactData';
import './Impact.css';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  mic: Mic,
  users: Users,
  book: BookOpen,
  heart: Heart,
};

export default function Impact() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef(null);
  const [openId, setOpenId] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 680px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 680px)');
    const onChange = (e) => {
      setIsMobile(e.matches);
      if (!e.matches) setOpenId(null);
    };
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleCard = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const impactItems = cardsRef.current
        ? cardsRef.current.querySelectorAll('.impact-card')
        : [];

      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      if (impactItems.length) {
        gsap.fromTo(
          impactItems,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="impact"
      className="impact"
      ref={sectionRef}
      aria-labelledby="impact-heading"
    >
      <div className="impact__container">
        <header className="impact__header" ref={headerRef}>
          <div className="impact__eyebrow-row">
            <span className="impact__eyebrow-line" aria-hidden="true" />
            <span className="impact__eyebrow">COMMUNITY</span>
          </div>
          <h2 id="impact-heading" className="impact__heading">
            Impact &amp; <span className="impact__heading-italic">Outreach.</span>
          </h2>
        </header>

        {/* 4 Community Impact Cards (Unified Accordion on Mobile) */}
        <div className="impact__cards" ref={cardsRef}>
          {IMPACT_CARDS.map((card) => {
            const IconComponent = ICON_MAP[card.icon] || Mic;
            const isOpen = isMobile && openId === card.id;
            return (
              <article key={card.id} className={`impact-card${isOpen ? ' is-open' : ''}`}>
                <div
                  className="impact-card__head"
                  onClick={isMobile ? () => toggleCard(card.id) : undefined}
                >
                  <div className="impact-card__icon" aria-hidden="true">
                    <IconComponent size={20} strokeWidth={1.7} />
                  </div>
                  <h3 className="impact-card__title">{card.title}</h3>
                  <button
                    type="button"
                    className="impact-card__toggle"
                    aria-expanded={isOpen}
                    aria-controls={`impact-desc-${card.id}`}
                    aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${card.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCard(card.id);
                    }}
                  >
                    <ChevronDown size={14} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
                <div
                  id={`impact-desc-${card.id}`}
                  className={`impact-card__body${isOpen ? ' is-open' : ''}`}
                >
                  <div className="impact-card__body-inner">
                    <p className="impact-card__desc">{card.description}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="impact__mobile-hint">Tap to explore my contributions</p>
      </div>
    </section>
  );
}
