export type NavDropdownItem = { label: string; href: string };
export type NavItem = { label: string; href?: string; children?: NavDropdownItem[] };

export const BRAND = {
  name: '10XbyAi',
  legal: 'Mango Tree Technology LLP',
  email: 'hello@mangotreetechnology.com',
  website: 'https://www.10xbyai.com',
  logoLight: '/images/ai10x-logo-light.png',
  logoBadge: '/images/ai10x-logo-dark.png',
  founderHero: '/images/hero-founder-10x.png',
  robotHero: '/images/hero-robot-10x.png',
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Workshops',
    href: '/workshops',
    children: [
      { label: 'Scaling Workshop', href: '/workshop-4b' },
      { label: 'Marketing Workshop', href: '/workshop-marketing' },
      { label: 'Sales Workshop', href: '/workshop-sales' },
      { label: 'Offers Workshop', href: '/workshop-offers' },
      { label: 'Wealth Workshop', href: '/workshop-wealth' },
    ],
  },
  {
    label: 'Education',
    children: [
      { label: 'Scaling Course', href: '/training/scalingstart' },
      { label: 'Offers Course', href: '/training/offers' },
      { label: 'Leads Course', href: '/training/leads' },
      { label: 'Money Models Course', href: '/training/money/context' },
      { label: 'Wealth Course', href: '/training/wealthstart' },
      { label: '$100M Sales Teams Course', href: '/salesstart' },
      { label: 'Books', href: '/books' },
      { label: 'Guides & Tools', href: '/guides' },
    ],
  },
  {
    label: 'Media',
    children: [
      { label: 'Socials', href: '/media' },
      { label: 'Listen to The Game', href: '/podcast' },
      { label: 'Invite Alex to a podcast', href: '/podcast-request' },
      { label: 'Book Speaking Engagements', href: '/speaking-request' },
    ],
  },
  {
    label: 'Partner With Us',
    children: [
      { label: 'Partner with Us', href: '/apply' },
      { label: 'Ventures', href: '/products' },
      { label: 'Real Estate', href: '/roadmap-5dept' },
    ],
  },
  { label: 'About the Firm', href: '/firm' },
  { label: 'Careers', href: '/careers' },
];

export const STATS = [
  { value: '₹10L+', label: 'Avg Monthly Profit Leak Solved' },
  { value: '<3s', label: 'Avg AI Response' },
  { value: '32+', label: 'Ready AI Use Cases' },
  { value: '0', label: 'Tech Team Required' },
  { value: '3 Days', label: 'Business AI System Live' },
];

export const HOME_PRODUCTS = [
  {
    tag: 'Find Where Your Profit Is Leaking',
    title: 'Business Kundali',
    desc: "The Indian owner's guide to spotting hidden money loss in sales, follow-up and operations.",
    img: '/images/books/business-kundali.png',
    primary: { label: 'Read More', href: '/products/business-kundali' },
    secondary: { label: 'Book Demo', href: '/apply' },
  },
  {
    tag: 'Run Your Company Without Chasing Your Team',
    title: 'AI Autopilot',
    desc: 'How AI agents + human approval scale your business 1x–10x.',
    img: '/images/books/ai-autopilot.png',
    primary: { label: 'View Details', href: '/products/daily-task-tracker' },
    secondary: { label: 'Book Demo', href: '/apply' },
  },
  {
    tag: 'The New Sales System',
    title: 'AI Filters, Humans Close',
    desc: 'Instant reply, smart follow-up, hot leads to your team.',
    img: '/images/books/ai-filters-humans-close.png',
    primary: { label: 'View Details', href: '/products/ai-crm' },
    secondary: { label: 'Book Demo', href: '/apply' },
  },
  {
    tag: "The Founder's AI Operating System",
    title: 'Zero to AiOSx',
    desc: 'CRM, WhatsApp, reports and departments — one brain for your whole company.',
    img: '/images/books/zero-to-aiosx.png',
    primary: { label: 'View Details', href: '/products/lead-management' },
    secondary: { label: 'Book Demo', href: '/apply' },
  },
  {
    tag: 'Turn Every Chat Into a Customer',
    title: 'WhatsApp That Sells',
    desc: 'AI replies, follow-ups and bookings on the app your customers already use.',
    img: '/images/books/whatsapp-that-sells.png',
    primary: { label: 'View Details', href: '/products/whatsapp-ai' },
    secondary: { label: 'Book Demo', href: '/apply' },
  },
  {
    tag: 'Build a Company That Runs Without You',
    title: 'The 10x Founder',
    desc: 'Systems, agents and dashboards so the owner leads, not chases.',
    img: '/images/books/the-10x-founder.png',
    primary: { label: 'View Details', href: '/products/the-10x-founder' },
    secondary: { label: 'Book Demo', href: '/apply' },
  },
];

export const FULL_PRODUCTS = [
  {
    tag: 'Voice AI',
    title: 'AI Call',
    desc: 'Answers inbound enquiries, runs AI qualification calls, and books appointments 24/7 in 32+ Indian languages.',
    points: ['<3s first response time', 'Natural multilingual voice AI', 'Instant CRM handoff & summaries'],
  },
  {
    tag: 'WhatsApp AI',
    title: 'WhatsApp AI Messages',
    desc: 'Instant WhatsApp replies, automated follow-ups, failed-payment recovery & founder summary agent.',
    points: ['98% message open rate', 'Daily WhatsApp business summaries', 'Instant automated replies & follow-ups'],
  },
  {
    tag: 'Lead Engine',
    title: 'AI Automated Lead Management',
    desc: 'Unified capture from Meta, Google, website forms & calls with welcome flows and payment reminders.',
    points: ['Zero lost B2B inquiries', 'Automated follow-up cadence', 'Bi-directional CRM/ERP sync'],
  },
  {
    tag: 'Team Execution',
    title: 'Daily Task AI-Tracker',
    desc: 'Track daily/weekly/monthly tasks, screen activity, attendance & geo-location with AI follow-up calls.',
    points: ['AI calls staff on pending tasks', 'Real-time WhatsApp manager alerts', 'Monthly performance insights'],
  },
  {
    tag: 'Command Center',
    title: 'Human + AI-Powered CRM',
    desc: 'AI handles repetitive qualification and reminders; your human sales team closes high-intent prospects.',
    points: ['Live lead scoring & pipeline', 'Built-in calling & routing', 'Exception-led owner dashboards'],
  },
  {
    tag: 'Enterprise',
    title: 'Custom ERP & AI Services',
    desc: 'End-to-end integration across Tally, Zoho, SAP & Salesforce engineered by Mango Tree Technology LLP.',
    points: ['5-Department automation rollout', 'Role-based security controls', '10× leverage & measurable ROI'],
  },
];

export const DEPARTMENTS = [
  { num: '01', tag: 'Lead Capture', title: 'Marketing', desc: 'Captures inbound leads from Meta, Google, website & calls automatically with zero leakage.' },
  { num: '02', tag: 'Qualification', title: 'Sales', desc: 'Instant AI qualification calls & WhatsApp follow-ups in 32+ languages with clean rep handoffs.' },
  { num: '03', tag: 'Delivery', title: 'Production', desc: 'Automated delivery milestones, proactive status updates & delay alerts before escalations.' },
  { num: '04', tag: 'Execution', title: 'Operations', desc: 'Daily check-ins, payment follow-ups & one-click bi-directional ERP/CRM sync.' },
  { num: '05', tag: 'Accountability', title: 'HR & Training', desc: 'Geo-location attendance, screen tracking, AI follow-up calls & monthly reports.' },
];

export const COURSES = [
  { num: '01', title: 'AI 10XbyAi Masterclass', href: '/ai-autopilot-course', desc: 'Move from 60+ hrs/week firefighting to exception-led, AI-powered operations.' },
  { num: '02', title: 'AI Sales & Calling Playbook', href: '/training/offers', desc: 'Build 24/7 multilingual qualification flows with <3s response time.' },
  { num: '03', title: 'WhatsApp Automation Course', href: '/training/leads', desc: 'Turn WhatsApp into your highest-converting sales & reporting engine.' },
  { num: '04', title: 'Zero-Code Operations Course', href: '/training/money/context', desc: 'Connect ads, forms, calls, Tally, Zoho & ERP into one closed loop.' },
  { num: '05', title: 'AI Team & Accountability', href: '/training/scalingstart', desc: 'Drive real team adoption with AI follow-up calls & transparent KPIs.' },
  { num: '06', title: '5-Dept AI Scaling Program', href: '/roadmap-5dept', desc: 'Complete rollout across Marketing, Sales, Production, Ops & HR.' },
];

export const HOME_FAQS = [
  {
    q: 'What is the 10XbyAi Operating System?',
    a: 'It is one connected AI operating system by Mango Tree Technology LLP combining AI Call, WhatsApp AI Messages, AI Lead Management, Daily Task Tracker, and Human + AI CRM — built with zero coding required.',
  },
  {
    q: 'How do I book the Ready To Scale?',
    a: 'Click any “Ready To Scale” button, submit your details, and pick your slot. You get a 45-minute audit, Qualification Blueprint, 5-Dept AI Roadmap, ROI Audit, and ready-to-use Call & WhatsApp scripts.',
  },
  {
    q: 'Which businesses benefit most from 10XbyAi?',
    a: 'MSME and mid-size founders with growing sales, manual daily firefighting, missed follow-ups, or tight margins who want their entire team executing smoothly inside WhatsApp, calls, and CRM.',
  },
  {
    q: 'Who powers 10XbyAi?',
    a: '10XbyAi is engineered by Mango Tree Technology LLP (5+ years track record, global MSME delivery). Reach us anytime at hello@mangotreetechnology.com.',
  },
];

export const FUNNEL_TIERS = [
  { level: 'Level 1 • Live Webinar', name: 'B2B AI 10XbyAi Webinar', price: '₹0 / ₹99', desc: 'Live session for MSME & mid-size founders showing how to stop 25–35% monthly revenue leakage.', cta: 'Join Webinar', href: '/ai-autopilot-course', featured: false },
  { level: 'Level 2 • Most Popular', name: '1:1 Business Audit Session', price: 'Free Audit', note: 'book slot', desc: '45-min founder audit, Qualification Blueprint, 5-Dept AI Roadmap, and ready Call & WhatsApp scripts.', cta: 'Book Your Slot →', href: '/apply', featured: true },
  { level: 'Level 3 • SaaS Suite', name: 'Plug-and-Play AI Tools', price: '₹10–20K', note: '/month', desc: 'Monthly access to AI Call, WhatsApp AI Messages, Daily Task Tracker, AI Lead Management & Human + AI CRM.', cta: 'Explore Suite', href: '/products', featured: false },
  { level: 'Level 4 • Enterprise', name: 'Custom AI Business Automation', price: '₹5–20 Lakh', desc: 'Bespoke voice AI, multi-channel bots, ERP/CRM sync & dedicated Mango Tree Technology LLP engineers.', cta: 'Request Proposal', href: '/apply', featured: false },
];

export const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/10xbyai' },
  { label: 'X', href: 'https://x.com/10XbyAI' },
  { label: 'Facebook', href: 'https://www.facebook.com/people/10XbyAi/61597745857797/' },
  { label: 'Instagram', href: 'https://www.instagram.com/10x_by_ai/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@10xbyai_auto' },
];

export const FOOTER_COLS = [
  {
    title: 'Courses',
    links: [
      { label: 'Scaling Course', href: '/training/scalingstart' },
      { label: 'Offers Course', href: '/training/offers' },
      { label: 'Leads Course', href: '/training/leads' },
      { label: 'Money Models Course', href: '/training/money/context' },
      { label: 'Wealth Course', href: '/training/wealthstart' },
      { label: '$100M Sales Teams Course', href: '/salesstart' },
    ],
  },
  {
    title: 'Media',
    links: [
      { label: 'Socials', href: '/media' },
      { label: 'Listen to The Game', href: '/podcast' },
      { label: 'Invite Alex to a podcast', href: '/podcast-request' },
      { label: 'Book Speaking Engagements', href: '/speaking-request' },
    ],
  },
  {
    title: 'About ACQ',
    links: [
      { label: 'About the Firm', href: '/firm' },
      { label: 'Alex Hormozi', href: '/about-alex-hormozi-acquisition' },
      { label: 'Leila Hormozi', href: '/about-leila-hormozi-acquisition' },
      { label: 'Sharran Srivatsaa', href: '/about-sharran-srivatsaa-acquisition' },
      { label: 'Careers', href: '/careers' },
      { label: 'Partner With Us', href: '/apply' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Workshops', href: '/workshops' },
      { label: 'Books', href: '/books' },
      { label: 'Guides & Tools', href: '/guides' },
    ],
  },
];
