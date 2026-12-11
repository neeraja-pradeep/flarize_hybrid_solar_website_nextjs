// Public API of the leads feature. Server Actions are imported by explicit path.
export { HeroLeadForm } from './components/hero-lead-form';
export { UpgradeLeadForm } from './components/upgrade-lead-form';
export { CallbackForm } from './components/callback-form';
export { LeadSuccess } from './components/lead-success';
export { NAME_INPUT, PHONE_INPUT, PLACE_INPUT, PREVIEW_NOTE, SENDING_LABEL } from './components/contact-field-attrs';
export { sendLead } from './send-lead';
export type { LeadConfirmation } from './hooks/use-contact-lead-form';
export {
  ContactSchema,
  formatMobile,
  firstNameOf,
  sanitizePhoneInput,
  type Contact,
  type ContactFormValues,
} from './schemas/contact.schema';
export {
  BACKUP_APPLIANCES,
  BACKUP_DURATIONS,
  BILL_RANGES,
  CONSULTATION_MODES,
  CRITICAL_LOADS,
  EXISTING_SOLAR,
  HEAVY_APPLIANCES,
  POWER_CUT_FREQUENCIES,
  SYSTEM_PATHS,
  type BackupAppliance,
  type FitAnswers,
  type SystemPath,
} from './schemas/lead.schema';
