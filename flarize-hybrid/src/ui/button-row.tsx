import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

/** Horizontal group of CTAs; stacks full-width on phones. */
export function ButtonRow({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={cn('flex flex-wrap gap-4 max-md:flex-col max-md:items-stretch', className)} {...rest} />;
}
