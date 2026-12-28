import Link from 'next/link';

const GUIDES = [
  'How to Automate B2B Follow-Ups in 24 Hours',
  '5-Department AI Rollout Checklist for MSMEs',
  'WhatsApp Sales & Payment Recovery Scripts',
  'Daily Task AI-Tracker Implementation Guide',
  'Human + AI CRM Qualification Framework',
  'Zero-Code ERP & Tally Sync Blueprint',
];

export default function GuidesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Free Resources</span>
          <h1>Guides &amp; AI Templates</h1>
          <p>Clear, no-fluff guides written for founders who want fast team execution.</p>
        </div>
      </section>
      <section className="section section-cream">
        <div className="container">
          <div className="grid-3">
            {GUIDES.map((g, i) => (
              <div key={g} className="card">
                <span className="card-tag">Guide 0{i + 1}</span>
                <h3>{g}</h3>
                <p>Step-by-step SOP and template designed to deploy inside your existing WhatsApp and CRM workflows.</p>
                <Link href="/business-kundali" className="btn-outline">Get Template →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
