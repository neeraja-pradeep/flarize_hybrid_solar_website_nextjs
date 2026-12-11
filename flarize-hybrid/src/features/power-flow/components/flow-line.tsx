import { cn } from '@/shared/lib/cn';
import type { FlowLine as FlowLineState, FlowTone } from '../power-flow-states';

const TONE: Record<FlowTone, string> = {
  solar: 'text-yellow',
  stored: 'text-orange',
  grid: 'text-teal',
  idle: 'text-n400',
  down: 'text-red',
};

interface FlowLineProps {
  line: FlowLineState;
  orientation: 'horizontal' | 'vertical';
  /** Grid placement of the connector cell. */
  className: string;
  note?: string;
}

/** Animated dashed connector between two nodes of the diagram. */
export function FlowLine({ line, orientation, className, note }: FlowLineProps) {
  return (
    <div className={cn('relative flex h-full items-center', className)}>
      <span
        className={cn(
          'block rounded-[4px]',
          orientation === 'horizontal' ? 'h-2 w-full flow-dash-x' : 'h-full w-2 flow-dash-y',
          TONE[line.tone],
          line.isReversed && '[animation-direction:reverse]',
          line.isIdle && 'animate-none opacity-35',
        )}
      />
      {note ? (
        <em className="absolute left-6 text-sm font-semibold whitespace-nowrap text-ink not-italic max-sm:hidden">
          {note}
        </em>
      ) : null}
    </div>
  );
}
