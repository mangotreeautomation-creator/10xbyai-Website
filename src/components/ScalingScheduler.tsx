'use client';
import { useEffect, useMemo, useState } from 'react';

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '2:00 PM', '3:30 PM', '5:00 PM', '6:30 PM'];

export default function ScalingScheduler() {
  const [step, setStep] = useState<'form' | 'calendar' | 'done'>('form');
  const [phone, setPhone] = useState('+91 ');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hash === '#sc-bk' || window.location.hash === '#sc-form') {
      const scrollToForm = () => {
        const el = document.getElementById('sc-form');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      const t = window.setTimeout(scrollToForm, 120);
      return () => window.clearTimeout(t);
    }
  }, []);

  const today = new Date();
  const year = today.getFullYear();
  const monthIdx = today.getMonth();
  const monthLabel = today.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const firstWeekday = new Date(year, monthIdx, 1).getDay();
  const minDay = today.getDate();

  const calendarCells = useMemo(() => {
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [firstWeekday, daysInMonth]);

  if (step === 'done') {
    return (
      <div style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 20, padding: '48px 32px', textAlign: 'center', boxShadow: '0 12px 36px rgba(15,14,42,0.06)' }}>
        <div style={{ width: 52, height: 52, borderRadius: 999, background: '#4f46e5', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, marginBottom: 16 }}>
          ✓
        </div>
        <h3 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: '#16133a', marginBottom: 8 }}>
          You&apos;re Booked, {firstName}.
        </h3>
        <p style={{ fontSize: 14.5, color: '#4b5563', lineHeight: 1.6, marginBottom: 20 }}>
          Scheduled for{' '}
          <strong style={{ color: '#16133a' }}>
            {selectedDay} {monthLabel} at {selectedSlot}
          </strong>
          . Confirmation sent to <strong style={{ color: '#16133a' }}>{phone}</strong>.
        </p>
        <button type="button" className="btn-outline" onClick={() => { setStep('form'); setSelectedDay(null); setSelectedSlot(null); }}>
          Book Another Time
        </button>
      </div>
    );
  }

  return (
    <div id="sc-form" style={{ scrollMarginTop: 108, width: '100%', minWidth: 0, boxSizing: 'border-box', background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 22, padding: 16, boxShadow: '0 16px 44px rgba(15,14,42,0.06)' }}>
      {/* Top Heading Card (matches acquisition.com #sc-bk exact hierarchy) */}
      <div style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 14, padding: '20px 24px', marginBottom: 14, boxShadow: '0 6px 20px rgba(15,14,42,0.04)' }}>
        <h3 style={{ fontSize: 21, fontWeight: 700, letterSpacing: '-0.02em', color: '#16133a', marginBottom: 4 }}>
          Pick a time below
        </h3>
        <p style={{ fontSize: 14, color: '#4b5563', margin: 0, lineHeight: 1.5 }}>
          Choose a slot for a short call with our team to see if you&apos;re a fit and confirm your seat.
        </p>
      </div>

      {/* Embedded Form + Calendar Card */}
      <div className="scheduler-inner-card" style={{ border: '1px solid #e6e8ec', borderRadius: 14, padding: '20px 18px 24px', background: '#ffffff', minWidth: 0, maxWidth: '100%', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, paddingBottom: 14, marginBottom: 18, borderBottom: '1px solid #eff0f2', fontSize: 12.5, fontWeight: 500 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: step === 'form' ? '#16133a' : '#8b928e', fontWeight: step === 'form' ? 600 : 500 }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: step === 'form' ? '#4f46e5' : '#d1d5d2' }} />
            Fill out the form
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: step === 'calendar' ? '#16133a' : '#8b928e', fontWeight: step === 'calendar' ? 600 : 500 }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: step === 'calendar' ? '#4f46e5' : '#d1d5d2' }} />
            Book your event
          </span>
        </div>

        <h4 style={{ fontSize: 17.5, fontWeight: 600, letterSpacing: '-0.01em', color: '#16133a', marginBottom: 4 }}>
          10XbyAi 1-Day AI Scaling Workshop
        </h4>
        <p style={{ fontSize: 13.5, color: '#4b5563', marginBottom: 14 }}>
          Apply for your seat — let&apos;s map your profit leaks and 1x–10x AI Business Automation plan.
        </p>

        {step === 'form' && (
          <form onSubmit={(e) => { e.preventDefault(); setStep('calendar'); }} style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
            <div style={{ fontSize: 13, color: '#4b5563' }}>
              Book a call below to see if you are a fit.
            </div>

            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #c9ced2', borderRadius: 8, height: 44, background: '#fff', overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px', borderRight: '1px solid #e5e7eb', height: '100%', background: '#fafafa' }}>
                {/* Crisp inline SVG Indian Tricolor Flag (works on Windows Chrome!) */}
                <svg width="22" height="15" viewBox="0 0 24 16" aria-label="India" style={{ borderRadius: 2, boxShadow: '0 0 0 0.5px rgba(0,0,0,0.18)', display: 'block' }}>
                  <rect width="24" height="5.33" y="0" fill="#FF9933" />
                  <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
                  <rect width="24" height="5.33" y="10.67" fill="#138808" />
                  <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.65" />
                  <circle cx="12" cy="8" r="0.45" fill="#000080" />
                </svg>
              </div>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91"
                style={{ border: 'none', outline: 'none', width: '100%', padding: '0 14px', fontSize: 14.5, fontFamily: 'inherit', color: '#16133a' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 10 }}>
              <input
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name *"
                style={{ width: '100%', minWidth: 0, boxSizing: 'border-box', border: '1px solid #d1d5db', borderRadius: 8, padding: '0 12px', height: 42, fontSize: 13.5, fontFamily: 'inherit', color: '#16133a', outline: 'none' }}
              />
              <input
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name *"
                style={{ width: '100%', minWidth: 0, boxSizing: 'border-box', border: '1px solid #d1d5db', borderRadius: 8, padding: '0 12px', height: 42, fontSize: 13.5, fontFamily: 'inherit', color: '#16133a', outline: 'none' }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                border: 'none',
                borderRadius: 8,
                height: 44,
                marginTop: 2,
                background: '#4f46e5',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'background 160ms ease',
              }}
            >
              Continue ›
            </button>

            <p style={{ fontSize: 11.5, color: '#6b7280', lineHeight: 1.45, margin: '2px 0 0' }}>
              By entering your information, you consent to your data being saved under our Invitee Terms and Privacy Policy.
            </p>
          </form>
        )}

        {/* Calendar Grid */}
        <div style={{ position: 'relative', paddingTop: 14, borderTop: '1px solid #eff0f2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 14.5, fontWeight: 600, color: step === 'form' ? '#9ca3af' : '#16133a' }}>{monthLabel}</span>
            <div style={{ display: 'flex', gap: 6, color: '#9ca3af', fontSize: 14 }}>
              <span style={{ border: '1px solid #e5e7eb', borderRadius: 6, padding: '1px 8px' }}>‹</span>
              <span style={{ border: '1px solid #e5e7eb', borderRadius: 6, padding: '1px 8px' }}>›</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4, textAlign: 'center', marginBottom: 6 }}>
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => (
              <div key={d} style={{ fontSize: 10.5, fontWeight: 600, color: '#9ca3af', letterSpacing: '0.03em' }}>{d}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4, opacity: step === 'form' ? 0.55 : 1, pointerEvents: step === 'form' ? 'none' : 'auto' }}>
            {calendarCells.map((day, idx) => {
              if (!day) return <div key={`e-${idx}`} />;
              const disabled = day < minDay;
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => { setSelectedDay(day); setSelectedSlot(null); }}
                  style={{
                    height: 34,
                    minWidth: 0,
                    padding: 0,
                    borderRadius: 8,
                    border: active ? '1.5px solid #4f46e5' : '1px solid transparent',
                    background: active ? '#4f46e5' : disabled ? 'transparent' : 'rgba(79, 70, 229, 0.08)',
                    color: active ? '#fff' : disabled ? '#cbd0cd' : '#4f46e5',
                    fontWeight: active ? 700 : 500,
                    fontSize: 13,
                    cursor: disabled ? 'default' : 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {step === 'form' && (
            <div style={{ position: 'absolute', inset: '42px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 10, padding: '12px 18px', fontSize: 13, fontWeight: 500, color: '#16133a', boxShadow: '0 10px 28px rgba(0,0,0,0.08)', textAlign: 'center', lineHeight: 1.4 }}>
                Please fill out the form before
                <br />
                choosing your time slot.
              </div>
            </div>
          )}
        </div>

        {step === 'calendar' && selectedDay && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid #eff0f2' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#16133a', marginBottom: 10 }}>
              Select a time on {selectedDay} {monthLabel}:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
              {TIME_SLOTS.map((slot) => {
                const picked = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    style={{
                      padding: '10px 6px',
                      borderRadius: 8,
                      border: picked ? '1.5px solid #4f46e5' : '1px solid #d1d5db',
                      background: picked ? '#4f46e5' : '#ffffff',
                      color: picked ? '#fff' : '#16133a',
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            {selectedSlot && (
              <button type="button" onClick={() => setStep('done')} style={{ width: '100%', border: 'none', borderRadius: 8, height: 44, marginTop: 14, background: '#4f46e5', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                Confirm {selectedDay} {monthLabel} • {selectedSlot} →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
