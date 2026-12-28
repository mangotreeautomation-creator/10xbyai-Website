import Link from 'next/link';
import mirrored from '@/data/mirroredPages.json';

type PageData = {
  route: string; title: string; h1: string;
  headings: string[]; paragraphs: string[];
  images: { src: string; alt: string }[];
  videoIds: string[];
};

const DATA = mirrored as Record<string, PageData>;

export default function MediaPage() {
  const page = DATA['/media'];
  const allVideos = Array.from(
    new Set([
      ...(page?.videoIds || []),
      ...(DATA['/about-alex-hormozi-acquisition']?.videoIds || []),
      ...(DATA['/about-leila-hormozi-acquisition']?.videoIds || []),
    ])
  ).slice(0, 6);
  const imgs = (page?.images || []).slice(0, 12);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Media &amp; Video Hub</span>
          <h1>{page?.h1 || 'Watch & Learn'}</h1>
          <p>All featured videos, interviews, and gallery highlights — cleanly styled in the 10xbyai theme.</p>
        </div>
      </section>

      {allVideos.length > 0 && (
        <section className="section section-cream">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Featured Videos</h2>
            </div>
            <div className="grid-2">
              {allVideos.map((vid, i) => (
                <div key={vid} className="card">
                  <div className="video-wrap">
                    <iframe
                      src={`https://www.youtube.com/embed/${vid}`}
                      title={`Featured Video ${i + 1}`}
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

      {imgs.length > 0 && (
        <section className="section section-white">
          <div className="container">
            <div className="section-head">
              <h2 className="section-title">Media Gallery</h2>
            </div>
            <div className="grid-4">
              {imgs.map((im) => (
                <div key={im.src} className="card" style={{ padding: 12 }}>
                  <div className="card-img-wrap">
                    <img src={im.src} alt={im.alt || 'Media'} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Link href="/business-kundali" className="btn-forest">Book 1:1 Session — ₹999</Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
