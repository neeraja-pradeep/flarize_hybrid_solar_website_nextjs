'use server';

import { apiFetch, isApiConfigured } from '@/shared/api/client';
import { LeadReceiptSchema, LeadSubmissionSchema } from '../schemas/lead.schema';

const LEADS_ENDPOINT = '/leads';

export type SubmitLeadResult =
  | { ok: true; isPreview: boolean }
  | { ok: false; error: 'INVALID' | 'UNAVAILABLE' };

/**
 * Sends a lead to the CRM. Until API_BASE_URL is configured the site runs in
 * preview mode: the lead is validated but not sent, and the UI says so.
 */
export async function submitLead(input: unknown): Promise<SubmitLeadResult> {
  const parsed = LeadSubmissionSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'INVALID' };

  if (!isApiConfigured()) return { ok: true, isPreview: true };

  try {
    await apiFetch(LEADS_ENDPOINT, {
      method: 'POST',
      body: { ...parsed.data, submittedAt: new Date().toISOString() },
      schema: LeadReceiptSchema,
    });
    return { ok: true, isPreview: false };
  } catch {
    return { ok: false, error: 'UNAVAILABLE' };
  }
}
