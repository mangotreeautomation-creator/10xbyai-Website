import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import AnimatedStats from '@/components/AnimatedStats';
import ConnectedSystemDiagram from '@/components/ConnectedSystemDiagram';
import { BRAND, HOME_FAQS } from '@/data/site';

export default function HomePage() {
  return (
    <>
      {/* Hero — Unified Full-Size Title + Balanced Founder & AI Robot */}
      <section className="hero">
        <div className="hero-grid">
          <img src={BRAND.founderHero} alt="10xbyai Founder" className="hero-side-img hero-img-founder" />

          <div className="hero-center">
            <h1 className="hero-title" style={{ letterSpacing: '-0.03em', lineHeight: 1.08, fontSize: 'clamp(28px, 3.3vw, 44px)', marginBottom: 16 }}>
              <span style={{ display: 'block', color: '#152720' }}>From Chaos to AI Control</span>
              <span style={{ display: 'block', color: '#1e3a2f', marginTop: 4 }}>Grow Your Business 1x to 10x</span>
            </h1>
            <p className="hero-sub">
              We decode your Business Kundli to stop monthly profit leaks — then build one connected AI system across calls, WhatsApp, leads, tasks &amp; CRM.
            </p>
            <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ padding: '16px 38px', fontSize: 15 }}>
              I&apos;M READY TO SCALE
            </Link>
          </div>

          <img src={BRAND.robotHero} alt="10xbyai AI Assistant" className="hero-side-img hero-img-robot" />
        </div>
      </section>

      {/* Animated 5-Column Counting Stats Strip */}
      <AnimatedStats />

      {/* Neural Hub Connected AI Business System (Curved SVG + Live Traveling Pulses) */}
      <ConnectedSystemDiagram />

      {/* FAQs */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">FAQs</h2>
          </div>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* About Mango Tree Technology LLP */}
      <section className="section section-cream">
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
