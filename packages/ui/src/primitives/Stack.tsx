import type { ReactNode } from 'react';
import { cn } from '../cn';

type Gap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10;

const gapClasses: Record<Gap, string> = {
  0: 'gap-0',
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  8: 'gap-8',
  10: 'gap-10',
};

interface StackProps {
  children: ReactNode;
  gap?: Gap;
  className?: string;
  as?: 'div' | 'section' | 'ul' | 'ol';
}

export function VStack({ children, gap = 4, className, as: As = 'div' }: StackProps) {
  return <As className={cn('flex flex-col', gapClasses[gap], className)}>{children}</As>;
}

export function HStack({ children, gap = 3, className, as: As = 'div' }: StackProps) {
  return <As className={cn('flex flex-row items-center', gapClasses[gap], className)}>{children}</As>;
}
