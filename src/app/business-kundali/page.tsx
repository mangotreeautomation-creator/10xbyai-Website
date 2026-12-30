import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function BusinessKundaliPage() {
  return (
    <ProductDetailTemplate
      badge="Business Kundali • 28 Pages"
      title="Business Kundali"
      subtitle="Find where your profit is leaking — the Indian owner's field guide to spotting hidden money loss in sales, follow-up and operations."
      img="/images/books/covers/business-kundali.jpg"
      pagesDir="/images/books/kundali-pages"
      pageCount={28}
      price="₹999"
      originalPrice="₹9,999"
      metrics={[
        { value: '₹10L+', label: 'Avg Leak Found' },
        { value: '14 Days', label: 'First Pilot' },
        { value: '1x→10x', label: 'Margin Lift' },
      ]}
      outcomes={[
        'Department-wise profit leak heatmap across Sales, Ops & Accounts',
        'Response-time & follow-up audit with WhatsApp scripts',
        '14-day pilot roadmap with human approval guardrails',
        '6 ready-to-fill worksheets + morning KPI dashboard',
      ]}
      features={[
        { title: 'Profit Leak Map', desc: 'Trace every rupee lost between enquiry, quote, follow-up, delivery, and payment collection.' },
        { title: '60-Second Qualification', desc: 'Score hot, warm, and cold leads automatically so your closers focus only on buyers.' },
        { title: '14-Day Pilot Plan', desc: 'Install one automated workflow first, prove the number moves, then scale across 5 departments.' },
      ]}
    />
  );
}
