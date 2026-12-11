import { Fragment } from 'react';
import { flarizePage, SECTION_IDS } from '@/shared/config/site';
import { cn } from '@/shared/lib/cn';
import { Container } from '@/ui/container';
import { Icon } from '@/ui/icon';
import { Section } from '@/ui/section';
import { SectionHeader } from '@/ui/section-header';
import { TextLink } from '@/ui/text-link';
import { TYPE } from '@/ui/typography';
import type { SupportService } from '../schemas/content.schema';

const TONES: Record<SupportService['tone'], { card: string; badge: string }> = {
  lemon: { card: 'bg-lemon', badge: 'bg-butter text-orange' },
  mint: { card: 'bg-mint', badge: 'bg-teal-light text-teal' },
  leaf: { card: 'bg-leaf', badge: 'bg-leaf-strong text-green-deep' },
  peach: { card: 'bg-peach', badge: 'bg-peach-strong text-orange' },
};

/** "We stay with you after the installers leave." */
export function SupportSection({ services }: { services: SupportService[] }) {
  return (
    <Section id={SECTION_IDS.support} aria-labelledby="su-h">
      <Container>
        <SectionHeader
          id="su-h"
          eyebrow="Post-installation support"
          title="We stay with you after the installers leave."
          intro="A battery system needs someone watching it. Flarize is your single point of contact for the life of the system."
        />
        <ul className="grid grid-cols-4 gap-8 max-xl:grid-cols-2 max-xl:gap-6 max-md:grid-cols-1 max-md:gap-4">
          {services.map((service) => {
            const tone = TONES[service.tone];
            return (
              <li
                key={service.id}
                className={cn(
                  'flex flex-col items-center gap-3.5 rounded-2xl px-6 py-8 text-center transition-[translate,box-shadow] duration-250 ease-standard hover:-translate-y-1 hover:shadow-tile-hover',
                  tone.card,
                )}
              >
                <span className={cn('flex size-[60px] items-center justify-center rounded-full', tone.badge)}>
                  <Icon name={service.icon} size={26} />
                </span>
                <h3 className={TYPE.h3}>{service.title}</h3>
                <p className="text-base text-n800 max-md:text-sm/[22px]">
                  {service.lines.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 ? <br /> : null}
                      {line}
                    </Fragment>
                  ))}
                </p>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-7">
          <TextLink href={flarizePage('solar-care-plans')}>Explore Solar Care Plans</TextLink>
          <TextLink href={flarizePage('solar-warranty')}>Read warranty terms</TextLink>
          <TextLink href={flarizePage('solar-services')}>All solar services</TextLink>
        </p>
      </Container>
    </Section>
  );
}
