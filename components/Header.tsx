// components/Header.tsx
import Link from 'next/link';
import NavLink from './NavLink';
import { auth } from "@/lib/auth";
import { SignIn, SignOut } from "@/components/auth-components";

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-white/80 backdrop-blur-lg text-slate-900 shadow-sm sticky top-0 z-50 border-b border-slate-200">
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        <div className="text-2xl font-bold tracking-tighter">
          <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
            <span className="text-slate-800">TechSklep</span>
          </Link>
        </div>
        <nav className="flex items-center gap-4">
          <ul className="flex items-center gap-1">
            <li><NavLink href="/product-list">Produkty</NavLink></li>
            <li><NavLink href="/basket">Koszyk</NavLink></li>
            <li><NavLink href="/order-history">Historia</NavLink></li>
            <li><NavLink href="/about">O sklepie</NavLink></li>
          </ul>
          
          <div className="ml-4 border-l pl-4">
            {session?.user ? (
                <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">{session.user.name || session.user.email}</span>
                    <SignOut className="text-sm bg-slate-200 hover:bg-slate-300 px-3 py-1 rounded transition-colors" />
                </div>
            ) : (
                <SignIn className="text-sm bg-blue-600 text-white hover:bg-blue-700 px-3 py-1 rounded transition-colors" />
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}