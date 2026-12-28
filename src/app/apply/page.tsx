import ScalingScheduler from '@/components/ScalingScheduler';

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

export default function ApplyPage() {
  return (
    <section id="sc-bk" className="section section-cream">
      <div className="container">
        <div className="booking-split" style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 44, alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Ready To Scale</span>
            <h1 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4vw, 46px)', marginBottom: 18 }}>
              Owners at your level, in industries like yours
            </h1>
            <p style={{ fontSize: 15.5, color: '#4e5652', lineHeight: 1.65, marginBottom: 28 }}>
              Pick a time for a short call with our team to map out your growth constraint and confirm your seat.
            </p>
            <div className="industries-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {INDUSTRIES.map((ind) => (
                <div
                  key={ind}
                  style={{
                    background: '#ffffff',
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
  );
}
