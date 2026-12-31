'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const UNLOCKED_EXACT = new Set([
  '/',
  '/books',
  '/case-studies',
  '/business-kundali',
  '/products/business-kundali',
  '/products/ai-call',
  '/products/whatsapp-ai',
  '/products/lead-management',
  '/products/daily-task-tracker',
  '/products/ai-crm',
  '/products/the-10x-founder',
]);

const OWN_ASSET_PATTERNS = [
  '10xbyai',
  'ai10x',
  '/images/books/',
  'hero-founder-10x',
  'hero-robot-10x',
  'dropdownicon',
];

export default function MediaLockGuard() {
  const pathname = usePathname() || '/';

  useEffect(() => {
    if (UNLOCKED_EXACT.has(pathname)) return;

    const main = document.querySelector('main.page-main');
    if (!main) return;

    const lockMedia = () => {
      const nodes = main.querySelectorAll<HTMLElement>('img, video, iframe');
      nodes.forEach((el) => {
        if (
          el.getAttribute('data-unlocked-10x') === '1' ||
          el.closest('[data-unlocked-10x="1"]')
        ) {
          el.classList.remove('media-locked-blur');
          el.parentElement?.querySelector('.media-locked-badge')?.remove();
          return;
        }
        if (el.dataset.locked10x === '1') return;

        if (el.tagName === 'IMG') {
          const src = (el as HTMLImageElement).getAttribute('src') || '';
          if (OWN_ASSET_PATTERNS.some((p) => src.toLowerCase().includes(p))) return;
          const rect = el.getBoundingClientRect();
          if (rect.width > 0 && rect.width <= 56 && rect.height <= 56) return;
        }

        el.dataset.locked10x = '1';
        el.classList.add('media-locked-blur');

        const parent = el.parentElement;
        if (!parent) return;
        if (getComputedStyle(parent).position === 'static') {
          parent.style.position = 'relative';
        }
        parent.style.overflow = 'hidden';

        if (!parent.querySelector('.media-locked-badge')) {
          const badge = document.createElement('div');
          badge.className = 'media-locked-badge';
          badge.innerHTML =
            '<span class="media-locked-icon-wrap" aria-hidden="true">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
            '<rect x="3" y="11" width="18" height="11" rx="2.5" ry="2.5"></rect>' +
            '<path d="M7 11V7a5 5 0 0 1 10 0v4"></path>' +
            '</svg>' +
            '</span><span>10XbyAi • Locked</span>';
          parent.appendChild(badge);
        }
      });
    };

    lockMedia();
    const t = window.setTimeout(lockMedia, 350);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}
