'use client';

import { NAME_INPUT, PHONE_INPUT, PLACE_INPUT } from '@/features/leads';
import { SECTION_IDS } from '@/shared/config/site';
import { useFocusOnShow } from '@/shared/hooks/use-focus-on-show';
import { cn } from '@/shared/lib/cn';
import { CONTAINER_CLASS } from '@/ui/container';
import { TextField } from '@/ui/text-field';
import { TYPE } from '@/ui/typography';
import {
  REQUIREMENT_COUNT,
  assessmentWhatsappUrl,
  countAnswered,
  hasHeavyLoads,
  summaryRows,
} from '../assessment-summary';
import { useAssessmentForm } from '../hooks/use-assessment-form';
import { AssessmentQuestions } from './assessment-questions';
import { RequirementsPanel } from './requirements-panel';

/** "Tell us how your family lives" — the full free-assessment request. */
export function AssessmentForm() {
  const { register, phone, values, errors, submit, isSending, hasFailed, confirmation } = useAssessmentForm();
  const successRef = useFocusOnShow<HTMLDivElement>(confirmation !== null);

  const selections = { ...values, apps: values.apps?.filter((app) => app !== undefined) };

  return (
    <form
      noValidate
      onSubmit={submit}
      className={cn(
        CONTAINER_CLASS,
        'grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-start gap-[60px] max-lg:grid-cols-1 max-lg:gap-10',
      )}
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3.5">
          <p className={TYPE.eyebrow}>
            Free hybrid assessment · <span>{countAnswered(selections)}</span> of {REQUIREMENT_COUNT} answered
          </p>
          <h2 id={SECTION_IDS.assessmentHeading} tabIndex={-1} className={`${TYPE.h2} focus:outline-none`}>
            Tell us how your family lives. We’ll plan around it.
          </h2>
        </div>
        <AssessmentQuestions register={register} hasHeavyLoads={hasHeavyLoads(selections.apps)} />
        <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
          <TextField
            id="a-name"
            label="Your name"
            placeholder="Full name"
            error={errors.name?.message}
            {...NAME_INPUT}
            {...register('name')}
          />
          <TextField
            id="a-phone"
            label="Mobile number"
            placeholder="10-digit mobile"
            error={errors.phone?.message}
            {...PHONE_INPUT}
            {...phone}
          />
          <TextField
            id="a-place"
            label="District or pincode"
            labelHint="(optional)"
            className="col-span-full"
            aria-describedby={undefined}
            {...PLACE_INPUT}
            {...register('place')}
          />
        </div>
      </div>
      <RequirementsPanel
        rows={summaryRows(selections)}
        whatsappHref={assessmentWhatsappUrl(selections, values.place ?? '', confirmation !== null)}
        isSending={isSending}
        hasFailed={hasFailed}
        hasMissingContact={Boolean(errors.name || errors.phone)}
        confirmation={confirmation}
        successRef={successRef}
      />
    </form>
  );
}
