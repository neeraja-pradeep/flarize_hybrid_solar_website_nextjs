import { HeroLeadForm } from '@/features/leads';
import { anchor, SECTION_IDS } from '@/shared/config/site';
import { ButtonLink } from '@/ui/button-link';
import { ButtonRow } from '@/ui/button-row';
import { Container } from '@/ui/container';
import { TYPE } from '@/ui/typography';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-glow">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-grid" />
      <Container className="relative grid grid-cols-[minmax(0,1fr)_468px] items-center gap-[60px] py-16 max-xl:grid-cols-[minmax(0,1fr)_420px] max-xl:gap-10 max-nav:grid-cols-1 max-nav:items-start max-md:gap-8 max-md:pt-8 max-md:pb-12">
        <div className="flex min-w-0 flex-col gap-6 max-md:gap-4">
          <h1 className="flex flex-col gap-6 max-md:gap-4">
            <span className={TYPE.eyebrow}>Hybrid solar: a home upgrade for Kerala families</span>
            <span className="block max-w-[754px] text-h1 font-semibold text-balance text-ink">
              Upgrade the way you live.
              <br />
              <span className={TYPE.accent}>Power when you need it.</span>
            </span>
          </h1>
          <p className="max-w-[724px] text-lead text-n800">
            Calmer evenings, fans that keep turning and a fridge that stays cold, even through KSEB power cuts. A
            hybrid solar system also lowers your electricity bill, so your home is more comfortable and less dependent
            on the grid.
          </p>
          <ButtonRow className="mt-3">
            <ButtonLink href={anchor(SECTION_IDS.fit)}>Upgrade to Hybrid</ButtonLink>
            <ButtonLink href={anchor(SECTION_IDS.life)} variant="outline">
              A day with hybrid
            </ButtonLink>
          </ButtonRow>
        </div>
        <HeroLeadForm />
      </Container>
    </section>
  );
}
