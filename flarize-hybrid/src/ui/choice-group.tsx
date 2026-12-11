import type { ReactNode } from 'react';

interface ChoiceGroupProps {
  legend: string;
  legendHint?: string;
  children: ReactNode;
  /** Rendered after the chips, inside the fieldset (e.g. a contextual hint). */
  footer?: ReactNode;
}

/** A question with chip answers: fieldset + legend + wrapping chip row. */
export function ChoiceGroup({ legend, legendHint, children, footer }: ChoiceGroupProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-base font-semibold text-ink">
        {legend}
        {legendHint ? <i className="font-normal not-italic text-n600"> {legendHint}</i> : null}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
      {footer}
    </fieldset>
  );
}
