import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function DailyTaskTrackerPage() {
  return (
    <ProductDetailTemplate
      badge="AI Autopilot • 1x–10x Scale"
      title="AI Autopilot"
      subtitle="Run your company without chasing your team — how AI agents + human approval scale your business 1x–10x."
      img="/images/books/covers/ai-autopilot.jpg"
      pagesDir="/images/books/ai-autopilot-pages"
      pageCount={26}
      metrics={[
        { value: '3×', label: 'Team Accountability' },
        { value: '100%', label: 'Daily Visibility' },
        { value: '0', label: 'Manual Chasing' },
      ]}
      outcomes={[
        'Daily, weekly & monthly recurring task checklists per role',
        'Geo-tagged attendance & field-team check-in tracking',
        'Automated AI reminder calls when deadlines slip',
        'End-of-day completion scorecard sent to managers on WhatsApp',
      ]}
      features={[
        { title: 'AI Task Follow-Up Calls', desc: 'AI politely calls team members on overdue tasks so founders never have to micromanage.' },
        { title: 'Geo-Attendance Sync', desc: 'Verifies field visits and shift check-ins with zero manual register work.' },
        { title: 'Exception Alerts', desc: 'Highlights bottlenecks and repeat delays automatically in your daily founder brief.' },
      ]}
    />
  );
}
