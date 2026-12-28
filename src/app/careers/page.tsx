import Link from 'next/link';
import mirrored from '@/data/mirroredPages.json';

type PageData = {
  route: string; title: string; h1: string;
  headings: string[]; paragraphs: string[];
  images: { src: string; alt: string }[];
  videoIds: string[];
};
const DATA = mirrored as Record<string, PageData>;

export default function CareersPage() {
  const page = DATA['/careers'];
  const imgs = (page?.images || []).slice(0, 12);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Careers</span>
          <h1>{page?.h1 || 'Build With Us'}</h1>
          <p>{page?.paragraphs?.[0] || 'Join our team and help build systems that scale real businesses.'}</p>
          <Link href="/apply" className="btn-white">Apply Now →</Link>
        </div>
      </section>

      {page?.headings?.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="grid-3">
              {page.headings.slice(0, 9).map((h, i) => (
                <div key={h} className="card">
                  <span className="card-tag">0{i + 1}</span>
                  <h3>{h}</h3>
                  {page.paragraphs[i] && <p>{page.paragraphs[i]}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {imgs.length > 0 && (
        <section className="section section-white">
          <div className="container">
            <div className="section-head"><h2 className="section-title">Life &amp; Team Gallery</h2></div>
            <div className="grid-4">
              {imgs.map((im) => (
                <div key={im.src} className="card" style={{ padding: 10 }}>
                  <div className="card-img-wrap">
                    <img src={im.src} alt={im.alt || 'Team'} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
