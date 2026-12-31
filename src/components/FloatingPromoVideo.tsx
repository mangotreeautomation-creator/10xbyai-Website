'use client';
import { useState } from 'react';

export default function FloatingPromoVideo() {
  const [closed, setClosed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (closed) return null;

  return (
    <div className={`promo-video-wrap ${expanded ? 'is-expanded' : ''}`} role="region" aria-label="10XbyAi Intro Video">
      <div className="promo-video-bar">
        <span className="promo-video-title">
          <span className="promo-video-dot" aria-hidden="true" />
          10XbyAi Preview
        </span>
        <div className="promo-video-actions">
          <button
            type="button"
            className="promo-video-btn"
            onClick={() => setExpanded((e) => !e)}
            title={expanded ? 'Minimize' : 'Expand'}
            aria-label={expanded ? 'Minimize video' : 'Expand video'}
          >
            {expanded ? '↙' : '↗'}
          </button>
          <button
            type="button"
            className="promo-video-btn"
            onClick={() => setClosed(true)}
            title="Close"
            aria-label="Close video"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="promo-video-frame">
        <iframe
          src="https://www.youtube.com/embed/sGH-mQvjBao?rel=0&modestbranding=1"
          title="10XbyAi Business AI Automation"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
