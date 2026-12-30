import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function WhatsappAiPage() {
  return (
    <ProductDetailTemplate
      badge="WhatsApp That Sells • 98% Open Rate"
      title="WhatsApp That Sells"
      subtitle="Turn every chat into a customer — AI replies, follow-ups and bookings on the app your customers already use."
      img="/images/books/covers/whatsapp-that-sells.jpg"
      pagesDir="/images/books/whatsapp-that-sells-pages"
      pageCount={26}
      metrics={[
        { value: '98%', label: 'Message Open Rate' },
        { value: '<3s', label: 'Instant Reply' },
        { value: 'Day 1–14', label: 'Auto Follow-Up' },
      ]}
      outcomes={[
        '24/7 multilingual WhatsApp customer & lead replies',
        'Automated Day 1, 2, 4, 7 & 14 follow-up sequences',
        'Failed-payment & invoice reminder recovery flows',
        'Daily founder summary report delivered on WhatsApp',
      ]}
      features={[
        { title: 'Conversational Booking', desc: 'Answers pricing, catalog, and FAQ queries and books demo slots directly in chat.' },
        { title: 'Zero-Drop Follow-Ups', desc: 'Re-engages cold enquiries automatically until they book, buy, or opt out.' },
        { title: 'Founder Briefs', desc: 'Sends daily leads, revenue, and pending-task alerts straight to the owner.' },
      ]}
    />
  );
}
