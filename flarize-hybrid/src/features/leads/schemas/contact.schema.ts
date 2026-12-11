import { z } from 'zod';

export const CONTACT_ERRORS = {
  nameRequired: 'Please enter your name.',
  phoneRequired: 'Please enter your mobile number.',
  phoneInvalid: 'Enter a valid 10-digit mobile number, e.g. 98470 12345.',
} as const;

export const NAME_MAX_LENGTH = 80;
export const PHONE_MAX_LENGTH = 16;
export const PLACE_MAX_LENGTH = 60;

const digitsOf = (value: string): string => value.replace(/\D/g, '');

/** Accepts 10-digit Indian mobiles with optional +91 / 0 prefix; returns the bare 10 digits. */
export function normalizeIndianMobile(value: string): string | null {
  let digits = digitsOf(value);
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** "9847012345" → "98470 12345" */
export const formatMobile = (digits: string): string => `${digits.slice(0, 5)} ${digits.slice(5)}`;

/** Keeps only characters a phone number can contain while the user types. */
export const sanitizePhoneInput = (value: string): string => value.replace(/[^\d+ -]/g, '');

export const firstNameOf = (name: string): string => name.trim().split(/\s+/)[0] ?? '';

/** Name + mobile (+ optional place): the fields every lead form shares. */
export const ContactSchema = z.object({
  name: z.string().trim().min(2, CONTACT_ERRORS.nameRequired).max(NAME_MAX_LENGTH),
  phone: z
    .string()
    .refine((v) => digitsOf(v).length > 0, { message: CONTACT_ERRORS.phoneRequired, abort: true })
    .transform((v, ctx) => {
      const mobile = normalizeIndianMobile(v);
      if (!mobile) {
        ctx.addIssue({ code: 'custom', message: CONTACT_ERRORS.phoneInvalid });
        return z.NEVER;
      }
      return mobile;
    }),
  place: z.string().trim().max(PLACE_MAX_LENGTH).default(''),
});

export type ContactFormValues = z.input<typeof ContactSchema>;
export type Contact = z.output<typeof ContactSchema>;
