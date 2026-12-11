import { z } from 'zod';
import {
  BACKUP_APPLIANCES,
  BACKUP_DURATIONS,
  BILL_RANGES,
  CONSULTATION_MODES,
  ContactSchema,
  SYSTEM_PATHS,
} from '@/features/leads';

// Unchecked radio groups report null, so single choices are nullish here.
export const AssessmentFormSchema = ContactSchema.extend({
  path: z.enum(SYSTEM_PATHS).nullish(),
  bill: z.enum(BILL_RANGES).nullish(),
  apps: z.array(z.enum(BACKUP_APPLIANCES)).default([]),
  duration: z.enum(BACKUP_DURATIONS).nullish(),
  consult: z.enum(CONSULTATION_MODES).nullish(),
});

export type AssessmentFormValues = z.input<typeof AssessmentFormSchema>;
export type AssessmentAnswers = z.output<typeof AssessmentFormSchema>;
