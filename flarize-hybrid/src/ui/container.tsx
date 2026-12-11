import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

/** Page-width wrapper: 1280px content plus responsive side gutters. */
export const CONTAINER_CLASS =
  'mx-auto w-full max-w-[calc(var(--container-page)+2*var(--spacing-gutter))] px-gutter';

export function Container({ className, ...rest }: ComponentProps<'div'>) {
  return <div className={cn(CONTAINER_CLASS, className)} {...rest} />;
}
