import BookingForm from '@/components/BookingForm';

export default function ReadyToScalePage() {
  return (
    <section className="section section-cream">
      <div className="container" style={{ maxWidth: 680 }}>
        <div className="section-head" style={{ marginBottom: 28 }}>
          <span className="eyebrow">Ready To Scale</span>
          <h1 className="section-title">Tell Us About Your Business</h1>
          <p className="section-sub">
            Complete the quick 2-step qualification form below and our team will map out your custom scaling plan.
          </p>
        </div>
        <BookingForm buttonLabel="Submit Application →" />
      </div>
    </section>
  );
}
