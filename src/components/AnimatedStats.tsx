'use client';
import { useEffect, useRef, useState } from 'react';

interface StatDef {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  countdownFrom?: number;
}

const ANIMATED_STATS: StatDef[] = [
  { target: 10, prefix: '₹', suffix: 'L+', label: 'Avg Monthly Profit Leak Solved' },
  { target: 3, prefix: '<', suffix: 's', label: 'Avg AI Business Automation Response', countdownFrom: 12 },
  { target: 32, suffix: '+', label: 'Ready AI Use Cases' },
  { target: 0, label: 'Tech Team Required' },
  { target: 3, suffix: ' Days', label: 'Business AI System Live' },
];

export default function AnimatedStats() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [vals, setVals] = useState<number[]>(ANIMATED_STATS.map((s) => s.countdownFrom ?? 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 1200;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVals(
        ANIMATED_STATS.map((s) => {
          const from = s.countdownFrom ?? 0;
          return Math.round(from + (s.target - from) * eased);
        })
      );
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  return (
    <section className="stats-strip" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          {ANIMATED_STATS.map((s, i) => (
            <div key={s.label} className="stat-item">
              <div className="stat-val" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {s.prefix ?? ''}
                {started ? vals[i] : s.target}
                {s.suffix ?? ''}
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
