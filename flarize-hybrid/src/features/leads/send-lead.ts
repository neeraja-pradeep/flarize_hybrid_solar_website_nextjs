import type { LeadSubmissionInput } from './schemas/lead.schema';
import { submitLead, type SubmitLeadResult } from './server/leads.actions';

type LeadFields = Omit<LeadSubmissionInput, 'page' | 'utm'>;

/** Campaign parameters from the current URL (utm_*, gclid, fbclid). */
function readTrackingParams(): Record<string, string> {
  const tracking: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (/^(utm_[a-z_]+|gclid|fbclid)$/.test(key)) tracking[key] = value;
  });
  return tracking;
}

/** Adds page context to a lead and calls the Server Action. Never throws. */
export async function sendLead(fields: LeadFields): Promise<SubmitLeadResult> {
  try {
    return await submitLead({ ...fields, page: window.location.pathname, utm: readTrackingParams() });
  } catch {
    return { ok: false, error: 'UNAVAILABLE' };
  }
}
