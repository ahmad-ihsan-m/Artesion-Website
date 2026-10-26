'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Instagram, Facebook, Youtube, MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';

// Official X (Twitter) icon SVG
const XIcon = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Footer() {
  const pathname = usePathname();

  // Hide footer completely when logged in / inside admin panel or login pages
  if (pathname.startsWith('/admin') || pathname.startsWith('/login')) {
    return null;
  }

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/artesionipb', label: 'Instagram' },
    { icon: XIcon, href: '#', label: 'X (Twitter)' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-16 bg-background text-foreground transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        {/* Main Glassmorphic Footer Card */}
        <div className="relative rounded-[32px] sm:rounded-[44px] bg-gradient-to-b from-slate-50/95 via-slate-100/90 to-white/95 dark:from-[#111B2E]/95 dark:via-[#0E1527]/95 dark:to-[#080D17]/95 border border-slate-200/80 dark:border-[#72A0C1]/30 p-8 sm:p-12 lg:p-14 backdrop-blur-2xl shadow-xl dark:shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_35px_rgba(114,160,193,0.15)] overflow-hidden transition-colors">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#72A0C1]/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#38BDF8]/10 blur-[100px] rounded-full pointer-events-none" />

          {/* Top 3-Column Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-10 border-b border-slate-200 dark:border-white/10">
            {/* Column 1: Brand & Organization Info (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 flex-shrink-0">
                  <Image
                    src="/logo/artesion.png"
                    alt="Logo Artesion"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-black text-xl text-slate-900 dark:text-white tracking-tight leading-none">
                    ARTESION <span className="gradient-text">IPB</span>
                  </h3>
                  <p className="text-xs font-semibold text-accent tracking-wider uppercase mt-1">
                    Kabinet Sora 2025/2026
                  </p>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-normal max-w-sm">
                Himpunan Mahasiswa Kecerdasan Buatan IPB University. Wadah inovasi, riset, dan akselerasi potensi mahasiswa untuk memajukan teknologi masa depan.
              </p>

              {/* Social Media Links */}
              <div className="pt-2 flex items-center gap-2.5">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href === '#' ? undefined : '_blank'}
                    rel={href === '#' ? undefined : 'noopener noreferrer'}
                    aria-label={label}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-200/70 dark:bg-white/[0.05] border border-slate-300 dark:border-white/15 hover:border-accent hover:bg-accent/15 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-accent dark:hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-xs"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Sekretariat & Lokasi (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-semibold uppercase tracking-wider border border-accent/25">
                <MapPin size={13} /> Sekretariat
              </div>

              <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                <p className="font-semibold text-slate-900 dark:text-white">FMIPA Golden Corner, Babakan</p>
                <p className="text-slate-600 dark:text-slate-300">CPRJ+RGG IPB University, Dramaga</p>
                <p className="text-slate-500 dark:text-slate-400">Kabupaten Bogor, Jawa Barat 16680</p>
              </div>

              <a
                href="https://maps.google.com/?q=IPB+University+Dramaga+Bogor"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-accent dark:text-[#38BDF8] hover:underline transition-colors group"
              >
                <span>Buka Google Maps</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Column 3: Kontak & Komunikasi (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-semibold uppercase tracking-wider border border-accent/25">
                <Mail size={13} /> Kontak
              </div>

              <div className="space-y-3">
                {/* Email Item */}
                <a
                  href="mailto:artesion@apps.ipb.ac.id"
                  className="flex items-start gap-3 group p-3 rounded-xl bg-white/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 hover:border-accent hover:bg-accent/5 dark:hover:bg-white/[0.06] transition-all"
                >
                  <Mail size={16} className="text-accent mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="text-xs truncate">
                    <p className="text-slate-500 dark:text-slate-300 text-xs uppercase font-semibold tracking-wider">Email Resmi</p>
                    <p className="text-slate-900 dark:text-white font-medium group-hover:text-accent transition-colors truncate mt-0.5">
                      artesion@apps.ipb.ac.id
                    </p>
                  </div>
                </a>

                {/* Phone Item */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                  <Phone size={16} className="text-accent mt-0.5 flex-shrink-0" />
                  <div className="text-xs space-y-1.5">
                    <p className="text-slate-500 dark:text-slate-300 text-xs uppercase font-semibold tracking-wider">Narahubung (WhatsApp)</p>
                    <a
                      href="https://wa.me/6285382926858"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-slate-800 dark:text-slate-200 hover:text-accent transition-colors font-medium text-xs sm:text-sm"
                    >
                      +62 853-8292-6858 <span className="text-slate-500 dark:text-slate-300 text-xs font-semibold">(Irgi)</span>
                    </a>
                    <a
                      href="https://wa.me/6285695537095"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-slate-800 dark:text-slate-200 hover:text-accent transition-colors font-medium text-xs sm:text-sm"
                    >
                      +62 856-9553-7095 <span className="text-slate-500 dark:text-slate-300 text-xs font-semibold">(Fathan)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Quick Links */}
          <div className="relative z-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} <strong className="text-slate-900 dark:text-white font-semibold">ARTESION IPB University</strong> &middot; Kabinet Sora. Hak Cipta Dilindungi.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-5 text-slate-600 dark:text-slate-300 font-medium">
              <Link href="/about" className="hover:text-accent dark:hover:text-white transition-colors">
                Tentang Kami
              </Link>
              <span className="text-slate-300 dark:text-white/20">&bull;</span>
              <Link href="/about#filosofi-logo" className="hover:text-accent dark:hover:text-white transition-colors">
                Filosofi Logo
              </Link>
              <span className="text-slate-300 dark:text-white/20">&bull;</span>
              <Link href="/departemen" className="hover:text-accent dark:hover:text-white transition-colors">
                Departemen
              </Link>
              <span className="text-slate-300 dark:text-white/20">&bull;</span>
              <Link href="/blog" className="hover:text-accent dark:hover:text-white transition-colors">
                Berita & Blog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
