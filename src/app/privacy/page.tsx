import LegalPageTemplate from '@/components/LegalPageTemplate';

const SECTIONS = [
  {
    num: '01',
    heading: 'Who We Are & Scope',
    body: [
      '10XbyAi is operated by Mango Tree Technology LLP ("we", "our", "us"). This Privacy Statement explains how we collect, process, store, and protect information when you visit 10xbyai.com, use the Ask 10x chat agent, unlock our AI Business Books, or book our 1-Day AI Workshop or ₹999 1:1 Founder Session.',
      'We adhere to India’s Digital Personal Data Protection Act (DPDP Act, 2023) and applicable global privacy standards.',
    ],
  },
  {
    num: '02',
    heading: 'Information We Collect',
    body: [
      'Business & Contact Details: Name, work email, +91 WhatsApp/phone number, company name, industry, and enquiry details submitted through our forms, calculators, or Ask 10x chat.',
      'Usage & Technical Data: Essential session state (such as unlocked book previews or chat history in local storage) and basic device/browser telemetry to keep the site fast and reliable.',
    ],
  },
  {
    num: '03',
    heading: 'How We Use Your Data',
    body: [
      'To deliver your requested 1:1 Business Kundali audit, workshop seat confirmation, book PDF access, and custom AI Business Automation proposals.',
      'To send transactional updates and follow-ups on WhatsApp, phone, or email strictly related to your enquiry. You may reply STOP at any time to opt out of automated follow-ups.',
    ],
  },
  {
    num: '04',
    heading: 'Data Ownership, Security & Zero Sale',
    body: [
      'We never sell, rent, or trade your personal or business contact data to third-party data brokers or advertisers.',
      'Client CRM, ERP, WhatsApp, and AI Voice workflows deployed by Mango Tree Technology LLP remain 100% owned by your business, with full export rights and encryption in transit and at rest.',
    ],
  },
  {
    num: '05',
    heading: 'Your Rights & Data Deletion',
    body: [
      'You may request access, correction, export, or permanent deletion of your data at any time by contacting Mango Tree Technology LLP or submitting a request via our Do Not Sell / Opt-Out page.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageTemplate
      eyebrow="Legal • Privacy & DPDP Compliance"
      title="Privacy Statement"
      subtitle="How 10XbyAi (Mango Tree Technology LLP) protects your business data, WhatsApp enquiries, and personal privacy."
      sections={SECTIONS}
    />
  );
}
