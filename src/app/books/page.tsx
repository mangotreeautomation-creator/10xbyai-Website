import Link from 'next/link';
import { HOME_PRODUCTS } from '@/data/site';

export default function BooksPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">AI Business Automation • Books</span>
          <h1>10XbyAi AI Business Books &amp; Systems</h1>
          <p>
            Six practical field guides by Sandeep Singh — spot profit leaks, install department AI agents, and scale your business 1x–10x without chaos.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-3">
            {HOME_PRODUCTS.map((b, i) => (
              <Link
                key={b.title}
                href={b.primary.href}
                className="card"
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <span className="card-tag">Book 0{i + 1} • {b.tag}</span>
                  <div className="card-img-wrap" style={{ background: 'transparent', aspectRatio: '4 / 3', marginBottom: 12 }}>
                    <img src={b.img} alt={b.title} style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
                  </div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
                <div className="card-actions" style={{ marginTop: 14 }}>
                  <span className="btn-forest" style={{ width: '100%', textAlign: 'center' }}>
                    Open &amp; Read Book →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
