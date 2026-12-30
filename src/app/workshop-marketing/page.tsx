import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import ScalingScheduler from '@/components/ScalingScheduler';
import FaqAccordion from '@/components/FaqAccordion';
import CountdownTimer from '@/components/CountdownTimer';

const COMMUNITY_LEFT = [
  { src: '/images/marketing/mw5-taysia.webp', alt: 'Taysia Brayshaw: revenue up 188% year over year after the Marketing Workshop' },
  { src: '/images/marketing/mw5-jonathan.webp', alt: 'Jonathan St-Marseille: 45k in sales in 7 days after the Marketing Workshop' },
  { src: '/images/marketing/mw5-george.webp', alt: 'George Paladichuk: 300% increase in leads after the Marketing Workshop' },
];

const COMMUNITY_RIGHT = [
  { src: '/images/marketing/mw5-matt.webp', alt: 'Matt Temmen: ROAS from 2.21 to 5.38 year over year' },
  { src: '/images/marketing/mw5-kara.webp', alt: 'Kara Consigli: YouTube views up 19x in 28 days' },
  { src: '/images/marketing/mw5-sean.webp', alt: 'Sean Tipping: Marketing Workshop feedback' },
];

const RIGHT_NOW = [
  'You built the business on referrals and word of mouth.',
  'Leads are up one week, down the next, and you can’t explain why.',
  'You post content, it gets views, and almost none turns into customers.',
  'You can’t tell which platform actually made the sale.',
  'Content stops the second you get busy.',
  'Your ads used to produce, and now lead quality has dropped off.',
];

const AFTER_WORKSHOP = [
  'You have a consistent flow of leads, not just referrals.',
  'You know why leads come in, so you can turn them up.',
  'You post content, you know what works, and it drives revenue.',
  'You know which platform made the sale.',
  'Your content keeps going without you on camera.',
  'You know how to turn the content that works into ads that produce.',
];

const CASE_STUDIES = [
  { name: 'Keys Roofing', img: '/images/marketing/m_03_6a9cba4e419d58e6bb12826b_keys-ro.jpg', rev: '$1,630,548', profit: '$841,128', note: 'in 90 days.' },
  { name: 'Utopia Experience', img: '/images/marketing/m_04_6a9cba4e50eff8e07946bd50_joey-go.jpg', rev: '$2,786,004', profit: null, note: 'in 90 days. Final profit figure pending.' },
  { name: 'Flexdolly Moving', img: '/images/marketing/m_05_6a9cba4e37608b7328459e42_nas-ela.jpg', rev: '$671,400', profit: '$495,972', note: 'in 90 days.' },
  { name: 'Hi Mama Coaching', img: '/images/marketing/m_06_6a9cba4e460c8c8ac56fd989_hi-mama.jpg', rev: '$917,904', profit: '$456,984', note: 'in 90 days.' },
  { name: 'Secret Sticker Society', img: '/images/marketing/m_07_6a9cba4ed2d288f717db1828_mim-jen.jpg', rev: '$759,996', profit: '$441,816', note: 'in 90 days.' },
  { name: 'Smile Magic Dentistry', img: '/images/marketing/m_08_6a9cba4fd8e53577ddf9665f_hasee-n.jpg', rev: '$1,194,324', profit: '$719,400', note: 'in 90 days.' },
];

const FOUR_PARTS = [
  { title: 'Volume', desc: 'Enough new creative to actually compete. A few posts a week loses to businesses shipping hundreds.' },
  { title: 'Feedback', desc: 'Knowing what’s working. See which content and platform produce customers, so every budget call has a reason.' },
  { title: 'Conversion', desc: 'Content that turns attention into customers, not just views. Topics picked against what people actually buy.' },
  { title: 'Independence', desc: 'An engine that runs without you. Not dependent on you being on camera or in the approval queue.' },
];

const MARKETING_VID_TESTIMONIALS = [
  'EcaKtQCyjEl8R3EG',
  'ajmB1B5NRhZySq9R',
  'uDUvyg9FKYl9RgXY',
  'ZqaopzidnrUr0Fqk',
  'fQTYU0kOQzqxwbgv',
  'mBlYWYv0vRs7s1WE',
  '6gUzcfjSGMf5bS7l',
];

const DAY1_ITEMS = [
  'The four parts of a predictable marketing engine end to end.',
  'How to pick the single highest-leverage acquisition channel for your stage.',
  'How to build high-volume creative systems that turn attention into revenue.',
  'Exact attribution frameworks so every dollar and rupee of spend has a clear ROI.',
];

const DAY2_ITEMS = [
  { label: 'Content & Creative', desc: 'Build repeatable hooks and scripts your team ships without you.' },
  { label: 'Paid Acquisition', desc: 'Scale winning creatives with clear CAC and payback rules.' },
  { label: 'Lead Capture', desc: 'Turn traffic into qualified booked calls consistently.' },
  { label: 'Attribution', desc: 'Track which platform actually drove the closed revenue.' },
  { label: 'Team & Execution', desc: 'Hand off approvals and production so you stay out of the queue.' },
];

const MILESTONES = [
  { tag: 'B2B & Portfolio', stat: '$250M+ / yr', title: '10XbyAi Portfolio Companies', desc: 'Annual revenue across operating companies running these exact marketing frameworks.' },
  { tag: 'Books & Content', stat: '$106M', title: 'The $100M Book Series', desc: 'Guinness World Record launch weekend across Offers, Leads, and Money Models.' },
  { tag: 'Platform Scale', stat: '30M+ Users', title: 'Global Growth Infrastructure', desc: 'B2C & B2B systems proven past $100,000,000+ across multiple markets.' },
];

const INCLUDED_ITEMS = [
  'Day 1: the marketing engine end to end, the way we run it in our portfolio',
  'Day 2: small group sessions by revenue size, tailored to your marketing stack',
  'Find the part of your engine that’s leaking and know what to fix first',
  'Be in a room of 100 business owners at your level',
  'Take home a packet of key takeaways, strategies, and your next steps',
];

const INDUSTRIES = [
  'Home services and trades',
  'Construction and home building',
  'Real estate and housing',
  'Industrial, manufacturing, and equipment',
  'Logistics and distribution',
  'Healthcare and medical',
  'Health, wellness, and fitness',
  'Legal',
  'Financial services and accounting',
  'Technology and software',
  'Marketing and media',
  'Education',
  'Coaching and consulting',
  'Engineering and professional services',
  'Automotive',
  'Hospitality and consumer',
  'Nonprofit',
  'Business-to-government',
  'B2B services',
  'And many more',
];

const MARKETING_FAQS = [
  { q: 'Who is the 10XbyAi Marketing Workshop for?', a: 'Business owners doing over $1M a year who already have a working offer and want predictable, scalable lead flow without relying only on referrals.' },
  { q: 'What happens in the 2 days?', a: 'Day 1 covers the complete marketing engine (Volume, Feedback, Conversion, Independence). Day 2 breaks into small revenue-grouped advisor sessions tailored to your marketing stack.' },
  { q: 'Do I need to be on camera or run ads myself?', a: 'No. You leave with systems your team executes consistently without bottlenecking on the founder.' },
  { q: 'How do I reserve a seat?', a: 'Fill out the booking form above and choose a slot for a short call with our team to confirm your fit and seat.' },
];

export default function MarketingWorkshopPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="page-hero" style={{ paddingTop: 48, paddingBottom: 64 }}>
        <div className="container">
          <h1 style={{ lineHeight: 1.06, marginBottom: 28, maxWidth: 'none' }}>
            <span style={{ display: 'block', color: '#ffffff', fontSize: 'clamp(34px, 5.6vw, 72px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04, marginBottom: 10 }}>
              Stop Losing Leads You Paid For:
            </span>
            <span style={{ display: 'block', color: '#f2f5f3', fontSize: 'clamp(19px, 2.7vw, 34px)', fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.24, maxWidth: 840, margin: '0 auto' }}>
              Find where marketing leaks profit — and build an AI engine that fills your calendar.
            </span>
          </h1>

          {/* Banner Card + Dates Bar */}
          <div style={{ maxWidth: 920, margin: '0 auto 28px', borderRadius: 18, overflow: 'hidden', background: '#ffffff', boxShadow: '0 24px 60px rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.18)' }}>
            <div className="grid-2" style={{ gap: 0, alignItems: 'stretch' }}>
              <div style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #0c0a20 100%)', padding: '34px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'left' }}>
                <div style={{ fontSize: 'clamp(28px, 3.6vw, 42px)', fontWeight: 900, lineHeight: 1.0, color: '#ffffff', letterSpacing: '-0.02em' }}>MARKETING</div>
                <div style={{ fontSize: 'clamp(28px, 3.6vw, 42px)', fontWeight: 900, lineHeight: 1.05, color: '#ddd6fe', letterSpacing: '-0.02em', marginBottom: 16 }}>WORKSHOP</div>
                <span style={{ display: 'inline-block', alignSelf: 'flex-start', background: '#ffffff', color: '#16133a', fontSize: 12, fontWeight: 800, letterSpacing: '0.05em', padding: '7px 14px', borderRadius: 999 }}>
                  BUILD YOUR LEAD ENGINE
                </span>
              </div>
              <div style={{ minHeight: 220, overflow: 'hidden' }}>
                <img src="/images/wf/workshop_4b_9.webp" alt="10XbyAi Marketing Workshop room" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </div>
            <div className="grid-3" style={{ gap: 10, padding: '14px 16px', background: '#ffffff', borderTop: '1px solid #ddd6fe' }}>
              <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: '10px 8px', textAlign: 'center', background: '#fafafa' }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: '#b91c1c', letterSpacing: '0.06em' }}>SOLD OUT</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#9ca3af' }}>Jan 22–23</div>
              </div>
              <div style={{ border: '1.5px solid #4f46e5', borderRadius: 10, padding: '10px 8px', textAlign: 'center', background: '#ede9fe' }}>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: '#16133a' }}>Feb 26–27</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#4f46e5' }}>Open</div>
              </div>
              <div style={{ border: '1.5px solid #4f46e5', borderRadius: 10, padding: '10px 8px', textAlign: 'center', background: '#ede9fe' }}>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: '#16133a' }}>Mar 16–17</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#4f46e5' }}>Open</div>
              </div>
            </div>
          </div>

          <a href="#sc-form" className="btn-white" style={{ padding: '16px 44px', fontSize: 15.5, fontWeight: 800 }}>See if you qualify for a seat →</a>
          <CountdownTimer dark />

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14, marginTop: 22 }}>
            <div style={{ border: '1px solid rgba(255,255,255,0.22)', borderRadius: 12, padding: '10px 18px', fontSize: 13, color: '#ffffff' }}>
              <strong>★★★★★ 4.9 Google rating</strong>
              <div style={{ fontSize: 11.5, color: '#ddd6fe' }}>10XbyAi workshop reviews</div>
            </div>
            <div style={{ border: '1px solid rgba(255,255,255,0.22)', borderRadius: 12, padding: '10px 18px', fontSize: 13, color: '#ffffff' }}>
              <strong>★★★★★ 30,927+ 5-Star Ratings</strong>
              <div style={{ fontSize: 11.5, color: '#ddd6fe' }}>for the growth playbooks</div>
            </div>
          </div>
          <div style={{ marginTop: 14, fontSize: 13, color: '#ddd6fe' }}>5,000+ founders attended 10XbyAi workshops, 100 seats per workshop</div>
        </div>
      </section>

      {/* 2. What happens in the two days (Watch Before You Book + Hero Video) */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Watch Before You Book</span>
          <h2 className="section-title" style={{ marginBottom: 12 }}>What happens in the two days</h2>
          <p className="section-sub" style={{ maxWidth: 720, margin: '0 auto 30px' }}>
            A look inside the room at 10XbyAi HQ: who you sit with, what you work on with our marketing directors, and what you leave with.
          </p>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <VidalyticsPlayer id="fJ7wBRNTmIufpm1N" aspect="16 / 9" />
          </div>
        </div>
      </section>

      {/* 3. Results from owners after the Marketing Workshop */}
      <section className="section section-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <h2 className="section-title" style={{ marginBottom: 10 }}>Results from owners after the Marketing Workshop.</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>Posted by attendees in the 10XbyAi community.</p>
          </div>
          <div className="grid-2" style={{ gap: 20, alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: 20 }}>
              {COMMUNITY_LEFT.map((im) => (
                <div key={im.src} style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #ddd6fe', boxShadow: '0 8px 24px rgba(15,14,42,0.05)', background: '#fff' }}>
                  <img src={im.src} alt={im.alt} style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gap: 20 }}>
              {COMMUNITY_RIGHT.map((im) => (
                <div key={im.src} style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid #ddd6fe', boxShadow: '0 8px 24px rgba(15,14,42,0.05)', background: '#fff' }}>
                  <img src={im.src} alt={im.alt} style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. In 2 days you can change how your business gets customers */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 40 }}>
            In 2 days you can <span style={{ color: '#4f46e5' }}>change how your business gets customers.</span>
          </h2>
          <div className="grid-2" style={{ gap: 28, alignItems: 'stretch', position: 'relative' }}>
            <div style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 20, padding: '34px 30px', boxShadow: '0 10px 28px rgba(15,14,42,0.04)' }}>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#16133a', marginBottom: 20 }}>Right now</h3>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 16 }}>
                {RIGHT_NOW.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', paddingBottom: 14, borderBottom: '1px solid #e8e3fd', fontSize: 15.5, fontWeight: 600, color: '#16133a', lineHeight: 1.45 }}>
                    <span style={{ flexShrink: 0, width: 24, height: 24, borderRadius: 99, background: '#f1f3f2', color: '#6b7280', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800 }}>×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ background: '#ffffff', border: '2px solid #4f46e5', borderRadius: 20, padding: '34px 30px', boxShadow: '0 16px 40px rgba(79,70,229,0.1)' }}>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#16133a', marginBottom: 20 }}>After the workshop</h3>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 16 }}>
                {AFTER_WORKSHOP.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', paddingBottom: 14, borderBottom: '1px solid #e8e3fd', fontSize: 15.5, fontWeight: 600, color: '#16133a', lineHeight: 1.45 }}>
                    <span style={{ flexShrink: 0, width: 24, height: 24, borderRadius: 99, background: '#4f46e5', color: '#ffffff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <a href="#sc-form" className="btn-forest" style={{ padding: '16px 44px', fontSize: 15.5 }}>See if you qualify for a seat →</a>
            <CountdownTimer />
          </div>
        </div>
      </section>

      {/* 5. What happens when our team runs this process on a business */}
      <section className="section section-white">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 38px' }}>
            <h2 className="section-title" style={{ marginBottom: 14 }}>What happens when our team runs this process on a business</h2>
            <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65 }}>
              Our team worked hands-on with 8 businesses for 90 days using the same operating process. The average business <strong style={{ color: '#16133a' }}>2.4x’d revenue</strong> and <strong style={{ color: '#16133a' }}>2.7x’d profit</strong>.
            </p>
          </div>
          <div className="grid-2" style={{ gap: 20 }}>
            {CASE_STUDIES.map((cs) => (
              <div key={cs.name} style={{ display: 'flex', alignItems: 'center', gap: 18, background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 16, padding: '18px 20px', boxShadow: '0 6px 20px rgba(15,14,42,0.04)' }}>
                <img src={cs.img} alt={cs.name} style={{ width: 72, height: 72, borderRadius: 14, objectFit: 'cover', flexShrink: 0 }} />
                <div style={{ fontSize: 15, lineHeight: 1.5, color: '#16133a' }}>
                  <strong style={{ color: '#16133a' }}>{cs.name}</strong> grew revenue by <strong style={{ color: '#4f46e5' }}>{cs.rev}</strong>
                  {cs.profit ? <> and profit by <strong style={{ color: '#4f46e5' }}>{cs.profit}</strong></> : null} {cs.note}
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <a href="#sc-form" className="btn-forest" style={{ padding: '16px 44px', fontSize: 15.5 }}>See if you qualify for a seat →</a>
            <CountdownTimer />
          </div>
        </div>
      </section>

      {/* 6. Here’s what we go over during the 2 days */}
      <section className="section section-cream">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 36px' }}>
            <h2 className="section-title" style={{ marginBottom: 12 }}>Here’s what we go over during the 2 days</h2>
            <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.6 }}>A marketing engine that runs has four parts. We build all four with you, then tell you which one to fix first.</p>
          </div>
          <div className="grid-4" style={{ gap: 18, marginBottom: 26 }}>
            {FOUR_PARTS.map((p) => (
              <div key={p.title} style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 16, padding: '26px 22px', boxShadow: '0 6px 18px rgba(15,14,42,0.04)' }}>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#16133a', marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontSize: 14.5, color: '#4b5563', lineHeight: 1.55, margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #0c0a20 100%)', color: '#ffffff', borderRadius: 18, padding: '38px 28px', textAlign: 'center', boxShadow: '0 16px 40px rgba(15,14,42,0.2)' }}>
            <h3 style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', fontWeight: 800, color: '#ffffff', marginBottom: 10 }}>Tactical marketing advice for 2 full days.</h3>
            <p style={{ fontSize: 15.5, color: '#ddd6fe', maxWidth: 680, margin: '0 auto', lineHeight: 1.6 }}>You won’t sit through motivational speeches or rah-rah here. This is the same stuff we use in our portfolio, applied to your business.</p>
          </div>
        </div>
      </section>

      {/* 7. Here’s what business owners say about the workshop */}
      <section className="section section-white">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <h2 className="section-title" style={{ marginBottom: 8 }}>Here’s what business owners say about the workshop</h2>
            <p style={{ fontSize: 15, color: '#4b5563' }}>Filmed at 10XbyAi HQ, right after their workshop.</p>
          </div>
          <div className="grid-3" style={{ gap: 20 }}>
            {MARKETING_VID_TESTIMONIALS.slice(0, 6).map((vid) => (
              <VidalyticsPlayer key={vid} id={vid} aspect="16 / 9" />
            ))}
          </div>
          <div style={{ maxWidth: 460, margin: '20px auto 0' }}>
            <VidalyticsPlayer id={MARKETING_VID_TESTIMONIALS[6]} aspect="16 / 9" />
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <a href="#sc-form" className="btn-forest" style={{ padding: '16px 44px', fontSize: 15.5 }}>See if you qualify for a seat →</a>
            <CountdownTimer />
          </div>
        </div>
      </section>

      {/* 8. Day 1: What you will learn */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 44, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 16 }}>
                <span style={{ display: 'block', color: '#4f46e5', fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Day 1:</span>
                What you will learn
              </h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 14, marginBottom: 24 }}>
                {DAY1_ITEMS.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 10, fontSize: 15, color: '#16133a', lineHeight: 1.55 }}>
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#sc-form" className="btn-forest">See if you qualify for a seat →</a>
            </div>
            <img src="/images/marketing/m_09_6ae3417f4689182a226df79a_fw-grid.webp" alt="Day 1 Marketing Workshop room" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
          </div>
        </div>
      </section>

      {/* 9. Day 2: How our advisor sessions work */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 44, alignItems: 'center' }}>
            <img src="/images/marketing/m_11_6a9addd4a6be51c4a0d2846e_fw-foun.webp" alt="Day 2 advisor sessions" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 16 }}>
                <span style={{ display: 'block', color: '#4f46e5', fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Day 2:</span>
                How our advisor sessions work
              </h2>
              <div style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
                {DAY2_ITEMS.map((d) => (
                  <div key={d.label} style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 12, padding: '14px 16px' }}>
                    <strong style={{ color: '#16133a', fontSize: 15 }}>{d.label}:</strong>{' '}
                    <span style={{ color: '#4b5563', fontSize: 14.5 }}>{d.desc}</span>
                  </div>
                ))}
              </div>
              <a href="#sc-form" className="btn-forest">See if you qualify for a seat →</a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Be in the right room */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Be in the right room</h2>
          <p style={{ fontSize: 17, color: '#4b5563', maxWidth: 680, margin: '0 auto 28px', lineHeight: 1.65 }}>
            Fewer than 1 in 20 businesses ever pass $1M a year. The average business size in our workshops is above $5M in revenue.
          </p>
          <div className="grid-3" style={{ gap: 16 }}>
            <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#16133a' }}>100</div>
              <div style={{ fontSize: 13.5, color: '#4b5563', marginTop: 4 }}>Seats capped per workshop</div>
            </div>
            <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#16133a' }}>$5M+</div>
              <div style={{ fontSize: 13.5, color: '#4b5563', marginTop: 4 }}>Average owner revenue</div>
            </div>
            <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 16, padding: 24 }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#16133a' }}>5,000+</div>
              <div style={{ fontSize: 13.5, color: '#4b5563', marginTop: 4 }}>Founders attended</div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. If you can’t take 2 days off your business... */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 44, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>If you can’t take 2 days off your business, that’s exactly why you should come.</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 24 }}>
                Most founders who come here almost didn’t. Busy season. A bid pending. Nobody who can cover the phone. A business that can’t run without you for 2 days won’t run without you for 2 weeks either.
              </p>
              <a href="#sc-form" className="btn-forest">See if you qualify for a seat →</a>
            </div>
            <img src="/images/marketing/tlc-prize-room.webp" alt="Founders inside workshop room" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
          </div>
        </div>
      </section>

      {/* 12. Thinking about waiting until after the holidays? */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Thinking about waiting until after the holidays?</h2>
          <p style={{ fontSize: 16, color: '#4b5563', lineHeight: 1.7, maxWidth: 740, margin: '0 auto 26px' }}>
            Seats cap at 100 founders and typically fill 60 days in advance. Every month you wait to build a repeatable lead engine is another month relying on luck and referrals while competitors lock in your market share.
          </p>
          <a href="#sc-form" className="btn-forest" style={{ padding: '15px 40px', fontSize: 15 }}>See if you qualify for a seat →</a>
          <CountdownTimer />
        </div>
      </section>

      {/* 13. The team behind 10XbyAi */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 44, alignItems: 'center' }}>
            <img src="/images/marketing/m_12_6a9addd82752c1ddbe1396c7_fw-alex.webp" alt="The team behind 10XbyAi" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>The team behind 10XbyAi</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 20 }}>
                Co-founders, advisors, and operators running real portfolio companies. Every workshop session is built from proven systems — applied live to your business.
              </p>
              <div className="grid-3" style={{ gap: 12 }}>
                <div style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 12, padding: 14, textAlign: 'center' }}><div style={{ fontSize: 22, fontWeight: 800, color: '#16133a' }}>$250M+</div><div style={{ fontSize: 12, color: '#4b5563' }}>Annual Revenue</div></div>
                <div style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 12, padding: 14, textAlign: 'center' }}><div style={{ fontSize: 22, fontWeight: 800, color: '#16133a' }}>$106M</div><div style={{ fontSize: 12, color: '#4b5563' }}>Launch Weekend</div></div>
                <div style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 12, padding: 14, textAlign: 'center' }}><div style={{ fontSize: 22, fontWeight: 800, color: '#16133a' }}>20M+</div><div style={{ fontSize: 12, color: '#4b5563' }}>Followers</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. 3 different businesses past $100,000,000 */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>3 different businesses past $100,000,000.</h2>
          <div className="grid-3" style={{ gap: 20 }}>
            {MILESTONES.map((m) => (
              <div key={m.title} style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 18, padding: '28px 24px', boxShadow: '0 8px 24px rgba(15,14,42,0.04)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#4f46e5', marginBottom: 8 }}>{m.tag}</div>
                <div style={{ fontSize: 30, fontWeight: 900, color: '#16133a', marginBottom: 6 }}>{m.stat}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#16133a', marginBottom: 8 }}>{m.title}</div>
                <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.55, margin: 0 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Quote Card */}
      <section className="section section-white">
        <div className="container">
          <div style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #0c0a20 100%)', color: '#ffffff', borderRadius: 22, padding: '44px 36px', textAlign: 'center', boxShadow: '0 20px 50px rgba(15,14,42,0.22)' }}>
            <p style={{ fontSize: 'clamp(24px, 3.2vw, 36px)', fontWeight: 800, lineHeight: 1.25, marginBottom: 24, color: '#ffffff' }}>
              “Don’t hope things grow. Make them grow.
              <br />
              See you on the other side.”
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              <img src="/images/marketing/m_13_6afcce1dba65f4121f79ef0b_alex-ho.jpg" alt="Alex Hormozi" style={{ width: 54, height: 54, borderRadius: 999, objectFit: 'cover', border: '2px solid rgba(255,255,255,0.4)' }} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#ffffff' }}>Alex Hormozi</div>
                <div style={{ fontSize: 13, color: '#ddd6fe' }}>Workshop Playbook Author</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Start 2027 with a plan, not another year of guessing */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Start 2027 with a plan, not another year of guessing.</h2>
          <p style={{ fontSize: 16, color: '#4b5563', maxWidth: 660, margin: '0 auto 26px', lineHeight: 1.65 }}>
            Walk out with your exact bottleneck ranked, your channels prioritized, and a 90-day marketing execution plan your team can run immediately.
          </p>
          <a href="#sc-form" className="btn-forest" style={{ padding: '15px 38px', fontSize: 15 }}>See if you qualify for a seat →</a>
        </div>
      </section>

      {/* 17. Everything you get in the 2 days */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 30 }}>Everything you get in the 2 days.</h2>
          <div style={{ display: 'grid', gap: 12, maxWidth: 960, margin: '0 auto' }}>
            {INCLUDED_ITEMS.map((item) => (
              <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'center', background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 14, padding: '16px 20px', fontSize: 15.5, fontWeight: 600, color: '#16133a' }}>
                <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 18. Upcoming Marketing Workshops in Las Vegas */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 24 }}>Upcoming Marketing Workshops in Las Vegas</h2>
          <div className="grid-3" style={{ gap: 18, maxWidth: 960, margin: '0 auto 18px' }}>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: 14, padding: 22, textAlign: 'center', background: '#ffffff' }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#b91c1c', letterSpacing: '0.06em' }}>SOLD OUT</div>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#9ca3af', marginTop: 4 }}>Jan 22–23</div>
            </div>
            <div style={{ border: '2px solid #4f46e5', borderRadius: 14, padding: 22, textAlign: 'center', background: '#ffffff' }}>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#16133a' }}>Feb 26–27</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#4f46e5', marginTop: 4 }}>Open</div>
            </div>
            <div style={{ border: '2px solid #4f46e5', borderRadius: 14, padding: 22, textAlign: 'center', background: '#ffffff' }}>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#16133a' }}>Mar 16–17</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#4f46e5', marginTop: 4 }}>Open</div>
            </div>
          </div>
          <p style={{ textAlign: 'center', fontSize: 14.5, color: '#4b5563' }}>These dates don’t work for you? Fill out the form below and talk to our team.</p>
        </div>
      </section>

      {/* 19. See if your business qualifies for the Marketing Workshop */}
      <section id="sc-bk" className="section section-white" style={{ scrollMarginTop: 100 }}>
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'start' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4vw, 44px)', marginBottom: 16 }}>
                See if your business qualifies for the Marketing Workshop
              </h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65, marginBottom: 24 }}>
                We group the room by revenue so the owner beside you is solving problems your size.
              </p>
              <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {INDUSTRIES.map((ind) => (
                  <div key={ind} style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 12, padding: '16px 14px', textAlign: 'center', fontSize: 13.5, fontWeight: 600, color: '#16133a', lineHeight: 1.35 }}>
                    {ind}
                  </div>
                ))}
              </div>
            </div>
            <ScalingScheduler />
          </div>
        </div>
      </section>

      {/* 20. Where it happens */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 12 }}>Where it happens</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 12 }}>
                Held live, in person at 10XbyAi Workshop HQ in Las Vegas, Nevada. Full venue address, parking, and arrival instructions are sent by email immediately after your seat is confirmed.
              </p>
              <p style={{ fontSize: 14, color: '#4f46e5', fontWeight: 700 }}>2 Full Days • In-Person • Capped at 100 Founders</p>
            </div>
            <img src="/images/wf/workshop_4b_9.webp" alt="Workshop venue room" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
          </div>
        </div>
      </section>

      {/* 21. See what founders are saying */}
      <section className="section section-white">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 26 }}>See what founders are saying</h2>
          <div style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid #ddd6fe', boxShadow: '0 12px 34px rgba(15,14,42,0.06)' }}>
            <img src="/images/marketing/m_10_6afca412d190b8a9b0948e18_dyb-pro.png" alt="Verified Google reviews" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* 22. Questions founders ask before they come */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>Questions founders ask before they come</h2>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <FaqAccordion items={MARKETING_FAQS} />
          </div>
        </div>
      </section>

      {/* 23. Final CTA */}
      <section className="page-hero" style={{ paddingTop: 68, paddingBottom: 72 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 800, color: '#ffffff', marginBottom: 26, lineHeight: 1.15 }}>
            Ready to build a marketing engine that fills your calendar?
          </h2>
          <a href="#sc-form" className="btn-white" style={{ padding: '16px 44px', fontSize: 15.5, fontWeight: 800 }}>
            See if you qualify for a seat →
          </a>
          <CountdownTimer dark />
        </div>
      </section>
    </>
  );
}
