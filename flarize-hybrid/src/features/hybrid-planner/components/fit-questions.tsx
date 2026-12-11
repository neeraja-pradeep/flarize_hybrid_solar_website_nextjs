'use client';

import { CRITICAL_LOADS, EXISTING_SOLAR, POWER_CUT_FREQUENCIES, type FitAnswers } from '@/features/leads';
import { ChoiceChip } from '@/ui/choice-chip';
import { ChoiceGroup } from '@/ui/choice-group';
import { TYPE } from '@/ui/typography';
import { usePlannerStore } from '../store';

type FitKey = keyof FitAnswers;

interface FitQuestionProps<K extends FitKey> {
  answerKey: K;
  legend: string;
  options: readonly NonNullable<FitAnswers[K]>[];
}

function FitQuestion<K extends FitKey>({ answerKey, legend, options }: FitQuestionProps<K>) {
  const selected = usePlannerStore((s) => s.fit[answerKey]);
  const setFitAnswer = usePlannerStore((s) => s.setFitAnswer);
  return (
    <ChoiceGroup legend={legend}>
      {options.map((option) => (
        <ChoiceChip
          key={option}
          type="radio"
          name={`fit-${answerKey}`}
          value={option}
          label={option}
          checked={selected === option}
          onChange={() => setFitAnswer(answerKey, option)}
        />
      ))}
    </ChoiceGroup>
  );
}

/** "30-second suitability check": three single-choice questions. */
export function FitQuestions() {
  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-white p-10 inset-ring inset-ring-n200 max-md:px-5 max-md:py-6">
      <div>
        <p className={`${TYPE.eyebrow} mb-2`}>30-second suitability check</p>
        <h3 className={TYPE.h3}>Does your home need hybrid?</h3>
      </div>
      <FitQuestion answerKey="cuts" legend="How often does your area lose power?" options={POWER_CUT_FREQUENCIES} />
      <FitQuestion answerKey="need" legend="What must keep running in a cut?" options={CRITICAL_LOADS} />
      <FitQuestion answerKey="have" legend="Do you already have solar?" options={EXISTING_SOLAR} />
    </div>
  );
}
