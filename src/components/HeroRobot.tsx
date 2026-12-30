'use client';
import { useEffect, useRef, useState } from 'react';
import { BRAND } from '@/data/site';

export default function HeroRobot() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [blink, setBlink] = useState(false);

  // Track cursor across viewport so robot eyes follow smoothly
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width * 0.4;
      const eyeCenterY = rect.top + rect.height * 0.16;
      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      const dist = Math.hypot(dx, dy) || 1;
      const maxX = 3.2;
      const maxY = 2.0;
      setGaze({
        x: Math.max(-maxX, Math.min(maxX, (dx / dist) * maxX * Math.min(1, dist / 140))),
        y: Math.max(-maxY, Math.min(maxY, (dy / dist) * maxY * Math.min(1, dist / 140))),
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Natural periodic blink
  useEffect(() => {
    const triggerBlink = () => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 150);
    };
    const interval = window.setInterval(triggerBlink, 3600);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div ref={wrapRef} className="hero-side-img hero-img-robot hero-robot-wrap">
      <img src={BRAND.robotHero} alt="10XbyAi AI Assistant" className="hero-robot-img" />
      <span
        className={`hero-robot-eye hero-robot-eye-left ${blink ? 'is-blinking' : ''}`}
        aria-hidden="true"
      >
        <span
          className="hero-robot-pupil"
          style={{ transform: `translate(${gaze.x}px, ${gaze.y}px)` }}
        />
      </span>
      <span
        className={`hero-robot-eye hero-robot-eye-right ${blink ? 'is-blinking' : ''}`}
        aria-hidden="true"
      >
        <span
          className="hero-robot-pupil"
          style={{ transform: `translate(${gaze.x}px, ${gaze.y}px)` }}
        />
      </span>
    </div>
  );
}
