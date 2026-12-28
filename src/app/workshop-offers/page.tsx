import WorkshopTemplate, { WorkshopConfig } from '@/components/WorkshopTemplate';

const CFG: WorkshopConfig = {
  eyebrow: '$1M+ Business Owners:',
  headline: 'Build offers so good they scale without you.',
  heroVideoId: 'yOhu3UE0QwqSd4Vr',
  leadImg: '/images/wf/workshop_offers_5.webp',
  problemTitle: 'If prospects compare you on price, your offer isn’t strong enough.',
  symptoms: [
    'Customers keep asking for discounts before signing.',
    'Sales cycles drag out because value feels unclear.',
    'Your team struggles to explain what makes you different.',
    'High delivery effort eats up profit margin on every client.',
    'Upsells and renewals happen rarely instead of systematically.',
  ],
  problemFooter: 'Design high-margin, irresistible offers engineered to close faster and deliver smoothly.',
  systemsTitle: 'Four levers of a Grand Slam Offer.',
  systemsSub: 'Increase perceived value, speed up cash collection, and protect margins.',
  systems: [
    { num: '01', title: 'Dream Outcome & Positioning', desc: 'Articulate a clear result your ideal buyer cannot ignore.' },
    { num: '02', title: 'Value Stack & Bonuses', desc: 'Solve every next obstacle cleanly so price becomes secondary.' },
    { num: '03', title: 'Risk Reversal & Guarantees', desc: 'Remove buyer hesitation without hurting delivery economics.' },
    { num: '04', title: 'Pricing & Money Models', desc: 'Turn one-time buyers into high-LTV recurring relationships.' },
  ],
  coverTitle: 'What the Offers Workshop covers',
  coverItems: [
    'Re-engineering your core offer to lift close rate and average order value.',
    'Designing attraction, upsell, downsell, and continuity sequences.',
    'Raising prices confidently without losing existing clients.',
    'Aligning delivery capacity so higher demand increases profit.',
    'Hands-on teardown of your offer with experienced operators.',
  ],
  collage: [
    '/images/wf/workshop_offers_5.webp',
    '/images/wf/workshop_offers_6.webp',
    '/images/wf/workshop_offers_7.webp',
    '/images/wf/workshop_offers_11.webp',
  ],
  closingImg: '/images/wf/workshop_4b_8.webp',
  testimonialIds: ['vw8seDSordQ52VAo', 'qrOP1l4PmB6V8Qy0', 'Gpa6zi9bp18D0YO7', '2eNgpfIPRRX6NaNr'],
};

export default function OffersWorkshopPage() {
  return <WorkshopTemplate cfg={CFG} />;
}
