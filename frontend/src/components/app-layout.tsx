'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Image,
  Hammer,
  Wrench,
  Frame,
  Building2,
  LogOut,
  Sun,
  Moon,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { useTheme } from '@/lib/theme-context';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
  { href: '/orders', label: 'Siparişler', icon: ShoppingBag },
  { href: '/artworks', label: 'Eserler', icon: Image },
  { href: '/installations', label: 'Montaj', icon: Hammer },
  { href: '/assemblies', label: 'Atölye', icon: Wrench },
  { href: '/mouldings', label: 'Profiller', icon: Frame },
  { href: '/firm', label: 'Atölye', icon: Building2 },
];

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const { firm, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen fp-gallery-bg">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="shrink-0">
            <p className="font-display text-2xl leading-none tracking-tight">
              Frame<span className="text-primary">Pulse</span>
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{firm?.name ?? 'Çerçeve Atölyesi'}</p>
          </div>

          <nav className="hidden flex-1 items-center justify-center gap-1 md:flex" aria-label="Ana menü">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="fp-topnav-link"
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {user && (
              <span className="hidden text-sm text-muted-foreground lg:inline">
                {user.firstName} {user.lastName}
              </span>
            )}
            <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="Tema değiştir">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={logout} aria-label="Çıkış yap">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto border-t border-border/40 px-2 py-2 md:hidden" aria-label="Mobil menü">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="fp-topnav-link min-w-[4.5rem] flex-col gap-1 px-2 py-2 text-[10px]"
                data-active={active}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" aria-hidden />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="fp-gold-rule mb-8" aria-hidden />
        {children}
      </main>
    </div>
  );
}
