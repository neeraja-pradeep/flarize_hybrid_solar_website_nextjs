import type { FitAnswers, SystemPath } from '@/features/leads';

export type CompleteFitAnswers = Required<FitAnswers>;

export interface Recommendation {
  title: string;
  body: string;
  /** Assessment CTA label; absent when on-grid is the honest answer. */
  assessLabel?: string;
  path: SystemPath;
}

export const FIT_QUESTION_COUNT = 3;

export function isFitComplete(fit: FitAnswers): fit is CompleteFitAnswers {
  return Boolean(fit.cuts && fit.need && fit.have);
}

export const countFitAnswers = (fit: FitAnswers): number =>
  [fit.cuts, fit.need, fit.have].filter(Boolean).length;

/** Suitability rules from the design: recommend hybrid only when backup is worth the battery. */
export function recommend(fit: CompleteFitAnswers): Recommendation {
  const hasSolar = fit.have === 'Yes, on-grid solar';
  const isLowNeed = fit.cuts === 'Rarely' && fit.need === 'Nothing critical';
  const isStrongNeed =
    fit.cuts === 'Weekly or more' || fit.need === 'Work from home' || fit.need === 'Medical equipment';

  if (isLowNeed) {
    return {
      title: 'On-grid will likely give you better value.',
      body:
        'With rare cuts and nothing critical to protect, a battery adds cost you may not recover. On-grid solar gives the strongest saving per rupee.' +
        (hasSolar ? ' Your existing system is probably doing the right job.' : ''),
      path: hasSolar ? 'Upgrade existing solar' : 'New hybrid system',
    };
  }
  if (hasSolar) {
    return {
      title: 'Upgrade your on-grid system to hybrid.',
      body: 'You can usually keep your panels and add a hybrid inverter and battery. Our engineer checks what can be reused before quoting.',
      assessLabel: 'Get my upgrade assessment',
      path: 'Upgrade existing solar',
    };
  }
  if (isStrongNeed) {
    return {
      title: 'Hybrid is a strong fit for your home.',
      body: 'Frequent cuts or loads you cannot lose are exactly what a battery is for. We will size it to the appliances and hours you choose.',
      assessLabel: 'Get my hybrid assessment',
      path: 'New hybrid system',
    };
  }
  return {
    title: 'Hybrid is worth assessing for your home.',
    body: 'Backup would help, and a small battery for essentials may be enough. We will price hybrid and on-grid side by side so you can compare.',
    assessLabel: 'Compare both for my home',
    path: 'New hybrid system',
  };
}
