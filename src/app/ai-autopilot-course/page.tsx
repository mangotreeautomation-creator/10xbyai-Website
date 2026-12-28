import Link from 'next/link';
import { COURSES } from '@/data/site';

export default function CoursePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">10xbyai Education</span>
          <h1>AI Courses &amp; Implementation Playbooks</h1>
          <p>Zero-code courses built for MSME &amp; mid-size founders so your whole team adopts AI — not just the founder.</p>
          <Link href="/business-kundali" className="btn-white">Book 1:1 Business Kundali — ₹999</Link>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-3">
            {COURSES.map((c) => (
              <Link key={c.num} href={c.href} className="card">
                <span className="card-tag">Course {c.num}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span style={{ fontWeight: 700, fontSize: 13.5, color: '#1e3a2f' }}>Open Course →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
