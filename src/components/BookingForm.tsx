'use client';
import { useState } from 'react';

export default function BookingForm({ buttonLabel = 'Pay ₹999 & Book Your 1:1 Session →' }: { buttonLabel?: string }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="form-card" style={{ textAlign: 'center', padding: '44px 28px' }}>
        <div style={{ fontSize: 40, marginBottom: 10 }}>✓</div>
        <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Request Received</h3>
        <p style={{ color: '#d8e2dc', fontSize: 14.5 }}>
          Our team at <strong>hello@mangotreetechnology.com</strong> will confirm your slot on WhatsApp shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span style={{ fontSize: 44, fontWeight: 800, lineHeight: 1 }}>₹999</span>
        <span style={{ color: '#a2b3aa', textDecoration: 'line-through', fontSize: 16 }}>₹9,999</span>
      </div>
      <p style={{ color: '#d8e2dc', fontSize: 13, marginTop: 6, marginBottom: 14 }}>
        One-Time Access • No recurring fee • Instant confirmation
      </p>

      <label>Full Name</label>
      <input required placeholder="Your full name" />

      <label>Work Email</label>
      <input type="email" required placeholder="you@company.com" />

      <label>WhatsApp Number</label>
      <input required placeholder="+91 98XXXXXXXX" />

      <label>Monthly Revenue Range</label>
      <select defaultValue="₹10L – ₹50L / month">
        <option>Under ₹10L / month</option>
        <option>₹10L – ₹50L / month</option>
        <option>₹50L – ₹2Cr / month</option>
        <option>₹2Cr+ / month</option>
      </select>

      <button type="submit" className="btn-white" style={{ width: '100%', marginTop: 20, padding: '14px 20px' }}>
        {buttonLabel}
      </button>
    </form>
  );
}
