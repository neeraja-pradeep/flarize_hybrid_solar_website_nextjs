import { z } from 'zod';

export const FaqItemSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
});

export type FaqItem = z.infer<typeof FaqItemSchema>;
