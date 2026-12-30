import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function LeadManagementPage() {
  return (
    <ProductDetailTemplate
      badge="Lead Engine • Zero Leakage"
      title="AI Automated Lead Management"
      subtitle="Unified lead capture from Meta, Google, website forms & phone calls with automatic qualification, scoring, and bi-directional ERP/CRM sync."
      img="/images/pages/home/alex-hormozi-100m-offers-book-offer-creation-course.webp"
      metrics={[
        { value: '0%', label: 'Lost Enquiries' },
        { value: '100%', label: 'Auto-Scored Leads' },
        { value: '5×', label: 'Faster Follow-Up' },
      ]}
      outcomes={[
        'Captures every lead from Meta, Google Ads, IndiaMART & web forms',
        'Deduplicates, enriches, and scores intent automatically',
        'Routes hot leads instantly to the right sales rep',
        'Syncs status live with Zoho, Tally, Salesforce & sheets',
      ]}
      features={[
        { title: 'Omnichannel Capture', desc: 'Every ad click, form submission, and missed call enters one clean pipeline automatically.' },
        { title: 'Instant Welcome Flow', desc: 'Triggers an AI call + WhatsApp brochure within seconds of enquiry submission.' },
        { title: 'Pipeline Attribution', desc: 'Shows exact ROI per campaign so you double down on profitable ad sets.' },
      ]}
    />
  );
}
