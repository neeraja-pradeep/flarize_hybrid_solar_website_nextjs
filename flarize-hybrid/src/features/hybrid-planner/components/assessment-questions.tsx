import type { UseFormRegister } from 'react-hook-form';
import {
  BACKUP_APPLIANCES,
  BACKUP_DURATIONS,
  BILL_RANGES,
  CONSULTATION_MODES,
  SYSTEM_PATHS,
} from '@/features/leads';
import { ChoiceChip } from '@/ui/choice-chip';
import { ChoiceGroup } from '@/ui/choice-group';
import { Icon } from '@/ui/icon';
import type { AssessmentFormValues } from '../schemas/assessment-form.schema';

type ChoiceField = 'path' | 'bill' | 'apps' | 'duration' | 'consult';

interface Question {
  field: ChoiceField;
  legend: string;
  legendHint?: string;
  options: readonly string[];
  type: 'radio' | 'checkbox';
}

const QUESTIONS: Question[] = [
  { field: 'path', legend: 'New system or upgrading what you have?', options: SYSTEM_PATHS, type: 'radio' },
  { field: 'bill', legend: 'Monthly electricity bill', options: BILL_RANGES, type: 'radio' },
  {
    field: 'apps',
    legend: 'Which appliances must stay on?',
    legendHint: 'Choose all that apply',
    options: BACKUP_APPLIANCES,
    type: 'checkbox',
  },
  { field: 'duration', legend: 'Expected backup duration', options: BACKUP_DURATIONS, type: 'radio' },
  { field: 'consult', legend: 'Preferred consultation', options: CONSULTATION_MODES, type: 'radio' },
];

interface AssessmentQuestionsProps {
  register: UseFormRegister<AssessmentFormValues>;
  hasHeavyLoads: boolean;
}

/** The five requirement questions, answered with chips. */
export function AssessmentQuestions({ register, hasHeavyLoads }: AssessmentQuestionsProps) {
  return QUESTIONS.map((question) => (
    <ChoiceGroup
      key={question.field}
      legend={question.legend}
      legendHint={question.legendHint}
      footer={
        question.field === 'apps' && hasHeavyLoads ? (
          <p className="mt-3 flex items-start gap-3 rounded-xl bg-cream px-3.5 py-3 text-sm text-ink">
            <Icon name="info" size={18} className="mt-px text-teal" />
            <span>
              Air conditioners and pumps need a much larger inverter and battery. We will show you the price
              difference with and without them before you decide.
            </span>
          </p>
        ) : null
      }
    >
      {question.options.map((option) => (
        <ChoiceChip
          key={option}
          type={question.type}
          value={option}
          label={option}
          {...register(question.field)}
        />
      ))}
    </ChoiceGroup>
  ));
}
