import { z } from 'zod';
import { ContactSchema } from './contact.schema';

// The lead contract sent to the CRM. Option lists are the single source for
// both the form chips and server-side validation.

export const LEAD_SOURCES = ['hero', 'upgrade', 'footer_callback', 'assessment'] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export const SYSTEM_PATHS = ['New hybrid system', 'Upgrade existing solar'] as const;
export type SystemPath = (typeof SYSTEM_PATHS)[number];

export const BILL_RANGES = ['Under ₹2,000', '₹2,000–₹4,000', '₹4,000–₹8,000', 'Above ₹8,000'] as const;

export const BACKUP_APPLIANCES = [
  'Fans',
  'Lights',
  'Refrigerator',
  'Television',
  'Wi-Fi router',
  'Computers',
  'Water pump',
  'Air conditioner',
  'Other appliances',
] as const;
export type BackupAppliance = (typeof BACKUP_APPLIANCES)[number];

/** Loads that need a much larger inverter and battery. */
export const HEAVY_APPLIANCES: readonly BackupAppliance[] = ['Air conditioner', 'Water pump'];

export const BACKUP_DURATIONS = ['2–4 hours', '4–8 hours', 'Overnight', 'Not sure'] as const;
export const CONSULTATION_MODES = ['Site visit', 'Phone call', 'WhatsApp'] as const;

export const POWER_CUT_FREQUENCIES = ['Rarely', 'A few times a month', 'Weekly or more'] as const;
export const CRITICAL_LOADS = ['Fans, lights, fridge', 'Work from home', 'Medical equipment', 'Nothing critical'] as const;
export const EXISTING_SOLAR = ['No solar yet', 'Yes, on-grid solar'] as const;

/** Suitability-check answers; each is optional until the visitor picks one. */
export const FitAnswersSchema = z.object({
  cuts: z.enum(POWER_CUT_FREQUENCIES).optional(),
  need: z.enum(CRITICAL_LOADS).optional(),
  have: z.enum(EXISTING_SOLAR).optional(),
});
export type FitAnswers = z.infer<typeof FitAnswersSchema>;

/** Requirements captured by the assessment form. */
export const AssessmentDetailsSchema = z.object({
  bill: z.enum(BILL_RANGES).optional(),
  apps: z.array(z.enum(BACKUP_APPLIANCES)).max(BACKUP_APPLIANCES.length).default([]),
  duration: z.enum(BACKUP_DURATIONS).optional(),
  consult: z.enum(CONSULTATION_MODES).optional(),
  fit: FitAnswersSchema.optional(),
});

const TRACKING_KEY = /^(utm_[a-z_]+|gclid|fbclid)$/;

/** Everything a lead form submits to the Server Action. */
export const LeadSubmissionSchema = ContactSchema.extend({
  source: z.enum(LEAD_SOURCES),
  path: z.enum(SYSTEM_PATHS).optional(),
  details: AssessmentDetailsSchema.optional(),
  page: z.string().max(200).default('/'),
  utm: z.record(z.string().regex(TRACKING_KEY), z.string().max(200)).default({}),
});
export type LeadSubmissionInput = z.input<typeof LeadSubmissionSchema>;
export type LeadSubmission = z.output<typeof LeadSubmissionSchema>;

/** What the CRM returns for an accepted lead. */
export const LeadReceiptSchema = z.object({ id: z.string() }).loose();
