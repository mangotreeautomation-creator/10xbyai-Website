import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import ScalingScheduler from '@/components/ScalingScheduler';
import FaqAccordion from '@/components/FaqAccordion';
import { HOME_FAQS } from '@/data/site';

const INDUSTRIES = [
  'Manufacturing & Industrial',
  'Construction & Infra',
  'Real Estate & Developers',
  'Trading & Distribution',
  'Logistics & Supply Chain',
  'Healthcare & Clinics',
  'Pharma & Diagnostics',
  'Wellness & Fitness',
  'Legal & CA Firms',
  'Financial Services',
  'IT & SaaS Companies',
  'Marketing & Media',
  'Education & EdTech',
  'Coaching & Consulting',
  'Engineering Services',
  'Automotive & Dealers',
  'Hospitality & Retail',
  'B2B Enterprises',
  'D2C & E-Commerce',
  'And many more',
];

const SYMPTOMS = [
  'Step away for two days and every critical decision waits inside your WhatsApp.',
  'Sales climbed this year, yet 25–35% of profit quietly leaked out.',
  'You hired capable people, yet the team still chases you for daily answers.',
  'Leads go cold after day two because follow-ups rely on memory, not systems.',
  'You know roughly how the business is doing — you cannot see live numbers today.',
  'Too many tools, zero connected execution across Marketing, Sales, Ops & HR.',
];

const FOUR_SYSTEMS = [
  {
    num: '01',
    title: 'Lead & Follow-Up Engine',
    desc: 'Stop losing paid enquiries to slow replies. AI Call and WhatsApp AI Messages respond in under 10 seconds, qualify leads, and keep every prospect warm.',
  },
  {
    num: '02',
    title: 'Human + AI Sales Flow',
    desc: 'Let AI handle repetitive first-level calls and reminders so your closers focus purely on high-intent buyers and bigger deals.',
  },
  {
    num: '03',
    title: 'Daily Team Execution',
    desc: 'Replace scattered updates with a Daily Task Tracker, attendance visibility, and automated alerts whenever work slips.',
  },
  {
    num: '04',
    title: 'Live Founder Control',
    desc: 'One connected Business Kundli view showing real profit leaks, department health, and what to fix first — zero guesswork.',
  },
];

const TWO_DAYS_ITEMS = [
  'A complete Business Kundli audit revealing every negative leak dragging down your margin.',
  'Your strongest positive growth levers — ranked by exact 2x–10x revenue and profit impact.',
  'Live mapping of Marketing, Sales, Production, Operations, and HR into one AI-ready flow.',
  'Where AI Call and WhatsApp AI Messages recover missed leads without adding headcount.',
  'How to align every employee through daily task accountability and exception-only alerts.',
  'A clean, zero-coding rollout sequence tailored to your team size and existing ERP/CRM.',
  'Actionable 90-day execution blueprint built directly on your real business numbers.',
];

const COLLAGE = [
  '/images/wf/workshop_4b_7.webp',
  '/images/wf/workshop_4b_6.webp',
  '/images/wf/workshop_4b_8.webp',
  '/images/wf/workshop_4b_9.webp',
];

const TESTIMONIAL_IDS = [
  'vw8seDSordQ52VAo',
  'qrOP1l4PmB6V8Qy0',
  'Gpa6zi9bp18D0YO7',
  '2eNgpfIPRRX6NaNr',
];

export default function Workshop4bPage() {
  return (
    <>
      {/* 1. Dark Forest Hero — Single-line Executive Headline + Preserved Subheadline + Real Hero Video */}
      <section className="page-hero" style={{ paddingTop: 52, paddingBottom: 64 }}>
        <div className="container">
          <h1 style={{ lineHeight: 1.06, marginBottom: 30, maxWidth: 'none' }}>
            <span
              style={{
                display: 'block',
                color: '#ffffff',
                fontSize: 'clamp(30px, 5.2vw, 68px)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.04,
                marginBottom: 12,
              }}
            >
              ₹10Cr+ Business Owners:
            </span>
            <span
              style={{
                display: 'block',
                color: '#f2f5f3',
                fontSize: 'clamp(19px, 2.5vw, 32px)',
                fontWeight: 600,
                letterSpacing: '-0.015em',
                lineHeight: 1.24,
              }}
            >
              Start with your Business Kundli — then build a system that runs without you.
            </span>
          </h1>

          <div style={{ maxWidth: 920, margin: '0 auto 30px' }}>
            <VidalyticsPlayer id="dIKsAOKOfqVMrD08" aspect="16 / 9" />
          </div>

          <a href="#sc-form" className="btn-white" style={{ padding: '16px 40px', fontSize: 15.5, fontWeight: 800 }}>
            Book Your Business Kundli →
          </a>

          <div style={{ marginTop: 18, fontSize: 13.5, color: '#ddd6fe' }}>
            ★★★★★ <strong style={{ color: '#fff' }}>32+ Indian languages</strong> • &lt;10s first response • 2x–10x profit focus
          </div>
        </div>
      </section>

      {/* 2. Workshop Photo + Problem & Symptoms */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <img
                src="/images/wf/workshop_4b_6.webp"
                alt="10XbyAi Business Kundli Strategy Session"
                style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe', marginBottom: 28 }}
              />
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(28px, 3.6vw, 44px)', margin: 0 }}>
                More people and more tools won&apos;t fix a broken operating system.
              </h2>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#4b5563', marginBottom: 18 }}>
                Signs your business needs a Kundli audit:
              </div>
              <div style={{ display: 'grid', gap: 16 }}>
                {SYMPTOMS.map((s) => (
                  <div key={s} style={{ borderLeft: '3px solid #4f46e5', paddingLeft: 18, fontSize: 15.5, color: '#4b5563', lineHeight: 1.6 }}>
                    {s}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 26, fontSize: 15.5, fontWeight: 600, color: '#16133a', lineHeight: 1.65 }}>
                Your team isn&apos;t the problem — missing systems are. A Business Kundli reveals every negative leak first, then shows exactly which AI workflow unlocks 2x–10x growth fastest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Systems + 2x2 Real Vertical Video Testimonials */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'start' }}>
            <div>
              <span className="eyebrow">From Kundli to Execution</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                One connected AI system built around four pillars.
              </h2>
              <p style={{ color: '#4b5563', fontSize: 16, marginBottom: 28 }}>
                AI handles repetitive calls, messages, tracking, and follow-ups — your team focuses on judgment, relationships, and closing.
              </p>
              <div className="grid-2" style={{ gap: 16 }}>
                {TESTIMONIAL_IDS.map((vid) => (
                  <VidalyticsPlayer key={vid} id={vid} aspect="9 / 14" />
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gap: 18 }}>
              {FOUR_SYSTEMS.map((sys) => (
                <div key={sys.num} className="card" style={{ background: '#ffffff' }}>
                  <span style={{ fontSize: 22, fontWeight: 800, color: '#4f46e5' }}>{sys.num}</span>
                  <h3 style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#16133a' }}>
                    {sys.title}
                  </h3>
                  <p style={{ margin: 0 }}>{sys.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. What your Business Kundli & System Build cover */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 24 }}>
                What your Business Kundli &amp; AI blueprint deliver
              </h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 16 }}>
                {TWO_DAYS_ITEMS.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 12, fontSize: 15.5, color: '#4b5563', lineHeight: 1.6 }}>
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid-2" style={{ gap: 14 }}>
              {COLLAGE.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`10XbyAi Strategy Session ${i + 1}`}
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 14, border: '1px solid #ddd6fe' }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Built for Founders Who Refuse to Stay the Bottleneck */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head" style={{ maxWidth: 820 }}>
            <h2 className="section-title">Most founders wait until firefighting breaks growth.</h2>
            <p className="section-sub">
              Start with one high-leak workflow, measure saved hours and recovered revenue, and scale to 2x–10x leverage without coding.
            </p>
          </div>

          <div className="grid-2" style={{ gap: 48, alignItems: 'center', marginTop: 40 }}>
            <div>
              <span className="eyebrow">Founder Reality Check</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                Too busy inside the business to step back? That&apos;s the exact leak.
              </h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 24 }}>
                Missed follow-ups, manual reporting, and owner-dependent approvals compound quietly every month. A clear Business Kundli shows both what is dragging profit down and the fastest AI system to fix it permanently.
              </p>
              <a href="#sc-form" className="btn-forest">Book Your Business Kundli →</a>
            </div>

            <img
              src="/images/wf/workshop_4b_10.webp"
              alt="Founders aligning on AI execution"
              style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe' }}
            />
          </div>
        </div>
      </section>

      {/* 6. Full #sc-bk / #sc-form Booking Split Section */}
      <section id="sc-bk" className="section section-cream" style={{ scrollMarginTop: 100 }}>
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'start' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4vw, 46px)', marginBottom: 18 }}>
                Custom AI systems built for growing industries
              </h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65, marginBottom: 14 }}>
                Whether you run manufacturing, real estate, services, or distribution, every Kundli audit maps your real workflows before we automate a single step.
              </p>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65, marginBottom: 28 }}>
                Pick a slot on the right to review your top leaks, growth strengths, and exact 2x–10x AI roadmap with Mango Tree Technology LLP.
              </p>
              <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {INDUSTRIES.map((ind) => (
                  <div
                    key={ind}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #ddd6fe',
                      borderRadius: 12,
                      padding: '16px 14px',
                      textAlign: 'center',
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: '#16133a',
                      lineHeight: 1.35,
                    }}
                  >
                    {ind}
                  </div>
                ))}
              </div>
            </div>

            <ScalingScheduler />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head"><h2 className="section-title">FAQs</h2></div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
