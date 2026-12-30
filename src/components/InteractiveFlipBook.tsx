'use client';
import { useRef, useState } from 'react';

interface FlipBookProps {
  title: string;
  img: string;
  pagesDir?: string;
  pageCount?: number;
  unlocked?: boolean;
  unlockTargetId?: string;
}

export default function InteractiveFlipBook({
  title,
  img,
  pagesDir = '/images/books/kundali-pages',
  pageCount = 28,
  unlocked = false,
  unlockTargetId = 'book-unlock-form',
}: FlipBookProps) {
  const innerPages = Array.from({ length: Math.max(0, pageCount - 1) }, (_, i) =>
    `${pagesDir}/page-${String(i + 2).padStart(2, '0')}.webp`
  );
  // Sheet 0 front = flat book cover, subsequent faces = PDF pages 2..N
  const allFaces = [img, ...innerPages];
  const sheets: { front: string; back?: string }[] = [];
  for (let i = 0; i < allFaces.length; i += 2) {
    sheets.push({ front: allFaces[i], back: allFaces[i + 1] });
  }

  const [flippedCount, setFlippedCount] = useState(0);
  const dragStartX = useRef<number | null>(null);

  // Lock on sheet 2 front (Page 4) unless unlocked
  const maxFlip = unlocked ? sheets.length : Math.min(2, sheets.length);

  const next = () => setFlippedCount((c) => Math.min(maxFlip, c + 1));
  const prev = () => setFlippedCount((c) => Math.max(0, c - 1));

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (dx < -35) next();
    else if (dx > 35) prev();
  };

  const scrollToForm = (e: React.MouseEvent) => {
    e.stopPropagation();
    const target = document.getElementById(unlockTargetId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Closed cover centers in column; once opened, left page starts cleanly at left container edge
  const bookShift =
    flippedCount === 0
      ? 'translateX(-25%)'
      : flippedCount === sheets.length
      ? 'translateX(25%)'
      : 'translateX(0%)';

  return (
    <div
      className="penbook-wrap"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="penbook-viewport">
        <div className="penbook" style={{ transform: bookShift }}>
          {sheets.map((sheet, idx) => {
            const isFlipped = idx < flippedCount;
            const zIndex = isFlipped ? 1 + idx : sheets.length - idx;
            const isLockedFront = !unlocked && idx >= 2;
            const isLockedBack = !unlocked && idx >= 2;

            return (
              <div
                key={idx}
                className={`penbook-sheet ${isFlipped ? 'is-flipped' : ''}`}
                style={{ zIndex }}
              >
                <div
                  className="penbook-face penbook-front"
                  onClick={() => {
                    if (!isFlipped && !isLockedFront) next();
                  }}
                >
                  <img
                    src={sheet.front}
                    alt={`${title} page ${idx * 2 + 1}`}
                    draggable={false}
                    className={isLockedFront ? 'penbook-blurred' : undefined}
                  />
                  {isLockedFront && (
                    <div className="penbook-lock-overlay" onClick={scrollToForm}>
                      <div className="penbook-lock-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="11" width="18" height="11" rx="2.5" ry="2.5" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                        <span>Page {idx * 2 + 1} Locked</span>
                      </div>
                      <h4>Unlock Full {title}</h4>
                      <p>You&apos;ve finished the 3-page free preview. Unlock all {pageCount} pages below.</p>
                      <button type="button" className="btn-forest" onClick={scrollToForm} style={{ padding: '11px 22px', fontSize: 13.5 }}>
                        Unlock Full Book Free →
                      </button>
                    </div>
                  )}
                  <span className="penbook-edge-shadow" aria-hidden="true" />
                </div>

                <div
                  className="penbook-face penbook-back"
                  onClick={() => {
                    if (isFlipped) prev();
                  }}
                >
                  {sheet.back ? (
                    <img
                      src={sheet.back}
                      alt={`${title} page ${idx * 2 + 2}`}
                      draggable={false}
                      className={isLockedBack ? 'penbook-blurred' : undefined}
                    />
                  ) : (
                    <div className="penbook-end">10XbyAi • {title}</div>
                  )}
                  <span className="penbook-edge-shadow" aria-hidden="true" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flipbook-controls">
        <button type="button" className="coverflow-btn" onClick={prev} disabled={flippedCount === 0} aria-label="Previous page">
          ←
        </button>
        <span className="flipbook-status">
          {flippedCount === 0
            ? 'Cover (Click or Drag to Flip)'
            : !unlocked && flippedCount >= 2
            ? 'Page 4+ Locked — Unlock Below'
            : `Pages ${flippedCount * 2}–${Math.min(allFaces.length, flippedCount * 2 + 1)} / ${allFaces.length}`}
        </span>
        <button
          type="button"
          className="coverflow-btn"
          onClick={next}
          disabled={flippedCount >= maxFlip}
          aria-label="Next page"
        >
          →
        </button>
      </div>
    </div>
  );
}
