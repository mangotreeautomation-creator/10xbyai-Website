import Link from 'next/link';

export interface ProductDetailProps {
  badge: string;
  title: string;
  subtitle: string;
  img: string;
  features: { title: string; desc: string }[];
  metrics: { value: string; label: string }[];
  outcomes: string[];
}

export default function ProductDetailTemplate({
  badge,
  title,
  subtitle,
  img,
  features,
  metrics,
  outcomes,
}: ProductDetailProps) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">{badge}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
            <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ padding: '14px 28px', fontSize: 14 }}>
              Book Live Demo →
            </Link>
            <Link href="/business-kundali" className="btn-outline" style={{ padding: '13px 24px', fontSize: 14, color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)' }}>
              Get Business Kundli @ ₹999
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="about-split" style={{ alignItems: 'center' }}>
            <div style={{ background: '#ede9fe', borderRadius: 20, padding: 24, textAlign: 'center', border: '1px solid #ddd6fe' }}>
              <img src={img} alt={title} style={{ maxHeight: 320, margin: '0 auto', objectFit: 'contain' }} />
            </div>
            <div>
              <span className="eyebrow">Key Metrics</span>
              <div className="grid-3" style={{ marginTop: 12, marginBottom: 24 }}>
                {metrics.map((m) => (
                  <div key={m.label} className="card" style={{ padding: 16, textAlign: 'center' }}>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#4f46e5' }}>{m.value}</div>
                    <div style={{ fontSize: 12, color: 'var(--sage)', marginTop: 4 }}>{m.label}</div>
                  </div>
                ))}
              </div>
              <h2 className="section-title" style={{ fontSize: 24, marginBottom: 14 }}>What You Get</h2>
              <ul style={{ display: 'grid', gap: 10, listStyle: 'none', padding: 0, margin: 0 }}>
                {outcomes.map((o) => (
                  <li key={o} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: 'var(--forest-dark)' }}>
                    <span style={{ color: '#4f46e5', fontWeight: 800 }}>✓</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core Capabilities</span>
            <h2 className="section-title">How {title} Works</h2>
          </div>
          <div className="grid-3">
            {features.map((f, i) => (
              <div key={f.title} className="card">
                <span className="card-tag">0{i + 1}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
