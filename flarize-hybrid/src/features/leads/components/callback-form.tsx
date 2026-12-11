'use client';

import { useFocusOnShow } from '@/shared/hooks/use-focus-on-show';
import { Button } from '@/ui/button';
import { TextField } from '@/ui/text-field';
import { useContactLeadForm } from '../hooks/use-contact-lead-form';
import { NAME_INPUT, PHONE_INPUT, SENDING_LABEL } from './contact-field-attrs';

const COLUMN = 'w-[360px] max-w-full flex-none max-lg:w-full max-lg:max-w-[480px]';

/** "Request a call back" form on the dark footer. */
export function CallbackForm() {
  const { fields, errors, submit, isSending, hasFailed, confirmation } = useContactLeadForm({
    source: 'footer_callback',
  });
  const successRef = useFocusOnShow<HTMLDivElement>(confirmation !== null);

  if (confirmation) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className={`${COLUMN} rounded-xl bg-white/10 px-[18px] py-4 text-white inset-ring inset-ring-white/25 focus:outline-none`}
      >
        <b className="block font-semibold">Thanks, {confirmation.firstName}. Request sent.</b>
        An engineer will call {confirmation.phone} within 12 working hours.
        {confirmation.isPreview ? (
          <small className="mt-1.5 block text-sm text-n300">
            Preview build: not connected to the CRM, so nothing was sent.
          </small>
        ) : null}
      </div>
    );
  }

  return (
    <form className={`${COLUMN} flex flex-col gap-3`} noValidate aria-label="Request a call back" onSubmit={submit}>
      <TextField
        id="c-name"
        label="Your name"
        isLabelHidden
        placeholder="Name"
        tone="on-dark"
        error={errors.name?.message}
        {...NAME_INPUT}
        {...fields.name}
      />
      <TextField
        id="c-phone"
        label="Mobile number"
        isLabelHidden
        placeholder="Mobile number"
        tone="on-dark"
        error={errors.phone?.message}
        {...PHONE_INPUT}
        {...fields.phone}
      />
      <Button type="submit" isFullWidth isBusy={isSending} disabled={isSending}>
        {isSending ? SENDING_LABEL : 'Request a call back'}
      </Button>
      <p role="alert" hidden={!hasFailed} className="text-sm text-red-on-dark">
        Couldn’t send. Please try again, or WhatsApp us.
      </p>
    </form>
  );
}
