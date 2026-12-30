import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function AiCrmPage() {
  return (
    <ProductDetailTemplate
      badge="Command Center • Human + AI"
      title="Human + AI-Powered CRM"
      subtitle="AI handles repetitive qualification, reminders, and data entry automatically so your human sales team focuses strictly on closing high-intent deals."
      img="/images/pages/home/scaling-workshop.webp"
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
