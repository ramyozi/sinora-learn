'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Home, MessageSquareText, User } from 'lucide-react';
import { cn } from '@sinora-learn/ui';

const TABS = [
  { href: '/home', label: 'Accueil', icon: Home },
  { href: '/lessons', label: 'Leçons', icon: BookOpen },
  { href: '/dialogues', label: 'Dialogues', icon: MessageSquareText },
  { href: '/culture', label: 'Culture', icon: Compass },
  { href: '/profile', label: 'Profil', icon: User },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-md flex-col">
      <div className="flex-1 pb-[calc(var(--safe-bottom)+88px)]">{children}</div>
      <nav
        className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-md px-3 pb-[calc(var(--safe-bottom)+0.5rem)] pt-2"
        aria-label="navigation principale"
      >
        <div className="flex items-center justify-around rounded-pill bg-white/95 px-2 py-2 shadow-[0_-8px_28px_-12px_rgba(74,22,17,0.18)] ring-1 ring-ink-200/70 backdrop-blur">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = pathname === tab.href || pathname?.startsWith(`${tab.href}/`);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className="relative flex flex-1 flex-col items-center gap-1 py-1.5"
              >
                {active && (
                  <motion.span
                    layoutId="tab-indicator"
                    className="absolute inset-x-2 top-0 h-1 rounded-full bg-brand-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon
                  size={20}
                  strokeWidth={active ? 2.4 : 1.8}
                  className={cn(active ? 'text-brand-600' : 'text-ink-500')}
                />
                <span className={cn('text-[10px] font-semibold', active ? 'text-brand-700' : 'text-ink-500')}>
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
