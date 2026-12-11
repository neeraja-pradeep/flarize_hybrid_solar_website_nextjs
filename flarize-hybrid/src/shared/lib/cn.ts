import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge our custom theme tokens so `text-h2` (a size) is never
// mistaken for a colour and dropped when combined with `text-ink`.
// In Tailwind 4 `leading-*` always wins over a font-size's default line-height
// (via --tw-leading), so a later `text-*` must not drop an earlier `leading-*`.
const twMerge = extendTailwindMerge({
  override: {
    conflictingClassGroups: { 'font-size': [] },
  },
  extend: {
    theme: {
      text: ['h1', 'h2', 'h3', 'lead', 'intro', 'stat'],
      spacing: ['gutter', 'section', 'head-gap', 'header', 'btn', 'control'],
      shadow: [
        'input', 'card', 'raised', 'dropdown', 'lift', 'lift-soft', 'float',
        'card-hover', 'tile-hover', 'panel-hover', 'device', 'device-dark',
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
