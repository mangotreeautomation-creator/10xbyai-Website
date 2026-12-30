'use client';
import { useEffect, useState } from 'react';

type Phase = 'idle' | 'arc1' | 'rebound' | 'arc2' | 'count' | 'docked';

export default function HeroMultiplier() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [val, setVal] = useState(0);

  useEffect(() => {
    const timers: number[] = [];

    const run = () => {
      setPhase('idle');
      setVal(0);

      // 1. x swoops underneath and slams DOWN onto the head of the number (hit 1)
      timers.push(window.setTimeout(() => setPhase('arc1'), 450));

      // 2. Bounces up-left briefly to wind up
      timers.push(window.setTimeout(() => setPhase('rebound'), 1200));

      // 3. Second slam directly onto the head of the number
      timers.push(window.setTimeout(() => setPhase('arc2'), 1600));

      // 4. Number rolls rapidly 0 -> 10 on impact
      timers.push(
        window.setTimeout(() => {
          setPhase('count');
          for (let n = 1; n <= 10; n++) {
            timers.push(
              window.setTimeout(() => {
                setVal(n);
                if (n === 10) setPhase('docked');
              }, n * 70)
            );
          }
        }, 1920)
      );
    };

    run();
    const loop = window.setInterval(run, 5600);
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loop);
    };
  }, []);

  return (
    <span className="kx-wrap" aria-label="1x to 10x">
      {/* Static 1x */}
      <span className="kx-one">
        1<span className="kx-one-x">x</span>
      </span>

      {/* Subtle arrow separator */}
      <span className="kx-arrow" aria-hidden="true">→</span>

      {/* Open box-free Target Number + Overhead Curved Flying x */}
      <span className={`kx-target ${phase === 'arc1' ? 'kx-squash1' : ''} ${phase === 'arc2' ? 'kx-squash2' : ''} ${phase === 'docked' ? 'kx-ready' : ''}`}>
        {/* The flying x that arcs underneath & slams onto the top of the number */}
        <span className={`kx-fly kx-fly-${phase}`} aria-hidden="true">x</span>

        {/* Crisp burst spark at the top of the number on impact */}
        {(phase === 'arc1' || phase === 'arc2') && <span className="kx-burst" aria-hidden="true" />}

        <span className="kx-num">{val}</span>
        <span className={`kx-dock-x ${phase === 'docked' ? 'kx-dock-show' : ''}`}>x</span>
        <span className={`kx-underline ${phase === 'docked' ? 'kx-underline-show' : ''}`} aria-hidden="true" />
      </span>
    </span>
  );
}
