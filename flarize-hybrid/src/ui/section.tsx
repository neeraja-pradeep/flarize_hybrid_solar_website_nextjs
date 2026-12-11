import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

/** Vertical section rhythm. Use `isTight` to drop the top padding. */
export function Section({ className, isTight, ...rest }: ComponentProps<'section'> & { isTight?: boolean }) {
  return <section className={cn('py-section', isTight && 'pt-0', className)} {...rest} />;
}
