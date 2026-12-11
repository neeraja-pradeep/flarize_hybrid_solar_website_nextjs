import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

export type FieldTone = 'light' | 'on-yellow' | 'on-dark';

type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & {
  id: string;
  label: string;
  /** Muted suffix after the label, e.g. "(optional)". */
  labelHint?: string;
  isLabelHidden?: boolean;
  error?: string;
  tone?: FieldTone;
  className?: string;
};

const INPUT =
  'block h-control w-full appearance-none rounded-lg border-0 bg-white px-3.5 text-base text-n800 shadow-input outline-none ' +
  'inset-ring inset-ring-n250 placeholder:text-n500 placeholder:opacity-100 ' +
  'focus:inset-ring-2 focus:inset-ring-teal aria-invalid:inset-ring-red aria-invalid:focus:inset-ring-red';

const TONE_INPUT: Record<FieldTone, string> = {
  light: '',
  'on-yellow': '',
  'on-dark':
    'h-[52px] rounded-xl aria-invalid:inset-ring-2 aria-invalid:inset-ring-red-ring-on-dark aria-invalid:focus:inset-ring-red-ring-on-dark',
};

const TONE_ERROR: Record<FieldTone, string> = {
  light: 'text-red',
  'on-yellow': 'text-red-deep',
  'on-dark': 'text-red-on-dark',
};

/** Labelled text input with an accessible inline error (DS Input). */
export function TextField({
  id,
  label,
  labelHint,
  isLabelHidden,
  error,
  tone = 'light',
  className,
  ...inputProps
}: TextFieldProps) {
  const errorId = `${id}-err`;
  return (
    <div className={cn('flex min-w-0 flex-col gap-2', className)}>
      <label htmlFor={id} className={isLabelHidden ? 'sr-only' : 'text-sm font-medium text-ink'}>
        {label}
        {labelHint ? <i className="font-normal not-italic text-n600"> {labelHint}</i> : null}
      </label>
      <input
        id={id}
        className={cn(INPUT, TONE_INPUT[tone])}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        {...inputProps}
      />
      <p id={errorId} className={cn('text-sm', TONE_ERROR[tone])} hidden={!error}>
        {error}
      </p>
    </div>
  );
}
