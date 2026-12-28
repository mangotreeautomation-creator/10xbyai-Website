import Link from 'next/link';
import { BRAND, FOOTER_COLS } from '@/data/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" style={{ display: 'inline-block', marginBottom: 16 }}>
              <img
                src={BRAND.logoLight}
                alt="10xbyai"
                style={{ height: 52, width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p className="footer-tagline">
              Practical AI automation and growth systems engineered by{' '}
              <strong style={{ color: '#ffffff' }}>{BRAND.legal}</strong> — built for founders who want calm, scalable execution.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
              <a href={`mailto:${BRAND.email}`} className="footer-email-pill">
                {BRAND.email} →
              </a>
              <Link href="/business-kundali" className="btn-white" style={{ padding: '10px 22px', fontSize: 13 }}>
                Book 1:1 Session — ₹999
              </Link>
            </div>
          </div>

          <div className="footer-grid">
            {FOOTER_COLS.map((col) => (
              <div key={col.title} className="footer-col">
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((lk) => (
                    <li key={lk.label}>
                      <Link href={lk.href}>{lk.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal-links">
            <Link href="/privacy">Privacy Statement</Link>
            <Link href="/terms">Terms and Conditions</Link>
            <Link href="/dmca-policy">DMCA Policy</Link>
            <Link href="/do-not-track">Do Not Sell My Info</Link>
          </div>
          <p className="footer-copy">
            Copyright © 2026 {BRAND.name} • {BRAND.legal}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
