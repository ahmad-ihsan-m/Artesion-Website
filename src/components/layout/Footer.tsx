import Link from 'next/link';
import { Github, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';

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
  pengurus: [
    { label: 'Login Pengurus', href: '/login' },
    { label: 'Dashboard Admin', href: '/admin' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com/artesionipb', label: 'Instagram' },
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:contact@artesion.org', label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-[rgba(114,160,193,0.1)]">
      {/* Top glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#72A0C1] to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand & Identity */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              {/* Logo Icon - Huruf A untuk Artesion */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#72A0C1] to-[#4a7fa5] flex items-center justify-center shadow-[0_0_16px_rgba(114,160,193,0.4)]">
                <span className="text-white font-black text-base font-heading">A</span>
              </div>
              <div>
                <p className="font-heading font-bold text-white tracking-tight">ARTESION</p>
                <p className="text-xs text-[#72A0C1] tracking-widest uppercase">Student Association</p>
              </div>
            </div>
            <p className="text-sm text-[#6B7280] leading-relaxed mb-4 max-w-xs">Wadah kolaborasi, inovasi, dan pengembangan potensi mahasiswa dalam lingkungan organisasi yang dinamis dan profesional.</p>
            <div className="flex items-center gap-1 text-xs text-[#6B7280]">
              <MapPin size={12} className="text-[#72A0C1]" />
              <span>Bogor, Jawa Barat, Indonesia</span>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-[rgba(114,160,193,0.2)] flex items-center justify-center text-[#6B7280] hover:text-[#72A0C1] hover:border-[rgba(114,160,193,0.4)] hover:bg-[rgba(114,160,193,0.08)] transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links: Organisasi */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Organisasi</h4>
            <ul className="space-y-2.5">
              {footerLinks.organisasi.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#6B7280] hover:text-[#72A0C1] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Konten */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Konten</h4>
            <ul className="space-y-2.5">
              {footerLinks.konten.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#6B7280] hover:text-[#72A0C1] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links: Akses Pengurus */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4">Pengurus</h4>
            <ul className="space-y-2.5">
              {footerLinks.pengurus.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-[#6B7280] hover:text-[#72A0C1] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(114,160,193,0.2)] to-transparent mb-6" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] md:text-xs text-[#4B5563]">
          <p>© {year} ARTESION Student Association. All rights reserved.</p>
          <p>Developed by Ahmad Ihsan Maulana</p>
        </div>
      </div>
    </footer>
  );
}
