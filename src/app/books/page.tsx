import Link from 'next/link';
import mirrored from '@/data/mirroredPages.json';

type PageData = {
  route: string; title: string; h1: string;
  headings: string[]; paragraphs: string[];
  images: { src: string; alt: string }[];
  videoIds: string[];
};
const DATA = mirrored as Record<string, PageData>;

export default function BooksPage() {
  const page = DATA['/books'];
  const imgs = (page?.images || []).slice(0, 8);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Books &amp; Courses</span>
          <h1>{page?.h1 || 'The Playbook Series'}</h1>
          <p>{page?.paragraphs?.[0] || 'Frameworks, playbooks, and free companion courses to help you scale.'}</p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-3">
            {imgs.map((im, i) => (
              <div key={im.src} className="card">
                <span className="card-tag">Book 0{i + 1}</span>
                <div className="card-img-wrap" style={{ background: '#f7f5ef' }}>
                  <img src={im.src} alt={im.alt || `Book ${i + 1}`} style={{ objectFit: 'contain', padding: 12 }} />
                </div>
                <h3>{page?.headings?.[i] || im.alt || `Playbook ${i + 1}`}</h3>
                {page?.paragraphs?.[i + 1] && <p>{page.paragraphs[i + 1]}</p>}
                <div className="card-actions">
                  <Link href="/business-kundali" className="btn-forest">Get Access</Link>
                  <Link href="/products" className="btn-outline">View Suite</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
