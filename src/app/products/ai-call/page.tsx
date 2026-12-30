import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function AiCallPage() {
  return (
    <ProductDetailTemplate
      badge="Voice AI • 24/7"
      title="AI Call"
      subtitle="Answers inbound enquiries, runs AI qualification calls, and books appointments 24/7 in 32+ Indian languages with under 10s response."
      img="/images/pages/home/alex-hormozi-100m-money-models-book-cover.webp"
      metrics={[
        { value: '<3s', label: 'Pickup Speed' },
        { value: '32+', label: 'Indian Languages' },
        { value: '24/7', label: 'Zero Missed Calls' },
      ]}
      outcomes={[
        'Instant inbound & outbound AI voice qualification',
        'Natural Hinglish, Hindi, English & regional accents',
        'Automatic call recording, transcript & CRM sync',
        'Direct calendar booking with WhatsApp confirmation',
      ]}
      features={[
        { title: 'Instant Lead Callback', desc: 'Calls every Meta, Google, or website lead within seconds before competitors react.' },
        { title: 'Smart Qualification', desc: 'Asks budget, timeline, and requirement questions naturally and scores buyer intent.' },
        { title: 'Warm Human Handoff', desc: 'Transfers hot prospects live to your sales closer with a complete AI call brief.' },
      ]}
    />
  );
}
