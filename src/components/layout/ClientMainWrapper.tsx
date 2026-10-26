'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function ClientMainWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminOrLogin = pathname.startsWith('/admin') || pathname.startsWith('/login');

  return (
    <main
      className={cn(
        'min-h-screen relative z-10 overflow-x-hidden',
        !isAdminOrLogin && 'pt-16 lg:pt-20'
      )}
    >
      {children}
    </main>
  );
}
