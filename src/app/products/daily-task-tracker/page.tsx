import ProductDetailTemplate from '@/components/ProductDetailTemplate';

export default function DailyTaskTrackerPage() {
  return (
    <ProductDetailTemplate
      badge="Team Execution • Accountability"
      title="Daily Task AI-Tracker"
      subtitle="Track daily, weekly & monthly employee tasks, geo-attendance, and pending deliverables with automated AI follow-up calls and WhatsApp manager alerts."
      img="/images/pages/home/alex-hormozi-100m-leads-book-lead-generation-course.webp"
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
