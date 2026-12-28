import WorkshopTemplate, { WorkshopConfig } from '@/components/WorkshopTemplate';

const CFG: WorkshopConfig = {
  eyebrow: '$1M+ Business Owners:',
  headline: 'Build a sales team that closes without you.',
  heroVideoId: 'u9kATPDItG5xVxOM',
  leadImg: '/images/wf/workshop_sales_6.webp',
  problemTitle: 'If you have to jump on calls to close big deals, you don’t have a sales team.',
  symptoms: [
    'Close rates drop sharply whenever you step away from the pipeline.',
    'Every rep runs their own improvised pitch with inconsistent results.',
    'Recruiting great closers feels like luck instead of a repeatable system.',
    'No clear call reviews, objection loops, or daily accountability metrics.',
    'Great leads are wasted on slow responses and weak follow-up.',
  ],
  problemFooter: 'Walk away with the recruiting, training, and management playbook to scale closing capacity without you.',
  systemsTitle: 'Four systems behind a $100M sales floor.',
  systemsSub: 'Recruit, train, manage, and scale winning reps predictably.',
  systems: [
    { num: '01', title: 'Recruiting Pipeline', desc: 'Attract and filter A-player setters and closers every single week.' },
    { num: '02', title: 'Repeatable Sales Script', desc: 'Turn your personal instinct into a structured playbook any trained rep can run.' },
    { num: '03', title: 'Daily Management Cadence', desc: 'Run focused reviews that catch pipeline drops days before revenue dips.' },
    { num: '04', title: 'Continuous Training Loops', desc: 'Turn real call recordings into weekly skill upgrades that lift close rates.' },
  ],
  coverTitle: 'What the Sales Workshop covers',
  coverItems: [
    'How to build a hiring scorecard and interview funnel for top reps.',
    'Exact discovery, pitch, and objection-handling frameworks.',
    'Structuring compensation plans that reward profit and retention.',
    'Speed-to-lead and automated follow-up systems that double contact rates.',
    'Small-group reviews with sales leaders operating at scale.',
  ],
  collage: [
    '/images/wf/workshop_sales_6.webp',
    '/images/wf/workshop_sales_7.webp',
    '/images/wf/workshop_sales_8.webp',
    '/images/wf/workshop_sales_9.webp',
  ],
  closingImg: '/images/wf/workshop_sales_10.webp',
  testimonialIds: ['vw8seDSordQ52VAo', 'qrOP1l4PmB6V8Qy0', 'Gpa6zi9bp18D0YO7', '2eNgpfIPRRX6NaNr'],
};

export default function SalesWorkshopPage() {
  return <WorkshopTemplate cfg={CFG} />;
}
