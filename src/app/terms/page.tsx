import LegalPageTemplate from '@/components/LegalPageTemplate';

const SECTIONS = [
  {
    num: '01',
    heading: 'Acceptance of Terms',
    body: [
      'By accessing 10xbyai.com, using the Money Leak Calculator or Ask 10x assistant, downloading books, or registering for our 1-Day AI Workshop or ₹999 1:1 Founder Session, you agree to these Terms and Conditions with Mango Tree Technology LLP.',
    ],
  },
  {
    num: '02',
    heading: '1:1 Founder Session (₹999) & 1-Day Workshop',
    body: [
      'The ₹999 1:1 Founder Session includes a private 45-minute Business Kundali profit-leak audit and 5-department AI Business Automation plan tailored to your company. If you proceed with a 10XbyAi system deployment, the ₹999 fee is adjusted 100% against your setup.',
      'Workshop seats and 1:1 slots are scheduled subject to availability and confirmed via WhatsApp and email.',
    ],
  },
  {
    num: '03',
    heading: 'Illustrative Estimates & Disclaimers',
    body: [
      'Figures shown in the Money Leak Calculator, Ask 10x chat estimates, and Case Studies represent illustrative benchmarks or verified client outcomes for specific configurations. Actual ROI depends on your team adoption, lead volume, pricing, and market conditions.',
    ],
  },
  {
    num: '04',
    heading: 'Intellectual Property',
    body: [
      'All content on 10xbyai.com—including Sandeep Singh’s six AI Business Books (Business Kundali, AI Autopilot, AI Filters Humans Close, Zero to AiOSx, WhatsApp That Sells, The 10x Founder), workflows, templates, and brand assets—is the exclusive property of 10XbyAi / Mango Tree Technology LLP.',
    ],
  },
  {
    num: '05',
    heading: 'Governing Law',
    body: [
      'These terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the competent courts in India.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageTemplate
      eyebrow="Legal • Terms of Service"
      title="Terms and Conditions"
      subtitle="Clear terms governing 10XbyAi workshops, 1:1 Founder Sessions, AI Business Automation deployments, and digital books."
      sections={SECTIONS}
    />
  );
}
