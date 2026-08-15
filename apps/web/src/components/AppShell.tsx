'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Compass,
  Home,
  MessageSquareText,
  User,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TabDef {
  href: '/home' | '/lessons' | '/dialogues' | '/culture' | '/profile';
  label: string;
  icon: LucideIcon;
}

const TABS: ReadonlyArray<TabDef> = [
  { href: '/home', label: 'Accueil', icon: Home },
  { href: '/lessons', label: 'Leçons', icon: BookOpen },
  { href: '/dialogues', label: 'Dialogues', icon: MessageSquareText },
  { href: '/culture', label: 'Culture', icon: Compass },
  { href: '/profile', label: 'Profil', icon: User },
];

function tabActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (pathname === href) return true;
  if (href !== '/home' && pathname.startsWith(`${href}/`)) return true;
  return false;
}

/**
 * Routes "immersives" : leçons, dialogues, écriture d'un caractère,
 * révisions. Ce sont des expériences focalisées avec leur propre bouton
 * de fermeture (X). On retire la navigation (sidebar + tab bar) pour
 * qu'elles occupent tout l'écran et que leur CTA bas ne soit jamais
 * masqué par la tab bar mobile.
 *
 * Les catalogues (`/lessons`, `/dialogues`, `/learn/writing`) gardent
 * la navigation : seules leurs sous-routes sont immersives.
 */
const IMMERSIVE_PREFIXES = ['/lessons/', '/dialogues/', '/learn/writing/', '/write/'];

function isImmersiveRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  if (pathname === '/review') return true;
  return IMMERSIVE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (isImmersiveRoute(pathname)) {
    // Plein écran : pas de sidebar, pas de tab bar. Le contenu runner
    // gère lui-même son layout (min-h-[100dvh], safe-area, bouton X).
    return <div className="min-h-[100dvh] bg-background text-foreground">{children}</div>;
  }

  return (
    <div className="min-h-[100dvh] bg-background text-foreground md:flex">
      <DesktopSidebar pathname={pathname} />

      <div className="flex w-full flex-1 flex-col md:ml-64">
        <div className="mx-auto w-full max-w-5xl flex-1 px-4 md:px-8 lg:px-12 pb-[calc(var(--safe-bottom)+88px)] md:pb-12">
          {children}
        </div>

        <MobileTabBar pathname={pathname} />
      </div>
    </div>
  );
}

function DesktopSidebar({ pathname }: { pathname: string | null }) {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-[100dvh] w-64 flex-col border-r border-border bg-card/60 backdrop-blur-sm md:flex">
      <div className="flex items-center gap-3 px-6 py-7">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold display-text">
          学
        </div>
        <div className="leading-tight">
          <p className="display-text text-base font-bold">Sinora Learn</p>
          <p className="text-[11px] text-muted-foreground">Chinois pour voyageurs</p>
        </div>
      </div>

      <nav className="flex-1 px-3" aria-label="navigation principale">
        <ul className="space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = tabActive(pathname, tab.href);
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                >
                  <Icon size={18} strokeWidth={active ? 2.2 : 1.75} />
                  <span>{tab.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-border px-6 py-4 text-[11px] text-muted-foreground">
        <p>Sinora Learn V1</p>
        <p className="mt-0.5">Mobile-first, offline-friendly</p>
      </div>
    </aside>
  );
}

function MobileTabBar({ pathname }: { pathname: string | null }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-md px-3 pb-[calc(var(--safe-bottom)+0.5rem)] pt-2 md:hidden"
      aria-label="navigation principale"
    >
      <div className="flex items-center justify-around rounded-pill border border-border bg-card/95 px-2 py-2 shadow-[0_-8px_28px_-12px_rgba(0,0,0,0.12)] backdrop-blur">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tabActive(pathname, tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? 'page' : undefined}
              className="relative flex flex-1 flex-col items-center gap-0.5 py-1.5"
            >
              {active && (
                <span className="absolute inset-x-3 top-0 h-1 rounded-full bg-primary" />
              )}
              <Icon
                size={20}
                strokeWidth={active ? 2.2 : 1.75}
                className={cn(active ? 'text-primary' : 'text-muted-foreground')}
              />
              <span className={cn('text-[10px] font-semibold', active ? 'text-primary' : 'text-muted-foreground')}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
