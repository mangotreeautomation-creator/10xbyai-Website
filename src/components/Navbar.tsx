'use client';
import Link from 'next/link';
import { useState } from 'react';
import { BRAND, NAV_ITEMS } from '@/data/site';

function ChevronIcon() {
  return (
    <svg
      className="nav-chevron"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.75 4.5L6 7.75L9.25 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="site-topbar">
        <Link href="/salesteams" className="topbar-link">
          <span className="topbar-pill">NEW</span>
          <span>
            <strong>Alex&apos;s $100M Sales Teams course is live:</strong> Watch it free →
          </span>
        </Link>
      </div>

      <nav className="site-nav" aria-label="Main Navigation">
        <div className="container nav-inner">
          <Link href="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
            <img
              src={BRAND.logoLight}
              alt="10xbyai"
              style={{ height: 42, width: 'auto', display: 'block', objectFit: 'contain' }}
            />
          </Link>

          <ul className="nav-menu">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="nav-item">
                {item.children ? (
                  <>
                    {item.href ? (
                      <Link href={item.href} className="nav-trigger">
                        <span>{item.label}</span>
                        <ChevronIcon />
                      </Link>
                    ) : (
                      <button type="button" className="nav-trigger">
                        <span>{item.label}</span>
                        <ChevronIcon />
                      </button>
                    )}
                    <div className="nav-dropdown" role="menu">
                      <div className="nav-dropdown-inner">
                        {item.children.map((child) => (
                          <Link key={child.label} href={child.href} role="menuitem" className="nav-dropdown-link">
                            <span>{child.label}</span>
                            <span className="nav-dropdown-arrow" aria-hidden="true">→</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link href={item.href || '/'} className="nav-trigger">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="nav-cta-desktop">
            <Link href="/workshop-4b" className="btn-white nav-cta">
              Ready To Scale
            </Link>
          </div>

          <button
            type="button"
            className="nav-mobile-btn"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? '×' : '☰'}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-panel">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div key={item.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 14 }}>
                <div style={{ color: '#a2b3aa', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                  {item.label}
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      style={{ color: '#f7f5ef', fontSize: 15, fontWeight: 500 }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href || '/'}
                onClick={() => setMobileOpen(false)}
                style={{ color: '#f7f5ef', fontSize: 16, fontWeight: 600, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.1)' }}
              >
                {item.label}
              </Link>
            )
          )}
          <Link href="/workshop-4b" className="btn-white" onClick={() => setMobileOpen(false)} style={{ marginTop: 8 }}>
            Ready To Scale
          </Link>
        </div>
      )}
    </>
  );
}
