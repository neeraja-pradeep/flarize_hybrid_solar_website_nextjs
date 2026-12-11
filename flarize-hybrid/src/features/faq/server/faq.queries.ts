import 'server-only';
import type { FaqItem } from '../schemas/faq.schema';
import { HYBRID_FAQS } from './faq.fixtures';

/**
 * FAQs for the hybrid solar page. Static for now; when the API is ready:
 *   return apiFetch('/faqs?page=hybrid', { schema: FaqItemSchema.array(), next: { tags: [FAQ_TAG] } });
 */
export async function getHybridFaqs(): Promise<FaqItem[]> {
  return HYBRID_FAQS;
}
