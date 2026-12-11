import { z } from 'zod';
import type { IconName } from '@/ui/icon';

// Content contracts for the hybrid solar page. Today they type static
// fixtures; once a CMS/API serves them, the same schemas parse the response.

const CONTENT_ICONS = [
  'bill',
  'battery',
  'bulb',
  'laptop',
  'moon',
  'wifi',
  'energy',
  'headset',
  'monitoring',
  'solar-panel',
] as const satisfies readonly IconName[];

const ContentIconSchema = z.enum(CONTENT_ICONS);

/** Copy with one highlighted (orange) phrase: `lead` + `accent` + `trail`. */
const AccentedTextSchema = z.object({
  lead: z.string().default(''),
  accent: z.string(),
  trail: z.string().default(''),
});
export type AccentedText = z.infer<typeof AccentedTextSchema>;

export const StatSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
  description: AccentedTextSchema,
});
export type Stat = z.infer<typeof StatSchema>;

export const BenefitSchema = z.object({
  id: z.string(),
  icon: ContentIconSchema,
  title: z.string(),
  body: z.string(),
  /** Card shown raised before any hover (the middle card in the design). */
  isFeatured: z.boolean().default(false),
});
export type Benefit = z.infer<typeof BenefitSchema>;

export const LifeMomentSchema = z.object({
  id: z.string(),
  icon: ContentIconSchema,
  title: z.string(),
  body: z.string(),
});
export type LifeMoment = z.infer<typeof LifeMomentSchema>;

export const ComparisonRowSchema = z.object({
  id: z.string(),
  feature: z.string(),
  onGrid: z.string(),
  hybrid: z.string(),
  /** Show the green tick before the hybrid answer. */
  isHybridYes: z.boolean(),
});
export type ComparisonRow = z.infer<typeof ComparisonRowSchema>;

export const ProjectSchema = z.object({
  id: z.string(),
  location: z.string(),
  /** Year and month of installation, e.g. "2026-05". */
  installedOn: z.string().regex(/^\d{4}-\d{2}$/),
  image: z.object({
    src: z.string(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    alt: z.string(),
  }),
});
export type Project = z.infer<typeof ProjectSchema>;

export const SUPPORT_TONES = ['lemon', 'mint', 'leaf', 'peach'] as const;

export const SupportServiceSchema = z.object({
  id: z.string(),
  icon: ContentIconSchema,
  title: z.string(),
  /** One string per line. */
  lines: z.array(z.string()).min(1),
  tone: z.enum(SUPPORT_TONES),
});
export type SupportService = z.infer<typeof SupportServiceSchema>;

export const ServiceAreaSchema = z.object({
  state: z.string(),
  districts: z.array(z.string()).min(1),
});
export type ServiceArea = z.infer<typeof ServiceAreaSchema>;
