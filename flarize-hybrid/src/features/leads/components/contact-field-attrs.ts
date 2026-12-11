import { NAME_MAX_LENGTH, PHONE_MAX_LENGTH, PLACE_MAX_LENGTH } from '../schemas/contact.schema';

// Native input attributes shared by every lead form (autofill + mobile keyboards).
export const NAME_INPUT = { autoComplete: 'name', maxLength: NAME_MAX_LENGTH } as const;
export const PHONE_INPUT = {
  type: 'tel',
  inputMode: 'tel',
  autoComplete: 'tel-national',
  maxLength: PHONE_MAX_LENGTH,
} as const;
export const PLACE_INPUT = {
  autoComplete: 'postal-code',
  maxLength: PLACE_MAX_LENGTH,
  placeholder: 'e.g. Alappuzha or 688007',
} as const;

export const SENDING_LABEL = 'Sending…';
export const PREVIEW_NOTE = 'Preview build: this form isn’t connected to the CRM yet, so nothing was sent.';
