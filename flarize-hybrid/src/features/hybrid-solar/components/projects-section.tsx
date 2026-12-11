import Image from 'next/image';
import { anchor, flarizePage, SECTION_IDS } from '@/shared/config/site';
import { ButtonLink } from '@/ui/button-link';
import { Container } from '@/ui/container';
import { Section } from '@/ui/section';
import { SectionHeader } from '@/ui/section-header';
import { TextLink } from '@/ui/text-link';
import { TYPE } from '@/ui/typography';
import type { Project } from '../schemas/content.schema';

const MONTH_YEAR = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** "2026-05" → "May 2026" */
const formatInstalledOn = (yearMonth: string): string => MONTH_YEAR.format(new Date(`${yearMonth}-01T00:00:00Z`));

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <Section id={SECTION_IDS.projects} aria-labelledby="pr-h">
      <Container>
        <SectionHeader
          id="pr-h"
          title="Real Kerala homes, living with hybrid solar."
          intro="Real installations across Alappuzha district, photographed on site."
        />
        <ul className="grid grid-cols-3 gap-8 max-lg:grid-cols-1 max-lg:gap-5">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-card inset-ring inset-ring-n200 transition-[translate,box-shadow] duration-250 ease-standard hover:-translate-y-1 hover:shadow-card-hover max-lg:flex-row max-md:flex-col"
            >
              <Image
                src={project.image.src}
                width={project.image.width}
                height={project.image.height}
                alt={project.image.alt}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 44vw, 410px"
                className="aspect-4/3 w-full bg-n100 object-cover max-lg:aspect-auto max-lg:min-h-full max-lg:w-[44%] max-md:aspect-4/3 max-md:min-h-0 max-md:w-full"
              />
              <div className="flex flex-col gap-2 p-6 max-lg:justify-center max-md:p-5">
                <h3 className={TYPE.h3}>{project.location}</h3>
                <p className={TYPE.small}>Installed {formatInstalledOn(project.installedOn)}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <ButtonLink href={anchor(SECTION_IDS.assessment)}>Book a site visit for my home</ButtonLink>
          <TextLink href={flarizePage('projects')}>See all projects</TextLink>
        </div>
      </Container>
    </Section>
  );
}
