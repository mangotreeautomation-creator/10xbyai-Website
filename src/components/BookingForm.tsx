'use client';
import { useState } from 'react';

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  revenue: string;
  ownership: string;
  constraint: string;
};

export default function BookingForm({ buttonLabel = 'Submit Application →' }: { buttonLabel?: string }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    revenue: '',
    ownership: '',
    constraint: '',
  });

  const update = (k: keyof FormState, v: string) => setForm((prev) => ({ ...prev, [k]: v }));

  if (submitted) {
    return (
      <div className="form-card" style={{ textAlign: 'center', padding: '52px 32px' }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 999,
            background: '#ffffff',
            color: '#152720',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            fontWeight: 800,
            marginBottom: 16,
          }}
        >
          ✓
        </div>
        <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>
          Thank You, {form.firstName || 'Founder'}!
        </h3>
        <p style={{ color: '#d8e2dc', fontSize: 15, maxWidth: 420, margin: '0 auto 20px', lineHeight: 1.65 }}>
          Your scaling application has been received. Our team at{' '}
          <strong style={{ color: '#fff' }}>hello@mangotreetechnology.com</strong> will reach out shortly with your next steps.
        </p>
        <div style={{ fontSize: 12.5, color: '#a2b3aa' }}>
          Submitted for: {form.company || 'Your Business'} • {form.revenue || 'Revenue pending'}
        </div>
      </div>
    );
  }

  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        if (step === 1) {
          setStep(2);
          return;
        }
        setSubmitted(true);
      }}
    >
      {/* Step Progress Bar (Acquisition.com style 2-step flow) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#d8e2dc' }}>
          Step {step} of 2
        </span>
        <span style={{ fontSize: 12, color: '#a2b3aa' }}>
          {step === 1 ? 'Your Details' : 'Business Profile'}
        </span>
      </div>
      <div style={{ width: '100%', height: 4, background: 'rgba(255,255,255,0.12)', borderRadius: 99, overflow: 'hidden', marginBottom: 22 }}>
        <div style={{ width: step === 1 ? '50%' : '100%', height: '100%', background: '#ffffff', borderRadius: 99, transition: 'width 260ms ease' }} />
      </div>

      {step === 1 ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 12 }}>
            <div>
              <label>First name *</label>
              <input required value={form.firstName} onChange={(e) => update('firstName', e.target.value)} placeholder="First name" />
            </div>
            <div>
              <label>Last name *</label>
              <input required value={form.lastName} onChange={(e) => update('lastName', e.target.value)} placeholder="Last name" />
            </div>
          </div>

          <label>Business email *</label>
          <input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@company.com" />

          <label>Phone number *</label>
          <input required value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91 98XXXXXXXX" />

          <button type="submit" className="btn-white" style={{ width: '100%', marginTop: 22, padding: '14px 20px' }}>
            Go To Step 2 →
          </button>
        </>
      ) : (
        <>
          <label>Company Name / Website *</label>
          <input required value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="e.g. Mango Tree Tech" />

          <label>Annual Business Revenue *</label>
          <select required value={form.revenue} onChange={(e) => update('revenue', e.target.value)}>
            <option value="">Please Select</option>
            <option value="Under $1M">Under $1M</option>
            <option value="$1M – $3M">$1M – $3M</option>
            <option value="$3M – $10M">$3M – $10M</option>
            <option value="$10M – $50M">$10M – $50M</option>
            <option value="$50M+">$50M+</option>
          </select>

          <label>Are you a solo owner or have partner(s)? *</label>
          <select required value={form.ownership} onChange={(e) => update('ownership', e.target.value)}>
            <option value="">Please Select</option>
            <option value="Solo Owner">Solo Owner</option>
            <option value="Have Partner(s)">Have Partner(s)</option>
          </select>

          <label>What is your biggest growth constraint right now? *</label>
          <select required value={form.constraint} onChange={(e) => update('constraint', e.target.value)}>
            <option value="">Please Select</option>
            <option value="Leads & Marketing">Leads &amp; Marketing</option>
            <option value="Sales & Follow-Ups">Sales &amp; Follow-Ups</option>
            <option value="Delivery & Operations">Delivery &amp; Operations</option>
            <option value="Team & Accountability">Team &amp; Accountability</option>
          </select>

          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
            <button type="button" className="btn-outline-light" onClick={() => setStep(1)} style={{ flex: '0 0 auto' }}>
              ← Back
            </button>
            <button type="submit" className="btn-white" style={{ flex: 1, padding: '14px 20px' }}>
              {buttonLabel}
            </button>
          </div>
        </>
      )}

      <p style={{ fontSize: 11.5, color: '#a2b3aa', marginTop: 14, lineHeight: 1.5, textAlign: 'center' }}>
        By submitting, you agree to our Privacy Statement and Terms &amp; Conditions.
      </p>
    </form>
  );
}
