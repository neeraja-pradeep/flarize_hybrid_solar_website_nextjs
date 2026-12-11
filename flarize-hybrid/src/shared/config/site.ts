// Company-wide constants shared by every feature. No secrets here: this file
// is safe for client bundles.

export const FLARIZE_URL = 'https://flarize.com';

/** Builds an absolute link to a page on the main flarize.com site. */
export const flarizePage = (path: string): string => `${FLARIZE_URL}/${path}`;

export const CONTACT = {
  whatsappNumber: '919995031006',
  phoneHref: 'tel:+919995031006',
  phoneLabel: '+91 99950 31006',
} as const;

export const COMPANY = {
  name: 'Flarize',
  legalName: 'Flarize Technologies Pvt Ltd',
} as const;

/** In-page anchors used by CTAs across sections. */
export const SECTION_IDS = {
  top: 'top',
  main: 'main',
  life: 'life',
  howItWorks: 'how',
  upgrade: 'upgrade',
  fit: 'fit',
  projects: 'projects',
  support: 'support',
  assessment: 'assess',
  assessmentHeading: 'as-h',
  faq: 'faq',
} as const;

export const anchor = (id: string): string => `#${id}`;

export const WHATSAPP_ENQUIRY_TEXT = "Hi Flarize, I'd like to know if hybrid solar suits my home.";
