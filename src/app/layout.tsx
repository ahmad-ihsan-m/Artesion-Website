import type { Metadata } from 'next';
import { Poppins, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Artesion - Artificial Intelligence Student Association',
    template: '%s | ARTESION',
  },
  description: 'Himpunan Mahasiswa Kecerdasan Buatan IPB University — Wadah sinergi potensi mahasiswa Kecerdasan Buatan IPB University dan teknologi untuk menciptakan inovasi masa depan.',
  keywords: ['Artesion', 'Student Association', 'Himpunan Mahasiswa', 'Organisasi Mahasiswa'],
  openGraph: {
    title: 'ARTESION — Student Association',
    description: 'Wadah kolaborasi dan inovasi mahasiswa ARTESION',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth">
      <body className={`${poppins.variable} ${outfit.variable} font-sans bg-[#0B0E14] text-[#E5E7EB] antialiased selection:bg-accent/30 selection:text-white`}>
        {/* Navbar tetap melayang di paling atas layar */}
        <Navbar />

        {/* PENYELAMAT: Tambahkan padding-top (pt) seukuran tinggi Navbar lo.
          pt-16 (64px) untuk layar HP.
          lg:pt-20 (80px) untuk layar Laptop/Desktop.
        */}
        <main className="pt-16 lg:pt-20 min-h-screen relative z-10 overflow-x-hidden">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
