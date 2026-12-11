import 'server-only';
import { z } from 'zod';

// Server environment, parsed once. Never read process.env elsewhere.
const EnvSchema = z.object({
  /** Base URL of the Flarize backend. Unset = preview mode (leads are not sent). */
  API_BASE_URL: z.url().optional(),
  /** Public origin of this site, used for canonical URLs, sitemap and OG tags. */
  SITE_URL: z.url().default('https://flarize.com'),
});

export const env = EnvSchema.parse({
  API_BASE_URL: process.env.API_BASE_URL || undefined,
  SITE_URL: process.env.SITE_URL || undefined,
});
