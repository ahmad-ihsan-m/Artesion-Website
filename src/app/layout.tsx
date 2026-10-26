import type { Metadata } from 'next';
import { Poppins, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ClientMainWrapper from '@/components/layout/ClientMainWrapper';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://artesion.ipb.ac.id'),
  title: {
    default: 'Artesion',
    template: '%s | ARTESION',
  },
  description: 'Himpunan Mahasiswa Kecerdasan Buatan IPB University — Wadah sinergi potensi mahasiswa Kecerdasan Buatan IPB University dan teknologi untuk menciptakan inovasi masa depan.',
  keywords: ['Artesion', 'Student Association', 'Himpunan Mahasiswa', 'Organisasi Mahasiswa', 'AI', 'IPB University'],
  icons: {
    icon: '/LOGO_ARTESION.png',
    shortcut: '/LOGO_ARTESION.png',
    apple: '/LOGO_ARTESION.png',
  },
  openGraph: {
    title: 'ARTESION — Student Association',
    description: 'Wadah kolaborasi dan inovasi mahasiswa ARTESION',
    type: 'website',
    images: ['/LOGO_ARTESION.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/LOGO_ARTESION.png" type="image/png" />
        <link rel="apple-touch-icon" href="/LOGO_ARTESION.png" />
      </head>
      <body className={`${poppins.variable} ${outfit.variable} font-sans bg-background text-foreground antialiased selection:bg-accent/30 selection:text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange={false}>
          {/* Navbar tetap melayang di paling atas layar */}
          <Navbar />

          {/* Dynamic client main wrapper: pt-16 only on public pages, pt-0 on admin */}
          <ClientMainWrapper>{children}</ClientMainWrapper>

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
