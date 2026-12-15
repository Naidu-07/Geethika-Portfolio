import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SESSION_COLUMNS,
  ALL_SESSIONS,
  SESSIONS_MORE_DETAILS_URL,
} from '../data/sessionsData';
import './RecentSessions.css';

export default function RecentSessions() {
  const [sliderPaused, setSliderPaused] = useState(false);

  return (
    <section
      id="sessions"
      className="recent-sessions-section"
      aria-labelledby="recent-sessions-title"
    >
      <div className="recent-sessions-inner">
        <span className="recent-sessions-watermark recent-sessions-watermark--top" aria-hidden="true">
          Recent Sessions
        </span>
        <span className="recent-sessions-watermark recent-sessions-watermark--bottom" aria-hidden="true">
          Sessions
        </span>

        <header className="recent-sessions-header">
          <h2 id="recent-sessions-title" className="recent-sessions-title recent-sessions-header-anim">
            Recent <em>Sessions.</em>
          </h2>
          <p className="recent-sessions-subtitle recent-sessions-header-anim">
            Empowering communities through cybersecurity awareness.
          </p>
        </header>

        {/* Desktop & Tablet: 7-column staggered asymmetric mosaic (hover zoom only, click does nothing) */}
        <div className="recent-sessions-mosaic" role="list" aria-label="Cybersecurity awareness session gallery">
          {SESSION_COLUMNS.map((column) => (
            <div
              key={column.id}
              className="recent-sessions-col"
              style={{ '--col-offset': `${column.offsetDesktop}px` }}
            >
              {column.items.map((item) => (
                <div
                  key={item.id}
                  role="listitem"
                  className="recent-sessions-tile"
                  style={{ '--tile-aspect': item.aspect }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="recent-sessions-img"
                    style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile: Continuous horizontal slider that pauses and highlights on hover; clicking does nothing */}
        <div
          className={`recent-sessions-mobile-slider${sliderPaused ? ' is-paused' : ''}`}
          aria-label="Cybersecurity awareness session slider"
          onMouseEnter={() => setSliderPaused(true)}
          onMouseLeave={() => setSliderPaused(false)}
          onPointerEnter={() => setSliderPaused(true)}
          onPointerLeave={() => setSliderPaused(false)}
          onPointerDown={() => setSliderPaused(true)}
          onPointerUp={() => setSliderPaused(false)}
          onPointerCancel={() => setSliderPaused(false)}
          onTouchStart={() => setSliderPaused(true)}
          onTouchEnd={() => setSliderPaused(false)}
          onTouchCancel={() => setSliderPaused(false)}
        >
          <div
            className="recent-sessions-marquee-track"
            style={sliderPaused ? { animationPlayState: 'paused' } : undefined}
          >
            <div className="recent-sessions-marquee-group">
              {ALL_SESSIONS.map((item) => (
                <div key={`slide-a-${item.id}`} className="recent-sessions-slide">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="eager"
                    decoding="async"
                    className="recent-sessions-slide-img"
                    style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                  />
                </div>
              ))}
            </div>

            <div className="recent-sessions-marquee-group" aria-hidden="true">
              {ALL_SESSIONS.map((item) => (
                <div key={`slide-b-${item.id}`} className="recent-sessions-slide">
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="recent-sessions-slide-img"
                    style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="recent-sessions-cta-wrap">
          <a
            href="https://www.instagram.com/s_tree_cyber_vikas?avpt=MXJjcnhxY3lrbG92OA=="
            target="_blank"
            rel="noopener noreferrer"
            className="recent-sessions-cta-btn"
          >
            <span>More Details</span>
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
