import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';
import { externalLinkProps } from './link-props';

export const TEXT_LINK_CLASS =
  'inline-flex min-h-11 items-center border-0 bg-transparent p-0 text-base font-semibold text-teal underline underline-offset-3 hover:text-ink';

type TextLinkProps = ComponentProps<'a'> & { href: string; isNewTab?: boolean };

/** Underlined inline call to action (DS "link" button). */
export function TextLink({ href, isNewTab, className, ...rest }: TextLinkProps) {
  return <a href={href} className={cn(TEXT_LINK_CLASS, className)} {...externalLinkProps(href, isNewTab)} {...rest} />;
}
