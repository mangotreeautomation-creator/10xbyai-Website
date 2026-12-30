'use client';

export default function VidalyticsPlayer({
  aspect = '16 / 9',
}: {
  id: string;
  aspect?: string;
}) {
  return (
    <div
      className="media-locked-video-box"
      style={{ aspectRatio: aspect }}
    >
      <div className="media-locked-video-bg" aria-hidden="true" />
      <div className="media-locked-badge">
        <span className="media-locked-icon-wrap" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2.5" ry="2.5" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>
        <span>10XbyAi • Locked</span>
      </div>
    </div>
  );
}
