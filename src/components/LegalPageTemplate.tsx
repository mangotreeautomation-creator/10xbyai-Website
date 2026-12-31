import Link from 'next/link';
import { BRAND } from '@/data/site';

export interface LegalSection {
  num: string;
  heading: string;
  body: string[];
}

export default function LegalPageTemplate({
  eyebrow,
  title,
  subtitle,
  updatedAt = 'December 31, 2026',
  sections,
  extra,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  updatedAt?: string;
  sections: LegalSection[];
  extra?: React.ReactNode;
}) {
  return (
    <>
      <section className="page-hero" style={{ paddingTop: 42, paddingBottom: 46 }}>
        <div className="container">
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h1>{title}</h1>
          <p style={{ maxWidth: 660, margin: '0 auto 16px' }}>{subtitle}</p>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: '#c4b5fd' }}>
            {BRAND.name} • {BRAND.legal} • Last Updated: {updatedAt}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container" style={{ maxWidth: 920 }}>
          <div style={{ display: 'grid', gap: 18 }}>
            {sections.map((s) => (
              <article
                key={s.num}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e9e5ff',
                  borderRadius: 18,
                  padding: '24px 26px',
                  boxShadow: '0 8px 24px rgba(22, 19, 58, 0.04)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 900, color: '#4f46e5', letterSpacing: '0.04em' }}>
                    {s.num}
                  </span>
                  <h2 style={{ fontSize: 19, fontWeight: 800, color: 'var(--forest-dark)', margin: 0 }}>
                    {s.heading}
                  </h2>
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {s.body.map((p, idx) => (
                    <p key={idx} style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: 'var(--sage)' }}>
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {extra}

          <div
            style={{
              marginTop: 28,
              background: '#ffffff',
              border: '1.5px solid #ddd6fe',
              borderRadius: 18,
              padding: '22px 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <strong style={{ display: 'block', fontSize: 15.5, color: 'var(--forest-dark)' }}>
                Questions for {BRAND.legal}?
              </strong>
              <span style={{ fontSize: 13.5, color: 'var(--sage)' }}>
                Reach our compliance &amp; support desk anytime or return to the main site.
              </span>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link href="/apply" className="btn-forest" style={{ padding: '11px 22px', fontSize: 13.5 }}>
                Contact 10XbyAi →
              </Link>
              <Link href="/" className="btn-outline" style={{ padding: '10px 20px', fontSize: 13.5 }}>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
