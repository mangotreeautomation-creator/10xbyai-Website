'use client';
import Link from 'next/link';
import { useState } from 'react';
import CountdownTimer from '@/components/CountdownTimer';
import InteractiveFlipBook from '@/components/InteractiveFlipBook';
import { HOME_PRODUCTS } from '@/data/site';

export interface ProductDetailProps {
  badge: string;
  title: string;
  subtitle: string;
  img: string;
  pagesDir?: string;
  pageCount?: number;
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
  features,
  metrics,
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

  const otherBooks = HOME_PRODUCTS.filter(
    (b) => b.title.toLowerCase() !== title.toLowerCase()
  );

  return (
    <>
      {/* 1. 3-Column Production Hero (Text+Pills+CTAs | AI Dashboard Mockup | Timer Card) */}
      <section className="page-hero book-pro-hero">
        <div className="book-split-container">
          <div className="book-pro-grid">
            {/* Left: Eyebrow, Gradient H1, Subtitle, 3 Feature Pills, 2 Icon CTAs */}
            <div className="book-pro-left">
              <div className="book-pro-eyebrow">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ color: '#fbbf24' }}>
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                <span>{badge} • 1x → 10x System</span>
              </div>

              <h1 className="book-pro-title">{title}</h1>
              <p className="book-pro-sub">{subtitle}</p>

              <div className="book-pro-ctas">
                <a href="#book-unlock-form" className="btn-forest book-pro-btn-main">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                  <span>Unlock Full Book →</span>
                </a>
                <Link href="/workshop-4b#sc-form" className="btn-hero-ghost">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>Apply for 1-Day Workshop →</span>
                </Link>
              </div>
            </div>

            {/* Center: 3D AI Dashboard Visual Mockup */}
            <div className="book-pro-center" aria-hidden="true">
              <div className="book-pro-ai-badge">AI</div>
              <div className="book-pro-screen">
                <div className="book-pro-screen-head">{title}</div>
                <div className="book-pro-screen-body">
                  <svg className="book-pro-chart" viewBox="0 0 120 68" fill="none">
                    <defs>
                      <linearGradient id="proChartFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.48" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M4 58 L28 48 L52 50 L76 32 L98 24 L116 8 L116 66 L4 66 Z" fill="url(#proChartFill)" />
                    <path d="M4 58 L28 48 L52 50 L76 32 L98 24 L116 8" stroke="#c084fc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="book-pro-tasks">
                    {[...features.slice(0, 3).map((f) => f.title), '1x → 10x Growth'].map((t) => (
                      <div key={t} className="book-pro-task">
                        <span className="book-pro-check">✓</span>
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Glowing Timer Card */}
            <div className="book-pro-right">
              <div className="book-hero-timer-card book-pro-timer-glow">
                <CountdownTimer dark label="LIMITED SLOTS CLOSING SOON" />
              </div>
            </div>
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

      {/* 3. Other 5 10XbyAi Books */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">10XbyAi Library</span>
            <h2 className="section-title">Explore More AI Business Books</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 18 }}>
            {otherBooks.map((b) => (
              <Link
                key={b.title}
                href={b.primary.href}
                className="card"
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: 18,
                }}
              >
                <div>
                  <span className="card-tag">{b.tag}</span>
                  <div className="card-img-wrap" style={{ background: 'transparent', aspectRatio: '4 / 3', marginBottom: 10 }}>
                    <img src={b.img} alt={b.title} style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
                  </div>
                  <h3 style={{ fontSize: 16.5, marginBottom: 6 }}>{b.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.5 }}>{b.desc}</p>
                </div>
                <div className="card-actions" style={{ marginTop: 12 }}>
                  <span className="btn-forest" style={{ width: '100%', textAlign: 'center', padding: '10px 14px', fontSize: 12.5 }}>
                    Open &amp; Read Book →
                  </span>
                </div>
              </Link>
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
