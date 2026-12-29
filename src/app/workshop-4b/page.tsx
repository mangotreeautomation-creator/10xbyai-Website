import Link from 'next/link';
import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import ScalingScheduler from '@/components/ScalingScheduler';
import FaqAccordion from '@/components/FaqAccordion';
import { HOME_FAQS } from '@/data/site';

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

const SYMPTOMS = [
  'You take time off and come back to a list of decisions nobody would make without you.',
  "Revenue went up and your take-home didn't.",
  'You hired good people, and still answer the same questions every week.',
  "You know roughly what your numbers are. You couldn't pull them today.",
  "You don't lack hustle, but it's no longer the core driver of revenue.",
  "You have ten things to fix, but you're not sure which one drives the most growth.",
];

const FOUR_SYSTEMS = [
  {
    num: '01',
    title: 'How You Get Customers',
    desc: "Most of your growth still comes from referrals and word of mouth. That works until it doesn't, and you can't turn it up in a slow month.",
  },
  {
    num: '02',
    title: 'How You Sell',
    desc: 'Close rate swings month to month. The big deals still close because you got on the call. Nobody runs the process the way you do, so nobody else can carry it.',
  },
  {
    num: '03',
    title: 'How You Deliver',
    desc: "You can handle today's volume. Take on more and quality slips, clients notice, and the team gets stretched thin.",
  },
  {
    num: '04',
    title: 'How It All Runs',
    desc: 'No clear owner on outcomes, no numbers you trust, meetings that change nothing afterward. Good people pulling in different directions.',
  },
];

const TWO_DAYS_ITEMS = [
  'How to look at your business the way an investor does, so your time goes to what actually moves it.',
  'The six numbers that decide what your company is worth, and how to move each one.',
  'The five risks that make a company worth less, starting with the one where everything depends on you.',
  'You score your own business live on eleven metrics and leave with your own number.',
  "How to find what's capping you right now, and what to do about it first.",
  'How to get out of the middle: what to hand off, who to hand it to, and how to know it will hold.',
  'Day two, in small groups by revenue, working on your own business with our operators.',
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
      {/* 1. Dark Forest Hero — Exact crisp 2-line headline + Real Hero Video */}
      <section className="page-hero" style={{ paddingTop: 52, paddingBottom: 64 }}>
        <div className="container" style={{ maxWidth: 1080 }}>
          <h1 style={{ lineHeight: 1.06, marginBottom: 30, maxWidth: 'none' }}>
            <span style={{ display: 'block', color: '#ffffff', fontSize: 'clamp(34px, 5.6vw, 72px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04, marginBottom: 10 }}>
              Want to 2x–3x Your Business?
            </span>
            <span style={{ display: 'block', color: '#f2f5f3', fontSize: 'clamp(19px, 2.6vw, 33px)', fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.22 }}>
              Start with your Business Kundli — then build a system that runs without you.
            </span>
          </h1>

          <div style={{ maxWidth: 820, margin: '0 auto 30px' }}>
            <VidalyticsPlayer id="dIKsAOKOfqVMrD08" aspect="16 / 9" />
          </div>

          <a href="#sc-form" className="btn-white" style={{ padding: '15px 36px', fontSize: 15 }}>
            Apply for a seat →
          </a>

          <div style={{ marginTop: 18, fontSize: 13.5, color: '#d8e2dc' }}>
            ★★★★★ <strong style={{ color: '#fff' }}>4.9 rating</strong> • 5,000+ founders attended • 80 seats per workshop
          </div>
        </div>
      </section>

      {/* 2. Workshop Photo + Problem & Symptoms (exact Screenshots 2 & 3 layout) */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <img
                src="/images/wf/workshop_4b_6.webp"
                alt="Founders Workshop Session"
                style={{ width: '100%', borderRadius: 18, border: '1px solid #e2decf', marginBottom: 28 }}
              />
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(28px, 3.6vw, 44px)', margin: 0 }}>
                You&apos;re still the best operator in your company. That&apos;s the problem.
              </h2>
            </div>

            <div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#4e5652', marginBottom: 18 }}>
                Typical symptoms:
              </div>
              <div style={{ display: 'grid', gap: 16 }}>
                {SYMPTOMS.map((s) => (
                  <div key={s} style={{ borderLeft: '3px solid #1e3a2f', paddingLeft: 18, fontSize: 15.5, color: '#4e5652', lineHeight: 1.6 }}>
                    {s}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 26, fontSize: 15.5, fontWeight: 600, color: '#152720', lineHeight: 1.65 }}>
                These aren&apos;t six separate problems. They&apos;re what it looks like when a business outgrows the way it&apos;s run. You fix them by building the systems the company runs on, and by knowing which one to build first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Systems + 2x2 Real Vertical Video Testimonials (exact Screenshot 4 layout) */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'start' }}>
            <div>
              <span className="eyebrow">The Four Systems</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                A business runs on four systems.
              </h2>
              <p style={{ color: '#4e5652', fontSize: 16, marginBottom: 28 }}>
                We work through all four with you, then tell you which one to fix first.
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
                  <span style={{ fontSize: 22, fontWeight: 800, color: '#1e3a2f' }}>{sys.num}</span>
                  <h3 style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#152720' }}>
                    {sys.title}
                  </h3>
                  <p style={{ margin: 0 }}>{sys.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. What the two days actually cover + 2x2 Photo Collage (exact Screenshot 5 layout) */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 24 }}>
                What the two days actually cover
              </h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 16 }}>
                {TWO_DAYS_ITEMS.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 12, fontSize: 15.5, color: '#4e5652', lineHeight: 1.6 }}>
                    <span style={{ color: '#1e3a2f', fontWeight: 800 }}>✓</span>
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
                  alt={`Workshop Session ${i + 1}`}
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 14, border: '1px solid #e2decf' }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Fewer than 1 in 20 + Split Photo (exact Screenshot 6 layout) */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head" style={{ maxWidth: 780 }}>
            <h2 className="section-title">Fewer than 1 in 20 businesses ever pass $1M a year.</h2>
            <p className="section-sub">
              Everyone in this room already has. Capped at 80 on purpose, so the founders beside you are solving problems at your level.
            </p>
          </div>

          <div className="grid-2" style={{ gap: 48, alignItems: 'center', marginTop: 40 }}>
            <div>
              <span className="eyebrow">&ldquo;I can&apos;t be gone two days&rdquo;</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                Most founders who come here almost didn&apos;t.
              </h2>
              <p style={{ fontSize: 15.5, color: '#4e5652', lineHeight: 1.7, marginBottom: 24 }}>
                Busy season. A bid pending. Nobody who can cover the phone. It&apos;s a real problem, and it&apos;s the same problem the two days are built to fix. A business that can&apos;t run without you for two days won&apos;t run without you for two weeks either.
              </p>
              <Link href="/apply" className="btn-forest">Apply for a seat →</Link>
            </div>

            <img
              src="/images/wf/workshop_4b_10.webp"
              alt="Founders talking at workshop"
              style={{ width: '100%', borderRadius: 18, border: '1px solid #e2decf' }}
            />
          </div>
        </div>
      </section>

      {/* 6. Exact #sc-bk Booking Split Section (Wide executive layout — clean ~2in side margin only) */}
      <section id="sc-bk" className="section section-cream" style={{ scrollMarginTop: 100 }}>
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'start' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4vw, 46px)', marginBottom: 18 }}>
                Owners at your level, in industries like yours
              </h2>
              <p style={{ fontSize: 15.5, color: '#4e5652', lineHeight: 1.65, marginBottom: 14 }}>
                This is for owners doing over $1M a year. If you&apos;re still hunting for product-market fit, this isn&apos;t your room yet.
              </p>
              <p style={{ fontSize: 15.5, color: '#4e5652', lineHeight: 1.65, marginBottom: 28 }}>
                The mechanics are the same whether you&apos;re in the trades, services, or B2B. We group the room by revenue, so the owner beside you is solving problems your size.
              </p>
              <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {INDUSTRIES.map((ind) => (
                  <div
                    key={ind}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2decf',
                      borderRadius: 12,
                      padding: '16px 14px',
                      textAlign: 'center',
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: '#152720',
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
