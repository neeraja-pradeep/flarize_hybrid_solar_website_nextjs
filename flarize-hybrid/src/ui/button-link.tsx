import type { ComponentProps } from 'react';
import { buttonClassName, type ButtonStyleOptions } from './button-styles';
import { externalLinkProps } from './link-props';

type ButtonLinkProps = ComponentProps<'a'> &
  Omit<ButtonStyleOptions, 'className' | 'isBusy'> & {
    href: string;
    /** Force a new tab; WhatsApp links open in one by default. */
    isNewTab?: boolean;
  };

/** An anchor styled as a DS Button (in-page anchors and external pages). */
export function ButtonLink({ href, variant, size, isFullWidth, isNewTab, className, ...rest }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonClassName({ variant, size, isFullWidth, className })}
      {...externalLinkProps(href, isNewTab)}
      {...rest}
    />
  );
}
