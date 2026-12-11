import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface FormAlertProps {
  isVisible: boolean;
  children: ReactNode;
  className?: string;
}

/** Submission error banner. Kept in the DOM so screen readers announce it. */
export function FormAlert({ isVisible, children, className }: FormAlertProps) {
  return (
    <p
      role="alert"
      hidden={!isVisible}
      className={cn('rounded-xl bg-peach px-3.5 py-2.5 text-sm text-red [&_a]:font-semibold [&_a]:text-red [&_a]:underline', className)}
    >
      {children}
    </p>
  );
}
