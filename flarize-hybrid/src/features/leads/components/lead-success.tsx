import type { ReactNode, Ref } from 'react';
import { PreviewNotice } from '@/ui/preview-notice';
import { SuccessTick } from '@/ui/success-tick';
import type { LeadConfirmation } from '../hooks/use-contact-lead-form';
import { PREVIEW_NOTE } from './contact-field-attrs';

interface LeadSuccessProps {
  confirmation: LeadConfirmation;
  headingLevel: 'h2' | 'h3';
  ref?: Ref<HTMLDivElement>;
  /** Extra content under the message, e.g. a WhatsApp follow-up link. */
  children?: ReactNode;
}

/** "Thank you. Your request is in." panel shown in place of a lead form. */
export function LeadSuccess({ confirmation, headingLevel: Heading, ref, children }: LeadSuccessProps) {
  return (
    <div ref={ref} tabIndex={-1} className="flex flex-col gap-3.5 py-2 focus:outline-none">
      <SuccessTick />
      <Heading className="text-h3 font-semibold text-ink">
        Thank you, {confirmation.firstName}. Your request is in.
      </Heading>
      <p>
        A Flarize engineer will call <b>{confirmation.phone}</b> within 12 working hours to fix a time for your free
        site visit. Keep a recent KSEB bill handy; it helps us size the battery accurately.
      </p>
      {confirmation.isPreview ? <PreviewNotice>{PREVIEW_NOTE}</PreviewNotice> : null}
      {children}
    </div>
  );
}
