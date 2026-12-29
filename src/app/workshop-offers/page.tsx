import VidalyticsPlayer from '@/components/VidalyticsPlayer';
import OffersWaitlistForm from '@/components/OffersWaitlistForm';
import FaqAccordion from '@/components/FaqAccordion';
import CountdownTimer from '@/components/CountdownTimer';

const WIDE_TESTIMONIALS = ['0EfU8KlxY3IPuc7O', '2I8UiA8rcBdgD1pc'];
const VERTICAL_TESTIMONIALS = ['JMFFou1JW64mpIFn', 'RwX5NaYCwhC15QGj', 'bt2Z2RbNq3zST5gF', 'elYzVyc0FrimDPK2'];

const GOOGLE_REVIEWS = [
  {
    name: 'Derek Skubisz',
    meta: 'Verified Google review · Roofing',
    quote: 'My name is Derek Skubisz and I own a roofing company in Chicago. I have been to many events, groups, and coaches, but this one is different. It is dedicated to your business, and they give you exactly what they promise. They are amazing.',
  },
  {
    name: 'James',
    meta: 'Verified Google review · Med spa',
    quote: 'I operate a medspa in the Chicago area. Just being in a room with business owners doing 5x and 10x my revenue put things in perspective and showed me it really was possible to grow. The clarity was the biggest takeaway.',
  },
  {
    name: 'Joe Williams',
    meta: 'Verified Google review · Law firm',
    quote: 'The best investment I have made in myself and my business (law firm). I learned more in these two days than I did during my entire MBA program. I signed up because I am a fan of the frameworks, and I left a fan of the entire team.',
  },
  {
    name: 'Daniel Parker',
    meta: 'Verified Google review · Construction',
    quote: 'The Scaling Workshop gave me exactly what I needed: clarity, strategy, and execution. I run a $2M construction business and walked away with the playbook to scale beyond that level with confidence.',
  },
  {
    name: 'Pierre de Villiers',
    meta: 'Verified Google review · Local Guide',
    quote: 'An epic two-day workshop with an outstanding team. Far more than just presentations. Plenty of opportunities for both one on one and group discussions, allowing you to get detailed, tailored insights specific to your business.',
  },
];

const WORKSHOP_BENEFITS = [
  {
    num: '#1',
    title: '10xbyai Offers Advisors',
    desc: 'You’ll work with the advisors who build and run offers across our portfolio. Personalized help on everything from your pricing and packaging to your proof, guarantees, and bonuses.',
  },
  {
    num: '#2',
    title: '10xbyai Offers Framework',
    desc: 'We break down every lever of a Grand Slam Offer (the outcome, proof and guarantees, speed, effort, and enhancers) and show you the exact system we use to build offers across our $250M/yr portfolio.',
  },
  {
    num: '#3',
    title: '3–5 Tactical Next Steps',
    desc: 'Leave with clear next steps for your specific offer, worked through directly with our team based on your business size and the lever that’s actually limiting your growth.',
  },
];

const OFFERS_FAQS = [
  {
    q: 'What actually happens during the 2 days?',
    a: 'It’s not an event, it’s a workshop. Zero motivational talks. Day one, we break down how we build offers across our portfolio. Day two, we get into roundtables, grouped by your revenue, and you work on your own offer with our advisors.',
  },
  {
    q: 'What do I walk away with?',
    a: 'Two days working on your offer with the advisors who run our portfolios. You leave with the frameworks and real direction on your own offer to take back and build.',
  },
  {
    q: 'Is this right for my business size/industry?',
    a: 'You need at least $250k in top-line revenue to attend, and it’s best for owners doing $1M+. We pair you with businesses around your size so the room stays relevant. Industries include home services, professional services, ecommerce, healthcare, local business, B2B/B2C services and software.',
  },
  {
    q: 'How much are tickets?',
    a: '$5,000 per seat, or $10,000 for two if you bring a partner or key employee. That keeps the room high quality and gives you access to advisors who run real businesses.',
  },
  {
    q: 'I’m too busy right now.',
    a: 'Busy is the best time. If you can’t improve the offer when it’s busy, it won’t stick. The first thing we do is cut the 90% that doesn’t matter.',
  },
];

export default function OffersWorkshopPage() {
  return (
    <>
      {/* 1. Hero — BUILD OFFERS SO GOOD THEY SCALE WITHOUT YOU */}
      <section className="page-hero" style={{ paddingTop: 48, paddingBottom: 64 }}>
        <div className="container">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.22)', borderRadius: 999, padding: '6px 14px', fontSize: 11.5, fontWeight: 800, letterSpacing: '0.07em', color: '#ffffff', marginBottom: 18 }}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: '#ef4444' }} />
            LIVE · IN-PERSON WORKSHOP · 100 / 100 SEATS CLAIMED
          </div>

          <h1 style={{ lineHeight: 1.06, marginBottom: 28, maxWidth: 'none' }}>
            <span style={{ display: 'block', color: '#ffffff', fontSize: 'clamp(32px, 5.4vw, 68px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 12 }}>
              BUILD OFFERS SO GOOD THEY SCALE WITHOUT YOU
            </span>
            <span style={{ display: 'block', color: '#f2f5f3', fontSize: 'clamp(18px, 2.3vw, 28px)', fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.3, maxWidth: 860, margin: '0 auto' }}>
              A 2-day, in-person workshop where you rebuild the single most valuable asset in your business... your offer.
            </span>
          </h1>

          <div style={{ maxWidth: 920, margin: '0 auto 30px' }}>
            <VidalyticsPlayer id="xhepFRwztCzXzZ8r" aspect="16 / 9" />
          </div>

          <a href="#waitlist" className="btn-white" style={{ padding: '16px 44px', fontSize: 15.5, fontWeight: 800 }}>
            JOIN THE WAITLIST →
          </a>
          <CountdownTimer dark label="NEXT COHORT OPENS SOON" />
        </div>
      </section>

      {/* 2. WANT THE NEXT ONE? JOIN THE WAITLIST */}
      <section id="waitlist" className="section section-cream" style={{ scrollMarginTop: 108 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Join the Waitlist</span>
          <h2 className="section-title" style={{ marginBottom: 12 }}>WANT THE NEXT ONE? JOIN THE WAITLIST</h2>
          <p className="section-sub" style={{ maxWidth: 740, margin: '0 auto 32px' }}>
            Tell us where your business is at. When the next date opens, our team reaches out in priority order — largest constraint first.
          </p>
          <OffersWaitlistForm />
        </div>
      </section>

      {/* 3. What people are saying about our past workshops (2 wide + 4 vertical videos + 5 Google Reviews) */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 34 }}>
            What people are saying about our past workshops
          </h2>

          <div className="grid-2" style={{ gap: 22, marginBottom: 22 }}>
            {WIDE_TESTIMONIALS.map((vid) => (
              <VidalyticsPlayer key={vid} id={vid} aspect="16 / 9" />
            ))}
          </div>

          <div className="grid-4" style={{ gap: 18, marginBottom: 42 }}>
            {VERTICAL_TESTIMONIALS.map((vid) => (
              <VidalyticsPlayer key={vid} id={vid} aspect="9 / 16" />
            ))}
          </div>

          <div className="grid-3" style={{ gap: 18 }}>
            {GOOGLE_REVIEWS.map((rev) => (
              <div key={rev.name} style={{ background: '#f7f5ef', border: '1px solid #e2decf', borderRadius: 16, padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ color: '#1e3a2f', fontSize: 15, letterSpacing: '0.06em' }}>★★★★★</div>
                <p style={{ fontSize: 14.5, color: '#1a1918', lineHeight: 1.6, margin: 0, flex: 1 }}>{rev.quote}</p>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#152720' }}>{rev.name}</div>
                  <div style={{ fontSize: 12.5, color: '#525b56' }}>{rev.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Right now, you might be selling a commodity. */}
      <section className="section section-cream">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <img
                src="/images/offers/offers-book-2.webp"
                alt="10xbyai Offers Playbook"
                style={{ width: '100%', maxWidth: 460, margin: '0 auto', borderRadius: 18, boxShadow: '0 22px 54px rgba(14,26,21,0.16)' }}
              />
            </div>
            <div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 20 }}>
                Right now, you might be selling a commodity.
              </h2>
              <p style={{ fontSize: 16, color: '#1a1918', lineHeight: 1.7, marginBottom: 14 }}>
                When your offer looks like everyone else&apos;s, the only lever left is price.
              </p>
              <p style={{ fontSize: 16, color: '#4e5652', lineHeight: 1.7, marginBottom: 14 }}>
                So you discount to win. You compete in a race to the bottom. And growth gets harder the whole way down.
              </p>
              <p style={{ fontSize: 16, color: '#152720', fontWeight: 600, lineHeight: 1.7, marginBottom: 14 }}>
                A Grand Slam Offer breaks you out of that. It&apos;s an offer so different, and so good, that comparing you to anyone else stops making sense.
              </p>
              <p style={{ fontSize: 16, color: '#4e5652', lineHeight: 1.7, marginBottom: 26 }}>
                That&apos;s when leads get cheaper, yeses come faster, and you can finally charge what it&apos;s worth.
              </p>
              <a href="#waitlist" className="btn-forest" style={{ padding: '16px 40px', fontSize: 15 }}>
                JOIN THE WAITLIST →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What you will get at the in-person workshop: */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 38 }}>
            What you will get at the in-person workshop:
          </h2>
          <div className="grid-3" style={{ gap: 22, marginBottom: 34 }}>
            {WORKSHOP_BENEFITS.map((b) => (
              <div key={b.num} style={{ background: '#f7f5ef', border: '1px solid #e2decf', borderRadius: 18, padding: '30px 26px', boxShadow: '0 8px 22px rgba(14,26,21,0.04)' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#1e3a2f', marginBottom: 8 }}>{b.num}</div>
                <h3 style={{ fontSize: 21, fontWeight: 800, color: '#152720', marginBottom: 12 }}>{b.title}</h3>
                <p style={{ fontSize: 15, color: '#4e5652', lineHeight: 1.6, margin: 0 }}>{b.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <a href="#waitlist" className="btn-forest" style={{ padding: '16px 44px', fontSize: 15.5 }}>
              JOIN THE WAITLIST →
            </a>
            <CountdownTimer label="PRIORITY WAITLIST OPEN" />
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="section section-cream">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 32 }}>FAQ</h2>
          <div style={{ maxWidth: 960, margin: '0 auto 32px' }}>
            <FaqAccordion items={OFFERS_FAQS} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <a href="#waitlist" className="btn-forest" style={{ padding: '16px 44px', fontSize: 15.5 }}>
              JOIN THE WAITLIST →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
