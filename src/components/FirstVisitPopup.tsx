'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const STORAGE_KEY = '10xbyai_first_popup_seen';

export default function FirstVisitPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {}
    const t = window.setTimeout(() => setOpen(true), 1800);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {}
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      className="popup-overlay"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="popup-dialog">
        <button type="button" className="popup-close" aria-label="Close" onClick={dismiss}>
          ×
        </button>

        <div>
          <span className="eyebrow eyebrow-light">Free Access • One-Time Offer</span>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 800, lineHeight: 1.12, marginBottom: 10 }}>
            1:1 Business Kundali Session
          </h2>
          <p style={{ color: '#d8e2dc', fontSize: 15, fontWeight: 600 }}>
            Capture → Qualify → Automate → SCALE.
          </p>
          <ul className="popup-list">
            <li>45-Min Audit + 5-Dept AI Roadmap</li>
            <li>Free Lifetime Bonus: AiWhatsappMate</li>
            <li>32+ Languages • &lt;10s Response • 98% Opens</li>
          </ul>
          <Link href="/business-kundali" className="btn-white" style={{ width: '100%', padding: '14px 24px' }} onClick={dismiss}>
            Book Your 1:1 Session — ₹999
          </Link>
          <button type="button" className="popup-skip" onClick={dismiss}>
            Skip for now
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img
            src="/images/hero-robot-10x.png"
            alt="10xbyai AI Autopilot System"
            style={{ borderRadius: 14, width: '100%', maxHeight: 340, objectFit: 'contain' }}
          />
        </div>
      </div>
    </div>
  );
}
