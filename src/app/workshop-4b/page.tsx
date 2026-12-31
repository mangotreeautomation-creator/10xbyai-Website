import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import WorkshopHeroVideo from '@/components/WorkshopHeroVideo';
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
  'Sales grew this year, yet 25–35% of profit quietly leaked out in delays and rework.',
  'You hired capable people, yet the team still chases you for daily answers.',
  'Paid leads go cold after day two because follow-ups rely on memory, not systems.',
  'You know roughly how the business is doing — you cannot see live numbers today.',
  'Too many disconnected tools with zero unified execution across Sales, Ops & HR.',
];

const FOUR_SYSTEMS = [
  {
    num: '01',
    title: 'How You Get Customers',
    desc: 'Most growth still depends on referrals, ad spend, or luck. Slow replies kill paid leads in minutes — until 10XbyAi responds in under 3 seconds and captures every opportunity.',
  },
  {
    num: '02',
    title: 'How You Sell',
    desc: 'Close rates swing every month because the biggest deals still wait on you. With 10XbyAi, AI filters and follows up relentlessly — so your closers only speak to ready buyers.',
  },
  {
    num: '03',
    title: 'How You Deliver',
    desc: "You handle today's orders, but the moment volume doubles, quality slips and deadlines break. 10XbyAi locks in daily task accountability so execution never depends on mood or memory.",
  },
  {
    num: '04',
    title: 'How It All Runs',
    desc: 'No clear owner on outcomes, scattered WhatsApp updates, and zero live numbers you trust. 10XbyAi gives you one Founder Control Tower — so the company runs on systems, not you.',
  },
];

const ONE_DAY_ITEMS = [
  'Session 1 — Profit Leak Diagnosis: Pinpoint every hidden leak across Marketing, Sales, Ops, Accounts & HR.',
  'Session 2 — Growth Lever Mapping: Rank your highest-ROI automation wins for 1x–10x revenue and margin lift.',
  'Session 3 — AI Call & WhatsApp AI Setup: Deploy <3s instant reply and automated follow-up flows without adding headcount.',
  'Session 4 — Human + AI Sales Pipeline: Connect Meta, Google, forms & calls into one clean CRM with human approval gates.',
  'Session 5 — Team Accountability System: Align every employee with daily task tracking and exception-only alerts.',
  'Session 6 — Zero-Coding Integration: Map a clean rollout tailored to your team size and existing Tally, Zoho, or ERP.',
  'Your 90-Day Execution Blueprint: Walk away in 1 day with a step-by-step plan built on your real business numbers.',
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
      {/* 1. Executive Hero — 1-Day 10XbyAi Workshop */}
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
              1L+ Businesses Scaled:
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
              Build an AI Business Automation system with 10XbyAi that runs without you.
            </span>
          </h1>

          <WorkshopHeroVideo videoId="sGH-mQvjBao" />

          <div
            style={{
              maxWidth: 920,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 18px',
                borderRadius: 999,
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                fontSize: 13.5,
                color: '#e8e3fd',
              }}
            >
              <span style={{ color: '#facc15', fontSize: 15, letterSpacing: '1.5px' }} aria-label="5 stars">★★★★★</span>
              <span>
                <strong style={{ color: '#ffffff' }}>4.9 Google Rating</strong> • 1-Day Live Workshop • Zero Coding
              </span>
            </div>

            <a href="#sc-form" className="btn-white" style={{ padding: '15px 36px', fontSize: 15, fontWeight: 800 }}>
              Apply for a Seat →
            </a>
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
                alt="10XbyAi 1-Day AI Scaling Workshop"
                style={{ width: '100%', borderRadius: 18, border: '1px solid #ddd6fe', marginBottom: 28 }}
              />
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(28px, 3.6vw, 44px)', margin: 0 }}>
                More people and more tools won&apos;t fix a broken operating system.
              </h2>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#4b5563', marginBottom: 18 }}>
                Signs you need the 1-Day 10XbyAi Workshop:
              </div>
              <div style={{ display: 'grid', gap: 16 }}>
                {SYMPTOMS.map((s) => (
                  <div key={s} style={{ borderLeft: '3px solid #4f46e5', paddingLeft: 18, fontSize: 15.5, color: '#4b5563', lineHeight: 1.6 }}>
                    {s}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 26, fontSize: 15.5, fontWeight: 600, color: '#16133a', lineHeight: 1.65 }}>
                Your team isn&apos;t the problem — missing systems are. In one focused day, 10XbyAi helps you expose every profit leak and install the exact AI workflows that unlock 1x–10x growth.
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
              <span className="eyebrow">The Four Systems</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                Every business runs on four systems.
              </h2>
              <p style={{ color: '#4b5563', fontSize: 16, marginBottom: 28 }}>
                In the 1-Day 10XbyAi Workshop, we diagnose all four with you — expose where profit is quietly bleeding — and show you the exact first system to automate.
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

      {/* 4. What the 1-Day 10XbyAi Workshop Delivers */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 24 }}>
                What you build in the 1-Day 10XbyAi Workshop
              </h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 16 }}>
                {ONE_DAY_ITEMS.map((item) => (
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
                  alt={`10XbyAi 1-Day Workshop Session ${i + 1}`}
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
              Start with one high-leak workflow during the 1-day workshop, measure saved hours and recovered revenue, and scale to 1x–10x leverage without coding.
            </p>
          </div>

          <div className="grid-2" style={{ gap: 48, alignItems: 'center', marginTop: 40 }}>
            <div>
              <span className="eyebrow">Founder Reality Check</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                Too busy inside the business to step back? That&apos;s the exact leak.
              </h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.7, marginBottom: 24 }}>
                Missed follow-ups, manual reporting, and owner-dependent approvals compound quietly every month. In 1 day with 10XbyAi, you pinpoint what is dragging profit down and install the fastest AI system to fix it permanently.
              </p>
              <a href="#sc-form" className="btn-forest">Apply for a Seat →</a>
            </div>

            <img
              src="/images/wf/workshop_4b_10.webp"
              alt="Founders aligning on 10XbyAi execution"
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
                Custom AI systems built for growing Indian industries
              </h2>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65, marginBottom: 14 }}>
                Whether you run manufacturing, real estate, healthcare, or distribution, our 1-Day 10XbyAi Workshop maps your real workflows before we automate a single step.
              </p>
              <p style={{ fontSize: 15.5, color: '#4b5563', lineHeight: 1.65, marginBottom: 28 }}>
                Pick a slot on the right to apply for your seat and review your top profit leaks and 1x–10x AI roadmap with Mango Tree Technology LLP.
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
