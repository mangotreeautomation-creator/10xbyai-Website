'use client';
import { useState } from 'react';
import ConnectedSystemDiagram from '@/components/ConnectedSystemDiagram';
import InteractiveFlipBook from '@/components/InteractiveFlipBook';
import AnimatedStats from '@/components/AnimatedStats';
import CountdownTimer from '@/components/CountdownTimer';

const DELIVERABLES = [
  {
    num: '01',
    title: 'Qualification Blueprint',
    desc: 'Pinpoint exactly why B2B enquiries go cold after day 2 and map the fast-recovery workflow.',
  },
  {
    num: '02',
    title: '5-Dept AI Roadmap',
    desc: 'Department-by-department rollout plan across Marketing, Sales, Production, Operations & HR.',
  },
  {
    num: '03',
    title: 'Exact ROI Audit',
    desc: 'Calculate your monthly profit leaks, saved founder hours, and expected 1x to 10x margin lift.',
  },
  {
    num: '04',
    title: 'Script Kit + Live Demo',
    desc: 'Ready-to-deploy AI Call & WhatsApp AI message scripts tailored to your real business.',
  },
];

export default function BusinessKundaliPage() {
  const [step, setStep] = useState<'form' | 'paid'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [company, setCompany] = useState('');

  return (
    <>
      {/* 1. Forest Green Hero — PPT Slide 12 Business Kundli ₹999 One-Time Session */}
      <section className="page-hero" style={{ paddingTop: 48, paddingBottom: 68 }}>
        <div className="container">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(243,193,207,0.35)',
              borderRadius: 999,
              padding: '6px 16px',
              fontSize: 11.5,
              fontWeight: 800,
              letterSpacing: '0.07em',
              color: '#c4b5fd',
              marginBottom: 18,
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: 99, background: '#a78bfa' }} />
            1:1 FOUNDER SESSION · ONE-TIME ACCESS · SAVE 90% TODAY
          </div>

          <h1 style={{ fontSize: 'clamp(30px, 4.8vw, 60px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.08, letterSpacing: '-0.03em', maxWidth: 960, margin: '0 auto 14px' }}>
            Decode Your Business Kundli
            <br />
            <span style={{ color: '#c4b5fd' }}>in a 45-Min 1:1 Session</span>
          </h1>
          <p style={{ fontSize: 'clamp(16px, 1.8vw, 20px)', color: '#ddd6fe', maxWidth: 740, margin: '0 auto 30px', lineHeight: 1.55 }}>
            We analyze your entire business to expose hidden profit leaks, performance gaps, and missed follow-ups — then give you the exact AI roadmap to scale 1x to 10x.
          </p>

          <a href="#checkout-999" className="btn-white" style={{ padding: '16px 42px', fontSize: 16, fontWeight: 800 }}>
            Book Your Business Kundli · ₹999 →
          </a>
          <CountdownTimer dark label="LIMITED 1:1 SLOTS OPEN" />
        </div>
      </section>

      {/* 2. Animated 5-Stats Strip */}
      <AnimatedStats />

      {/* 3. Main ₹999 Split Section: 4 Deliverables + Interactive Checkout Card */}
      <section id="checkout-999" className="section section-white" style={{ scrollMarginTop: 108 }}>
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 44, alignItems: 'start' }}>
            {/* Left: What You Unlock in 45 Minutes */}
            <div>
              <span className="eyebrow">What You Unlock in 45 Minutes</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 24 }}>
                4 Actionable Deliverables Built for Your Business
              </h2>
              <div className="grid-2" style={{ gap: 18, marginBottom: 22 }}>
                {DELIVERABLES.map((d) => (
                  <div
                    key={d.num}
                    style={{
                      background: '#ede9fe',
                      border: '1px solid #ddd6fe',
                      borderRadius: 16,
                      padding: '22px 20px',
                      boxShadow: '0 6px 18px rgba(15,14,42,0.04)',
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#4338ca', letterSpacing: '0.06em', marginBottom: 6 }}>
                      {d.num} · INCLUDED
                    </div>
                    <h3 style={{ fontSize: 18, fontWeight: 800, color: '#16133a', marginBottom: 8 }}>{d.title}</h3>
                    <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.55, margin: 0 }}>{d.desc}</p>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: 'linear-gradient(135deg, #4f46e5 0%, #0c0a20 100%)',
                  color: '#ffffff',
                  borderRadius: 16,
                  padding: '20px 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                  border: '1px solid rgba(243,193,207,0.28)',
                }}
              >
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#c4b5fd', letterSpacing: '0.07em' }}>INCLUDED LIFETIME BONUS</div>
                  <div style={{ fontSize: 17, fontWeight: 800, marginTop: 2 }}>Ready WhatsApp AI &amp; Voice AI Starter Scripts</div>
                </div>
                <span style={{ background: 'rgba(243,193,207,0.16)', color: '#c4b5fd', fontWeight: 800, fontSize: 13, padding: '6px 14px', borderRadius: 999 }}>
                  ₹0 / FOREVER
                </span>
              </div>
            </div>

            {/* Right: ₹999 One-Time Checkout Card */}
            <div
              id="sc-form"
              style={{
                background: '#ffffff',
                border: '2px solid #4f46e5',
                borderRadius: 22,
                padding: '30px 26px',
                boxShadow: '0 22px 54px rgba(15,14,42,0.12)',
              }}
            >
              {/* 3-Step Flow Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8, marginBottom: 22 }}>
                <div style={{ background: '#4f46e5', color: '#fff', borderRadius: 10, padding: '9px 8px', textAlign: 'center' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#c4b5fd' }}>STEP 01</div>
                  <div style={{ fontSize: 12.5, fontWeight: 800 }}>Pay ₹999</div>
                </div>
                <div style={{ background: '#ede9fe', color: '#16133a', borderRadius: 10, padding: '9px 8px', textAlign: 'center', border: '1px solid #ddd6fe' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#4b5563' }}>STEP 02</div>
                  <div style={{ fontSize: 12.5, fontWeight: 800 }}>Pick Slot</div>
                </div>
                <div style={{ background: '#ede9fe', color: '#16133a', borderRadius: 10, padding: '9px 8px', textAlign: 'center', border: '1px solid #ddd6fe' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#4b5563' }}>STEP 03</div>
                  <div style={{ fontSize: 12.5, fontWeight: 800 }}>Get Audit</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 18, paddingBottom: 16, borderBottom: '1px solid #ddd6fe' }}>
                <div>
                  <span style={{ fontSize: 15, color: '#9ca3af', textDecoration: 'line-through', marginRight: 8 }}>₹9,999</span>
                  <span style={{ fontSize: 40, fontWeight: 900, color: '#16133a', lineHeight: 1 }}>₹999</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#4338ca' }}>One-Time Access</div>
                  <div style={{ fontSize: 12, color: '#4b5563' }}>No recurring fee</div>
                </div>
              </div>

              {step === 'paid' ? (
                <div style={{ textAlign: 'center', padding: '24px 10px' }}>
                  <div style={{ width: 54, height: 54, borderRadius: 999, background: '#4338ca', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800, marginBottom: 14 }}>
                    ✓
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 800, color: '#16133a', marginBottom: 8 }}>
                    Booking Initiated, {name}!
                  </h3>
                  <p style={{ fontSize: 14.5, color: '#4b5563', lineHeight: 1.6, marginBottom: 18 }}>
                    Our team at <strong>10XbyAi</strong> has sent the ₹999 UPI / Razorpay payment link and calendar slot selector to <strong>{email}</strong> &amp; <strong>{phone}</strong>.
                  </p>
                  <button type="button" className="btn-outline" onClick={() => setStep('form')}>
                    Edit Details
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setStep('paid'); }} style={{ display: 'grid', gap: 12 }}>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name *" style={fieldStyle} />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Business Email *" style={fieldStyle} />
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: 10, height: 46, overflow: 'hidden', background: '#fff' }}>
                    <div style={{ display: 'flex', alignItems: 'center', padding: '0 12px', borderRight: '1px solid #e5e7eb', height: '100%', background: '#fafafa' }}>
                      <svg width="20" height="14" viewBox="0 0 24 16" aria-label="India" style={{ borderRadius: 2, boxShadow: '0 0 0 0.5px rgba(0,0,0,0.18)', display: 'block' }}>
                        <rect width="24" height="5.33" y="0" fill="#FF9933" />
                        <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
                        <rect width="24" height="5.33" y="10.67" fill="#138808" />
                        <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.65" />
                        <circle cx="12" cy="8" r="0.45" fill="#000080" />
                      </svg>
                    </div>
                    <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 WhatsApp Number *" style={{ border: 'none', outline: 'none', width: '100%', padding: '0 12px', fontSize: 14.5, fontFamily: 'inherit', color: '#16133a' }} />
                  </div>
                  <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company / Industry Name" style={fieldStyle} />
                  <button type="submit" className="btn-forest" style={{ width: '100%', padding: '16px 24px', fontSize: 15.5, fontWeight: 800, marginTop: 4 }}>
                    Pay ₹999 &amp; Book Your 1:1 Session →
                  </button>
                  <div style={{ textAlign: 'center', fontSize: 11.5, color: '#6b7280', marginTop: 2 }}>
                    INSTANT CONFIRMATION • 100% ACTIONABLE ROADMAP • UPI / CARDS / NETBANKING
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Business Kundali 28-Page Flipbook */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head" style={{ marginBottom: 24 }}>
            <span className="eyebrow">28-Page Field Guide</span>
            <h2 className="section-title">Read Business Kundali Inside</h2>
          </div>
          <InteractiveFlipBook
            title="Business Kundali"
            img="/images/books/covers/business-kundali.jpg"
            pagesDir="/images/books/kundali-pages"
            pageCount={28}
            unlocked={step === 'paid'}
            unlockTargetId="sc-form"
          />
        </div>
      </section>

      {/* 4. Full Animated Connected AI System Diagram */}
      <ConnectedSystemDiagram />
    </>
  );
}

const fieldStyle: React.CSSProperties = {
  width: '100%',
  minWidth: 0,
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
