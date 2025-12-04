'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

interface NavLinkProps {
  href: string;
  children: ReactNode;
}

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href) && (href !== '/' || pathname === '/');

  return (
    <Link
      href={href}
      className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${isActive
          ? 'bg-blue-50 text-blue-600'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`}
    >
      {children}
    </Link>
  );
}
