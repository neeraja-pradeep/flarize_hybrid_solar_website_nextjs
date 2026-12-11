import type { Ref } from 'react';
import { LeadSuccess, SENDING_LABEL, type LeadConfirmation } from '@/features/leads';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/ui/button';
import { FormAlert } from '@/ui/form-alert';
import { Icon } from '@/ui/icon';
import { TYPE } from '@/ui/typography';
import type { SummaryRow } from '../assessment-summary';

interface RequirementsPanelProps {
  rows: SummaryRow[];
  whatsappHref: string;
  isSending: boolean;
  hasFailed: boolean;
  hasMissingContact: boolean;
  confirmation: LeadConfirmation | null;
  successRef: Ref<HTMLDivElement>;
}

const WHATSAPP_LINK =
  'mt-2.5 flex min-h-11 items-center gap-2 font-semibold text-teal no-underline hover:text-ink hover:underline hover:underline-offset-3';

const NEXT_STEPS = [
  'An engineer calls within 12 working hours to confirm your needs.',
  'Free site visit to check roof, wiring and backup circuits.',
  'Three reviewed options. No pressure, no obligation.',
];

/** Sticky teal summary: live answers, submit, WhatsApp fallback; then the success message. */
export function RequirementsPanel({
  rows,
  whatsappHref,
  isSending,
  hasFailed,
  hasMissingContact,
  confirmation,
  successRef,
}: RequirementsPanelProps) {
  return (
    <aside
      aria-label="Your requirements"
      className="sticky top-[calc(var(--spacing-header)+20px)] rounded-3xl bg-teal p-6 max-lg:static max-md:p-3"
    >
      <div className="flex flex-col gap-1 rounded-2xl bg-white px-6 py-7 max-md:px-4 max-md:py-5">
        {confirmation ? (
          <LeadSuccess ref={successRef} confirmation={confirmation} headingLevel="h3">
            <a href={whatsappHref} target="_blank" rel="noopener" className={cn(WHATSAPP_LINK, 'justify-start')}>
              <Icon name="whatsapp" size={18} />
              Send your KSEB bill on WhatsApp now
            </a>
          </LeadSuccess>
        ) : (
          <div>
            <p className={TYPE.eyebrow}>Your requirements</p>
            <dl>
              {rows.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 border-t border-n200 py-3">
                  <dt className="shrink-0 text-xs leading-5 tracking-eyebrow text-n600 uppercase max-md:tracking-[.04em]">
                    {row.label}
                  </dt>
                  <dd className={cn('text-right text-sm', row.value ? 'font-semibold text-ink' : 'text-n500')}>
                    {row.value ?? row.placeholder}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 mb-4 border-t border-n200 pt-3.5 text-sm text-n600">
              Battery size and backup time are confirmed by our engineers after a site assessment.
            </p>
            <Button type="submit" isFullWidth isBusy={isSending} disabled={isSending}>
              {isSending ? SENDING_LABEL : 'Request my personalised assessment'}
            </Button>
            <p className="mt-2.5 text-center text-sm text-red" hidden={!hasMissingContact}>
              Add your name and mobile number above to continue.
            </p>
            <FormAlert isVisible={hasFailed} className="mt-3">
              We couldn’t send your request. Please try again, or use WhatsApp below.
            </FormAlert>
            <a href={whatsappHref} target="_blank" rel="noopener" className={cn(WHATSAPP_LINK, 'justify-center')}>
              <Icon name="whatsapp" size={18} />
              Prefer WhatsApp? Send these details
            </a>
            <div className="mt-3 flex flex-col gap-3 border-t border-n200 pt-4 text-sm text-ink">
              <b className="font-semibold">What happens next</b>
              <ol>
                {NEXT_STEPS.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-semibold text-orange">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
      <p className="mx-1 mt-3.5 mb-0.5 text-center text-sm text-teal-light">
        We use your number only to arrange this assessment. No marketing calls.
      </p>
    </aside>
  );
}
