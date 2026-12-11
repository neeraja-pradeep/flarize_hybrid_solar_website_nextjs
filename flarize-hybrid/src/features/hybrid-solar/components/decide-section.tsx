import { SuitabilityCheck } from '@/features/hybrid-planner';
import { flarizePage, SECTION_IDS } from '@/shared/config/site';
import { Container } from '@/ui/container';
import { Section } from '@/ui/section';
import { SectionHeader } from '@/ui/section-header';
import type { ComparisonRow } from '../schemas/content.schema';
import { ComparisonTable } from './comparison-table';

/** "Hybrid is not the best option for everyone": comparison + suitability check. */
export function DecideSection({ comparison }: { comparison: ComparisonRow[] }) {
  return (
    <Section id={SECTION_IDS.fit} aria-labelledby="fit-h">
      <Container>
        <SectionHeader
          id="fit-h"
          title="Hybrid is not the best option for everyone. Here is how to decide."
          intro="We recommend hybrid only when backup is worth the battery. If on-grid suits your home better, we will tell you."
        />
        <ComparisonTable rows={comparison} />
        <SuitabilityCheck
          onGridUrl={flarizePage('solutions/on-grid-solar')}
          comparisonUrl={flarizePage('solar-comparison')}
        />
      </Container>
    </Section>
  );
}
