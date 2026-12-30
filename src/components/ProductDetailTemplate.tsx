'use client';
import { useState } from 'react';
import CountdownTimer from '@/components/CountdownTimer';
import InteractiveFlipBook from '@/components/InteractiveFlipBook';

export interface ProductDetailProps {
  badge: string;
  title: string;
  subtitle: string;
  img: string;
  pagesDir?: string;
  pageCount?: number;
  price?: string;
  originalPrice?: string;
  features: { title: string; desc: string }[];
  metrics: { value: string; label: string }[];
  outcomes: string[];
}

export default function ProductDetailTemplate({
  badge,
  title,
  subtitle,
  img,
  pagesDir,
  pageCount = 26,
  price = '₹999',
  originalPrice = '₹4,999',
  features,
}: ProductDetailProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [company, setCompany] = useState('');

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setUnlocked(true);
  };

  return (
    <>
      {/* 1. Compact First Section: Title + 1x→10x + Urgency Slot Timer */}
      <section className="page-hero" style={{ paddingTop: 38, paddingBottom: 44 }}>
        <div className="container">
          <div className="book-hero-top">
            <span className="eyebrow eyebrow-light" style={{ marginBottom: 10 }}>{badge}</span>
            <span className="book-hero-10x">1x → 10x AI Growth System</span>
          </div>
          <h1 style={{ marginBottom: 10 }}>{title}</h1>
          <p style={{ maxWidth: 640, margin: '0 auto 18px' }}>{subtitle}</p>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <CountdownTimer dark label="LIMITED SLOTS CLOSING SOON • GRAB YOUR COPY" />
          </div>
        </div>
      </section>

      {/* 2. Split Section: Larger Interactive Book (Left) + Always-Visible Form (Right) */}
      <section className="section section-cream" style={{ paddingTop: 36, paddingBottom: 56 }}>
        <div className="book-split-container">
          <div className="book-split-grid">
            {/* Left: Larger 3D FlipBook aligned from left edge */}
            <div className="book-split-left">
              <div className="book-split-head">
                <span className="eyebrow" style={{ margin: 0 }}>
                  {unlocked ? `Full ${pageCount}-Page Book Unlocked` : '3-Page Free Preview • Page 4+ Locked'}
                </span>
                <span className="book-split-tip">Click or drag page to flip</span>
              </div>
              <InteractiveFlipBook
                title={title}
                img={img}
                pagesDir={pagesDir}
                pageCount={pageCount}
                unlocked={unlocked}
                unlockTargetId="book-unlock-form"
              />
            </div>

            {/* Right: Sticky Free-Unlock Form (No Pricing) */}
            <aside id="book-unlock-form" className="book-split-form">
              <span className="eyebrow" style={{ marginBottom: 10 }}>
                INSTANT ACCESS • {pageCount} PAGES
              </span>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--forest-dark)', margin: '0 0 8px' }}>
                Unlock Full {title}
              </h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--sage)', margin: '0 0 18px' }}>
                Fill in your details to unlock all {pageCount} pages immediately, plus get the ready-to-deploy AI workflows &amp; templates for your business.
              </p>

              {unlocked ? (
                <div className="book-unlocked-box">
                  <div className="book-unlocked-icon">✓</div>
                  <h3>Full Book Unlocked, {name || 'Founder'}!</h3>
                  <p>
                    All {pageCount} pages of <strong>{title}</strong> are now unlocked on the left. We&apos;ve also sent your copy to <strong>{email}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleUnlock} className="book-form-fields">
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name *" style={fieldStyle} />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work Email *" style={fieldStyle} />
                  <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 WhatsApp Number *" style={fieldStyle} />
                  <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company / Industry Name" style={fieldStyle} />
                  <button type="submit" className="btn-forest" style={{ width: '100%', padding: '14px 18px', fontSize: 14.5, fontWeight: 800, marginTop: 4 }}>
                    Unlock Full Book →
                  </button>
                </form>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Core Highlights */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Inside {title}</span>
            <h2 className="section-title">What This Book Installs</h2>
          </div>
          <div className="grid-3">
            {features.map((f, i) => (
              <div key={f.title} className="card">
                <span className="card-tag">0{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const fieldStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  height: 45,
  borderRadius: 10,
  border: '1px solid #d1d5db',
  padding: '0 14px',
  fontSize: 14,
  fontFamily: 'inherit',
  color: '#16133a',
  background: '#ffffff',
  outline: 'none',
};
