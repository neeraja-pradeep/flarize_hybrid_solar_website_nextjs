import { AssessmentForm } from '@/features/hybrid-planner';
import { SECTION_IDS } from '@/shared/config/site';
import { Section } from '@/ui/section';

export function AssessmentSection() {
  return (
    <Section id={SECTION_IDS.assessment} aria-labelledby={SECTION_IDS.assessmentHeading}>
      <AssessmentForm />
    </Section>
  );
}
