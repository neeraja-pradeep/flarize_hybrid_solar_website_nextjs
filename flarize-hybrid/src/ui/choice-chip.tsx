import type { ComponentProps } from 'react';

type ChoiceChipProps = Omit<ComponentProps<'input'>, 'type'> & {
  type: 'radio' | 'checkbox';
  label: string;
};

/** Pill-shaped radio/checkbox (DS Chip). The native input stays focusable. */
export function ChoiceChip({ label, ...inputProps }: ChoiceChipProps) {
  return (
    <label
      className={
        'relative inline-flex min-h-11 cursor-pointer items-center rounded-full bg-white px-[18px] py-2.5 text-base leading-[22px] text-ink inset-ring inset-ring-n250 ' +
        'transition-[background-color,color] duration-200 ease-standard hover:bg-sand ' +
        'has-checked:bg-teal has-checked:text-white has-checked:inset-ring-0 ' +
        'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal'
      }
    >
      <input className="pointer-events-none absolute size-px opacity-0" {...inputProps} />
      {label}
    </label>
  );
}
