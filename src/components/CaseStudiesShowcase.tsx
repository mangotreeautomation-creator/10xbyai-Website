'use client';
import Link from 'next/link';
import { useState } from 'react';

interface CaseStudy {
  id: string;
  industry: string;
  company: string;
  city: string;
  img: string;
  headline: string;
  challenge: string;
  solution: string;
  beforeStat: { label: string; value: string };
  afterStat: { label: string; value: string };
  impact: string;
  modules: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'mfg-pune',
    industry: 'Manufacturing & Trading',
    company: 'Precision Auto-Components Pvt. Ltd.',
    city: 'Pune • 85 Staff',
    img: '/images/case-studies/manufacturing-logistics.jpg',
    headline: 'Recovered ₹9.8L/month in stuck receivables & cut quote turnaround from 18 hrs to 4 mins',
    challenge: 'Quotations waited on manual approvals and ₹12.4L+ invoices sat overdue past 45 days due to zero follow-up rhythm.',
    solution: 'Deployed WhatsApp AI Quote Follow-Up + Automated Payment Reminder Cadence synced with Tally.',
    beforeStat: { label: 'Before (Quote Reply)', value: '18 hrs' },
    afterStat: { label: 'After (AI Reply)', value: '< 4 mins' },
    impact: '42% faster collections • ₹9.8L/mo recovered',
    modules: ['WhatsApp AI', 'Payment Reminders', 'Tally Sync'],
  },
  {
    id: 'edu-jaipur',
    industry: 'Education & Coaching',
    company: 'Apex Competitive Academy',
    city: 'Jaipur • 42 Staff',
    img: '/images/case-studies/service-sales-team.jpg',
    headline: '2.4× higher batch enrollments with <3s AI Call & 14-day WhatsApp nurture',
    challenge: '68% of Meta & Google leads went cold after Day 2 because counselors could not call every enquiry on time.',
    solution: 'Installed 24/7 AI Voice Qualification (<3s) + Day 1, 2, 4, 7 & 14 WhatsApp AI follow-up flows.',
    beforeStat: { label: 'Before (Lead Conversion)', value: '7.5%' },
    afterStat: { label: 'After (With 10XbyAi)', value: '18.2%' },
    impact: '2.4× enrollments • Zero extra counselors',
    modules: ['AI Call', 'WhatsApp AI', 'Human+AI CRM'],
  },
  {
    id: 'health-indore',
    industry: 'Healthcare & Clinics',
    company: 'CarePlus Multi-Specialty Clinic',
    city: 'Indore • 60 Staff',
    img: '/images/case-studies/service-sales-team.jpg',
    headline: 'Cut patient no-shows from 28% to 7% & answered 94% of inbound calls 24/7',
    challenge: 'Front desk missed 110+ calls/week during peak OPD hours and patients frequently forgot scheduled appointments.',
    solution: 'Deployed multilingual AI Voice Receptionist + automated WhatsApp slot confirmation & location pins.',
    beforeStat: { label: 'Before (No-Show Rate)', value: '28%' },
    afterStat: { label: 'After (No-Show Rate)', value: '7%' },
    impact: '+₹6.4L/mo OPD revenue • 94% call pickup',
    modules: ['AI Voice Agent', 'Slot Booking', 'WhatsApp Alerts'],
  },
  {
    id: 'realty-amd',
    industry: 'Real Estate',
    company: 'Skyline Infra & Realty',
    city: 'Ahmedabad • 50 Staff',
    img: '/images/case-studies/hero-control-tower.jpg',
    headline: '3.1× more qualified site visits booked within 30 days of going live',
    challenge: 'Paid property leads waited 4+ hours for a callback and sales reps chased unqualified curiosity enquiries.',
    solution: 'AI Filters, Humans Close: AI scored budget, location & timeline in 60 seconds and routed hot buyers live.',
    beforeStat: { label: 'Before (Site Visits)', value: '19 / mo' },
    afterStat: { label: 'After (Site Visits)', value: '59 / mo' },
    impact: '3.1× site visits • 64% less rep wasted time',
    modules: ['AI Lead Scoring', 'Instant Callback', 'CRM Pipeline'],
  },
  {
    id: 'd2c-surat',
    industry: 'D2C & Logistics',
    company: 'DesiCraft Direct & Distribution',
    city: 'Surat • 110 Staff',
    img: '/images/case-studies/manufacturing-logistics.jpg',
    headline: 'Reduced COD return-to-origin (RTO) losses by 34% with automated WhatsApp verification',
    challenge: 'High fake COD orders and unconfirmed dispatch addresses caused ₹4.5L+ monthly logistics losses.',
    solution: 'Automated WhatsApp COD confirmation + failed-payment UPI recovery + Daily Task AI-Tracker for dispatch.',
    beforeStat: { label: 'Before (COD RTO)', value: '29%' },
    afterStat: { label: 'After (COD RTO)', value: '19%' },
    impact: '34% lower RTO • 100% dispatch tracking',
    modules: ['WhatsApp AI', 'COD Recovery', 'Daily Task Tracker'],
  },
  {
    id: 'b2b-mumbai',
    industry: 'B2B Services',
    company: 'FinEdge Advisory Group',
    city: 'Mumbai • 35 Staff',
    img: '/images/case-studies/hero-control-tower.jpg',
    headline: 'Freed 18 hours/week of founder time with Daily Task AI-Tracker & Control Tower',
    challenge: 'Founder spent 3+ hours daily chasing staff on WhatsApp for client deliverables, compliance dates & updates.',
    solution: 'Implemented Daily Task AI-Tracker with automated staff follow-up calls and a 9 AM exception-only Founder Brief.',
    beforeStat: { label: 'Before (Chasing Time)', value: '22 hrs/wk' },
    afterStat: { label: 'After (Control Tower)', value: '4 hrs/wk' },
    impact: '18 hrs/wk freed • 100% on-time client SLAs',
    modules: ['Daily Task Tracker', 'AI Follow-Up Calls', 'Founder Brief'],
  },
];

const FILTERS = ['All', ...Array.from(new Set(CASE_STUDIES.map((c) => c.industry)))];

export default function CaseStudiesShowcase() {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.industry === filter);
  const featured = visible[0];
  const rest = visible.slice(1);

  return (
    <div>
      {/* Filter Pills */}
      <div className="cs-filters" role="tablist" aria-label="Filter case studies by industry">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={`cs-filter-btn ${filter === f ? 'is-active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Featured Wide Case Study Spotlight */}
      {featured && (
        <article className="cs-spotlight">
          <div className="cs-spotlight-img">
            <img src={featured.img} alt={featured.company} />
          </div>
          <div className="cs-spotlight-body">
            <div className="cs-card-top">
              <span className="card-tag">Featured • {featured.industry}</span>
              <span className="cs-city">{featured.city}</span>
            </div>
            <div className="cs-company">{featured.company}</div>
            <h3 className="cs-headline" style={{ fontSize: 'clamp(20px, 2.3vw, 25px)' }}>{featured.headline}</h3>

            <div className="cs-compare">
              <div className="cs-metric cs-before">
                <span>{featured.beforeStat.label}</span>
                <strong>{featured.beforeStat.value}</strong>
              </div>
              <div className="cs-arrow" aria-hidden="true">→</div>
              <div className="cs-metric cs-after">
                <span>{featured.afterStat.label}</span>
                <strong>{featured.afterStat.value}</strong>
              </div>
            </div>

            <div className="cs-details">
              <p><strong>Bottleneck:</strong> {featured.challenge}</p>
              <p><strong>10XbyAi System:</strong> {featured.solution}</p>
            </div>

            <div className="cs-footer">
              <span className="cs-impact">✓ {featured.impact}</span>
              <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ padding: '11px 22px', fontSize: 13 }}>
                Get Similar Results →
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Spacious Visual Case Studies Grid */}
      {rest.length > 0 && (
        <div className="cs-grid">
          {rest.map((cs) => (
            <article key={cs.id} className="cs-card">
              <div className="cs-card-media">
                <img src={cs.img} alt={cs.company} />
                <span className="cs-media-badge">{cs.industry}</span>
              </div>

              <div className="cs-card-top">
                <span className="cs-company">{cs.company}</span>
                <span className="cs-city">{cs.city}</span>
              </div>

              <h3 className="cs-headline">{cs.headline}</h3>

              <div className="cs-compare">
                <div className="cs-metric cs-before">
                  <span>{cs.beforeStat.label}</span>
                  <strong>{cs.beforeStat.value}</strong>
                </div>
                <div className="cs-arrow" aria-hidden="true">→</div>
                <div className="cs-metric cs-after">
                  <span>{cs.afterStat.label}</span>
                  <strong>{cs.afterStat.value}</strong>
                </div>
              </div>

              <div className="cs-details">
                <p><strong>Bottleneck:</strong> {cs.challenge}</p>
                <p><strong>10XbyAi System:</strong> {cs.solution}</p>
              </div>

              <div className="cs-modules">
                {cs.modules.map((m) => (
                  <span key={m} className="cs-mod-pill">{m}</span>
                ))}
              </div>

              <div className="cs-footer">
                <span className="cs-impact">✓ {cs.impact}</span>
                <Link href="/workshop-4b#sc-form" className="cs-link">
                  Get Similar Results →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
