'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Mail } from 'lucide-react';

// Komponen Ikon WhatsApp Custom (SVG Resmi)
const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.148-.67-1.611-.918-2.21-.242-.588-.487-.508-.67-.517-.174-.01-.371-.012-.57-.012-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 0 5.415 0 12.054c0 2.123.551 4.197 1.594 6.015L0 24l6.117-1.605a11.815 11.815 0 005.93 1.588h.005c6.632 0 12.05-5.417 12.05-12.056a11.78 11.78 0 00-3.53-8.514z" />
  </svg>
);

const footerLinks = {
  navigasi: [
    { label: 'Tentang Artesion', href: '/#tentang' },
    { label: 'Visi & Misi', href: '/#visi-misi' },
    { label: 'Struktur Organisasi', href: '/#struktur' },
    { label: 'Departemen', href: '/departemen' },
  ],
  konten: [
    { label: 'Blog & Berita', href: '/blog' },
    { label: 'Event & Kegiatan', href: '/blog?category=event' },
  ],
};

const socialLinks = [
  { icon: WhatsAppIcon, href: 'https:/wa.me/081314539216', label: 'WhatsApp' }, // Pake WhatsAppIcon custom
  { icon: Instagram, href: 'https://instagram.com/artesionipb', label: 'Instagram' },
  { icon: Mail, href: 'mailto:artesion@ipb.ac.id', label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="relative mt-20 border-t border-border/50 bg-background/50">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 flex items-center justify-center transition-all hover:scale-105">
                <Image src="/LOGO_ARTESION.png" alt="Logo Artesion" width={48} height={48} className="object-contain" />
              </div>
              <div>
                <p className="font-heading font-bold text-white tracking-tight text-lg">ARTESION</p>
                <p className="text-[10px] text-accent tracking-widest uppercase font-semibold">Student Association</p>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-6 max-w-xs">Wadah kolaborasi dan inovasi mahasiswa AI IPB University dalam membangun solusi teknologi yang berdampak.</p>

            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-5 uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-3">
              {footerLinks.navigasi.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-5 uppercase tracking-wider">Konten</h4>
            <ul className="space-y-3">
              {footerLinks.konten.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-px w-full bg-linear-to-r from-transparent via-border to-transparent mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] md:text-xs text-muted/60">
          <p>© {year} ARTESION IPB University. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Developed by</span>
            <span className="text-accent font-medium">Ahmad Ihsan Maulana</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
