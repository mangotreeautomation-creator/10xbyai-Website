import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import ScalingScheduler from '@/components/ScalingScheduler';
import FaqAccordion from '@/components/FaqAccordion';
import CountdownTimer from '@/components/CountdownTimer';

const SYMPTOMS = [
  'The biggest deals only close when you personally join the call.',
  'New sales reps ramp slowly, miss quota, and keep blaming lead quality.',
  'Objections stall in follow-up because nobody uses a repeatable script.',
  'Your calendar stays full while conversion swings wildly month to month.',
  'You cannot step away for a week without revenue dipping immediately.',
];

const FOUR_SYSTEMS = [
  { num: '01', title: 'Recruiting & Ramp', desc: 'Attract A-player closers and get them hitting quota in weeks instead of quarters.' },
  { num: '02', title: 'Scripts & Objection Handling', desc: 'Turn your best calls into a repeatable framework every rep runs consistently.' },
  { num: '03', title: 'Sales Management Cadence', desc: 'Daily huddles, call reviews, and pipeline hygiene that keep performance predictable.' },
  { num: '04', title: 'Compensation & Scorecards', desc: 'Align incentives directly with closed cash, retention, and profitable growth.' },
];

const SALES_TESTIMONIAL_4 = [
  'vw8seDSordQ52VAo',
  'qrOP1l4PmB6V8Qy0',
  'Gpa6zi9bp18D0YO7',
  '2eNgpfIPRRX6NaNr',
];

const SALES_COVER_ITEMS = [
  'How to audit your pipeline and spot the exact leak costing you closes today.',
  'The complete closer hiring, onboarding, and ramp checklist.',
  'Live script teardowns and objection-handling drills with our sales leaders.',
  'Scorecards and comp structures built for $1M–$25M+ sales teams.',
  'Your 90-day action plan to get off the front-line sales calendar.',
];

const SALES_GRID = [
  '/images/marketing/m_09_6ae3417f4689182a226df79a_fw-grid.webp',
  '/images/sales/fw-grid-4.webp',
  '/images/sales/fw-grid-2.webp',
  '/images/sales/fw-grid-3.webp',
];

const SALES_VID_TESTIMONIALS = [
  'EcaKtQCyjEl8R3EG',
  'ajmB1B5NRhZySq9R',
  'uDUvyg9FKYl9RgXY',
  'ZqaopzidnrUr0Fqk',
  'fQTYU0kOQzqxwbgv',
  'mBlYWYv0vRs7s1WE',
  '6gUzcfjSGMf5bS7l',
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

const SALES_FAQS = [
  { q: 'Who is the 10XbyAi Sales Workshop for?', a: 'Founders and business owners doing over $1M a year who already generate leads but still act as the primary closer in the company.' },
  { q: 'Do I need a large sales team already?', a: 'No. Whether you are hiring your first two closers or tightening a 15-person floor, the four systems apply directly to your pipeline.' },
  { q: 'What do I walk away with?', a: 'The complete Sales Playbook: hiring templates, scripts, call-review cadence, scorecards, and a 90-day implementation plan.' },
  { q: 'How do I apply for a seat?', a: 'Fill out the booking form above and pick a time slot to speak with our team and confirm whether your business is a fit.' },
];

export default function SalesWorkshopPage() {
  return (
    <>
      {/* 1. Hero — Exact 2-line hierarchy + Sales Workshop Hero Video u9kATPDItG5xVxOM */}
      <section className="page-hero" style={{ paddingTop: 48, paddingBottom: 64 }}>
        <div className="container">
          <h1 style={{ lineHeight: 1.06, marginBottom: 28, maxWidth: 'none' }}>
            <span style={{ display: 'block', color: '#ffffff', fontSize: 'clamp(34px, 5.6vw, 72px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04, marginBottom: 10 }}>
              Leads Come In. Deals Slip Out?
            </span>
            <span style={{ display: 'block', color: '#f2f5f3', fontSize: 'clamp(19px, 2.7vw, 34px)', fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.24, maxWidth: 840, margin: '0 auto' }}>
              Fix the silent gaps in your sales flow and turn leads into a 1x–10x closing machine.
            </span>
          </h1>

          <div style={{ maxWidth: 920, margin: '0 auto 30px' }}>
            <VidalyticsPlayer id="u9kATPDItG5xVxOM" aspect="16 / 9" />
          </div>

          <a href="#sc-form" className="btn-white" style={{ padding: '16px 44px', fontSize: 15.5, fontWeight: 800 }}>
            Apply for a seat →
          </a>
          <CountdownTimer dark />

          <div style={{ marginTop: 18, fontSize: 13.5, color: '#ddd6fe' }}>
            ★★★★★ <strong style={{ color: '#fff' }}>4.9 rating</strong> • 5,000+ founders attended • 80 seats per workshop
          </div>
        </div>
      </section>

      {/* 2. What happens in the two days */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Two-Day Live Sales Workshop</span>
          <h2 className="section-title" style={{ marginBottom: 12 }}>What happens in the two days</h2>
          <p className="section-sub" style={{ maxWidth: 740, margin: '0 auto' }}>
            Two days working directly on your sales team, pipeline, scripts, and closing process with operators who scale real sales floors — so revenue stops depending on you being on every call.
          </p>
        </div>
      </section>

      {/* 3. You're still the best closer in your company. That's the problem. */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">The Founder Bottleneck</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 20 }}>
                You&apos;re still the best closer in your company. That&apos;s the problem.
              </h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 14, marginBottom: 24 }}>
                {SYMPTOMS.map((s) => (
                  <li key={s} style={{ display: 'flex', gap: 12, fontSize: 15.5, color: '#16133a', lineHeight: 1.5, paddingBottom: 12, borderBottom: '1px solid #ddd6fe' }}>
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>—</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <a href="#sc-form" className="btn-forest">Apply for a seat →</a>
            </div>
            <img
              src="/images/marketing/m_11_6a9addd4a6be51c4a0d2846e_fw-foun.webp"
              alt="Founders collaborating at the Sales Workshop"
              style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe', boxShadow: '0 14px 36px rgba(15,14,42,0.08)' }}
            />
          </div>
        </div>
      </section>

      {/* 4. A sales team runs on four systems. (+ 4 Video Testimonials) */}
      <section className="section section-cream">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 36px' }}>
            <h2 className="section-title" style={{ marginBottom: 12 }}>A sales team runs on four systems.</h2>
            <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.6 }}>
              We install all four systems inside your business so reps close predictably without pulling you into every deal.
            </p>
          </div>
          <div className="grid-4" style={{ gap: 20, marginBottom: 38 }}>
            {FOUR_SYSTEMS.map((s) => (
              <div key={s.num} style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 16, padding: '26px 22px', boxShadow: '0 6px 18px rgba(15,14,42,0.04)' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#4f46e5', letterSpacing: '0.06em', marginBottom: 8 }}>{s.num}</div>
                <h3 style={{ fontSize: 19, fontWeight: 800, color: '#16133a', marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, color: '#4b5563', lineHeight: 1.55, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid-4" style={{ gap: 18 }}>
            {SALES_TESTIMONIAL_4.map((vid) => (
              <VidalyticsPlayer key={vid} id={vid} aspect="9 / 16" />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <a href="#sc-form" className="btn-forest" style={{ padding: '16px 44px', fontSize: 15.5 }}>Apply for a seat →</a>
            <CountdownTimer />
          </div>
        </div>
      </section>

      {/* 5. You leave with the playbook. */}
      <section className="section section-white">
        <div className="container">
          <div style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #0c0a20 100%)', color: '#ffffff', borderRadius: 22, padding: '44px 36px', textAlign: 'center', boxShadow: '0 18px 46px rgba(15,14,42,0.2)' }}>
            <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 800, color: '#ffffff', marginBottom: 12 }}>You leave with the playbook.</h2>
            <p style={{ fontSize: 16, color: '#ddd6fe', maxWidth: 700, margin: '0 auto 24px', lineHeight: 1.65 }}>
              Scripts, objection libraries, daily meeting agendas, closer scorecards, and comp plans — filled out for your exact sales team before you fly home.
            </p>
            <a href="#sc-form" className="btn-white" style={{ padding: '15px 38px', fontSize: 15 }}>Apply for a seat →</a>
          </div>
        </div>
      </section>

      {/* 6. What the two days actually cover (+ 4 Real Grid Photos) */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 20 }}>What the two days actually cover</h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 14, marginBottom: 26 }}>
                {SALES_COVER_ITEMS.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 10, fontSize: 15.5, color: '#16133a', lineHeight: 1.55 }}>
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#sc-form" className="btn-forest">Apply for a seat →</a>
            </div>
            <div className="grid-2" style={{ gap: 14 }}>
              {SALES_GRID.map((src) => (
                <img
                  key={src}
                  src={src}
                  alt="Sales Workshop room session"
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 14, border: '1px solid #ddd6fe' }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Fewer than 1 in 20 businesses ever pass $1M a year. */}
      <section className="section section-white">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Fewer than 1 in 20 businesses ever pass $1M a year.</h2>
          <p style={{ fontSize: 16.5, color: '#4b5563', maxWidth: 720, margin: '0 auto 28px', lineHeight: 1.65 }}>
            We cap every workshop at 80 founders and group the room by revenue so the operator beside you is solving problems your size.
          </p>
          <div className="grid-3" style={{ gap: 20 }}>
            <div style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 16, padding: 26 }}><div style={{ fontSize: 34, fontWeight: 800, color: '#16133a' }}>80</div><div style={{ fontSize: 14, color: '#4b5563', marginTop: 4 }}>Seats capped per workshop</div></div>
            <div style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 16, padding: 26 }}><div style={{ fontSize: 34, fontWeight: 800, color: '#16133a' }}>$5M+</div><div style={{ fontSize: 14, color: '#4b5563', marginTop: 4 }}>Average business revenue</div></div>
            <div style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 16, padding: 26 }}><div style={{ fontSize: 34, fontWeight: 800, color: '#16133a' }}>5,000+</div><div style={{ fontSize: 14, color: '#4b5563', marginTop: 4 }}>Founders attended</div></div>
          </div>
        </div>
      </section>

      {/* 8. The team behind 10XbyAi */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <img src="/images/marketing/m_12_6a9addd82752c1ddbe1396c7_fw-alex.webp" alt="The team behind 10XbyAi" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>The team behind 10XbyAi</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 22 }}>
                Managing partners, operators, and sales directors running real portfolio companies. No theory — just the exact systems that scaled $250M+ in annual portfolio revenue.
              </p>
              <div className="grid-3" style={{ gap: 14 }}>
                <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 12, padding: 16, textAlign: 'center' }}><div style={{ fontSize: 22, fontWeight: 800, color: '#16133a' }}>$250M+</div><div style={{ fontSize: 12, color: '#4b5563' }}>Annual Revenue</div></div>
                <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 12, padding: 16, textAlign: 'center' }}><div style={{ fontSize: 22, fontWeight: 800, color: '#16133a' }}>$106M</div><div style={{ fontSize: 12, color: '#4b5563' }}>Launch Weekend</div></div>
                <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 12, padding: 16, textAlign: 'center' }}><div style={{ fontSize: 22, fontWeight: 800, color: '#16133a' }}>20M+</div><div style={{ fontSize: 12, color: '#4b5563' }}>Followers</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Your next step. Find your way in. */}
      <section className="section section-white">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 12 }}>
            Your next step.
            <br />
            Find your way in.
          </h2>
          <p style={{ fontSize: 15.5, color: '#4b5563', maxWidth: 640, margin: '0 auto 28px' }}>
            New to the room? Reserve a founder seat for our next 2-day Sales Workshop and build your repeatable closing engine live.
          </p>
          <div style={{ maxWidth: 520, margin: '0 auto', background: '#ede9fe', border: '2px solid #4f46e5', borderRadius: 20, padding: '32px 28px' }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#4f46e5', letterSpacing: '0.06em', marginBottom: 6 }}>NEW TO THE ROOM</div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: '#16133a', marginBottom: 10 }}>2-Day Live Sales Workshop</h3>
            <p style={{ fontSize: 14.5, color: '#4b5563', lineHeight: 1.6, marginBottom: 20 }}>In-person, hands-on working sessions capped at 80 founders doing $1M+ per year.</p>
            <a href="#sc-form" className="btn-forest" style={{ width: '100%' }}>Apply for a seat →</a>
          </div>
        </div>
      </section>

      {/* 10. Here’s what business owners say about the workshop (7 Real Videos) */}
      <section className="section section-cream">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 34 }}>
            <h2 className="section-title" style={{ marginBottom: 8 }}>Here’s what business owners say about the workshop</h2>
            <p style={{ fontSize: 15, color: '#4b5563' }}>Filmed at 10XbyAi HQ, right after their workshop.</p>
          </div>
          <div className="grid-3" style={{ gap: 20 }}>
            {SALES_VID_TESTIMONIALS.slice(0, 6).map((vid) => (
              <VidalyticsPlayer key={vid} id={vid} aspect="16 / 9" />
            ))}
          </div>
          <div style={{ maxWidth: 460, margin: '20px auto 0' }}>
            <VidalyticsPlayer id={SALES_VID_TESTIMONIALS[6]} aspect="16 / 9" />
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <a href="#sc-form" className="btn-forest" style={{ padding: '16px 44px', fontSize: 15.5 }}>Apply for a seat →</a>
            <CountdownTimer />
          </div>
        </div>
      </section>

      {/* 11. Upcoming Sales Workshops in Las Vegas */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 24 }}>Upcoming Sales Workshops in Las Vegas</h2>
          <div className="grid-3" style={{ gap: 18, maxWidth: 960, margin: '0 auto 18px' }}>
            <div style={{ border: '1px solid #e5e7eb', borderRadius: 14, padding: 22, textAlign: 'center', background: '#fafafa' }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#b91c1c', letterSpacing: '0.06em' }}>SOLD OUT</div>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#9ca3af', marginTop: 4 }}>Jan 22–23</div>
            </div>
            <div style={{ border: '2px solid #4f46e5', borderRadius: 14, padding: 22, textAlign: 'center', background: '#ede9fe' }}>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#16133a' }}>Feb 26–27</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#4f46e5', marginTop: 4 }}>Open</div>
            </div>
            <div style={{ border: '2px solid #4f46e5', borderRadius: 14, padding: 22, textAlign: 'center', background: '#ede9fe' }}>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#16133a' }}>Mar 16–17</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: '#4f46e5', marginTop: 4 }}>Open</div>
            </div>
          </div>
          <p style={{ textAlign: 'center', fontSize: 14.5, color: '#4b5563' }}>These dates don’t work for you? Fill out the form below and talk to our team.</p>
        </div>
      </section>

      {/* 12. Owners at your level, in industries like yours (#sc-bk / #sc-form) */}
      <section id="sc-bk" className="section section-cream" style={{ scrollMarginTop: 100 }}>
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'start' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4vw, 44px)', marginBottom: 16 }}>
                Owners at your level, in industries like yours
              </h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65, marginBottom: 24 }}>
                This is for owners doing over $1M a year. We group the room by revenue so the owner beside you is solving problems your size.
              </p>
              <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {INDUSTRIES.map((ind) => (
                  <div key={ind} style={{ background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 12, padding: '16px 14px', textAlign: 'center', fontSize: 13.5, fontWeight: 600, color: '#16133a', lineHeight: 1.35 }}>
                    {ind}
                  </div>
                ))}
              </div>
            </div>
            <ScalingScheduler />
          </div>
        </div>
      </section>

      {/* 13. Where it happens */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 44, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 12 }}>Where it happens</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 12 }}>
                Held live, in person at 10XbyAi Workshop HQ in Las Vegas, Nevada. Full venue address, parking, and arrival instructions are sent by email immediately after your seat is confirmed.
              </p>
              <p style={{ fontSize: 14, color: '#4f46e5', fontWeight: 700 }}>2 Full Days • In-Person • Capped at 80 Founders</p>
            </div>
            <img src="/images/wf/workshop_4b_9.webp" alt="Sales Workshop venue" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
          </div>
        </div>
      </section>

      {/* 14. See what founders are saying */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 26 }}>See what founders are saying</h2>
          <div style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid #ddd6fe', boxShadow: '0 12px 34px rgba(15,14,42,0.06)' }}>
            <img src="/images/marketing/m_10_6afca412d190b8a9b0948e18_dyb-pro.png" alt="Verified Google reviews" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* 15. Questions founders ask before they come */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>Questions founders ask before they come</h2>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <FaqAccordion items={SALES_FAQS} />
          </div>
        </div>
      </section>

      {/* 16. Final CTA */}
      <section className="page-hero" style={{ paddingTop: 68, paddingBottom: 72 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 800, color: '#ffffff', marginBottom: 26, lineHeight: 1.15 }}>
            Ready to build a sales team that closes without you?
          </h2>
          <a href="#sc-form" className="btn-white" style={{ padding: '16px 44px', fontSize: 15.5, fontWeight: 800 }}>
            Apply for a seat →
          </a>
          <CountdownTimer dark />
        </div>
      </section>
    </>
  );
}
