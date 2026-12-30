'use client';
import { useRef, useState } from 'react';

interface FlipBookProps {
  title: string;
  img: string;
  pagesDir?: string;
  pageCount?: number;
}

export default function InteractiveFlipBook({
  title,
  img,
  pagesDir = '/images/books/kundali-pages',
  pageCount = 28,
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

  const next = () => setFlippedCount((c) => Math.min(sheets.length, c + 1));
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

  // Center the book cleanly when closed at front or back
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
            return (
              <div
                key={idx}
                className={`penbook-sheet ${isFlipped ? 'is-flipped' : ''}`}
                style={{ zIndex }}
              >
                <div
                  className="penbook-face penbook-front"
                  onClick={() => {
                    if (!isFlipped) next();
                  }}
                >
                  <img src={sheet.front} alt={`${title} page ${idx * 2 + 1}`} draggable={false} />
                  <span className="penbook-edge-shadow" aria-hidden="true" />
                </div>
                <div
                  className="penbook-face penbook-back"
                  onClick={() => {
                    if (isFlipped) prev();
                  }}
                >
                  {sheet.back ? (
                    <img src={sheet.back} alt={`${title} page ${idx * 2 + 2}`} draggable={false} />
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
            : `Pages ${flippedCount * 2}–${Math.min(allFaces.length, flippedCount * 2 + 1)} / ${allFaces.length}`}
        </span>
        <button type="button" className="coverflow-btn" onClick={next} disabled={flippedCount === sheets.length} aria-label="Next page">
          →
        </button>
      </div>
    </div>
  );
}
