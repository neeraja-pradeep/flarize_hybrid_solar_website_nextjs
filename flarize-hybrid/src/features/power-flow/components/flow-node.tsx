import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface FlowNodeProps {
  illustration: ReactNode;
  label: string;
  status: string;
  className: string;
}

/** A labelled device in the diagram (grid, panels, inverter, home, battery). */
export function FlowNode({ illustration, label, status, className }: FlowNodeProps) {
  return (
    <div className={cn('flex flex-col items-center gap-2 text-center', className)}>
      {illustration}
      <b className="text-base leading-[22px] font-semibold text-ink max-sm:text-sm/[18px]">{label}</b>
      <small className="text-xs text-n600 max-sm:leading-[15px]">{status}</small>
    </div>
  );
}
