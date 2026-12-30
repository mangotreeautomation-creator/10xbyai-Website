'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SCALING_LESSONS, ScalingLesson } from '@/data/scalingRoadmap';

export default function ScalingRoadmapCourse({
  initialSlug,
  lessons = SCALING_LESSONS,
  courseTitle = 'THE SCALING ROADMAP',
  breadcrumbLabel = 'The $100M Scaling Roadmap',
}: {
  initialSlug: string;
  lessons?: ScalingLesson[];
  courseTitle?: string;
  breadcrumbLabel?: string;
}) {
  const initialIdx = Math.max(0, lessons.findIndex((l) => l.slug === initialSlug));
  const [activeIdx, setActiveIdx] = useState(initialIdx);
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState('');

  const lesson: ScalingLesson = lessons[activeIdx];
  const prevLesson = activeIdx > 0 ? lessons[activeIdx - 1] : null;
  const nextLesson = activeIdx < lessons.length - 1 ? lessons[activeIdx + 1] : null;

  const selectLesson = (idx: number) => {
    setActiveIdx(idx);
    const slug = lessons[idx].slug;
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/training/${slug}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Forest Green Banner */}
      <section className="page-hero" style={{ paddingTop: 34, paddingBottom: 42 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, letterSpacing: '0.08em', color: '#ddd6fe', marginBottom: 10, textTransform: 'uppercase' }}>
            {lesson.eyebrow}
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4.2vw, 52px)', fontWeight: 800, color: '#ffffff', lineHeight: 1.08, letterSpacing: '-0.025em', maxWidth: 1040, margin: '0 auto 12px' }}>
            {lesson.headline}
          </h1>
          <p style={{ fontSize: 16, color: '#ddd6fe', maxWidth: 740, margin: '0 auto', lineHeight: 1.55 }}>
            {lesson.sub}
          </p>
        </div>
      </section>

      {/* Main 3-Column Interactive Course Workspace */}
      <section className="section section-cream" style={{ paddingTop: 34, paddingBottom: 64 }}>
        <div className="container">
          <div className="roadmap-3col">
            {/* LEFT SIDEBAR: All 13 Clickable Lessons */}
            <aside className="roadmap-sidebar">
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', color: '#4f46e5', marginBottom: 12, padding: '0 6px' }}>
                {courseTitle}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {lessons.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => selectLesson(idx)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        width: '100%',
                        textAlign: 'left',
                        padding: '9px 10px',
                        borderRadius: 10,
                        border: active ? '1px solid #4f46e5' : '1px solid transparent',
                        background: active ? 'rgba(79,70,229,0.1)' : 'transparent',
                        color: active ? '#16133a' : '#4b5563',
                        fontWeight: active ? 700 : 500,
                        fontSize: 14,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        transition: 'background 140ms ease',
                      }}
                    >
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 7,
                          flexShrink: 0,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 11.5,
                          fontWeight: 800,
                          background: active ? '#4f46e5' : '#f5f3ff',
                          color: active ? '#ffffff' : '#16133a',
                        }}
                      >
                        {item.badge}
                      </span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                href="/workshop-4b#sc-form"
                className="btn-forest"
                style={{ width: '100%', marginTop: 16, padding: '12px 14px', fontSize: 12.5, textAlign: 'center', whiteSpace: 'normal', lineHeight: 1.3 }}
              >
                Explore In-Person Workshop
                <br />
                at 10XbyAi HQ
              </Link>
            </aside>

            {/* CENTER: Active Video Player + Back/Next + Summary */}
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: '#0c0a20',
                  border: '1px solid rgba(15,14,42,0.18)',
                  boxShadow: '0 20px 48px rgba(15,14,42,0.14)',
                }}
              >
                <iframe
                  key={lesson.muxId}
                  src={`https://player.mux.com/${lesson.muxId}`}
                  title={lesson.headline}
                  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
                <div>
                  <div style={{ fontSize: 12, color: '#4b5563', marginBottom: 2 }}>Free lesson from 10XbyAi</div>
                  <h2 style={{ fontSize: 24, fontWeight: 800, color: '#16133a', margin: 0 }}>{lesson.label}</h2>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {prevLesson && (
                    <button
                      type="button"
                      onClick={() => selectLesson(activeIdx - 1)}
                      className="btn-outline"
                      style={{ padding: '10px 18px', fontSize: 13.5 }}
                    >
                      ← Back
                    </button>
                  )}
                  {nextLesson && (
                    <button
                      type="button"
                      onClick={() => selectLesson(activeIdx + 1)}
                      className="btn-forest"
                      style={{ padding: '10px 20px', fontSize: 13.5 }}
                    >
                      Next: {nextLesson.label} →
                    </button>
                  )}
                </div>
              </div>

              <Link
                href="/workshop-4b#sc-form"
                className="btn-forest"
                style={{ width: '100%', marginTop: 18, padding: '15px 24px', fontSize: 15, fontWeight: 800 }}
              >
                Get My Personalized 10XbyAi Roadmap →
              </Link>

              <div style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 16, padding: '22px 24px', marginTop: 18 }}>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: '#16133a', marginBottom: 8 }}>About this lesson</h3>
                <p style={{ fontSize: 15, color: '#4b5563', lineHeight: 1.65, margin: 0 }}>{lesson.sub}</p>
              </div>
            </div>

            {/* RIGHT SIDEBAR: Sticky Full Lead Form */}
            <aside className="roadmap-form-card">
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: '0.08em', color: '#4f46e5', marginBottom: 6 }}>
                  {lesson.slug === 'free-bonus' ? 'FREE BONUS APPLICATION' : 'BUSINESS OWNERS'}
                </div>
                <h3 style={{ fontSize: 17.5, fontWeight: 800, color: '#16133a', lineHeight: 1.3, margin: 0 }}>
                  Tell Us Your Story and Get a Chance to Come out to 10XbyAi HQ
                </h3>
              </div>

              {submitted ? (
                <div style={{ textAlign: 'center', padding: '28px 12px' }}>
                  <div style={{ width: 46, height: 46, borderRadius: 999, background: '#4f46e5', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, marginBottom: 12 }}>✓</div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: '#16133a', marginBottom: 6 }}>Request Received, {firstName}.</div>
                  <div style={{ fontSize: 13.5, color: '#4b5563' }}>Our team will reach out shortly to confirm your workshop options.</div>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: 'grid', gap: 11 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 8 }}>
                    <div>
                      <label style={labelStyle}>First name*</label>
                      <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name" style={fieldStyle} />
                    </div>
                    <div>
                      <label style={labelStyle}>Last name*</label>
                      <input required placeholder="Last name" style={fieldStyle} />
                    </div>
                  </div>

                  <div>
                    <input required type="email" placeholder="Step 1 of 2: Enter your email*" style={fieldStyle} />
                  </div>

                  <div>
                    <label style={labelStyle}>Phone number*</label>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d1d5db', borderRadius: 8, height: 42, overflow: 'hidden', background: '#fff' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 9px', borderRight: '1px solid #e5e7eb', height: '100%', background: '#fafafa', flexShrink: 0, fontSize: 11.5, fontWeight: 600, color: '#16133a' }}>
                        <svg width="18" height="12" viewBox="0 0 24 16" aria-label="India" style={{ borderRadius: 2, boxShadow: '0 0 0 0.5px rgba(0,0,0,0.18)', display: 'block' }}>
                          <rect width="24" height="5.33" y="0" fill="#FF9933" />
                          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
                          <rect width="24" height="5.33" y="10.67" fill="#138808" />
                          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.65" />
                          <circle cx="12" cy="8" r="0.45" fill="#000080" />
                        </svg>
                        <span>India</span>
                      </div>
                      <input required defaultValue="+91 " placeholder="+91" style={{ border: 'none', outline: 'none', width: '100%', minWidth: 0, padding: '0 10px', fontSize: 13.5, fontFamily: 'inherit', color: '#16133a' }} />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Annual Business Revenue*</label>
                    <select required defaultValue="" style={fieldStyle}>
                      <option value="" disabled>Please Select</option>
                      <option>Under $250K</option>
                      <option>$250K – $500K</option>
                      <option>$500K – $1M</option>
                      <option>$1M – $3M</option>
                      <option>$3M – $5M</option>
                      <option>$5M – $10M</option>
                      <option>$10M – $25M</option>
                      <option>$25M+</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>Are you a solo owner or have a partner(s)?*</label>
                    <select required defaultValue="" style={fieldStyle}>
                      <option value="" disabled>Please Select</option>
                      <option>Solo owner</option>
                      <option>Have partner(s)</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>How long ago did you first hear of 10XbyAi?*</label>
                    <select required defaultValue="" style={fieldStyle}>
                      <option value="" disabled>Please Select</option>
                      <option>Less than 1 month</option>
                      <option>1 – 6 months</option>
                      <option>6 – 12 months</option>
                      <option>1 – 2 years</option>
                      <option>2+ years</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-forest" style={{ width: '100%', padding: '13px 16px', fontSize: 14, marginTop: 4 }}>
                    Submit Request →
                  </button>

                  <p style={{ fontSize: 10, color: '#6b7280', lineHeight: 1.48, margin: '2px 0 0' }}>
                    By providing your information today, you are giving consent for us or our partners to contact you by mail, phone, text, or email using automated telephone dialing systems to the data provided, even if the phone number is present on a state or national Do Not Call list. You further consent to receiving AI-generated autodialed and/or artificial or prerecorded voice calls or texts. We do not sell your personal information to other companies, and you can withdraw consent at any time. Consent is not a condition of any purchase. By submitting this form, you agree to our{' '}
                    <Link href="/privacy-policy" style={{ color: '#4f46e5', fontWeight: 600 }}>Privacy Policy</Link> and{' '}
                    <Link href="/terms" style={{ color: '#4f46e5', fontWeight: 600 }}>Terms of Service</Link>.
                  </p>
                </form>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: '#16133a',
  marginBottom: 4,
  lineHeight: 1.3,
};

const fieldStyle: React.CSSProperties = {
  width: '100%',
  minWidth: 0,
  boxSizing: 'border-box',
  height: 42,
  borderRadius: 8,
  border: '1px solid #d1d5db',
  padding: '0 12px',
  fontSize: 13.5,
  fontFamily: 'inherit',
  color: '#16133a',
  background: '#ffffff',
  outline: 'none',
};
