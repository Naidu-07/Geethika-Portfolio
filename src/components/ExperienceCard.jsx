import React, { useEffect, useState } from 'react';
import { Shield, Network, Users, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const ICON_MAP = {
  shield: Shield,
  network: Network,
  users: Users,
};

export default function ExperienceCard({ card, index, isActiveMobile, slotRef, scaleARef, scaleBRef }) {
  const IconComponent = ICON_MAP[card.iconName] || Shield;
  const [isRespOpen, setIsRespOpen] = useState(false);
  const [openInstIndex, setOpenInstIndex] = useState(null);
  const [showAllInstitutions, setShowAllInstitutions] = useState(false);
  const [collageIndex, setCollageIndex] = useState(0);

  // Reset mobile accordion states when switching away from this slide
  useEffect(() => {
    if (!isActiveMobile) {
      setIsRespOpen(false);
      setOpenInstIndex(null);
      setShowAllInstitutions(false);
    }
  }, [isActiveMobile]);

  const collageTotal = card.collage?.length || 0;
  const prevCollagePhoto = () => {
    if (!collageTotal) return;
    setCollageIndex((prev) => (prev - 1 + collageTotal) % collageTotal);
  };
  const nextCollagePhoto = () => {
    if (!collageTotal) return;
    setCollageIndex((prev) => (prev + 1) % collageTotal);
  };

  return (
    <div
      className={`exp-slot exp-slot--${index}${isActiveMobile ? ' is-active-slide' : ''}`}
      ref={slotRef}
      style={{ '--card-index': index }}
    >
      <div className="exp-scale-a" ref={scaleARef}>
        <div className="exp-scale-b" ref={scaleBRef}>
          <article
            className={`exp-card exp-card--${card.theme}`}
            aria-labelledby={`exp-org-${card.id}`}
          >
            {/* Top-right large editorial chapter number */}
            <span className="exp-card__chapter" aria-hidden="true">
              {card.chapter}
            </span>

            <div className="exp-card__grid">
              {/* Left 55%: Editorial Content */}
              <div className="exp-card__content">
                <div className="exp-card__eyebrow-row exp-anim-item">
                  <span className="exp-card__icon-wrap" aria-hidden="true">
                    <IconComponent size={18} strokeWidth={1.6} />
                  </span>
                  <span className="exp-card__category">{card.categoryLabel}</span>
                </div>

                <h3 id={`exp-org-${card.id}`} className="exp-card__org exp-anim-item">
                  {card.organization}
                </h3>

                {card.subOrganization && (
                  <p className="exp-card__suborg exp-anim-item">{card.subOrganization}</p>
                )}

                {(card.role || card.metaBadge) && (
                  <div className="exp-card__meta-row exp-anim-item">
                    {card.role && (
                      <div className="exp-card__meta-block">
                        <span className="exp-card__meta-label">ROLE</span>
                        <span className="exp-card__meta-value">{card.role}</span>
                      </div>
                    )}
                    {card.metaBadge && (
                      <div className="exp-card__meta-block">
                        <span className="exp-card__meta-label">
                          {card.id === 'women-safety-wing' ? 'DURATION' : 'CATEGORY'}
                        </span>
                        <span className="exp-card__meta-value">{card.metaBadge}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Card 01 & 02 Responsibilities (Expandable on Mobile) */}
                {card.responsibilities && (
                  <div className={`exp-card__section exp-anim-item${isRespOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="exp-card__section-toggle"
                      aria-expanded={isRespOpen}
                      aria-controls={`exp-resp-${card.id}`}
                      onClick={() => setIsRespOpen((prev) => !prev)}
                    >
                      <span className="exp-card__section-label">KEY RESPONSIBILITIES</span>
                      <ChevronDown
                        size={15}
                        strokeWidth={2}
                        className="exp-card__section-chevron"
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`exp-resp-${card.id}`}
                      className={`exp-card__list-wrap${isRespOpen ? ' is-open' : ''}`}
                    >
                      <div className="exp-card__list-inner">
                        <ul className="exp-card__list">
                          {card.responsibilities.map((item) => (
                            <li key={item} className="exp-card__list-item">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* Card 03 Animated Statistics + Institutions */}
                {card.stats && (
                  <div className="exp-card__stats exp-anim-item">
                    {card.stats.map((stat) => (
                      <div key={stat.label} className="exp-stat">
                        <span
                          className="exp-stat__value"
                          data-target={stat.target}
                          data-suffix={stat.suffix}
                          data-pad={stat.padZero ? 'true' : 'false'}
                        >
                          {stat.initialDisplay}
                        </span>
                        <span className="exp-stat__label">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {card.institutions && (
                  <div className="exp-card__institutions-wrap">
                    <div className="exp-card__institutions">
                      {card.institutions
                        .filter((inst) => showAllInstitutions || !inst.hiddenByDefault)
                        .map((inst, instIdx) => {
                          const isInstOpen = openInstIndex === instIdx;
                          return (
                            <div
                              key={inst.name}
                              className={`exp-inst exp-anim-item${isInstOpen ? ' is-open' : ''}`}
                            >
                              <button
                                type="button"
                                className="exp-inst__trigger"
                                aria-expanded={isInstOpen}
                                aria-controls={`exp-inst-body-${card.id}-${instIdx}`}
                                onClick={() =>
                                  setOpenInstIndex((prev) => (prev === instIdx ? null : instIdx))
                                }
                              >
                                <span className="exp-inst__name">{inst.name}</span>
                                <ChevronDown
                                  size={15}
                                  strokeWidth={2}
                                  className="exp-inst__chevron"
                                  aria-hidden="true"
                                />
                              </button>
                              <div
                                id={`exp-inst-body-${card.id}-${instIdx}`}
                                className={`exp-inst__body${isInstOpen ? ' is-open' : ''}`}
                              >
                                <div className="exp-inst__body-inner">
                                  {inst.subtitle && (
                                    <p className="exp-inst__subtitle">{inst.subtitle}</p>
                                  )}
                                  <p className="exp-inst__topic">{inst.topic}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>

                    {card.institutions.some((inst) => inst.hiddenByDefault) && (
                      <button
                        type="button"
                        className="exp-inst-more-btn"
                        aria-expanded={showAllInstitutions}
                        onClick={() => setShowAllInstitutions((prev) => !prev)}
                      >
                        {showAllInstitutions ? 'Show less' : 'More'}
                      </button>
                    )}
                  </div>
                )}

                {/* Skill Tags */}
                {card.skills && (
                  <div className="exp-card__skills" aria-label="Skills applied">
                    {card.skills.map((skill) => (
                      <span key={skill} className="exp-card__skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Right 45%: Photography / Collage */}
              <div className="exp-card__media">
                {card.mediaType === 'single' && card.image && (
                  <figure className="exp-media-frame">
                    <div
                      className={`exp-media-mask ${
                        card.image.isLogo ? 'exp-media-mask--logo' : ''
                      }`}
                    >
                      <img
                        src={card.image.src}
                        alt={card.image.alt}
                        className={`exp-media-img ${
                          card.image.isLogo ? 'exp-media-img--logo' : ''
                        }`}
                        loading="eager"
                        decoding="async"
                      />
                    </div>
                    <figcaption className="exp-media-caption">
                      {card.image.caption}
                    </figcaption>
                  </figure>
                )}

                {card.mediaType === 'collage' && card.collage && (
                  <div className="exp-collage" aria-label="Awareness session photo collage">
                    {card.collage.map((photo, pIdx) => (
                      <figure
                        key={photo.src}
                        className={`exp-collage__tile exp-collage__tile--${pIdx + 1}${
                          pIdx === collageIndex ? ' is-active-photo' : ''
                        }`}
                      >
                        <div className="exp-media-mask">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="exp-media-img"
                            loading="eager"
                            decoding="async"
                          />
                        </div>
                      </figure>
                    ))}

                    <div className="exp-collage__controls">
                      <button
                        type="button"
                        className="exp-collage__nav-btn exp-collage__nav-btn--prev"
                        onClick={prevCollagePhoto}
                        aria-label="Previous session photo"
                      >
                        <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="exp-collage__nav-btn exp-collage__nav-btn--next"
                        onClick={nextCollagePhoto}
                        aria-label="Next session photo"
                      >
                        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                      </button>

                      <div className="exp-collage__dots" role="tablist" aria-label="Select session photo">
                        {card.collage.map((photo, pIdx) => (
                          <button
                            key={photo.src}
                            type="button"
                            role="tab"
                            aria-selected={pIdx === collageIndex}
                            aria-label={`Show session photo ${pIdx + 1}`}
                            className={`exp-collage__dot${pIdx === collageIndex ? ' is-active' : ''}`}
                            onClick={() => setCollageIndex(pIdx)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
