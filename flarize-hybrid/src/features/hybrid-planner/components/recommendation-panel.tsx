'use client';

import { SECTION_IDS } from '@/shared/config/site';
import { scrollToSection } from '@/shared/lib/scroll-to-section';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/ui/button';
import { ButtonLink } from '@/ui/button-link';
import { TEXT_LINK_CLASS } from '@/ui/text-link';
import { TYPE } from '@/ui/typography';
import { FIT_QUESTION_COUNT, countFitAnswers, isFitComplete, recommend } from '../recommendation';
import { usePlannerStore } from '../store';

interface RecommendationPanelProps {
  onGridUrl: string;
  comparisonUrl: string;
}

const PANEL_TITLE = 'text-h3 font-semibold text-balance text-white';

/** Teal card that turns the three answers into an honest recommendation. */
export function RecommendationPanel({ onGridUrl, comparisonUrl }: RecommendationPanelProps) {
  const fit = usePlannerStore((s) => s.fit);
  const requestPath = usePlannerStore((s) => s.requestPath);
  const answered = countFitAnswers(fit);
  const result = isFitComplete(fit) ? recommend(fit) : null;

  const handleAssess = () => {
    if (!result) return;
    requestPath(result.path);
    scrollToSection(SECTION_IDS.assessment, SECTION_IDS.assessmentHeading);
  };

  return (
    <div
      aria-live="polite"
      className="flex flex-col gap-[18px] rounded-2xl bg-teal p-10 text-n300 max-md:px-5 max-md:py-6"
    >
      <p className={cn(TYPE.eyebrow, 'text-yellow')}>Your recommendation</p>
      {result ? (
        <div>
          <h3 className={PANEL_TITLE}>{result.title}</h3>
          <p className="mt-3 text-base">{result.body}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            {result.assessLabel ? (
              <Button onClick={handleAssess}>{result.assessLabel}</Button>
            ) : (
              <>
                <ButtonLink href={onGridUrl}>See on-grid solar</ButtonLink>
                <button type="button" className={cn(TEXT_LINK_CLASS, 'text-white hover:text-yellow')} onClick={handleAssess}>
                  I still want backup
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        <div>
          <h3 className={PANEL_TITLE}>Answer three questions.</h3>
          <p className="mt-3 text-base">
            We will tell you whether hybrid, on-grid or an upgrade of your existing system makes most sense.
          </p>
          <p className="mt-5 flex gap-2" aria-hidden="true">
            {Array.from({ length: FIT_QUESTION_COUNT }, (_, i) => (
              <span
                key={i}
                className={cn(
                  'h-1.5 w-7 rounded-[3px] transition-colors duration-200 ease-standard',
                  i < answered ? 'bg-yellow' : 'bg-white/20',
                )}
              />
            ))}
          </p>
          <p className="sr-only">{answered > 0 ? `${FIT_QUESTION_COUNT - answered} to go.` : ''}</p>
        </div>
      )}
      <p className="mt-auto border-t border-white/15 pt-4 text-sm leading-6">
        Want the full breakdown of cost, payback and backup?{' '}
        <a href={comparisonUrl} className="font-semibold text-yellow underline hover:text-white">
          Compare on-grid and hybrid in detail
        </a>
      </p>
    </div>
  );
}
