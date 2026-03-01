'use client';

import Link from 'next/link';
import Image from 'next/image'; // Import Image untuk logo
import { Github, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  organisasi: [
    { label: 'Tentang Artesion', href: '/#tentang' },
    { label: 'Visi & Misi', href: '/#visi-misi' },
    { label: 'Struktur Organisasi', href: '/#struktur' },
    { label: 'Departemen', href: '/departemen' },
  ],
  konten: [
    { label: 'Blog & Berita', href: '/blog' },
    { label: 'Materi & Dokumen', href: '/materi' },
    { label: 'Event & Kegiatan', href: '/blog?category=event' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/artesionipb', label: 'Instagram' },
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:artesion@ipb.ac.id', label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="relative mt-20 border-t border-border/50 bg-background/50">
      {/* Top glow effect - w-150 & via-accent sesuai linting VS Code */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand & Identity */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              {/* Logo Artesion asli (LOGO_ARTESION.png) */}
              <div className="relative w-12 h-12 flex items-center justify-center transition-all hover:scale-105">
                <Image src="/LOGO_ARTESION.png" alt="Logo Artesion" width={48} height={48} className="object-contain" />
              </div>
              <div>
                <p className="font-heading font-bold text-white tracking-tight text-lg">ARTESION</p>
                <p className="text-[10px] text-accent tracking-widest uppercase font-semibold">Student Association</p>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-6 max-w-xs">Wadah kolaborasi dan inovasi mahasiswa AI IPB University dalam membangun solusi teknologi yang berdampak.</p>

            {/* Social Links */}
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

          {/* Links: Organisasi */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-5 uppercase tracking-wider">Konten</h4>
            <ul className="space-y-3">
              {footerLinks.organisasi.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Konten */}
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

          {/* Kontak & Lokasi */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-5 uppercase tracking-wider">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-muted">FMIPA IPB, Dramaga, Bogor</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent shrink-0" />
                <a href="mailto:artesion@ipb.ac.id" className="text-sm text-muted hover:text-accent transition-colors">
                  artesion@ipb.ac.id
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram size={16} className="text-accent shrink-0" />
                <a href="https://instagram.com/artesionipb" className="text-sm text-muted hover:text-accent transition-colors">
                  @artesionipb
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-px w-full bg-linear-to-r from-transparent via-border to-transparent mb-8" />

        {/* Bottom Bar */}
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
