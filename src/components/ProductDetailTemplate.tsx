'use client';
import Link from 'next/link';
import { useState } from 'react';
import InteractiveFlipBook from '@/components/InteractiveFlipBook';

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
  pageCount,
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
    const bookEl = document.querySelector('.penbook-wrap');
    if (bookEl) bookEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">{badge}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
            <a href="#book-unlock-form" className="btn-forest" style={{ padding: '14px 28px', fontSize: 14 }}>
              Unlock Full Book →
            </a>
            <Link href="/business-kundali" className="btn-outline" style={{ padding: '13px 24px', fontSize: 14, color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)' }}>
              Get Business Kundli @ ₹999
            </Link>
          </div>
        </div>
      </section>

      {/* Straight to Interactive Book after Hero (3 free pages, page 4+ locked) */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head" style={{ marginBottom: 24 }}>
            <span className="eyebrow">{unlocked ? 'Full Book Unlocked' : '3-Page Free Preview'}</span>
            <h2 className="section-title">Read {title} Inside</h2>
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
      </section>

      {/* Book Unlock / Order Form directly below Book */}
      <section id="book-unlock-form" className="section section-white">
        <div className="container">
          <div className="mlc-card" style={{ gridTemplateColumns: '1fr 1.1fr', alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Instant Access • {pageCount ?? 26} Pages</span>
              <h2 className="section-title" style={{ fontSize: 28, marginTop: 8, marginBottom: 10 }}>
                Unlock Full {title}
              </h2>
              <p style={{ color: 'var(--sage)', fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>
                Fill in your details to unlock all {pageCount ?? 26} pages immediately, plus get the ready-to-deploy AI workflows &amp; templates for your business.
              </p>
            </div>

            {unlocked ? (
              <div style={{ background: '#f5f3ff', border: '1px solid #ddd6fe', borderRadius: 16, padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 6 }}>✓</div>
                <h3 style={{ margin: '0 0 6px', color: 'var(--forest-dark)' }}>Book Unlocked!</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--sage)' }}>
                  Thank you, {name || 'Founder'}. All {pageCount ?? 26} pages above are now unlocked for you to read.
                </p>
              </div>
            ) : (
              <form onSubmit={handleUnlock} style={{ display: 'grid', gap: 12 }}>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name *" style={fieldStyle} />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work Email *" style={fieldStyle} />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 WhatsApp Number *" style={fieldStyle} />
                <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company / Industry Name" style={fieldStyle} />
                <button type="submit" className="btn-forest" style={{ width: '100%', padding: '15px 24px', fontSize: 15, fontWeight: 800 }}>
                  Unlock Full Book &amp; Read All Pages →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core Capabilities</span>
            <h2 className="section-title">How {title} Works</h2>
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
  height: 46,
  borderRadius: 10,
  border: '1px solid #d1d5db',
  padding: '0 14px',
  fontSize: 14.5,
  fontFamily: 'inherit',
  color: '#16133a',
  background: '#ffffff',
  outline: 'none',
};
