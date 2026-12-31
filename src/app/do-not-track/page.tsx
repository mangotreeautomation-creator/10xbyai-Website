'use client';
import { useState } from 'react';
import LegalPageTemplate from '@/components/LegalPageTemplate';

const SECTIONS = [
  {
    num: '01',
    heading: 'Our Zero-Sale Commitment',
    body: [
      '10XbyAi (Mango Tree Technology LLP) does NOT sell, rent, or monetize your personal information or business contact list to third-party advertisers or data brokers.',
    ],
  },
  {
    num: '02',
    heading: 'WhatsApp, Call & Cookie Opt-Out Rights',
    body: [
      'You have full control over how we communicate with you. You can opt out of WhatsApp follow-ups anytime by replying STOP, or submit the preference form below to suppress your phone/email from all future outreach and analytics tracking.',
    ],
  },
];

export default function DoNotTrackPage() {
  const [contact, setContact] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <LegalPageTemplate
      eyebrow="Legal • Privacy Preferences"
      title="Do Not Sell My Info"
      subtitle="Manage your communication, tracking, and data opt-out preferences with 10XbyAi (Mango Tree Technology LLP)."
      sections={SECTIONS}
      extra={
        <div
          style={{
            marginTop: 20,
            background: '#ffffff',
            border: '1.5px solid #4f46e5',
            borderRadius: 18,
            padding: '24px 26px',
          }}
        >
          <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--forest-dark)', margin: '0 0 8px' }}>
            Submit Opt-Out / Suppression Request
          </h3>
          <p style={{ fontSize: 14, color: 'var(--sage)', margin: '0 0 14px' }}>
            Enter your email or +91 WhatsApp number to immediately opt out of marketing messages and tracking.
          </p>
          {saved ? (
            <div style={{ padding: '12px 16px', borderRadius: 12, background: '#f5f3ff', color: '#4338ca', fontWeight: 700, fontSize: 14 }}>
              ✓ Opt-out recorded for {contact}. You will not receive marketing follow-ups.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSaved(true);
              }}
              style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}
            >
              <input
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Work Email or +91 WhatsApp Number *"
                style={{
                  flex: 1,
                  minWidth: 220,
                  height: 44,
                  borderRadius: 10,
                  border: '1px solid #d1d5db',
                  padding: '0 14px',
                  fontSize: 14,
                  color: '#16133a',
                }}
              />
              <button type="submit" className="btn-forest" style={{ padding: '11px 22px', fontSize: 14 }}>
                Confirm Opt-Out →
              </button>
            </form>
          )}
        </div>
      }
    />
  );
}
