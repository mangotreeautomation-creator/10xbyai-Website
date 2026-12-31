'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '@/data/site';
import BrandLogo from '@/components/BrandLogo';

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="nav-chevron"
      width="13"
      height="13"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', opacity: open ? 1 : 0.78 }}
    >
      <path d="M2.75 4.5L6 7.75L9.25 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Smoothly hide topbar on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Always close any open dropdown on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <>
      <div className={`site-topbar ${scrolled ? 'topbar-hidden' : ''}`}>
        <Link href="/business-kundali" className="topbar-link" onClick={closeAll}>
          <span className="topbar-pill">NEW</span>
          <span className="topbar-text-desktop">
            <strong>1:1 Founder Session @ ₹999</strong> — Hurry Limited Slots • 1x →{' '}
            <strong style={{ fontSize: '1.18em', fontWeight: 900 }}>10x</strong>
          </span>
          <span className="topbar-text-mobile">
            <strong>1:1 Session @ ₹999</strong> · Limited Slots · 1x →{' '}
            <strong style={{ fontSize: '1.16em', fontWeight: 900 }}>10x</strong>
          </span>
        </Link>
      </div>

      <nav className={`site-nav ${scrolled ? 'nav-at-top' : ''}`} aria-label="Main Navigation">
        <div className="container nav-inner">
          <Link href="/" className="nav-logo" onClick={closeAll}>
            <BrandLogo size="md" />
          </Link>

          <ul className="nav-menu">
            {NAV_ITEMS.map((item) => {
              const isOpen = openMenu === item.label;
              return (
                <li
                  key={item.label}
                  className="nav-item"
                  onMouseEnter={() => item.children && setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  {item.children ? (
                    <>
                      {item.href ? (
                        <Link href={item.href} className="nav-trigger" onClick={closeAll}>
                          <span>{item.label}</span>
                          <ChevronIcon open={isOpen} />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="nav-trigger"
                          aria-expanded={isOpen}
                          onClick={() => setOpenMenu(isOpen ? null : item.label)}
                        >
                          <span>{item.label}</span>
                          <ChevronIcon open={isOpen} />
                        </button>
                      )}
                      {isOpen && (
                        <div className="nav-dropdown nav-dropdown-open" role="menu">
                          <div className="nav-dropdown-inner">
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                role="menuitem"
                                className="nav-dropdown-link"
                                onClick={closeAll}
                              >
                                <span>{child.label}</span>
                                <span className="nav-dropdown-arrow" aria-hidden="true">→</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <Link href={item.href || '/'} className="nav-trigger" onClick={closeAll}>
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="nav-cta-desktop">
            <Link href="/workshop-4b#sc-form" className="btn-white nav-cta" onClick={closeAll}>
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
                <div style={{ color: '#9ca3af', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                  {item.label}
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {item.children.map((child) => (
                    <Link key={child.label} href={child.href} onClick={closeAll} style={{ color: '#ede9fe', fontSize: 15.5, fontWeight: 500 }}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href || '/'} onClick={closeAll} style={{ color: '#ede9fe', fontSize: 16.5, fontWeight: 600, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                {item.label}
              </Link>
            )
          )}
          <Link href="/workshop-4b#sc-form" className="btn-white" onClick={closeAll} style={{ marginTop: 8 }}>
            Ready To Scale
          </Link>
        </div>
      )}
    </>
  );
}
