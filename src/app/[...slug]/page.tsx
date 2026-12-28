import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import mirrored from '@/data/mirroredPages.json';
import { HOME_FAQS } from '@/data/site';

type PageData = {
  route: string; title: string; h1: string;
  headings: string[]; paragraphs: string[];
  images: { src: string; alt: string }[];
  videoIds: string[];
};
const DATA = mirrored as Record<string, PageData>;

function humanizeSlug(parts: string[]) {
  const raw = parts[parts.length - 1] || 'Page';
  return raw.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function DynamicSubPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const route = '/' + (slug || []).join('/');
  const page = DATA[route];
  const title = page?.h1 || page?.title || humanizeSlug(slug || []);
  const imgs = (page?.images || []).slice(0, 12);
  const vids = (page?.videoIds || []).slice(0, 4);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">10xbyai • {route}</span>
          <h1>{title}</h1>
          {page?.paragraphs?.[0] && <p>{page.paragraphs[0]}</p>}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/business-kundali" className="btn-white">Book 1:1 Session — ₹999</Link>
            <Link href="/products" className="btn-outline-light">Explore AI Suite</Link>
          </div>
        </div>
      </section>

      {vids.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="grid-2">
              {vids.map((vid, i) => (
                <div key={vid} className="card">
                  <div className="video-wrap">
                    <iframe
                      src={`https://www.youtube.com/embed/${vid}`}
                      title={`Video ${i + 1}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {page && (page.headings.length > 0 || page.paragraphs.length > 1) && (
        <section className="section section-white">
          <div className="container">
            <div className="grid-3">
              {page.headings.slice(0, 9).map((h, i) => (
                <div key={h} className="card">
                  <span className="card-tag">0{i + 1}</span>
                  <h3>{h}</h3>
                  {page.paragraphs[i + 1] && <p>{page.paragraphs[i + 1]}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {imgs.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="grid-3">
              {imgs.map((im) => (
                <div key={im.src} className="card" style={{ padding: 14 }}>
                  <div className="card-img-wrap">
                    <img src={im.src} alt={im.alt || title} />
                  </div>
                  {im.alt && <p style={{ fontSize: 13, margin: 0 }}>{im.alt}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-white">
        <div className="container">
          <div className="section-head"><h2 className="section-title">FAQs</h2></div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
