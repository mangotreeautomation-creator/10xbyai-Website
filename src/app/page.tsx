import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import AnimatedStats from '@/components/AnimatedStats';
import ConnectedSystemDiagram from '@/components/ConnectedSystemDiagram';
import HeroMultiplier from '@/components/HeroMultiplier';
import { BRAND, HOME_FAQS } from '@/data/site';

export default function HomePage() {
  return (
    <>
      {/* Hero — Unified Single-Line Executive Title + Ad-Style 1x→10x Collision Multiplier */}
      <section className="hero">
        <div className="hero-grid">
          <img src={BRAND.founderHero} alt="10XbyAi Founder" className="hero-side-img hero-img-founder" />

          <div className="hero-center">
            <h1 className="hero-title" style={{ letterSpacing: '-0.025em', lineHeight: 1.16, marginBottom: 32, textTransform: 'none' }}>
              <span className="hero-top-line">From Chaos to AI Control</span>
              <span className="hero-second-line">
                <span>Grow your business</span>
                <HeroMultiplier />
              </span>
            </h1>
            <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ padding: '16px 40px', fontSize: 15 }}>
              I&apos;M READY TO SCALE
            </Link>
          </div>

          <img src={BRAND.robotHero} alt="10XbyAi AI Assistant" className="hero-side-img hero-img-robot" />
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
            <img src="/images/pages/home/founders.webp" alt="10XbyAi Team" />
            <div>
              <p>
                <strong>10XbyAi</strong> is powered by <strong>Mango Tree Technology LLP</strong> — combining 5+ years of full-stack engineering with practical AI automation deployed inside the channels Indian teams already use.
              </p>
              <p>
                Instead of giving founders another dashboard no one opens, our connected AI suite works across <strong>AI Voice Calls</strong>, <strong>WhatsApp AI Messages</strong>, <strong>AI Lead Management</strong>, <strong>Daily Task Tracker</strong>, and <strong>Human + AI CRM</strong>.
              </p>
              <p>
                Start small with one repetitive workflow, measure saved hours and recovered leads, and scale to <strong>10× leverage</strong> with zero coding required.
              </p>
              <Link href="/firm" className="btn-outline" style={{ marginTop: 8 }}>
                Learn More About 10XbyAi →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
