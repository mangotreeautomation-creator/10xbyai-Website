import BookingForm from '@/components/BookingForm';

export default function ApplyPage() {
  return (
    <section className="section section-cream">
      <div className="container" style={{ maxWidth: 680 }}>
        <div className="section-head" style={{ marginBottom: 28 }}>
          <span className="eyebrow">Level 4 • Enterprise Custom AI</span>
          <h1 className="section-title">Apply for Custom AI Automation</h1>
          <p className="section-sub">
            Bespoke Voice AI, WhatsApp agents, and bi-directional Tally/Zoho/SAP/CRM automation engineered by Mango Tree Technology LLP.
          </p>
        </div>
        <BookingForm buttonLabel="Submit Application →" />
      </div>
    </section>
  );
}
