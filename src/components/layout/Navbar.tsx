'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Departemen', href: '/departemen' },
  { label: 'Blog', href: '/blog' },
  { label: 'Materi', href: '/materi' },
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

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', scrolled ? 'bg-[#0B0E14]/90 backdrop-blur-xl border-b border-[rgba(114,160,193,0.15)] shadow-[0_4px_24px_rgba(0,0,0,0.4)]' : 'bg-transparent')}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-24">
          {/* Logo Artesion */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Ukuran diperbesar ke w-14 h-14 */}
            <div className="relative w-16 h-16 flex items-center justify-center transition-all group-hover:scale-105">
              <Image src="/LOGO_ARTESION.png" alt="Logo Artesion" width={104} height={104} className="object-contain" priority />
            </div>
            <div className="hidden sm:block">
              <p className="font-heading font-bold text-white text-base leading-tight tracking-tight">ARTESION</p>
              <p className="text-[11px] text-[#72A0C1] leading-tight tracking-widest uppercase font-medium">Student Association</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  pathname === link.href ? 'text-[#72A0C1] bg-[rgba(114,160,193,0.1)]' : 'text-[#9CA3AF] hover:text-white hover:bg-[rgba(255,255,255,0.05)]',
                )}
              >
                {link.label}
                {pathname === link.href && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#72A0C1]" />}
              </Link>
            ))}
          </div>

          {/* Login Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-[rgba(114,160,193,0.3)] text-[#72A0C1] hover:bg-[rgba(114,160,193,0.1)] hover:border-[#72A0C1] hover:shadow-[0_0_16px_rgba(114,160,193,0.2)] transition-all"
            >
              <LogIn size={15} />
              <span>Login Pengurus</span>
            </Link>

            <button className="lg:hidden p-2 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-all" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn('lg:hidden overflow-hidden transition-all duration-300 border-t border-[rgba(114,160,193,0.1)]', isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0')}>
        <div className="bg-[#0B0E14]/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all',
                pathname === link.href ? 'text-[#72A0C1] bg-[rgba(114,160,193,0.1)]' : 'text-[#9CA3AF] hover:text-white hover:bg-[rgba(255,255,255,0.05)]',
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/login" className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-[#72A0C1] border border-[rgba(114,160,193,0.3)] hover:bg-[rgba(114,160,193,0.1)] transition-all mt-2">
            <LogIn size={15} />
            <span>Login Pengurus</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
