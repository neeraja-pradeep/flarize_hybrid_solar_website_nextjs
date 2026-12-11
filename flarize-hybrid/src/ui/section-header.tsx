import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { TYPE } from './typography';

interface SectionHeaderProps {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
}

/** Centered section heading block: optional eyebrow, H2 and intro. */
export function SectionHeader({ id, title, intro, eyebrow, className }: SectionHeaderProps) {
  return (
    <div className={cn('mx-auto mb-head-gap flex max-w-[860px] flex-col items-center gap-4 text-center', className)}>
      {eyebrow ? <p className={TYPE.eyebrow}>{eyebrow}</p> : null}
      <h2 id={id} className={TYPE.h2}>
        {title}
      </h2>
      {intro ? <p className={TYPE.intro}>{intro}</p> : null}
    </div>
  );
}
