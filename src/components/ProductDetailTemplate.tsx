import Link from 'next/link';
import InteractiveFlipBook from '@/components/InteractiveFlipBook';

export interface ProductDetailProps {
  badge: string;
  title: string;
  subtitle: string;
  img: string;
  pagesDir?: string;
  pageCount?: number;
  features: { title: string; desc: string }[];
  metrics: { value: string; label: string }[];
  outcomes: string[];
}

export default function ProductDetailTemplate({
  badge,
  title,
  subtitle,
  img,
  pagesDir,
  pageCount,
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
          <div className="section-head" style={{ marginBottom: 28 }}>
            <span className="eyebrow">Interactive Book Preview</span>
            <h2 className="section-title">Open &amp; Flip Through {title}</h2>
          </div>
          <InteractiveFlipBook title={title} img={img} pagesDir={pagesDir} pageCount={pageCount} />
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
