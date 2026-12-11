import { UpgradeLeadForm } from '@/features/leads';
import { PowerFlowDiagram } from '@/features/power-flow';
import { flarizePage, SECTION_IDS } from '@/shared/config/site';
import { Container } from '@/ui/container';
import { Section } from '@/ui/section';
import { SectionHeader } from '@/ui/section-header';
import { TYPE } from '@/ui/typography';

/** Power-flow explainer plus the on-grid upgrade banner. */
export function HowItWorksSection() {
  return (
    <Section id={SECTION_IDS.howItWorks} aria-labelledby="how-h">
      <Container>
        <SectionHeader
          id="how-h"
          title="How your home stays powered, day and night."
          intro="Sunlight powers your day, the battery carries your evening and the grid steps in only when needed. Pick a moment of the day."
        />
        <PowerFlowDiagram />
        <div
          id={SECTION_IDS.upgrade}
          className="mt-head-gap grid grid-cols-[minmax(0,1fr)_minmax(0,420px)] items-center gap-12 rounded-2xl bg-yellow p-10 max-lg:grid-cols-1 max-lg:gap-7 max-lg:p-8 max-md:px-5 max-md:py-6"
        >
          <div className="flex flex-col gap-3 text-ink">
            <h3 className={TYPE.h3}>Already have on-grid solar? Add backup without starting over.</h3>
            <p>
              In most homes we keep your panels and change the inverter and add a battery. Our engineer checks what
              can be reused before quoting.{' '}
              <a href={flarizePage('solutions/solar-upgrade')} className="font-semibold underline underline-offset-3">
                How solar upgrades work
              </a>
            </p>
          </div>
          <div>
            <UpgradeLeadForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
