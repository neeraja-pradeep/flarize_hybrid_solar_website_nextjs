import { zodResolver } from '@hookform/resolvers/zod';
import { useState, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import {
  ContactSchema,
  firstNameOf,
  formatMobile,
  sanitizePhoneInput,
  type Contact,
  type ContactFormValues,
} from '../schemas/contact.schema';
import type { LeadSource, SystemPath } from '../schemas/lead.schema';
import { sendLead } from '../send-lead';

/** What the success panel needs once a lead has gone through. */
export interface LeadConfirmation {
  firstName: string;
  phone: string;
  isPreview: boolean;
}

interface UseContactLeadFormOptions {
  source: LeadSource;
  path?: SystemPath;
}

/**
 * Name + mobile (+ place) lead form: validation (re-runs on every keystroke
 * after the first submit, as designed), submission and outcome.
 */
export function useContactLeadForm({ source, path }: UseContactLeadFormOptions) {
  const form = useForm<ContactFormValues, unknown, Contact>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: '', phone: '', place: '' },
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
  const [confirmation, setConfirmation] = useState<LeadConfirmation | null>(null);
  const [hasFailed, setHasFailed] = useState(false);

  const submit = form.handleSubmit(async (contact) => {
    setHasFailed(false);
    const result = await sendLead({ ...contact, source, path });
    if (!result.ok) {
      setHasFailed(true);
      return;
    }
    setConfirmation({
      firstName: firstNameOf(contact.name),
      phone: formatMobile(contact.phone),
      isPreview: result.isPreview,
    });
  });

  const phoneField = form.register('phone');
  const fields = {
    name: form.register('name'),
    phone: {
      ...phoneField,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        event.target.value = sanitizePhoneInput(event.target.value);
        return phoneField.onChange(event);
      },
    },
    place: form.register('place'),
  };

  return {
    fields,
    errors: form.formState.errors,
    submit,
    isSending: form.formState.isSubmitting,
    hasFailed,
    confirmation,
  };
}
