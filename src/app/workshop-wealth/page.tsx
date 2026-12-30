import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import ScalingScheduler from '@/components/ScalingScheduler';
import FaqAccordion from '@/components/FaqAccordion';
import CountdownTimer from '@/components/CountdownTimer';

const RIGHT_NOW = [
  'Your business makes great cash, but almost all of it sits in one place.',
  'You optimize for revenue growth while silently overpaying in taxes.',
  'Investment decisions happen ad hoc from tips instead of a written plan.',
  'Your personal balance sheet and business balance sheet are tangled together.',
  'You have no clear exit or liquidity roadmap for the next 3–5 years.',
];

const AFTER_WORKSHOP = [
  'A clean entity, holding, and balance-sheet architecture designed for compounding.',
  'Clear tax-efficiency levers you can review directly with your CPA.',
  'A written capital-allocation framework for cash flow, deals, and reserves.',
  'Separation between operating risk and your family’s long-term wealth.',
  'Actionable exit, liquidity, and generational wealth milestones mapped out.',
];

const THREE_PARTS = [
  { title: 'Optimize your structure', desc: 'Build the legal, entity, and asset-protection foundation that keeps operating risk separate from family wealth.' },
  { title: 'Maximize what you keep', desc: 'Identify structural tax and cash-retention levers so more profit compounds inside your balance sheet.' },
  { title: 'Multiply what you invest', desc: 'Allocate surplus cash with institutional discipline across operating companies, real assets, and liquidity.' },
];

const DAY1_SESSIONS = [
  'Session 1: The Wealth Game vs. The Money Game — reading your personal balance sheet like a family office.',
  'Session 2: Entity Structure & Asset Protection — separating your operating company from your net worth.',
  'Session 3: Tax Strategy & Cash Retention — keeping more of every dollar your business earns.',
  'Session 4: Capital Allocation & Investing — building your personal investment thesis live.',
];

const DAY2_ITEMS = [
  { label: 'Revenue-Grouped Roundtables', desc: 'Sit with founders at your exact revenue & net-worth stage to stress-test your plan.' },
  { label: 'Advisor Panel', desc: 'Real operators, tax strategists, and M&A advisors break down live founder case studies.' },
  { label: 'Direct Q&A with Sharran', desc: 'Get your specific structure, liquidity, and exit questions answered directly.' },
];

const MILESTONES = [
  { tag: 'B2B & Portfolio', stat: '$250M+ / yr', title: '10XbyAi Portfolio Companies', desc: 'Annual revenue across operating companies running disciplined capital allocation.' },
  { tag: 'Books & Content', stat: '$106M', title: 'The $100M Book Series', desc: 'Guinness World Record launch weekend across Offers, Leads, and Money Models.' },
  { tag: 'Platform Scale', stat: '30M+ Users', title: 'Global Growth Infrastructure', desc: 'B2C & B2B systems proven past $100,000,000+ across multiple markets.' },
];

const INCLUDED_ITEMS = [
  'Day 1: Four structured working sessions applying the wealth framework to your numbers',
  'Day 2: Revenue-grouped roundtables, operator panel, and direct Q&A with Sharran',
  'Your written personal balance-sheet and capital-allocation plan',
  'Be in a room of $3M+ business owners solving the same wealth decisions',
  'Take home the complete Wealth Workshop workbook and 90-day implementation checklist',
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

const WEALTH_FAQS = [
  { q: 'Who is the Wealth Workshop for?', a: 'Business owners doing $3M+ in annual revenue who already win at making money and now want an institutional plan to structure, protect, and multiply what they keep.' },
  { q: 'Is this financial, tax, or legal advice?', a: 'No. This is an educational working session where you build strategic frameworks to bring directly to your licensed CPA, attorney, and wealth advisor.' },
  { q: 'What happens during Day 1 and Day 2?', a: 'Day 1 consists of four hands-on working sessions covering structure, taxes, cash retention, and investing. Day 2 features revenue-grouped roundtables, an operator panel, and live Q&A with Sharran.' },
  { q: 'How do I reserve a seat?', a: 'Fill out the booking form above and pick a time slot to speak with our team and confirm whether your business qualifies.' },
];

export default function WealthWorkshopPage() {
  return (
    <>
      {/* 1. Hero — $3M+ Business Owners */}
      <section className="page-hero" style={{ paddingTop: 48, paddingBottom: 64 }}>
        <div className="container">
          <h1 style={{ lineHeight: 1.06, marginBottom: 28, maxWidth: 'none' }}>
            <span style={{ display: 'block', color: '#ffffff', fontSize: 'clamp(34px, 5.6vw, 72px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04, marginBottom: 12 }}>
              Built the Revenue. Keeping Enough?
            </span>
            <span style={{ display: 'block', color: '#f2f5f3', fontSize: 'clamp(20px, 2.8vw, 36px)', fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.24, maxWidth: 880, margin: '0 auto' }}>
              Turn hidden profit leaks into compounding wealth with systems built for owners.
            </span>
          </h1>
          <p style={{ fontSize: 16, color: '#ddd6fe', marginBottom: 22, fontWeight: 500 }}>The video below is for you:</p>

          <div style={{ maxWidth: 920, margin: '0 auto 30px' }}>
            <VidalyticsPlayer id="43EbSD59neBcfinQ" aspect="16 / 9" />
          </div>

          <a href="#sc-form" className="btn-white" style={{ padding: '16px 44px', fontSize: 15.5, fontWeight: 800 }}>
            See if you qualify for a seat →
          </a>
          <CountdownTimer dark />
        </div>
      </section>

      {/* 2. Learn from a billion dollar founder who has been through five exits. */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Your Host</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 16 }}>
                Learn from a billion dollar founder who has been through five exits.
              </h2>
              <p style={{ fontSize: 16, color: '#4b5563', lineHeight: 1.7, marginBottom: 22 }}>
                Sharran Srivatsaa is a serial entrepreneur and Managing Partner alongside Alex and Leila Hormozi — bringing real-world experience scaling, exiting, and compounding multi-hundred-million-dollar businesses directly into the room.
              </p>
              <a href="#sc-form" className="btn-forest">See if you qualify for a seat →</a>
            </div>
            <img
              src="/images/wealth/ww-stage-sharran-33.webp"
              alt="Sharran Srivatsaa teaching on stage at the Wealth Workshop"
              style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe', boxShadow: '0 14px 36px rgba(15,14,42,0.08)' }}
            />
          </div>
        </div>
      </section>

      {/* 3. In 2 days your investment strategy can completely change. */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 40 }}>
            In 2 days your investment strategy can completely change.
          </h2>
          <div className="grid-2" style={{ gap: 28, alignItems: 'stretch' }}>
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

      {/* 4. Here’s what we go over during the 2 days */}
      <section className="section section-white">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 740, margin: '0 auto 36px' }}>
            <h2 className="section-title" style={{ marginBottom: 12 }}>Here’s what we go over during the 2 days</h2>
            <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.6 }}>
              The workshop runs in three parts, in the order the decisions have to be made. You apply each one to your own numbers.
            </p>
          </div>
          <div className="grid-3" style={{ gap: 22, marginBottom: 28 }}>
            {THREE_PARTS.map((p) => (
              <div key={p.title} style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 18, padding: '28px 24px', boxShadow: '0 6px 18px rgba(15,14,42,0.04)' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: '#16133a', marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontSize: 15, color: '#4b5563', lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #0c0a20 100%)', color: '#ffffff', borderRadius: 18, padding: '38px 28px', textAlign: 'center', boxShadow: '0 16px 40px rgba(15,14,42,0.2)' }}>
            <h3 style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', fontWeight: 800, color: '#ffffff', marginBottom: 10 }}>It is a working session.</h3>
            <p style={{ fontSize: 15.5, color: '#ddd6fe', maxWidth: 680, margin: '0 auto', lineHeight: 1.6 }}>
              Zero fluff, zero motivational speeches. Bring your real numbers and leave with a clear structure you can execute immediately.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Day 1: Four working sessions */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 18 }}>
                <span style={{ display: 'block', color: '#4f46e5', fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Day 1:</span>
                Four working sessions
              </h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 14, marginBottom: 24 }}>
                {DAY1_SESSIONS.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 10, fontSize: 15.5, color: '#16133a', lineHeight: 1.55 }}>
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#sc-form" className="btn-forest">See if you qualify for a seat →</a>
            </div>
            <img src="/images/marketing/m_09_6ae3417f4689182a226df79a_fw-grid.webp" alt="Day 1 Wealth Workshop working session" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
          </div>
        </div>
      </section>

      {/* 6. Day 2: Roundtables, a panel and Q&A with Sharran */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <img src="/images/marketing/m_11_6a9addd4a6be51c4a0d2846e_fw-foun.webp" alt="Day 2 founder roundtables" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 18 }}>
                <span style={{ display: 'block', color: '#4f46e5', fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Day 2:</span>
                Roundtables, a panel and Q&amp;A with Sharran
              </h2>
              <div style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
                {DAY2_ITEMS.map((d) => (
                  <div key={d.label} style={{ background: '#ede9fe', border: '1px solid #ddd6fe', borderRadius: 12, padding: '16px 18px' }}>
                    <strong style={{ color: '#16133a', fontSize: 15.5 }}>{d.label}:</strong>{' '}
                    <span style={{ color: '#4b5563', fontSize: 14.5 }}>{d.desc}</span>
                  </div>
                ))}
              </div>
              <a href="#sc-form" className="btn-forest">See if you qualify for a seat →</a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Be in the right room */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Be in the right room</h2>
          <p style={{ fontSize: 17, color: '#4b5563', maxWidth: 700, margin: '0 auto 28px', lineHeight: 1.65 }}>
            Sit beside founders doing $3M to $50M+ a year making the same structure, tax, liquidity, and investment decisions.
          </p>
          <div className="grid-3" style={{ gap: 20 }}>
            <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 16, padding: 26 }}><div style={{ fontSize: 34, fontWeight: 800, color: '#16133a' }}>$3M+</div><div style={{ fontSize: 14, color: '#4b5563', marginTop: 4 }}>Minimum annual revenue</div></div>
            <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 16, padding: 26 }}><div style={{ fontSize: 34, fontWeight: 800, color: '#16133a' }}>5</div><div style={{ fontSize: 14, color: '#4b5563', marginTop: 4 }}>Successful founder exits</div></div>
            <div style={{ background: '#fff', border: '1px solid #ddd6fe', borderRadius: 16, padding: 26 }}><div style={{ fontSize: 34, fontWeight: 800, color: '#16133a' }}>5,000+</div><div style={{ fontSize: 14, color: '#4b5563', marginTop: 4 }}>Founders attended</div></div>
          </div>
        </div>
      </section>

      {/* 8. If you can’t take 2 days off your business... */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>If you can’t take 2 days off your business, that’s exactly why you should come.</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 24 }}>
                Every year you defer balance-sheet structure, tax planning, and capital allocation costs far more than two days out of the office.
              </p>
              <a href="#sc-form" className="btn-forest">See if you qualify for a seat →</a>
            </div>
            <img src="/images/marketing/tlc-prize-room.webp" alt="Founders inside workshop room" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
          </div>
        </div>
      </section>

      {/* 9. Thinking about waiting until after the holidays? */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 14 }}>Thinking about waiting until after the holidays?</h2>
          <p style={{ fontSize: 16, color: '#4b5563', maxWidth: 740, margin: '0 auto 26px', lineHeight: 1.7 }}>
            Wealth Workshop cohorts are strictly capped and fill months in advance. Start the year with your structure, taxes, and investment plan locked in.
          </p>
          <a href="#sc-form" className="btn-forest" style={{ padding: '15px 40px', fontSize: 15 }}>See if you qualify for a seat →</a>
          <CountdownTimer />
        </div>
      </section>

      {/* 10. The team behind 10XbyAi */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <img src="/images/marketing/m_12_6a9addd82752c1ddbe1396c7_fw-alex.webp" alt="The team behind 10XbyAi" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>The team behind 10XbyAi</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 20 }}>
                Managing partners, operators, and investors running real portfolio companies across B2B, software, and consumer industries.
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

      {/* 11. 3 different businesses past $100,000,000. */}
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

      {/* 12. Quote Card */}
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

      {/* 13. Everything you get in the 2 days + The Wealth Workshop Showcase */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>Everything you get in the 2 days.</h2>
          <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: 26, fontWeight: 800, color: '#16133a', marginBottom: 16 }}>The Wealth Workshop</h3>
              <div style={{ display: 'grid', gap: 12 }}>
                {INCLUDED_ITEMS.map((item) => (
                  <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'center', background: '#ffffff', border: '1px solid #ddd6fe', borderRadius: 14, padding: '16px 18px', fontSize: 15, fontWeight: 600, color: '#16133a' }}>
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img src="/images/wealth/ww-hero.webp" alt="The Wealth Workshop with Sharran Srivatsaa" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe', marginBottom: 14, boxShadow: '0 14px 36px rgba(15,14,42,0.1)' }} />
              <div className="grid-4" style={{ gap: 10 }}>
                <img src="/images/wealth/ww-hero.webp" alt="Wealth Workshop session" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 10 }} />
                <img src="/images/wealth/ww-stage-sharran-33.webp" alt="Sharran on stage" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 10 }} />
                <img src="/images/marketing/m_11_6a9addd4a6be51c4a0d2846e_fw-foun.webp" alt="Roundtable" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 10 }} />
                <img src="/images/marketing/tlc-prize-room.webp" alt="Workshop room" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 10 }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Upcoming Wealth Workshops in Las Vegas */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 24 }}>Upcoming Wealth Workshops in Las Vegas</h2>
          <div className="grid-3" style={{ gap: 18, maxWidth: 960, margin: '0 auto 24px' }}>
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
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: 19, fontWeight: 700, color: '#16133a', marginBottom: 6 }}>These dates don’t work for you?</h3>
            <p style={{ fontSize: 14.5, color: '#4b5563' }}>We have more dates available. Fill out the form below and talk to our team.</p>
          </div>
        </div>
      </section>

      {/* 15. See if your business qualifies for the Wealth Workshop (#sc-bk / #sc-form) */}
      <section id="sc-bk" className="section section-cream" style={{ scrollMarginTop: 100 }}>
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'start' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4vw, 44px)', marginBottom: 16 }}>
                See if your business qualifies for the Wealth Workshop
              </h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65, marginBottom: 24 }}>
                This is for owners doing $3M+ a year. We group the room by revenue so every roundtable is directly relevant.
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

      {/* 16. Where it happens */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 44, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 12 }}>Where it happens</h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 12 }}>
                Held live, in person at 10XbyAi Workshop HQ in Las Vegas, Nevada. Full venue address, parking, and arrival instructions are sent by email immediately after your seat is confirmed.
              </p>
              <p style={{ fontSize: 14, color: '#4f46e5', fontWeight: 700 }}>2 Full Days • In-Person • $3M+ Business Owners</p>
            </div>
            <img src="/images/wf/workshop_4b_9.webp" alt="Wealth Workshop venue" style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }} />
          </div>
        </div>
      </section>

      {/* 17. See what founders are saying */}
      <section className="section section-cream">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: 26 }}>See what founders are saying</h2>
          <div style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid #ddd6fe', boxShadow: '0 12px 34px rgba(15,14,42,0.06)' }}>
            <img src="/images/marketing/m_10_6afca412d190b8a9b0948e18_dyb-pro.png" alt="Verified Google reviews" style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* 18. Questions founders ask before they come */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>Questions founders ask before they come</h2>
          <div style={{ maxWidth: 960, margin: '0 auto' }}>
            <FaqAccordion items={WEALTH_FAQS} />
          </div>
        </div>
      </section>

      {/* 19. Final CTA */}
      <section className="page-hero" style={{ paddingTop: 68, paddingBottom: 72 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 800, color: '#ffffff', marginBottom: 26, lineHeight: 1.15 }}>
            Ready to build a plan for the money your business produces?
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
