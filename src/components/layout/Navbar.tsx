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
    <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', scrolled ? 'bg-[#0B0E14]/90 backdrop-blur-xl border-b border-border/50 shadow-lg' : 'bg-transparent')}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TINGGI DIUBAH: h-16 (64px) dan lg:h-20 (80px) */}
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo Artesion */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center transition-all group-hover:scale-105">
              <Image src="/LOGO_ARTESION.png" alt="Logo Artesion" width={56} height={56} className="object-contain" priority />
            </div>
            <div className="hidden sm:block">
              <p className="font-heading font-bold text-white text-base leading-tight tracking-tight uppercase">Artesion</p>
              <p className="text-[10px] text-accent leading-tight tracking-widest uppercase font-semibold">IPB University</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn('relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200', pathname === link.href ? 'text-accent bg-accent/10' : 'text-muted hover:text-white hover:bg-white/5')}
              >
                {link.label}
                {pathname === link.href && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />}
              </Link>
            ))}
          </div>

          {/* Login Button */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-accent/30 text-accent hover:bg-accent/10 hover:border-accent transition-all">
              <LogIn size={15} />
              <span>Login</span>
            </Link>

            <button className="lg:hidden p-2 rounded-lg text-muted hover:text-white" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn('lg:hidden overflow-hidden transition-all duration-300 border-t border-border/50', isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0')}>
        <div className="bg-[#0B0E14]/95 backdrop-blur-xl px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn('flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all', pathname === link.href ? 'text-accent bg-accent/10' : 'text-muted hover:text-white hover:bg-white/5')}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
