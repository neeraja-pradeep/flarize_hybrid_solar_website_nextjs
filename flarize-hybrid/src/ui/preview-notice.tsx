import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

/** Grey note shown when a lead was handled in preview mode (CRM not connected). */
export function PreviewNotice({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('rounded-xl bg-n100 px-3.5 py-2.5 text-sm text-n600', className)}>{children}</p>;
}
