'use client';
import { useState } from 'react';
import ConnectedSystemDiagram from '@/components/ConnectedSystemDiagram';
import AnimatedStats from '@/components/AnimatedStats';
import CountdownTimer from '@/components/CountdownTimer';

const DELIVERABLES = [
  {
    num: '01',
    title: '1:1 Profit Leak Audit',
    desc: 'Pinpoint exactly why B2B enquiries go cold after day 2 and where 25–35% margin is leaking.',
  },
  {
    num: '02',
    title: '5-Dept AI Blueprint',
    desc: 'Department-by-department AI Business Automation plan across Marketing, Sales, Ops, Accounts & HR.',
  },
  {
    num: '03',
    title: 'AI Call & WhatsApp Kit',
    desc: 'Ready-to-deploy <3s AI Call & WhatsApp AI follow-up scripts tailored to your real business.',
  },
  {
    num: '04',
    title: '100% Setup Adjustment',
    desc: 'Your ₹999 fee is adjusted 100% against any 10XbyAi deployment — zero wasted spend.',
  },
];

const SESSION_AGENDA = [
  'Direct 1-on-1 Founder Session — Sit personally with Sandeep Singh & 10XbyAi specialists (not a group webinar).',
  'Business Kundali + Complete AI Plan — Covers your Profit-Leak Audit, 5-Dept AI Roadmap, CRM & Script Kit.',
  '1x → 10x Execution Clarity — Leave knowing exact monthly leaks and which 10XbyAi workflow to launch in 3 days.',
];

export default function BusinessKundaliPage() {
  const [step, setStep] = useState<'form' | 'paid'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [company, setCompany] = useState('');

  return (
    <>
      {/* 1. Spacious 2-Column Executive Hero */}
      <section className="page-hero" style={{ paddingTop: 30, paddingBottom: 46 }}>
        <div className="container">
          <div className="cs-hero-split" style={{ alignItems: 'start' }}>
            <div className="cs-hero-copy" style={{ textAlign: 'left' }}>
              <span
                className="eyebrow eyebrow-light"
                style={{ display: 'inline-block', margin: '0 0 14px' }}
              >
                1:1 Founder Session • ₹999 One-Time
              </span>
              <h1 style={{ textAlign: 'left', margin: '0 0 16px', lineHeight: 1.1 }}>
                Spot Every Profit Leak. Scale Your Business 1x → 10x.
              </h1>
              <p style={{ textAlign: 'left', margin: '0 0 30px', maxWidth: 540, lineHeight: 1.68 }}>
                Book a focused 45-minute 1:1 Business Kundali strategy session with Sandeep Singh &amp; 10XbyAi engineers — get your company&apos;s exact profit-leak map and 3-day AI deployment plan.
              </p>

              <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                <a href="#sc-form" className="btn-white" style={{ padding: '15px 32px', fontSize: 15, fontWeight: 800 }}>
                  Book 1:1 Session @ ₹999 →
                </a>
                <span style={{ fontSize: 13.5, fontWeight: 700, color: '#c4b5fd' }}>
                  100% Adjusted Against Setup
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <div className="cs-hero-visual" style={{ width: '100%' }}>
                <img
                  src="/images/kundali-session-hero.jpg"
                  alt="10XbyAi 1:1 Founder Strategy Session"
                />
              </div>
              <div className="book-hero-timer-card" style={{ width: '100%', maxWidth: 'none', textAlign: 'center' }}>
                <CountdownTimer dark label="LIMITED 1:1 SLOTS CLOSING SOON" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Proof Strip */}
      <AnimatedStats />

      {/* 3. Everything Included in Your ₹999 1:1 Founder Session */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Everything Included @ ₹999</span>
            <h2 className="section-title">What You Get in Your 1:1 Founder Session</h2>
          </div>
          <div className="grid-4">
            {DELIVERABLES.map((d) => (
              <div key={d.num} className="card">
                <span style={{ fontSize: 20, fontWeight: 900, color: '#4f46e5', display: 'block', marginBottom: 6 }}>
                  {d.num}
                </span>
                <h3 style={{ fontSize: 16.5, marginBottom: 6 }}>{d.title}</h3>
                <p style={{ fontSize: 13.5, margin: 0 }}>{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Spacious ₹999 Checkout & Agenda Split */}
      <section className="section section-cream">
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
            <div>
              <span className="eyebrow" style={{ display: 'inline-block', margin: '0 0 10px' }}>1:1 Business Kundali • 10XbyAi</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                Your Personal 1-on-1 Business Kundali Session
              </h2>
              <p style={{ fontSize: 15.5, color: 'var(--sage)', lineHeight: 1.65, marginBottom: 22 }}>
                This is a dedicated 1-on-1 session where 10XbyAi builds a custom Business Kundali strictly around your company — exposing hidden profit leaks and mapping your fastest path to 1x → 10x scale.
              </p>

              <div style={{ display: 'grid', gap: 14, marginBottom: 24 }}>
                {SESSION_AGENDA.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      background: '#ffffff',
                      border: '1px solid #e9e5ff',
                      borderRadius: 14,
                      padding: '14px 16px',
                      fontSize: 14.5,
                      color: '#16133a',
                      fontWeight: 500,
                    }}
                  >
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: ₹999 One-Time Checkout Card */}
            <div
              id="sc-form"
              style={{
                scrollMarginTop: 108,
                background: '#ffffff',
                border: '2px solid #4f46e5',
                borderRadius: 22,
                padding: '28px 24px',
                boxShadow: '0 22px 54px rgba(15,14,42,0.12)',
              }}
            >
              <div style={{ background: '#4f46e5', color: '#fff', borderRadius: 10, padding: '10px 14px', textAlign: 'center', marginBottom: 18 }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: '#c4b5fd', letterSpacing: '0.06em' }}>1:1 BUSINESS KUNDALI SESSION</div>
                <div style={{ fontSize: 13.5, fontWeight: 800 }}>Book Your Private Audit @ ₹999</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 18, paddingBottom: 16, borderBottom: '1px solid #ddd6fe' }}>
                <div>
                  <span style={{ fontSize: 15, color: '#9ca3af', textDecoration: 'line-through', marginRight: 8 }}>₹9,999</span>
                  <span style={{ fontSize: 40, fontWeight: 900, color: '#16133a', lineHeight: 1 }}>₹999</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#4338ca' }}>One-Time Access</div>
                  <div style={{ fontSize: 12, color: '#4b5563' }}>100% adjusted on setup</div>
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
                    Edit Booking Details
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setStep('paid');
                  }}
                  style={{ display: 'grid', gap: 11 }}
                >
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name *" style={fieldStyle} />
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Work Email *" style={fieldStyle} />
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: 10, height: 46, background: '#fff', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', alignItems: 'center', padding: '0 12px', borderRight: '1px solid #e5e7eb', height: '100%', background: '#fafafa' }}>
                      <svg width="22" height="15" viewBox="0 0 24 16" aria-label="India" style={{ borderRadius: 2, boxShadow: '0 0 0 0.5px rgba(0,0,0,0.18)', display: 'block' }}>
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

      {/* 5. Full Animated Connected AI System Diagram */}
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
