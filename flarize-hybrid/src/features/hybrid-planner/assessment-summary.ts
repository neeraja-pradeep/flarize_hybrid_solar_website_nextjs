import { HEAVY_APPLIANCES, type BackupAppliance } from '@/features/leads';
import { whatsappUrl } from '@/shared/lib/whatsapp';

/** The five requirement questions as they appear in the live summary. */
export interface RequirementSelections {
  path?: string | null;
  bill?: string | null;
  apps?: readonly string[];
  duration?: string | null;
  consult?: string | null;
}

export interface SummaryRow {
  label: string;
  value: string | null;
  placeholder: string;
}

const NOT_SELECTED = 'Not selected yet';

export const REQUIREMENT_COUNT = 5;

export function summaryRows(s: RequirementSelections): SummaryRow[] {
  const apps = s.apps?.length ? s.apps.join(', ') : null;
  return [
    { label: 'Path', value: s.path ?? null, placeholder: NOT_SELECTED },
    { label: 'Monthly bill', value: s.bill ?? null, placeholder: NOT_SELECTED },
    { label: 'Backup appliances', value: apps, placeholder: 'None selected yet' },
    { label: 'Backup duration', value: s.duration ?? null, placeholder: NOT_SELECTED },
    { label: 'Consultation', value: s.consult ?? null, placeholder: NOT_SELECTED },
  ];
}

export const countAnswered = (s: RequirementSelections): number =>
  summaryRows(s).filter((row) => row.value !== null).length;

export const hasHeavyLoads = (apps: readonly string[] = []): boolean =>
  apps.some((app) => HEAVY_APPLIANCES.includes(app as BackupAppliance));

/** WhatsApp message carrying the visitor's answers (before or after submitting). */
export function assessmentWhatsappUrl(s: RequirementSelections, place: string, isSubmitted: boolean): string {
  const lines = [
    isSubmitted
      ? 'Hi Flarize, I just requested a hybrid solar assessment. Here is my KSEB bill.'
      : "Hi Flarize, I'd like a personalised hybrid solar assessment.",
  ];
  for (const row of summaryRows(s)) if (row.value) lines.push(`${row.label}: ${row.value}`);
  if (place.trim()) lines.push(`Location: ${place.trim()}`);
  return whatsappUrl(lines.join('\n'));
}
