'use client';
import { useEffect, useState } from 'react';

interface TimeLeft {
  days: string;
  hrs: string;
  min: string;
  sec: string;
}

function getNextTarget(): number {
  const now = new Date();
  const target = new Date(now.getFullYear(), 11, 31, 23, 59, 59).getTime();
  if (target > now.getTime()) return target;
  return now.getTime() + 3 * 24 * 60 * 60 * 1000;
}

function calcTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return {
    days: String(d),
    hrs: String(h).padStart(2, '0'),
    min: String(m).padStart(2, '0'),
    sec: String(s).padStart(2, '0'),
  };
}

export default function CountdownTimer({
  dark = false,
  label = 'Q1 SEATS: BOOK BEFORE DEC 31',
}: {
  dark?: boolean;
  label?: string;
}) {
  const [time, setTime] = useState<TimeLeft>({ days: '2', hrs: '08', min: '00', sec: '00' });

  useEffect(() => {
    const target = getNextTarget();
    setTime(calcTimeLeft(target));
    const id = window.setInterval(() => setTime(calcTimeLeft(target)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { val: time.days, lbl: 'DAYS' },
    { val: time.hrs, lbl: 'HRS' },
    { val: time.min, lbl: 'MIN' },
    { val: time.sec, lbl: 'SEC' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 18 }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 7,
          fontSize: 11.5,
          fontWeight: 800,
          letterSpacing: '0.07em',
          color: dark ? '#ddd6fe' : '#16133a',
          textTransform: 'uppercase',
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: 999,
            background: '#7c3aed',
            boxShadow: '0 0 0 3px rgba(239,68,68,0.2)',
            display: 'inline-block',
          }}
        />
        {label}
      </div>

      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        {units.map((u, idx) => (
          <div key={u.lbl} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                minWidth: 50,
                padding: '8px 10px 6px',
                borderRadius: 10,
                textAlign: 'center',
                background: dark ? 'rgba(255,255,255,0.1)' : '#ffffff',
                border: dark ? '1px solid rgba(255,255,255,0.22)' : '1px solid #ddd6fe',
                boxShadow: dark ? 'none' : '0 4px 14px rgba(15,14,42,0.06)',
              }}
            >
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: dark ? '#ffffff' : '#16133a',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {u.val}
              </div>
              <div
                style={{
                  fontSize: 9.5,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: dark ? '#9ca3af' : '#4b5563',
                  marginTop: 2,
                }}
              >
                {u.lbl}
              </div>
            </div>
            {idx < units.length - 1 && (
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: dark ? 'rgba(255,255,255,0.45)' : '#9ca3af',
                  marginBottom: 10,
                }}
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
