'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, LogIn, Info } from 'lucide-react'; // Tambah Info icon jika perlu
import { cn } from '@/lib/utils';

// Di dalam Navbar.tsx
const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' }, // Diubah ke route baru
  { label: 'Departemen', href: '/departemen' },
  { label: 'Blog & News', href: '/blog' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menutup menu mobile saat berpindah rute atau klik anchor link
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', scrolled ? 'bg-[#0B0E14]/90 backdrop-blur-xl border-b border-white/5 shadow-lg' : 'bg-transparent')}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo Artesion */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center transition-all group-hover:scale-105">
              <Image src="/LOGO_ARTESION.png" alt="Logo Artesion" width={48} height={48} className="object-contain" priority />
            </div>
            <div className="hidden xs:block">
              <p className="font-heading font-bold text-white text-sm lg:text-base leading-tight tracking-tight uppercase">Artesion</p>
              <p className="text-[9px] lg:text-[10px] text-[#72A0C1] leading-tight tracking-widest uppercase font-semibold">IPB University</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn('relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200', pathname === link.href ? 'text-[#72A0C1] bg-[#72A0C1]/10' : 'text-[#9CA3AF] hover:text-white hover:bg-white/5')}
              >
                {link.label}
                {pathname === link.href && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#72A0C1]" />}
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-[#72A0C1]/30 text-[#72A0C1] hover:bg-[#72A0C1]/10 hover:border-[#72A0C1] transition-all">
              <LogIn size={15} />
              <span>Login</span>
            </Link>

            <button className="lg:hidden p-2 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-white/5 transition-colors" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn('lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-white/5 bg-[#0B0E14]/98 backdrop-blur-2xl', isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0')}>
        <div className="px-4 py-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)} // Tutup menu setelah klik (penting untuk anchor link)
              className={cn('flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all', pathname === link.href ? 'text-[#72A0C1] bg-[#72A0C1]/10' : 'text-[#9CA3AF] hover:text-white hover:bg-white/5')}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 mt-4 border-t border-white/5 sm:hidden">
            <Link href="/login" className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#72A0C1] text-white font-semibold text-sm">
              <LogIn size={16} />
              <span>Login Member</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
