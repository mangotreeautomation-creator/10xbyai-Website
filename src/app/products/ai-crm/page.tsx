import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function AiCrmPage() {
  return (
    <ProductDetailTemplate
      badge="The New Sales System"
      title="AI Filters, Humans Close"
      subtitle="Instant reply, smart follow-up, and hot leads routed straight to your human sales team so closers only close."
      img="/images/books/covers/ai-filters-humans-close.jpg"
      pagesDir="/images/books/ai-filters-pages"
      pageCount={26}
      metrics={[
        { value: '2×–10×', label: 'Closer Productivity' },
        { value: '100%', label: 'Auto-Logged Notes' },
        { value: 'Real-Time', label: 'Owner Dashboard' },
      ]}
      outcomes={[
        'Zero manual CRM data entry — AI logs every call & chat',
        'Priority queue of hot, ready-to-buy leads each morning',
        'Built-in click-to-call, WhatsApp templates & deal stages',
        'Seamless sync with Tally, Zoho, SAP & payment gateways',
      ]}
      features={[
        { title: 'AI Co-Pilot for Closers', desc: 'Summarizes every prospect’s history, objections, and budget before your rep dials.' },
        { title: 'Automated Deal Hygiene', desc: 'Moves pipeline stages and triggers invoice/payment links without manual clicks.' },
        { title: 'Executive Revenue View', desc: 'Live conversion rates, rep leaderboards, and profit-leak alerts in one place.' },
      ]}
    />
  );
}
