import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import ScalingScheduler from '@/components/ScalingScheduler';
import FaqAccordion from '@/components/FaqAccordion';
import { HOME_FAQS } from '@/data/site';

export type WorkshopConfig = {
  eyebrow: string;
  headline: string;
  heroVideoId: string;
  leadImg: string;
  problemTitle: string;
  symptoms: string[];
  problemFooter: string;
  systemsTitle: string;
  systemsSub: string;
  systems: { num: string; title: string; desc: string }[];
  coverTitle: string;
  coverItems: string[];
  collage: string[];
  closingImg: string;
  testimonialIds: string[];
};

const INDUSTRIES = [
  'Home services and trades',
  'Construction and home building',
  'Real estate and housing',
  'Industrial, manufacturing, and equipment',
  'Logistics and distribution',
  'Healthcare and medical',
  'Health, wellness, and fitness',
  'Legal',
  'Financial services and accounting',
  'Technology and software',
  'Marketing and media',
  'Education',
  'Coaching and consulting',
  'Engineering and professional services',
  'Automotive',
  'Hospitality and consumer',
  'Nonprofit',
  'Business-to-government',
  'B2B services',
  'And many more',
];

export default function WorkshopTemplate({ cfg }: { cfg: WorkshopConfig }) {
  return (
    <>
      {/* 1. Dark Forest Hero — Exact 2-line headline + Real Vidalytics Hero Video */}
      <section className="page-hero" style={{ paddingTop: 52, paddingBottom: 64 }}>
        <div className="container" style={{ maxWidth: 1080 }}>
          <h1 style={{ lineHeight: 1.06, marginBottom: 30, maxWidth: 'none' }}>
            <span style={{ display: 'block', color: '#ffffff', fontSize: 'clamp(34px, 5.6vw, 72px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.04, marginBottom: 10 }}>
              {cfg.eyebrow}
            </span>
            <span style={{ display: 'block', color: '#f2f5f3', fontSize: 'clamp(19px, 2.6vw, 33px)', fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.22 }}>
              {cfg.headline}
            </span>
          </h1>

          <div style={{ maxWidth: 820, margin: '0 auto 30px' }}>
            <VidalyticsPlayer id={cfg.heroVideoId} aspect="16 / 9" />
          </div>

          <a href="#sc-form" className="btn-white" style={{ padding: '15px 36px', fontSize: 15 }}>
            Apply for a seat →
          </a>

          <div style={{ marginTop: 18, fontSize: 13.5, color: '#d8e2dc' }}>
            ★★★★★ <strong style={{ color: '#fff' }}>4.9 rating</strong> • 5,000+ founders attended • 80 seats per workshop
          </div>
        </div>
      </section>

      {/* 2. Lead Photo + Problem & Symptoms */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <img
                src={cfg.leadImg}
                alt={cfg.headline}
                style={{ width: '100%', borderRadius: 18, border: '1px solid #e2decf', marginBottom: 28 }}
              />
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(28px, 3.4vw, 42px)', margin: 0 }}>
                {cfg.problemTitle}
              </h2>
            </div>

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#4e5652', marginBottom: 18 }}>
                Typical symptoms:
              </div>
              <div style={{ display: 'grid', gap: 16 }}>
                {cfg.symptoms.map((s) => (
                  <div key={s} style={{ borderLeft: '3px solid #1e3a2f', paddingLeft: 18, fontSize: 15.5, color: '#4e5652', lineHeight: 1.6 }}>
                    {s}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 26, fontSize: 15.5, fontWeight: 600, color: '#152720', lineHeight: 1.65 }}>
                {cfg.problemFooter}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Systems + 2x2 Real Vertical Video Testimonials */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 52, alignItems: 'start' }}>
            <div>
              <span className="eyebrow">The Four Systems</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                {cfg.systemsTitle}
              </h2>
              <p style={{ color: '#4e5652', fontSize: 16, marginBottom: 26 }}>{cfg.systemsSub}</p>
              <div className="grid-2" style={{ gap: 14 }}>
                {cfg.testimonialIds.map((vid) => (
                  <VidalyticsPlayer key={vid} id={vid} aspect="9 / 14" />
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gap: 16 }}>
              {cfg.systems.map((sys) => (
                <div key={sys.num} className="card" style={{ background: '#ffffff' }}>
                  <span style={{ fontSize: 22, fontWeight: 700, color: '#1e3a2f' }}>{sys.num}</span>
                  <h3 style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#152720' }}>
                    {sys.title}
                  </h3>
                  <p style={{ margin: 0 }}>{sys.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. What the two days actually cover + 2x2 Photo Collage */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: 'center' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 24 }}>
                {cfg.coverTitle}
              </h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 16 }}>
                {cfg.coverItems.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 12, fontSize: 15.5, color: '#4e5652', lineHeight: 1.6 }}>
                    <span style={{ color: '#1e3a2f', fontWeight: 800 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid-2" style={{ gap: 14 }}>
              {cfg.collage.map((src, i) => (
                <img
                  key={`${src}-${i}`}
                  src={src}
                  alt={`Workshop Photo ${i + 1}`}
                  style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 14, border: '1px solid #e2decf' }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Closing Split Photo */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div>
              <span className="eyebrow">Limited to 80 Founders</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 14 }}>
                Most founders who come here almost didn&apos;t.
              </h2>
              <p style={{ fontSize: 15.5, color: '#4e5652', lineHeight: 1.7, marginBottom: 24 }}>
                Busy season. A bid pending. Nobody who can cover the phone. A business that can&apos;t run without you for two days won&apos;t run without you for two weeks either.
              </p>
              <a href="#sc-form" className="btn-forest">Apply for a seat →</a>
            </div>
            <img
              src={cfg.closingImg}
              alt="Founders in Workshop"
              style={{ width: '100%', borderRadius: 18, border: '1px solid #e2decf' }}
            />
          </div>
        </div>
      </section>

      {/* 6. Full #sc-bk Wide Booking Split Section */}
      <section id="sc-bk" className="section section-white" style={{ scrollMarginTop: 100 }}>
        <div className="container">
          <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'start' }}>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4vw, 46px)', marginBottom: 18 }}>
                Owners at your level, in industries like yours
              </h2>
              <p style={{ fontSize: 15.5, color: '#4e5652', lineHeight: 1.65, marginBottom: 14 }}>
                This is for owners doing over $1M a year. If you&apos;re still hunting for product-market fit, this isn&apos;t your room yet.
              </p>
              <p style={{ fontSize: 15.5, color: '#4e5652', lineHeight: 1.65, marginBottom: 28 }}>
                We group the room by revenue, so the owner beside you is solving problems your size.
              </p>
              <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {INDUSTRIES.map((ind) => (
                  <div
                    key={ind}
                    style={{
                      background: '#f7f5ef',
                      border: '1px solid #e2decf',
                      borderRadius: 12,
                      padding: '16px 14px',
                      textAlign: 'center',
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: '#152720',
                      lineHeight: 1.35,
                    }}
                  >
                    {ind}
                  </div>
                ))}
              </div>
            </div>

            <ScalingScheduler />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head"><h2 className="section-title">FAQs</h2></div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
