'use client';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';

export default function MoneyLeakCalculator() {
  const [leads, setLeads] = useState(500);
  const [saleValue, setSaleValue] = useState(20000);
  const [conversion, setConversion] = useState(4);
  const [stopDays, setStopDays] = useState(4);

  const leakFactor = Math.max(0.05, (14.9 - stopDays) / 15);
  const monthlyLeak = leads * saleValue * (conversion / 100) * leakFactor;
  const yearlyLeak = monthlyLeak * 12;

  const pct = (val: number, min: number, max: number) =>
    `${((val - min) / (max - min)) * 100}%`;

  return (
    <div className="mlc-card">
      <div className="mlc-left">
        <h3 className="mlc-title">How much money is your business losing every month?</h3>

        <div className="mlc-sliders">
          {/* 1. Leads/month */}
          <div className="mlc-field">
            <div className="mlc-row">
              <label htmlFor="mlc-leads" className="mlc-label">Leads / month</label>
              <span className="mlc-val">{leads.toLocaleString('en-IN')}</span>
            </div>
            <input
              id="mlc-leads"
              type="range"
              min={50}
              max={3000}
              step={50}
              value={leads}
              onChange={(e) => setLeads(Number(e.target.value))}
              className="mlc-range"
              style={{ '--fill': pct(leads, 50, 3000) } as CSSProperties}
            />
          </div>

          {/* 2. Average sale value */}
          <div className="mlc-field">
            <div className="mlc-row">
              <label htmlFor="mlc-sale" className="mlc-label">Average sale value</label>
              <span className="mlc-val">₹{saleValue.toLocaleString('en-IN')}</span>
            </div>
            <input
              id="mlc-sale"
              type="range"
              min={2000}
              max={150000}
              step={1000}
              value={saleValue}
              onChange={(e) => setSaleValue(Number(e.target.value))}
              className="mlc-range"
              style={{ '--fill': pct(saleValue, 2000, 150000) } as CSSProperties}
            />
          </div>

          {/* 3. Current conversion % */}
          <div className="mlc-field">
            <div className="mlc-row">
              <label htmlFor="mlc-conv" className="mlc-label">Current conversion %</label>
              <span className="mlc-val">{conversion}%</span>
            </div>
            <input
              id="mlc-conv"
              type="range"
              min={1}
              max={20}
              step={0.5}
              value={conversion}
              onChange={(e) => setConversion(Number(e.target.value))}
              className="mlc-range"
              style={{ '--fill': pct(conversion, 1, 20) } as CSSProperties}
            />
          </div>

          {/* 4. Follow-up stops after */}
          <div className="mlc-field">
            <div className="mlc-row">
              <label htmlFor="mlc-days" className="mlc-label">Follow-up stops after</label>
              <span className="mlc-val mlc-val-red">{stopDays} {stopDays === 1 ? 'day' : 'days'}</span>
            </div>
            <input
              id="mlc-days"
              type="range"
              min={1}
              max={14}
              step={1}
              value={stopDays}
              onChange={(e) => setStopDays(Number(e.target.value))}
              className="mlc-range mlc-range-red"
              style={{ '--fill': pct(stopDays, 1, 14) } as CSSProperties}
            />
          </div>
        </div>

        <p className="mlc-note">
          Most buyers decide after 4–7 touches over 7–14 days. <strong>10XbyAi</strong> follows up automatically on Day 1, 2, 4, 7 &amp; 14.
        </p>
      </div>

      <div className="mlc-result">
        <div className="mlc-result-badge">ESTIMATED MONTHLY LEAK</div>
        <div className="mlc-result-num">₹{Math.round(monthlyLeak).toLocaleString('en-IN')}</div>
        <div className="mlc-result-year">₹{Math.round(yearlyLeak).toLocaleString('en-IN')} every year</div>
        <Link href="/workshop-4b#sc-form" className="mlc-cta">
          Stop This Profit Leak →
        </Link>
      </div>
    </div>
  );
}
