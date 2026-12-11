import { anchor, SECTION_IDS } from '@/shared/config/site';
import { cn } from '@/shared/lib/cn';
import { ButtonLink } from '@/ui/button-link';
import { Container } from '@/ui/container';
import { Icon } from '@/ui/icon';
import { Section } from '@/ui/section';
import { SectionHeader } from '@/ui/section-header';
import { TYPE } from '@/ui/typography';
import type { Benefit } from '../schemas/content.schema';

const RAISED = 'bg-white shadow-float -translate-y-1.5';

/** "One upgrade, three ways everyday life gets easier." */
export function BenefitsSection({ benefits }: { benefits: Benefit[] }) {
  return (
    <Section aria-labelledby="rs-h" className="bg-cream-glow">
      <Container>
        <SectionHeader
          id="rs-h"
          title="One upgrade, three ways everyday life gets easier."
          intro="Built for Kerala homes where an evening power cut can mean a dark house, a silent fan and a warming fridge."
        />
        <ul className="group/benefits grid grid-cols-3 items-center gap-8 max-lg:mx-auto max-lg:max-w-[560px] max-lg:grid-cols-1 max-lg:gap-2">
          {benefits.map((benefit) => (
            <li
              key={benefit.id}
              className={cn(
                'flex flex-col items-center gap-3.5 rounded-2xl px-7 py-10 text-center transition-[background-color,box-shadow,translate] duration-320 ease-standard',
                'hover:bg-white hover:shadow-float hover:-translate-y-1.5',
                benefit.isFeatured &&
                  `${RAISED} group-hover/benefits:[&:not(:hover)]:translate-y-0 group-hover/benefits:[&:not(:hover)]:bg-transparent group-hover/benefits:[&:not(:hover)]:shadow-none`,
                'max-lg:translate-y-0 max-lg:bg-transparent max-lg:p-6 max-lg:shadow-none max-lg:hover:translate-y-0 max-lg:hover:bg-transparent max-lg:hover:shadow-none',
              )}
            >
              <span className="flex size-16 items-center justify-center rounded-full bg-teal text-white">
                <Icon name={benefit.icon} size={28} />
              </span>
              <h3 className={TYPE.h3}>{benefit.title}</h3>
              <p className="text-base text-n800 max-md:text-sm/[22px]">{benefit.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <ButtonLink href={anchor(SECTION_IDS.fit)} variant="outline">
            Check if hybrid suits my home
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
