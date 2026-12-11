import { anchor, SECTION_IDS } from '@/shared/config/site';
import { Container } from '@/ui/container';
import { Section } from '@/ui/section';
import { TextLink } from '@/ui/text-link';
import { TYPE } from '@/ui/typography';
import type { ServiceArea } from '../schemas/content.schema';

const LIST = new Intl.ListFormat('en-GB', { style: 'long', type: 'conjunction' });

/** Districts served, for local search intent. */
export function ServiceAreaSection({ area }: { area: ServiceArea }) {
  return (
    <Section isTight aria-labelledby="di-h">
      <Container className="flex flex-col items-center gap-4 text-center">
        <h2 id="di-h" className={TYPE.h3}>
          Hybrid solar installation across all {area.districts.length} {area.state} districts
        </h2>
        <p className="max-w-[1080px] text-intro text-n800">
          Flarize’s local installer network covers{' '}
          <strong className="font-semibold text-ink">{LIST.format(area.districts)}</strong>. When you confirm a system,
          the nearest certified installer for your pincode is assigned, which is how Flarize keeps to 3–7 day
          installation timelines even in districts far from a central warehouse.
        </p>
        <TextLink href={anchor(SECTION_IDS.assessment)}>Book a site visit in my area</TextLink>
      </Container>
    </Section>
  );
}
