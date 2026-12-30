import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import AnimatedStats from '@/components/AnimatedStats';
import ConnectedSystemDiagram from '@/components/ConnectedSystemDiagram';
import HeroMultiplier from '@/components/HeroMultiplier';
import HeroRobot from '@/components/HeroRobot';
import BooksCoverflow from '@/components/BooksCoverflow';
import MoneyLeakCalculator from '@/components/MoneyLeakCalculator';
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
              <span className="hero-top-line">
                From{' '}
                <span className="chaos-word" aria-label="Chaos">
                  <span className="chaos-ch chaos-1">C</span>
                  <span className="chaos-ch chaos-2">H</span>
                  <span className="chaos-ch chaos-3">A</span>
                  <span className="chaos-ch chaos-4">O</span>
                  <span className="chaos-ch chaos-5">S</span>
                  <span className="chaos-dust chaos-d1" aria-hidden="true" />
                  <span className="chaos-dust chaos-d2" aria-hidden="true" />
                  <span className="chaos-dust chaos-d3" aria-hidden="true" />
                </span>{' '}
                to <span className="control-accent">AI Control</span>
              </span>
              <span className="hero-second-line">
                <span>Grow your business</span>
                <span className="hero-mult-desktop">
                  <HeroMultiplier />
                </span>
              </span>
            </h1>
            <Link href="/workshop-4b#sc-form" className="btn-forest hero-cta-desktop" style={{ padding: '16px 40px', fontSize: 15, marginTop: 14 }}>
              I&apos;M READY TO SCALE
            </Link>
          </div>

          {/* Mobile-only 1x→10x positioned right above Founder & Robot heads */}
          <div className="hero-mult-mobile">
            <HeroMultiplier />
          </div>

          <HeroRobot />

          {/* Mobile-only CTA positioned cleanly below Founder & Robot images */}
          <div className="hero-cta-mobile">
            <Link href="/workshop-4b#sc-form" className="btn-forest" style={{ width: '100%', padding: '15px 24px', fontSize: 15 }}>
              I&apos;M READY TO SCALE
            </Link>
          </div>
        </div>
      </section>

      {/* Animated 5-Column Counting Stats Strip */}
      <AnimatedStats />

      {/* Neural Hub Connected AI Business System (Curved SVG + Live Traveling Pulses) */}
      <ConnectedSystemDiagram />

      {/* Five Plug-and-Play AI Engines Coverflow */}
      <section className="section section-white" style={{ overflow: 'hidden' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">AI Business Automation</span>
            <h2 className="section-title">Five Plug-and-Play AI Engines</h2>
            <p className="section-sub">
              Engineered by Mango Tree Technology LLP to scale MSME &amp; mid-size companies without chaos.
            </p>
          </div>
          <BooksCoverflow />
        </div>
      </section>

      {/* Money Leak Calculator */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">10XbyAi • Profit Leak Audit</span>
            <h2 className="section-title">Money Leak Calculator</h2>
          </div>
          <MoneyLeakCalculator />
        </div>
      </section>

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
            <img src="/images/10xbyai-circle-logo.jpg" alt="10XbyAi Logo" />
            <div>
              <p>
                <strong>10XbyAi</strong> is powered by <strong>Mango Tree Technology LLP</strong> — combining 5+ years of full-stack engineering with practical AI Business Automation deployed inside the channels Indian teams already use.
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
