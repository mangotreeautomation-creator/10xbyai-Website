import ScalingRoadmapCourse from '@/components/ScalingRoadmapCourse';
import { OFFERS_LESSONS, SCALING_LESSONS } from '@/data/scalingRoadmap';

export function generateStaticParams() {
  return [...SCALING_LESSONS, ...OFFERS_LESSONS].map((l) => ({ slug: l.slug }));
}

export default async function ScalingTrainingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isOffers = OFFERS_LESSONS.some((l) => l.slug === slug);

  if (isOffers) {
    return (
      <ScalingRoadmapCourse
        initialSlug={slug}
        lessons={OFFERS_LESSONS}
        courseTitle="$100M OFFERS COURSE"
        breadcrumbLabel="$100M Offers Course"
      />
    );
  }

  return (
    <ScalingRoadmapCourse
      initialSlug={slug}
      lessons={SCALING_LESSONS}
      courseTitle="THE SCALING ROADMAP"
      breadcrumbLabel="The $100M Scaling Roadmap"
    />
  );
}
