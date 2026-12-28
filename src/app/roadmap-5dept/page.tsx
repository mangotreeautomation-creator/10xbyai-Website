import Link from 'next/link';
import { DEPARTMENTS } from '@/data/site';

export default function Roadmap5DeptPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Operating Rhythm</span>
          <h1>The 5-Department AI Framework</h1>
          <p>AI handles repetition; your people handle exceptions, judgment, and relationships.</p>
          <Link href="/business-kundali" className="btn-white">Get Your Custom Roadmap — ₹999</Link>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 18 }}>
            {DEPARTMENTS.map((d) => (
              <div key={d.num} className="card" style={{ borderTop: '4px solid #1e3a2f' }}>
                <span className="card-tag">{d.num} • {d.tag}</span>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ background: '#152720', color: '#fff', borderRadius: 18, padding: '28px 32px', marginTop: 36, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
            {['1 • Lead Captured', '2 • AI Qualifies', '3 • Team Executes', '4 • Outcome Logged'].map((step, i) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', padding: '10px 18px', borderRadius: 999, fontSize: 14, fontWeight: 600 }}>
                  {step}
                </span>
                {i < 3 && <span style={{ opacity: 0.6, fontWeight: 800 }}>→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
