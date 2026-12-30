'use client';
import { useState } from 'react';

export default function OffersWaitlistForm() {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState('');

  if (submitted) {
    return (
      <div style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 20, padding: '44px 32px', textAlign: 'center', maxWidth: 680, margin: '0 auto', boxShadow: '0 14px 36px rgba(15,14,42,0.06)' }}>
        <div style={{ width: 52, height: 52, borderRadius: 999, background: '#4f46e5', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, marginBottom: 14 }}>✓</div>
        <h3 style={{ fontSize: 22, fontWeight: 800, color: '#16133a', marginBottom: 8 }}>You&apos;re on the waitlist, {firstName || 'Founder'}.</h3>
        <p style={{ fontSize: 15, color: '#4b5563', margin: 0 }}>When the next Offers Workshop date opens, our team will reach out in priority order.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      style={{
        background: '#ffffff',
        border: '1px solid #ddd6fe',
        borderRadius: 22,
        padding: '32px 28px',
        maxWidth: 760,
        margin: '0 auto',
        display: 'grid',
        gap: 14,
        boxShadow: '0 16px 42px rgba(15,14,42,0.06)',
        textAlign: 'left',
      }}
    >
      <div className="grid-2" style={{ gap: 14 }}>
        <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" style={inputStyle} />
        <input required placeholder="Last Name" style={inputStyle} />
      </div>
      <div className="grid-2" style={{ gap: 14 }}>
        <input required type="email" placeholder="Email*" style={inputStyle} />
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: 10, height: 46, overflow: 'hidden', background: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '0 12px', borderRight: '1px solid #e5e7eb', height: '100%', background: '#fafafa' }}>
            <svg width="22" height="15" viewBox="0 0 24 16" aria-label="India" style={{ borderRadius: 2, boxShadow: '0 0 0 0.5px rgba(0,0,0,0.18)', display: 'block' }}>
              <rect width="24" height="5.33" y="0" fill="#FF9933" />
              <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
              <rect width="24" height="5.33" y="10.67" fill="#138808" />
              <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.65" />
              <circle cx="12" cy="8" r="0.45" fill="#000080" />
            </svg>
          </div>
          <input required defaultValue="+91 " placeholder="Mobile Phone*" style={{ border: 'none', outline: 'none', width: '100%', padding: '0 14px', fontSize: 14.5, fontFamily: 'inherit', color: '#16133a' }} />
        </div>
      </div>
      <div className="grid-2" style={{ gap: 14 }}>
        <input placeholder="Business Name" style={inputStyle} />
        <select defaultValue="" style={inputStyle}>
          <option value="" disabled>Annual Business Revenue</option>
          <option>$250K – $1M</option>
          <option>$1M – $5M</option>
          <option>$5M – $10M</option>
          <option>$10M – $25M</option>
          <option>$25M+</option>
        </select>
      </div>
      <button type="submit" className="btn-forest" style={{ width: '100%', padding: '16px 24px', fontSize: 15, fontWeight: 800, marginTop: 4 }}>
        HOLD MY SPOT IN LINE →
      </button>
    </form>
  );
}

const inputStyle: React.CSSProperties = {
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
