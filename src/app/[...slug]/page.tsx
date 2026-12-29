import Link from 'next/link';
import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import FaqAccordion from '@/components/FaqAccordion';
import exactPages from '@/data/exactPages.json';
import mirroredPages from '@/data/mirroredPages.json';
import { HOME_FAQS } from '@/data/site';

type ExactPage = {
  route: string; title: string; h1: string;
  sections: { tag: string; text: string }[];
  images: { src: string; alt: string }[];
  youtubeIds: string[];
  wistiaIds: string[];
  vidalyticsIds: string[];
};
type MirroredPage = {
  route: string; title: string; h1: string;
  headings: string[]; paragraphs: string[];
  images: { src: string; alt: string }[];
  videoIds: string[];
};

const EXACT = exactPages as Record<string, ExactPage>;
const MIRRORED = mirroredPages as Record<string, MirroredPage>;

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
  const ex = EXACT[route];
  const mr = MIRRORED[route];

  const title = ex?.h1 || mr?.h1 || ex?.title || mr?.title || humanizeSlug(slug || []);
  const subtitle = ex?.sections.find((s) => s.tag === 'p')?.text || mr?.paragraphs?.[0] || '';

  // Merge UNIQUE real images belonging to THIS exact page
  const seenImg = new Set<string>();
  const imgs: { src: string; alt: string }[] = [];
  for (const im of [...(ex?.images || []), ...(mr?.images || [])]) {
    if (!seenImg.has(im.src)) { seenImg.add(im.src); imgs.push(im); }
  }

  // Merge UNIQUE real YouTube & Vidalytics video IDs belonging to THIS exact page
  const youtubeIds = Array.from(new Set([...(ex?.youtubeIds || []), ...(mr?.videoIds || [])])).slice(0, 8);
  const vidalyticsIds = Array.from(new Set(ex?.vidalyticsIds || [])).slice(0, 4);

  // Build ordered cards from THIS exact page's headings + paragraphs
  const cards: { h: string; p?: string }[] = [];
  if (ex && ex.sections.length > 0) {
    let cur: { h: string; p?: string } | null = null;
    for (const s of ex.sections) {
      if (s.tag === 'h2' || s.tag === 'h3') {
        if (cur) cards.push(cur);
        cur = { h: s.text };
      } else if (cur && !cur.p) {
        cur.p = s.text;
      } else if (!cur && s.text !== subtitle) {
        cards.push({ h: s.text.slice(0, 64), p: s.text.length > 64 ? s.text : undefined });
      }
    }
    if (cur) cards.push(cur);
  } else if (mr) {
    mr.headings.slice(0, 12).forEach((h, i) => {
      cards.push({ h, p: mr.paragraphs[i + 1] });
    });
  }

  return (
    <>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 1080 }}>
          <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 52px)', marginBottom: subtitle ? 16 : 28 }}>
            {title}
          </h1>
          {subtitle && <p style={{ maxWidth: 720 }}>{subtitle}</p>}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/workshop-4b#sc-form" className="btn-white">Ready To Scale →</Link>
            <Link href="/workshops" className="btn-outline-light">View Workshops</Link>
          </div>
        </div>
      </section>

      {/* Real Vidalytics Videos belonging to THIS exact page */}
      {vidalyticsIds.length > 0 && (
        <section className="section section-cream">
          <div className="container" style={{ maxWidth: 960 }}>
            <div style={{ display: 'grid', gap: 28 }}>
              {vidalyticsIds.map((vid) => (
                <VidalyticsPlayer key={vid} id={vid} aspect="16 / 9" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Real YouTube Videos belonging to THIS exact page */}
      {youtubeIds.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Featured Videos</h2>
            </div>
            <div className="grid-2">
              {youtubeIds.map((vid, i) => (
                <div key={vid} className="card" style={{ padding: 16 }}>
                  <div className="video-wrap">
                    <iframe
                      src={`https://www.youtube.com/embed/${vid}`}
                      title={`${title} Video ${i + 1}`}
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

      {/* Real Sections belonging to THIS exact page */}
      {cards.length > 0 && (
        <section className="section section-white">
          <div className="container">
            <div className="grid-3">
              {cards.slice(0, 12).map((c, i) => (
                <div key={`${c.h}-${i}`} className="card">
                  <span className="card-tag">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{c.h}</h3>
                  {c.p && <p>{c.p}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Real Images belonging to THIS exact page */}
      {imgs.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="grid-3">
              {imgs.slice(0, 18).map((im) => (
                <div key={im.src} className="card" style={{ padding: 14 }}>
                  <div className="card-img-wrap">
                    <img src={im.src} alt={im.alt || title} style={{ objectFit: 'cover' }} />
                  </div>
                  {im.alt && <p style={{ fontSize: 13.5, margin: 0 }}>{im.alt}</p>}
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
