'use client';

import { useFocusOnShow } from '@/shared/hooks/use-focus-on-show';
import { whatsappUrl } from '@/shared/lib/whatsapp';
import { Button } from '@/ui/button';
import { FormAlert } from '@/ui/form-alert';
import { TextField } from '@/ui/text-field';
import { TYPE } from '@/ui/typography';
import { useContactLeadForm } from '../hooks/use-contact-lead-form';
import { NAME_INPUT, PHONE_INPUT, PLACE_INPUT, SENDING_LABEL } from './contact-field-attrs';
import { LeadSuccess } from './lead-success';

const HEADING_ID = 'hero-ft';

/** "Plan your home’s upgrade" card in the hero. */
export function HeroLeadForm() {
  const { fields, errors, submit, isSending, hasFailed, confirmation } = useContactLeadForm({
    source: 'hero',
    path: 'New hybrid system',
  });
  const successRef = useFocusOnShow<HTMLDivElement>(confirmation !== null);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-dropdown inset-ring inset-ring-n200 max-nav:max-w-[560px] max-md:p-5">
      {confirmation ? (
        <LeadSuccess ref={successRef} confirmation={confirmation} headingLevel="h2" />
      ) : (
        <form className="flex flex-col gap-3" noValidate aria-labelledby={HEADING_ID} onSubmit={submit}>
          <div className="mb-1 flex flex-col gap-2">
            <h2 id={HEADING_ID} className="text-h3 font-semibold text-ink">
              Plan your home’s upgrade
            </h2>
            <p className={TYPE.small}>An engineer calls to arrange your free site visit.</p>
          </div>
          <div className="grid grid-cols-2 items-start gap-3 max-md:grid-cols-1">
            <TextField
              id="h-name"
              label="Your name"
              placeholder="Full name"
              error={errors.name?.message}
              {...NAME_INPUT}
              {...fields.name}
            />
            <TextField
              id="h-phone"
              label="Mobile number"
              placeholder="10-digit mobile"
              error={errors.phone?.message}
              {...PHONE_INPUT}
              {...fields.phone}
            />
          </div>
          <TextField
            id="h-place"
            label="District or pincode"
            labelHint="(optional)"
            aria-describedby={undefined}
            {...PLACE_INPUT}
            {...fields.place}
          />
          <Button type="submit" isFullWidth isBusy={isSending} disabled={isSending}>
            {isSending ? SENDING_LABEL : 'Get my free hybrid assessment'}
          </Button>
          <FormAlert isVisible={hasFailed}>
            We couldn’t send your request. Please try again, or{' '}
            <a href={whatsappUrl()} target="_blank" rel="noopener">
              WhatsApp us
            </a>
            .
          </FormAlert>
          <p className="mt-1 border-t border-n200 pt-3 text-center text-xs/[18px] text-n600">
            Free site visit · Three reviewed options · No obligation
          </p>
        </form>
      )}
    </div>
  );
}
