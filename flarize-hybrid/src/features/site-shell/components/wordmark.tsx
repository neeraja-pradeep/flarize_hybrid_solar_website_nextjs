import { cn } from '@/shared/lib/cn';

export const WORDMARK_CLASS =
  'inline-flex items-center font-wordmark text-2xl leading-[1.13] font-medium tracking-wordmark text-ink no-underline hover:text-ink';

/** "Flarize" set in DM Sans, as on flarize.com. */
export function Wordmark({ href, className }: { href?: string; className?: string }) {
  if (!href) {
    return (
      <span aria-hidden="true" className={cn(WORDMARK_CLASS, className)}>
        Flarize
      </span>
    );
  }
  return (
    <a href={href} className={cn(WORDMARK_CLASS, 'min-h-11 max-md:text-[22px]', className)}>
      Flarize
    </a>
  );
}
