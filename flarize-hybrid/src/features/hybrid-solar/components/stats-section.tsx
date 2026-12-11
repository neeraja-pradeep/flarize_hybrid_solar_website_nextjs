import { AccentedText } from '@/ui/accented-text';
import { Container } from '@/ui/container';
import { Section } from '@/ui/section';
import type { Stat } from '../schemas/content.schema';

export function StatsSection({ stats }: { stats: Stat[] }) {
  return (
    <Section aria-label="Flarize in numbers">
      <Container>
        <ul className="grid grid-cols-4 max-lg:grid-cols-2 max-lg:gap-y-10">
          {stats.map((stat) => (
            <li
              key={stat.id}
              className="group flex flex-col gap-6 px-8 not-first:border-l not-first:border-n200 max-xl:px-6 max-lg:nth-3:border-l-0 max-md:gap-3 max-md:px-4 max-md:odd:pl-0"
            >
              <p className="text-sm font-semibold text-teal uppercase max-md:min-h-9 max-md:text-xs/[18px]">
                {stat.label}
              </p>
              <p className="text-stat font-bold text-ink transition-colors duration-250 ease-standard group-hover:text-teal max-md:text-[36px]">
                {stat.value}
              </p>
              <p className="text-base font-medium text-ink max-md:text-sm">
                <AccentedText {...stat.description} />
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
