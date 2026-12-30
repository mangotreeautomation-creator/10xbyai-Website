'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { HOME_PRODUCTS } from '@/data/site';

export default function BooksCoverflow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = HOME_PRODUCTS.length;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const getOffset = (idx: number) => {
    let diff = (idx - active + total) % total;
    if (diff > total / 2) diff -= total;
    return diff;
  };

  return (
    <div
      className="coverflow-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="coverflow-stage">
        {HOME_PRODUCTS.map((p, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const scale = offset === 0 ? 1.06 : abs === 1 ? 0.9 : 0.78;
          const translateX = offset === 0 ? 0 : offset * (abs === 1 ? 112 : 104);
          const translateZ = offset === 0 ? 45 : abs === 1 ? -30 : -110;
          const rotateY = offset === 0 ? 0 : -offset * (abs === 1 ? 18 : 32);
          const opacity = offset === 0 ? 1 : abs === 1 ? 0.96 : 0.85;
          const zIndex = offset === 0 ? 5 : abs === 1 ? 3 : 1;

          return (
            <div
              key={p.title}
              className={`card coverflow-card ${offset === 0 ? 'is-center' : ''}`}
              onClickCapture={(e) => {
                if (offset !== 0) {
                  e.preventDefault();
                  e.stopPropagation();
                  setActive(idx);
                }
              }}
              style={{
                transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                cursor: offset !== 0 ? 'pointer' : 'default',
              }}
            >
              <span className="card-tag">{p.tag}</span>
              <div className="card-img-wrap">
                <img src={p.img} alt={p.title} />
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="card-actions">
                <Link href={p.primary.href} className="btn-forest" style={{ padding: '10px 18px', fontSize: 13 }}>
                  {p.primary.label}
                </Link>
                {p.secondary && (
                  <Link href={p.secondary.href} className="btn-outline" style={{ padding: '9px 16px', fontSize: 13 }}>
                    {p.secondary.label}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="coverflow-controls">
        <button
          type="button"
          className="coverflow-btn"
          aria-label="Previous"
          onClick={() => setActive((prev) => (prev - 1 + total) % total)}
        >
          ←
        </button>
        <div className="coverflow-dots">
          {HOME_PRODUCTS.map((p, idx) => (
            <button
              key={p.title}
              type="button"
              aria-label={`Show ${p.title}`}
              className={`coverflow-dot ${idx === active ? 'is-active' : ''}`}
              onClick={() => setActive(idx)}
            />
          ))}
        </div>
        <button
          type="button"
          className="coverflow-btn"
          aria-label="Next"
          onClick={() => setActive((prev) => (prev + 1) % total)}
        >
          →
        </button>
      </div>
    </div>
  );
}
