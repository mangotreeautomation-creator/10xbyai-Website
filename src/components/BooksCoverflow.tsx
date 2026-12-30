'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { HOME_PRODUCTS } from '@/data/site';

export default function BooksCoverflow() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const total = HOME_PRODUCTS.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [total]);

  const getOffset = (idx: number) => {
    let diff = (idx - active + total) % total;
    if (diff > total / 2) diff -= total;
    return diff;
  };

  return (
    <div className="coverflow-wrap">
      <div className="coverflow-stage">
        {HOME_PRODUCTS.map((p, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const scale = offset === 0 ? 1.12 : abs === 1 ? 0.88 : abs === 2 ? 0.72 : 0.58;
          const translateX = offset === 0 ? 0 : offset * (abs === 1 ? 105 : abs === 2 ? 96 : 88);
          const translateZ = offset === 0 ? 50 : abs === 1 ? -35 : abs === 2 ? -120 : -190;
          const rotateY = offset === 0 ? 0 : -offset * (abs === 1 ? 20 : abs === 2 ? 34 : 44);
          const opacity = offset === 0 ? 1 : abs === 1 ? 0.96 : abs === 2 ? 0.88 : 0;
          const zIndex = offset === 0 ? 10 : abs === 1 ? 6 : abs === 2 ? 2 : 0;

          return (
            <button
              key={p.title}
              type="button"
              aria-label={p.title}
              className={`coverflow-book ${offset === 0 ? 'is-center' : ''}`}
              onClick={() => {
                if (offset !== 0) {
                  setActive(idx);
                } else {
                  router.push(p.primary.href);
                }
              }}
              style={{
                transform: `translateX(${translateX}%) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
                pointerEvents: abs > 2 ? 'none' : 'auto',
              }}
            >
              <img src={p.img} alt={p.title} className="coverflow-book-img" />
            </button>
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
