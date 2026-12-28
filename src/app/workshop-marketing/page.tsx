import WorkshopTemplate, { WorkshopConfig } from '@/components/WorkshopTemplate';

const CFG: WorkshopConfig = {
  eyebrow: '$1M+ Business Owners:',
  headline: 'You could serve more customers. Your marketing isn’t bringing them in.',
  heroVideoId: 'fJ7wBRNTmIufpm1N',
  leadImg: '/images/wf/workshops_1.webp',
  problemTitle: 'Referrals got you here. They won’t double your business.',
  symptoms: [
    'Lead flow swings wildly from month to month with zero predictability.',
    'You spend on ads without knowing which channel actually drives closed profit.',
    'Follow-ups drop after day 2 because nobody owns the pipeline.',
    'You rely heavily on word of mouth and founder reputation.',
    'Your competitors show up everywhere online while you stay invisible.',
  ],
  problemFooter: 'Two days installing a predictable, measurable lead engine that fills your calendar consistently.',
  systemsTitle: 'Four pillars of a repeatable lead engine.',
  systemsSub: 'Leave with a complete acquisition blueprint tailored to your margins and market.',
  systems: [
    { num: '01', title: 'Warm Outreach & Content', desc: 'Turn attention into daily qualified inbound conversations without burning out.' },
    { num: '02', title: 'Paid Ads That Pay Back', desc: 'Scale winning creatives with crystal-clear CAC, payback period, and LTV targets.' },
    { num: '03', title: 'Cold Outreach Systems', desc: 'Reach decision-makers systematically with personalized, high-reply sequences.' },
    { num: '04', title: 'Automated Follow-Up', desc: 'Instant response and multi-channel nurture so zero warm leads slip away.' },
  ],
  coverTitle: 'What the Marketing Workshop covers',
  coverItems: [
    'How to pick the single highest-leverage lead channel for your business size.',
    'Exact ad creative, hook, and landing-page frameworks that convert.',
    'Building a self-funding lead engine with clear unit economics.',
    'Setting up automated tracking so you trust every number.',
    'Hands-on working sessions with operators running $250M+ portfolios.',
  ],
  collage: [
    '/images/wf/workshops_1.webp',
    '/images/wf/workshop_4b_6.webp',
    '/images/wf/workshop_4b_7.webp',
    '/images/wf/workshop_4b_9.webp',
  ],
  closingImg: '/images/wf/workshop_4b_10.webp',
  testimonialIds: ['vw8seDSordQ52VAo', 'qrOP1l4PmB6V8Qy0', 'Gpa6zi9bp18D0YO7', '2eNgpfIPRRX6NaNr'],
};

export default function MarketingWorkshopPage() {
  return <WorkshopTemplate cfg={CFG} />;
}
