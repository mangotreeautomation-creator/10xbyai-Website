import Link from 'next/link';
import mirrored from '@/data/mirroredPages.json';

type PageData = {
  route: string; title: string; h1: string;
  headings: string[]; paragraphs: string[];
  images: { src: string; alt: string }[];
  videoIds: string[];
};
const DATA = mirrored as Record<string, PageData>;

export default function FirmPage() {
  const page = DATA['/firm'];
  const imgs = (page?.images || []).slice(0, 12);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">About the Firm</span>
          <h1>{page?.h1 || 'Meet Our Leadership Team'}</h1>
          <p>{page?.paragraphs?.[0] || 'Scaling high-growth businesses with practical systems and execution.'}</p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-3">
            {imgs.map((im) => (
              <div key={im.src} className="card" style={{ padding: 18 }}>
                <div className="card-img-wrap" style={{ aspectRatio: '1 / 1', background: '#f7f5ef' }}>
                  <img src={im.src} alt={im.alt || 'Team Member'} style={{ objectFit: 'cover', objectPosition: 'top center' }} />
                </div>
                {im.alt && <h3 style={{ textAlign: 'center', fontSize: 16 }}>{im.alt}</h3>}
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link href="/business-kundali" className="btn-forest">Book 1:1 Session — ₹999</Link>
          </div>
        </div>
      </section>
    </>
  );
}
