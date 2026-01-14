import type { ReactNode } from 'react';
import { cn } from '../cn';

interface ScreenProps {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}

export function Screen({ children, className, padded = true }: ScreenProps) {
  return (
    <main
      className={cn(
        'mx-auto flex min-h-[100dvh] w-full max-w-md flex-col',
        padded && 'px-5 pt-[calc(var(--safe-top)+1.25rem)] pb-[calc(var(--safe-bottom)+1.25rem)]',
        className,
      )}
    >
      {children}
    </main>
  );
}
