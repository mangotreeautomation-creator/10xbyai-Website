import Link from 'next/link';
import exactPages from '@/data/exactPages.json';

type ExactPage = {
  route: string; title: string; h1: string;
  sections: { tag: string; text: string }[];
  images: { src: string; alt: string }[];
};
const PAGE = (exactPages as Record<string, ExactPage>)['/guides'];

export default function GuidesPage() {
  const headings = PAGE?.sections.filter((s) => s.tag === 'h2' || s.tag === 'h3') || [];
  const paras = PAGE?.sections.filter((s) => s.tag === 'p') || [];
  const imgs = PAGE?.images || [];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Free Resources</span>
          <h1>{PAGE?.h1 || 'Guides & Tools'}</h1>
          {paras[0] && <p>{paras[0].text}</p>}
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-3">
            {imgs.slice(0, 18).map((im, i) => (
              <div key={im.src} className="card">
                <div className="card-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                  <img src={im.src} alt={im.alt || `Guide ${i + 1}`} style={{ objectFit: 'cover' }} />
                </div>
                <h3>{headings[i]?.text || im.alt || `Guide ${i + 1}`}</h3>
                {paras[i + 1] && <p>{paras[i + 1].text}</p>}
                <Link href="/workshop-4b#sc-form" className="btn-outline">Ready To Scale →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
