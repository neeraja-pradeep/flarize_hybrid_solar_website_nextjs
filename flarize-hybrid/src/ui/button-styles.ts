import { cn } from '@/shared/lib/cn';

export type ButtonVariant = 'primary' | 'outline' | 'dark';
export type ButtonSize = 'default' | 'compact';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isFullWidth?: boolean;
  isBusy?: boolean;
  className?: string;
}

const BASE =
  'inline-flex items-center justify-center gap-2.5 rounded-xl border-0 px-6 py-2 text-center text-lg leading-[1.13] font-semibold no-underline ' +
  'transition-[background-color,box-shadow,opacity,translate] duration-200 ease-standard ' +
  'not-disabled:hover:-translate-y-0.5 not-disabled:active:translate-y-0 ' +
  'max-md:rounded-lg max-md:text-base';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-yellow text-on-yellow hover:bg-yellow-hover not-disabled:hover:shadow-lift',
  outline:
    'bg-transparent text-teal inset-ring inset-ring-teal hover:bg-sand not-disabled:hover:shadow-lift-soft max-md:rounded-[10px]',
  dark: 'bg-teal text-white hover:bg-teal-hover not-disabled:hover:shadow-lift',
};

const SIZES: Record<ButtonSize, string> = {
  default: 'min-h-btn',
  // DS compact is 42px; DS+: 44px tap target.
  compact: 'min-h-control px-4 text-base',
};

/** Class names for the DS Button, shared by <Button> and <ButtonLink>. */
export function buttonClassName({
  variant = 'primary',
  size = 'default',
  isFullWidth = false,
  isBusy = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    BASE,
    VARIANTS[variant],
    SIZES[size],
    isFullWidth && 'w-full',
    isBusy && 'cursor-progress opacity-70',
    className,
  );
}
