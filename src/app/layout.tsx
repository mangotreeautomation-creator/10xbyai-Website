import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import MediaLockGuard from '@/components/MediaLockGuard';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: '10XbyAi | Business Kundli & AI Systems to 2x–10x Your Growth',
  description: 'We decode every profit leak with a Business Kundli — then build your custom AI system to 2x–10x revenue and profit.',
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
      </body>
    </html>
  );
}
