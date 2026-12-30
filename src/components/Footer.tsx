import Link from 'next/link';
import { BRAND, FOOTER_COLS } from '@/data/site';
import BrandLogo from '@/components/BrandLogo';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" style={{ display: 'inline-block', marginBottom: 18 }}>
              <BrandLogo size="lg" />
            </Link>
            <p className="footer-tagline">
              We analyze your entire business with a deep <strong style={{ color: '#ffffff' }}>Business Kundli</strong>, expose every profit leak, and build custom AI systems to 2x–10x your growth — engineered by{' '}
              <strong style={{ color: '#ffffff' }}>{BRAND.legal}</strong>.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
              <a href={`mailto:${BRAND.email}`} className="footer-email-pill">
                {BRAND.email} →
              </a>
              <Link href="/workshop-4b#sc-form" className="btn-white" style={{ padding: '10px 22px', fontSize: 13 }}>
                Ready To Scale →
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
