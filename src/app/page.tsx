import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { BRAND, HOME_FAQS, HOME_PRODUCTS, STATS } from '@/data/site';

export default function HomePage() {
  return (
    <>
      {/* Hero — Airy, Balanced, Founder (Left) + AI Robot (Right) */}
      <section className="hero">
        <div className="hero-grid">
          <img src={BRAND.founderHero} alt="10xbyai Founder" className="hero-side-img hero-img-founder" />

          <div className="hero-center">
            <h1 className="hero-title">Do You Want to 2x–3x Your Business?</h1>
            <p className="hero-sub">
              First we read your Business Kundli to reveal what&apos;s costing you profit — then we build the AI system that scales you without chaos.
            </p>
            <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ padding: '16px 36px', fontSize: 15 }}>
              I&apos;M READY TO SCALE
            </Link>
          </div>

          <img src={BRAND.robotHero} alt="10xbyai AI Assistant" className="hero-side-img hero-img-robot" />
        </div>
      </section>

      {/* Stats Strip */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s) => (
              <div key={s.label} className="stat-item">
                <div className="stat-val">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Department AI Framework Feature Card */}
      <section className="section section-cream">
        <div className="container">
          <div className="roadmap-card">
            <span className="roadmap-badge">BRAND NEW</span>
            <img src="/images/pages/home/roadmap-stage.webp" alt="5-Department AI Framework" />
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 12 }}>
                Business Kundli → 5-Dept AI System
              </h2>
              <p style={{ color: '#4e5652', marginBottom: 24, fontSize: 15.5 }}>
                We pinpoint negative profit leaks and positive growth levers across Marketing, Sales, Production, Operations &amp; HR — then automate what repeats.
              </p>
              <Link href="/roadmap-5dept" className="btn-forest">
                Get My Business Kundli Roadmap
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* One Connected AI Business System */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">One Connected AI Business System</span>
            <h2 className="section-title">Four Plug-and-Play AI Engines</h2>
            <p className="section-sub">
              Engineered by Mango Tree Technology LLP to scale MSME &amp; mid-size companies without chaos.
            </p>
          </div>

          <div className="grid-4">
            {HOME_PRODUCTS.map((p) => (
              <div key={p.title} className="card">
                <span className="card-tag">{p.tag}</span>
                <div className="card-img-wrap">
                  <img src={p.img} alt={p.title} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="card-actions">
                  <Link href={p.primary.href} className="btn-forest" style={{ padding: '10px 18px', fontSize: 13 }}>
                    {p.primary.label}
                  </Link>
                  {p.secondary && (
                    <Link href={p.secondary.href} className="btn-outline" style={{ padding: '9px 16px', fontSize: 13 }}>
                      {p.secondary.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">FAQs</h2>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* About Mango Tree Technology LLP */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">About Mango Tree Technology LLP</span>
            <h2 className="section-title">Built for Real MSME Execution</h2>
          </div>
          <div className="about-split">
            <img src="/images/pages/home/founders.webp" alt="10xbyai Team" />
            <div>
              <p>
                <strong>10xbyai</strong> is powered by <strong>Mango Tree Technology LLP</strong> — combining 5+ years of full-stack engineering with practical AI automation deployed inside the channels Indian teams already use.
              </p>
              <p>
                Instead of giving founders another dashboard no one opens, our connected AI suite works across <strong>AI Voice Calls</strong>, <strong>WhatsApp AI Messages</strong>, <strong>AI Lead Management</strong>, <strong>Daily Task Tracker</strong>, and <strong>Human + AI CRM</strong>.
              </p>
              <p>
                Start small with one repetitive workflow, measure saved hours and recovered leads, and scale to <strong>10× leverage</strong> with zero coding required.
              </p>
              <Link href="/firm" className="btn-outline" style={{ marginTop: 8 }}>
                Learn More About 10xbyai →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
