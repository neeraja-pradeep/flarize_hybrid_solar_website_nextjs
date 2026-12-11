import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState, type ChangeEvent } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { firstNameOf, formatMobile, sanitizePhoneInput, sendLead, type LeadConfirmation } from '@/features/leads';
import {
  AssessmentFormSchema,
  type AssessmentAnswers,
  type AssessmentFormValues,
} from '../schemas/assessment-form.schema';
import { usePlannerStore } from '../store';

const DEFAULT_VALUES: AssessmentFormValues = {
  name: '',
  phone: '',
  place: '',
  path: null,
  bill: null,
  apps: [],
  duration: null,
  consult: null,
};

/** The free-assessment form: answers, live summary inputs, submission and outcome. */
export function useAssessmentForm() {
  const form = useForm<AssessmentFormValues, unknown, AssessmentAnswers>({
    resolver: zodResolver(AssessmentFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });
  const { register, setValue, control, handleSubmit, formState } = form;
  const [confirmation, setConfirmation] = useState<LeadConfirmation | null>(null);
  const [hasFailed, setHasFailed] = useState(false);

  // The suitability check can preselect "New hybrid" or "Upgrade existing".
  const pathRequest = usePlannerStore((s) => s.pathRequest);
  useEffect(() => {
    if (pathRequest) setValue('path', pathRequest.path);
  }, [pathRequest, setValue]);

  const values = useWatch({ control });

  const submit = handleSubmit(async (answers) => {
    setHasFailed(false);
    const result = await sendLead({
      source: 'assessment',
      name: answers.name,
      phone: answers.phone,
      place: answers.place,
      path: answers.path ?? undefined,
      details: {
        bill: answers.bill ?? undefined,
        apps: answers.apps,
        duration: answers.duration ?? undefined,
        consult: answers.consult ?? undefined,
        fit: usePlannerStore.getState().fit,
      },
    });
    if (!result.ok) {
      setHasFailed(true);
      return;
    }
    setConfirmation({
      firstName: firstNameOf(answers.name),
      phone: formatMobile(answers.phone),
      isPreview: result.isPreview,
    });
  });

  const phoneField = register('phone');
  const phone = {
    ...phoneField,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      event.target.value = sanitizePhoneInput(event.target.value);
      return phoneField.onChange(event);
    },
  };

  return {
    register,
    phone,
    values,
    errors: formState.errors,
    submit,
    isSending: formState.isSubmitting,
    hasFailed,
    confirmation,
  };
}
