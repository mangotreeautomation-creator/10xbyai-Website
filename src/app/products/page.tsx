import Link from 'next/link';
import { FULL_PRODUCTS, FUNNEL_TIERS, STATS } from '@/data/site';

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">One Connected AI Business System</span>
          <h1>Six AI Solutions. One Autopilot Engine.</h1>
          <p>
            Engineered by Mango Tree Technology LLP to stop 25–35% monthly revenue leakage and align your entire team — zero coding required.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/business-kundali" className="btn-white">Book 1:1 Business Kundali — ₹999</Link>
            <Link href="/roadmap-5dept" className="btn-outline-light">Explore 5-Dept Framework</Link>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s) => (
              <div key={s.label} className="stat-item">
                <div className="stat-val">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">The 10xbyai Product Suite</h2>
            <p className="section-sub">Clean, plug-and-play AI software that works inside WhatsApp, calls, and your CRM.</p>
          </div>
          <div className="grid-3">
            {FULL_PRODUCTS.map((p) => (
              <div key={p.title} className="card">
                <span className="card-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <ul style={{ listStyle: 'none', display: 'grid', gap: 6, fontSize: 13.5, color: '#1a1918', margin: '8px 0 12px' }}>
                  {p.points.map((pt) => (
                    <li key={pt}>✓ {pt}</li>
                  ))}
                </ul>
                <Link href="/business-kundali" className="btn-forest" style={{ padding: '10px 20px', fontSize: 13 }}>
                  Book Live Demo →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="funnel" className="section section-dark">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">4-Tier B2B Growth Funnel</h2>
            <p className="section-sub">Start with a focused audit and scale cleanly into full end-to-end automation.</p>
          </div>
          <div className="grid-4">
            {FUNNEL_TIERS.map((t) => (
              <div
                key={t.name}
                style={{
                  background: t.featured ? '#1e3a2f' : 'rgba(255,255,255,0.05)',
                  border: t.featured ? '1.5px solid #ffffff' : '1px solid #2d5645',
                  borderRadius: 18,
                  padding: 26,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#d8e2dc' }}>
                  {t.level}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: '#ffffff' }}>{t.name}</h3>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#ffffff' }}>
                  {t.price} {t.note && <span style={{ fontSize: 12, fontWeight: 500, color: '#d8e2dc' }}>{t.note}</span>}
                </div>
                <p style={{ fontSize: 13.5, color: '#d8e2dc', flex: 1 }}>{t.desc}</p>
                <Link href={t.href} className={t.featured ? 'btn-white' : 'btn-outline-light'} style={{ marginTop: 8 }}>
                  {t.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
