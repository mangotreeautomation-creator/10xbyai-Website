import WorkshopTemplate, { WorkshopConfig } from '@/components/WorkshopTemplate';

const CFG: WorkshopConfig = {
  eyebrow: '$1M+ Business Owners:',
  headline: 'You won the money game. The wealth game has different rules.',
  heroVideoId: '43EbSD59neBcfinQ',
  leadImg: '/images/wf/workshop_wealth_5.webp',
  problemTitle: 'Making high income and building durable wealth require two separate playbooks.',
  symptoms: [
    'Most of your net worth is trapped inside one illiquid operating business.',
    'Cash sits idle without a clear risk-adjusted allocation framework.',
    'Taxes quietly consume a massive share of every strong profit year.',
    'You have no crisp timeline for financial optionality or exit readiness.',
    'Growing revenue feels busier instead of increasing personal freedom.',
  ],
  problemFooter: 'Two days designing a clear founder wealth, liquidity, and exit-readiness strategy.',
  systemsTitle: 'Four pillars of founder wealth.',
  systemsSub: 'Turn operating cash flow into durable, compounding assets on your terms.',
  systems: [
    { num: '01', title: 'Margin & Cash Extraction', desc: 'Convert revenue into clean, predictable distributable cash flow.' },
    { num: '02', title: 'Asset Allocation Framework', desc: 'Diversify beyond your operating company with disciplined criteria.' },
    { num: '03', title: 'Enterprise Value Growth', desc: 'Make your company sellable at a higher multiple even if you never sell.' },
    { num: '04', title: 'Optionality & Legacy', desc: 'Structure liquidity and time so your business serves your life.' },
  ],
  coverTitle: 'What the Wealth Workshop covers',
  coverItems: [
    'The exact gap between high cash flow and true net financial assets.',
    'How investors value operating businesses and reward low owner risk.',
    'Structuring distributions, reserves, and reinvestment thresholds.',
    'Building personal wealth without distracting from core growth.',
    'Direct Q&A sessions with founders and capital allocators.',
  ],
  collage: [
    '/images/wf/workshop_wealth_5.webp',
    '/images/wf/workshop_wealth_7.webp',
    '/images/wf/workshop_wealth_8.webp',
    '/images/wf/workshop_wealth_9.webp',
  ],
  closingImg: '/images/wf/workshop_wealth_10.webp',
  testimonialIds: ['vw8seDSordQ52VAo', 'qrOP1l4PmB6V8Qy0', 'Gpa6zi9bp18D0YO7', '2eNgpfIPRRX6NaNr'],
};

export default function WealthWorkshopPage() {
  return <WorkshopTemplate cfg={CFG} />;
}
