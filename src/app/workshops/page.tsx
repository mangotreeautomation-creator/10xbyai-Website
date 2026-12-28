import Link from 'next/link';

const WORKSHOPS = [
  { tag: 'The Flagship Workshop', title: 'Scaling Workshop', desc: 'Find your #1 constraint and build the systems that run your business without you.', href: '/workshop-4b', img: '/images/wf/workshop_4b_6.webp' },
  { tag: 'Lead Generation', title: 'Marketing Workshop', desc: 'Build a predictable inbound lead engine and stop relying purely on word of mouth.', href: '/workshop-marketing', img: '/images/wf/workshops_1.webp' },
  { tag: 'Sales Conversion', title: 'Sales Workshop', desc: 'Install repeatable closing systems your entire team can run without you on every call.', href: '/workshop-sales', img: '/images/wf/workshop_sales_6.webp' },
  { tag: 'Offers & Margin', title: 'Offers Workshop', desc: 'Design irresistible offers that improve close rate, cash collection, and net profit.', href: '/workshop-offers', img: '/images/wf/workshop_offers_5.webp' },
];

export default function WorkshopsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Two-Day Live Workshops</span>
          <h1>Pick The Room That Fixes Your Constraint.</h1>
          <p>Real workshops, real photos, and real founder walkthroughs — cleanly styled in the 10xbyai Forest Green + Cream + White theme.</p>
          <Link href="/business-kundali" className="btn-white">Book 1:1 Session — ₹999</Link>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 28 }}>
            {WORKSHOPS.map((w) => (
              <div key={w.title} className="card" style={{ padding: 22 }}>
                <div className="card-img-wrap" style={{ aspectRatio: '16 / 9' }}>
                  <img src={w.img} alt={w.title} style={{ objectFit: 'cover' }} />
                </div>
                <span className="card-tag">{w.tag}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
                <div className="card-actions">
                  <Link href={w.href} className="btn-forest">Explore Workshop →</Link>
                  <Link href="/business-kundali" className="btn-outline">Apply for a Seat</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
