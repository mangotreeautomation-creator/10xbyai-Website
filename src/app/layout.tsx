import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import MediaLockGuard from '@/components/MediaLockGuard';
import Ask10xChat from '@/components/Ask10xChat';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: '10XbyAi | AI Business Automation to 1x–10x Your Growth',
  description: 'We expose every profit leak and build your custom AI Business Automation system to 1x–10x revenue and profit.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <ScrollReveal />
        <MediaLockGuard />
        <Navbar />
        <main className="page-main">{children}</main>
        <Footer />
        <Ask10xChat />
      </body>
    </html>
  );
}
