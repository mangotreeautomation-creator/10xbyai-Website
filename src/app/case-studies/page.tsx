import Link from 'next/link';
import CaseStudiesShowcase from '@/components/CaseStudiesShowcase';
import { BRAND } from '@/data/site';

const PROOF_METRICS = [
  { value: '1L+', label: 'Businesses Scaled' },
  { value: '<3s', label: 'Avg AI Response' },
  { value: '₹10L+', label: 'Avg Monthly Leak Solved' },
  { value: '3 Days', label: 'System Go-Live' },
];

const ROLLOUT_STEPS = [
  {
    num: '01',
    title: 'Diagnose Profit Leaks',
    desc: 'We audit your enquiry speed, follow-up drop-offs, collections, and team task execution to find exact rupee leaks.',
  },
  {
    num: '02',
    title: 'Deploy in 3 Days',
    desc: 'Mango Tree Technology LLP engineers connect AI Call, WhatsApp AI, CRM & Task Tracker into your existing tools — zero coding.',
  },
  {
    num: '03',
    title: 'Scale 1x → 10x',
    desc: 'Start with one high-ROI workflow, verify results in 14 days, and expand across Sales, Ops, Accounts & HR.',
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* 1. Spacious 2-Column Editorial Hero with Visual */}
      <section className="page-hero" style={{ paddingTop: 48, paddingBottom: 56 }}>
        <div className="container">
          <div className="cs-hero-split">
            <div className="cs-hero-copy">
              <span className="eyebrow eyebrow-light">10XbyAi • Verified Case Studies</span>
              <h1 style={{ textAlign: 'left', margin: '0 0 14px' }}>
                Real Indian Businesses. Real 1x → 10x Results.
              </h1>
              <p style={{ textAlign: 'left', margin: '0 0 24px', maxWidth: 560 }}>
                See how {BRAND.legal} helps ₹1Cr+ MSMEs &amp; mid-size enterprises eliminate profit leaks, automate follow-ups, and scale without founder firefighting.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ padding: '13px 26px', fontSize: 14 }}>
                  Apply for 1-Day Workshop →
                </Link>
                <Link href="/books" className="btn-hero-ghost" style={{ padding: '12px 22px', fontSize: 14 }}>
                  Explore AI Books →
                </Link>
              </div>
            </div>

            <div className="cs-hero-visual">
              <img
                src="/images/case-studies/hero-control-tower.jpg"
                alt="10XbyAi AI Business Automation Control Tower"
              />
            </div>
          </div>

          <div className="cs-hero-metrics">
            {PROOF_METRICS.map((m) => (
              <div key={m.label} className="cs-hero-metric">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Spacious Interactive Case Studies Showcase */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Industry Case Studies</span>
            <h2 className="section-title">Before &amp; After 10XbyAi Deployment</h2>
            <p className="section-sub">
              Filter by industry to see exact bottlenecks, AI workflows deployed, and measurable monthly ROI.
            </p>
          </div>
          <CaseStudiesShowcase />
        </div>
      </section>

      {/* 3. How Mango Tree Technology LLP Delivers */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Engineered by {BRAND.legal}</span>
            <h2 className="section-title">How Every Case Study Goes Live in 3 Days</h2>
          </div>
          <div className="grid-3">
            {ROLLOUT_STEPS.map((s) => (
              <div key={s.num} className="card">
                <span style={{ fontSize: 24, fontWeight: 900, color: '#4f46e5', display: 'block', marginBottom: 8 }}>
                  {s.num}
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bottom Conversion CTA */}
      <section className="section section-cream">
        <div className="container">
          <div className="cs-cta-banner">
            <div>
              <span className="eyebrow" style={{ marginBottom: 8 }}>Your Business Next</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 8px', fontSize: 'clamp(24px, 3vw, 34px)' }}>
                Want These Numbers in Your Company?
              </h2>
              <p style={{ margin: 0, color: 'var(--sage)', fontSize: 15.5, maxWidth: 580 }}>
                Join our 1-Day AI Scaling Workshop or get a 1:1 Profit Leak Audit to map your exact leaks and 1x → 10x AI roadmap.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ padding: '14px 26px', fontSize: 14 }}>
                Apply for 1-Day Workshop →
              </Link>
              <Link href="/books" className="btn-outline" style={{ padding: '13px 22px', fontSize: 14 }}>
                Explore AI Books →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
