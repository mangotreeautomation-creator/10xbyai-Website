import BookingForm from '@/components/BookingForm';

const DELIVERABLES = [
  { num: '01', title: 'Qualification Blueprint', desc: 'Recover B2B inquiries that die after day 2 with instant AI call & WhatsApp flows.' },
  { num: '02', title: '5-Dept AI Roadmap', desc: 'Phased rollout plan across Marketing, Sales, Production, Operations & HR.' },
  { num: '03', title: 'Exact ROI Audit', desc: 'Quantify saved founder hours, payroll leverage & net margin lift before spending a rupee.' },
  { num: '04', title: 'Script Kit + Live Demo', desc: 'Ready-to-deploy WhatsApp & Voice AI scripts tailored to your industry.' },
];

export default function BusinessKundaliPage() {
  return (
    <section className="section section-cream">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 40, alignItems: 'start' }} className="about-split">
          <div>
            <span className="eyebrow">Webinar-Exclusive • One-Time Access • Save 90%</span>
            <h1 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(30px, 4.4vw, 48px)', marginBottom: 16 }}>
              Get your Business Kundali in a 1:1 session
            </h1>
            <p style={{ fontSize: 16, color: '#4e5652', marginBottom: 28, lineHeight: 1.65 }}>
              Pinpoint revenue leakage (25–35% lost monthly), performance gaps, margin pressure, and missed follow-ups in one focused 45-minute audit with Mango Tree Technology LLP.
            </p>

            <div className="grid-2" style={{ marginBottom: 20 }}>
              {DELIVERABLES.map((d) => (
                <div key={d.num} style={{ background: '#152720', color: '#fff', borderRadius: 16, padding: 22, border: '1px solid #2d5645' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#d8e2dc', marginBottom: 6 }}>
                    {d.num} • DELIVERABLE
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{d.title}</h3>
                  <p style={{ fontSize: 13.5, color: '#d8e2dc', margin: 0 }}>{d.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ background: '#ffffff', border: '1.5px solid #1e3a2f', borderRadius: 16, padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <strong style={{ color: '#152720', fontSize: 15 }}>INCLUDED LIFETIME BONUS: AiWhatsappMate</strong>
                <div style={{ fontSize: 12.5, color: '#4e5652' }}>Automate follow-ups &amp; business summaries right inside WhatsApp.</div>
              </div>
              <span style={{ background: '#152720', color: '#fff', fontWeight: 800, fontSize: 12, padding: '6px 14px', borderRadius: 999 }}>
                ₹0 / FOREVER
              </span>
            </div>
          </div>

          <BookingForm />
        </div>
      </div>
    </section>
  );
}
