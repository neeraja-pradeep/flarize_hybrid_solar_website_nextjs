import Image from 'next/image';
import { anchor, SECTION_IDS } from '@/shared/config/site';
import { cn } from '@/shared/lib/cn';
import { Container } from '@/ui/container';
import { Icon } from '@/ui/icon';
import { Section } from '@/ui/section';
import { TextLink } from '@/ui/text-link';
import { TYPE } from '@/ui/typography';
import type { LifeMoment } from '../schemas/content.schema';

/** Yellow "Life with hybrid solar" story block with the family photo. */
export function LifeSection({ moments }: { moments: LifeMoment[] }) {
  return (
    <Section id={SECTION_IDS.life} aria-labelledby="life-h">
      <Container>
        <div className="grid grid-cols-2 items-end gap-8 overflow-hidden rounded-3xl bg-yellow pt-16 pr-6 pl-16 max-nav:pt-12 max-nav:pl-12 max-lg:grid-cols-1 max-lg:px-8 max-lg:pt-10 max-md:rounded-2xl max-md:px-5 max-md:pt-8">
          <div className="pb-16 max-lg:pb-0">
            <p className={cn(TYPE.eyebrow, 'mb-4 text-ink')}>Life with hybrid solar</p>
            <h2 id="life-h" className={TYPE.h2}>
              Power cuts shouldn’t interrupt family life.
            </h2>
            <p className="mt-4 mb-7 text-intro text-ink">
              With hybrid solar, your fans, lights, fridge and Wi-Fi keep running.
            </p>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3 max-nav:grid-cols-1 max-lg:grid-cols-2 max-md:grid-cols-1">
              {moments.map((moment) => (
                <li key={moment.id} className="group flex items-start gap-3 py-2">
                  <span className="flex size-11 flex-none items-center justify-center rounded-full bg-white text-teal transition-[scale] duration-250 ease-standard group-hover:scale-108">
                    <Icon name={moment.icon} size={22} />
                  </span>
                  <div>
                    <b className="block text-base font-semibold text-ink">{moment.title}</b>
                    <span className="mt-0.5 block text-sm text-ink">{moment.body}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-ink">
              Backup time depends on your battery size and the appliances you choose.
            </p>
          </div>
          <div className="relative self-end max-lg:mx-auto max-lg:w-full max-lg:max-w-[560px]">
            <p className="absolute top-0 left-0 z-2 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-raised max-md:static max-md:mb-3">
              <span className="flex size-9 flex-none items-center justify-center rounded-full bg-teal text-white">
                <Icon name="bolt" size={18} />
              </span>
              <span>
                <b className="block text-base leading-5 font-semibold text-ink">Power cut at 8 pm</b>
                <span className="block text-sm text-n600">Fans, lights and fridge still running</span>
              </span>
            </p>
            <Image
              src="/images/family.webp"
              width={1200}
              height={715}
              sizes="(max-width: 1023px) min(560px, 100vw), 620px"
              alt="A mother, father and daughter smiling together over a tablet in a warmly lit living room"
              className="aspect-[1200/715] w-full"
            />
          </div>
        </div>
        <p className="mx-auto mt-10 flex max-w-[958px] flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-xl bg-sand px-5 py-2.5 text-center text-ink max-md:flex-col max-md:gap-0 max-md:px-4 max-md:py-3">
          <span>Wondering how many hours your home would run on battery?</span>
          <TextLink href={anchor(SECTION_IDS.assessment)}>Estimate my backup time</TextLink>
        </p>
      </Container>
    </Section>
  );
}
