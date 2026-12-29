import Link from 'next/link';
import exactPages from '@/data/exactPages.json';

type ExactPage = {
  route: string; title: string; h1: string;
  sections: { tag: string; text: string }[];
  images: { src: string; alt: string }[];
};
const PAGE = (exactPages as Record<string, ExactPage>)['/books'];

export default function BooksPage() {
  const headings = PAGE?.sections.filter((s) => s.tag === 'h2' || s.tag === 'h3') || [];
  const paras = PAGE?.sections.filter((s) => s.tag === 'p') || [];
  const imgs = PAGE?.images || [];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Books &amp; Playbooks</span>
          <h1>{PAGE?.h1 || 'The $100M Book Series'}</h1>
          {paras[0] && <p>{paras[0].text}</p>}
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-3">
            {imgs.map((im, i) => (
              <div key={im.src} className="card">
                <span className="card-tag">Book 0{i + 1}</span>
                <div className="card-img-wrap" style={{ background: '#f7f5ef', aspectRatio: '4 / 3' }}>
                  <img src={im.src} alt={im.alt || `Book ${i + 1}`} style={{ objectFit: 'contain', padding: 14 }} />
                </div>
                <h3>{headings[i]?.text || im.alt || `Book ${i + 1}`}</h3>
                {paras[i + 1] && <p>{paras[i + 1].text}</p>}
                <div className="card-actions">
                  <Link href="/workshop-4b#sc-form" className="btn-forest">Ready To Scale</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
