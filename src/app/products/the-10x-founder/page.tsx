import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function The10xFounderPage() {
  return (
    <ProductDetailTemplate
      badge="Scale Without Chaos"
      title="The 10x Founder"
      subtitle="Build a company that runs without you — department AI agents, human approval loops, and one control tower so the owner leads, not chases."
      img="/images/books/covers/the-10x-founder.jpg"
      pagesDir="/images/books/the-10x-founder-pages"
      pageCount={26}
      metrics={[
        { value: '10×', label: 'Owner Leverage' },
        { value: '5 Depts', label: 'AI-Automated' },
        { value: '100%', label: 'Control Tower' },
      ]}
      outcomes={[
        'Department-level AI agents across Sales, Ops, HR, Finance & Support',
        'Human-in-the-loop approval for every critical decision',
        'Daily founder brief with profit leaks, cashflow & team accountability',
        'Scale 1x–10x without adding management chaos',
      ]}
      features={[
        { title: 'One Control Tower', desc: 'See leads, conversions, tasks, and cashflow across every department on one screen.' },
        { title: 'Agents + Human Approval', desc: 'AI executes repetitive follow-ups and reporting while your team approves exceptions.' },
        { title: 'Freedom to Lead', desc: 'Step out of daily firefighting and focus on strategy, partnerships, and growth.' },
      ]}
    />
  );
}
