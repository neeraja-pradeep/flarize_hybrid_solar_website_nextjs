import type { CSSProperties } from 'react';
import { cn } from '@/shared/lib/cn';

// CSS-drawn devices from the design. Decorative: the node labels carry meaning.

export function GridPylon() {
  return <span aria-hidden="true" className="h-[76px] w-14 rounded-[4px] bg-pylon-stripes max-sm:h-[57px] max-sm:w-[42px]" />;
}

export function SolarPanel() {
  return (
    <span
      aria-hidden="true"
      className="h-[62px] w-24 rounded-[4px] bg-panel-cells shadow-[0_0_0_3px_var(--color-white),0_6px_12px_rgba(0,0,0,.15)] max-sm:h-[42px] max-sm:w-16 max-sm:bg-size-[16px_14px]"
    />
  );
}

export function HybridInverter({ led }: { led: 'ok' | 'backup' }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-[84px] w-[62px] flex-col items-center justify-center gap-3 rounded-lg bg-white shadow-device max-sm:h-[62px] max-sm:w-[46px] max-sm:gap-2"
    >
      <i className="h-1 w-7 rounded-[2px] bg-yellow" />
      <span className="flex gap-2">
        <i className={cn('size-[7px] rounded-full', led === 'ok' ? 'bg-green' : 'bg-orange')} />
        <i className="size-[7px] rounded-full bg-yellow" />
      </span>
    </span>
  );
}

export function House({ windows }: { windows: 'day' | 'night' }) {
  const windowClass = cn(
    'mb-[18px] size-3.5 inset-ring-2 inset-ring-n500 transition-colors duration-300 ease-standard max-sm:mb-[13px] max-sm:size-2.5',
    windows === 'day' ? 'bg-window-day' : 'bg-window-night',
  );
  return (
    <span aria-hidden="true" className="flex flex-col items-center">
      <i className="h-0 w-0 border-x-[42px] border-b-[28px] border-x-transparent border-b-teal max-sm:border-x-[30px] max-sm:border-b-[20px]" />
      <span className="flex h-[46px] w-[70px] items-end justify-center gap-3 bg-white shadow-device max-sm:h-[34px] max-sm:w-[50px] max-sm:gap-2">
        <i className={windowClass} />
        <i className="h-[26px] w-3.5 bg-door max-sm:h-[19px] max-sm:w-2.5" />
        <i className={windowClass} />
      </span>
    </span>
  );
}

export function Battery({ charge }: { charge: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative h-14 w-[100px] rounded-lg bg-n850 shadow-device-dark max-sm:h-10 max-sm:w-[72px]"
    >
      <i
        style={{ '--charge': `${charge}px` } as CSSProperties}
        className="absolute top-3.5 left-3 h-1 w-(--charge) rounded-[2px] bg-yellow transition-[width] duration-400 ease-standard max-sm:top-2.5 max-sm:left-[9px] max-sm:w-[calc(var(--charge)*0.72)]"
      />
      <i className="absolute top-6 left-3 h-[3px] w-[30px] rounded-[2px] bg-n500 max-sm:top-[18px] max-sm:left-[9px] max-sm:w-[22px]" />
      <i className="absolute right-2.5 bottom-2.5 size-[7px] rounded-full bg-green" />
    </span>
  );
}
