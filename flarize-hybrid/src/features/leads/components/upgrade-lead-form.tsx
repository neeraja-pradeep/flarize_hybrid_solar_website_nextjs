'use client';

import { useFocusOnShow } from '@/shared/hooks/use-focus-on-show';
import { whatsappUrl } from '@/shared/lib/whatsapp';
import { Button } from '@/ui/button';
import { FormAlert } from '@/ui/form-alert';
import { PreviewNotice } from '@/ui/preview-notice';
import { TextField } from '@/ui/text-field';
import { useContactLeadForm } from '../hooks/use-contact-lead-form';
import { NAME_INPUT, PHONE_INPUT, PREVIEW_NOTE, SENDING_LABEL } from './contact-field-attrs';

/** Short form on the yellow "Already have on-grid solar?" banner. */
export function UpgradeLeadForm() {
  const { fields, errors, submit, isSending, hasFailed, confirmation } = useContactLeadForm({
    source: 'upgrade',
    path: 'Upgrade existing solar',
  });
  const successRef = useFocusOnShow<HTMLDivElement>(confirmation !== null);

  if (confirmation) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="flex flex-col gap-3.5 text-intro font-semibold text-ink focus:outline-none"
      >
        <p>
          Thank you, {confirmation.firstName}. A Flarize engineer will call {confirmation.phone} within 12 working
          hours.
        </p>
        {confirmation.isPreview ? <PreviewNotice>{PREVIEW_NOTE}</PreviewNotice> : null}
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-3" noValidate aria-label="Upgrade my existing solar" onSubmit={submit}>
      <div className="grid grid-cols-2 items-start gap-3 max-md:grid-cols-1">
        <TextField
          id="u-name"
          label="Your name"
          placeholder="Full name"
          tone="on-yellow"
          error={errors.name?.message}
          {...NAME_INPUT}
          {...fields.name}
        />
        <TextField
          id="u-phone"
          label="Mobile number"
          placeholder="10-digit mobile"
          tone="on-yellow"
          error={errors.phone?.message}
          {...PHONE_INPUT}
          {...fields.phone}
        />
      </div>
      <Button type="submit" variant="dark" isFullWidth isBusy={isSending} disabled={isSending}>
        {isSending ? SENDING_LABEL : 'Upgrade my existing solar'}
      </Button>
      <FormAlert isVisible={hasFailed} className="bg-white">
        We couldn’t send your request. Please try again, or{' '}
        <a href={whatsappUrl()} target="_blank" rel="noopener">
          WhatsApp us
        </a>
        .
      </FormAlert>
    </form>
  );
}
