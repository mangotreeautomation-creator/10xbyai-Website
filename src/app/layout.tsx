import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FirstVisitPopup from '@/components/FirstVisitPopup';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: '10xbyai | AI Business Autopilot by Mango Tree Technology LLP',
  description: 'End daily firefighting, align staff execution, and protect net profit — zero coding required.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Navbar />
        <main className="page-main">{children}</main>
        <Footer />
        <FirstVisitPopup />
      </body>
    </html>
  );
}
