import { CONTACT } from '@/shared/config/site';

/** wa.me deep link to the Flarize WhatsApp line, optionally pre-filled. */
export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
