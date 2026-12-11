import { anchor, flarizePage, SECTION_IDS, WHATSAPP_ENQUIRY_TEXT } from '@/shared/config/site';
import { whatsappUrl } from '@/shared/lib/whatsapp';
import { ButtonLink } from '@/ui/button-link';
import { ButtonRow } from '@/ui/button-row';
import { Container } from '@/ui/container';
import { Section } from '@/ui/section';
import { TextLink } from '@/ui/text-link';
import { TYPE } from '@/ui/typography';

const FURTHER_READING = [
  { label: 'Solar upgrades', path: 'solutions/solar-upgrade' },
  { label: 'Battery guide', path: 'battery-guide' },
  { label: 'Inverter comparison', path: 'inverter-comparison' },
  { label: 'Solar warranty', path: 'solar-warranty' },
  { label: 'Solar services', path: 'solar-services' },
];

export function FinalCtaSection() {
  return (
    <Section aria-labelledby="cta-h">
      <Container className="flex flex-col items-center gap-6 text-center">
        <h2 id="cta-h" className={TYPE.h2}>
          Ready to upgrade the way you live?
        </h2>
        <p className={`${TYPE.intro} max-w-[760px]`}>
          We’re not just helping people install solar. We’re helping them upgrade the way they live. Tell us about your
          home and the appliances you can’t do without, and our solar engineers will size the right hybrid system for
          your family and show you three reviewed options.
        </p>
        <ButtonRow className="mt-2 justify-center">
          <ButtonLink href={anchor(SECTION_IDS.assessment)}>Get my free hybrid assessment</ButtonLink>
          <ButtonLink href={whatsappUrl(WHATSAPP_ENQUIRY_TEXT)} variant="outline">
            Message us on WhatsApp
          </ButtonLink>
        </ButtonRow>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-6 text-n600 max-md:gap-x-4">
          <span>Keep reading:</span>
          {FURTHER_READING.map((link) => (
            <TextLink key={link.path} href={flarizePage(link.path)}>
              {link.label}
            </TextLink>
          ))}
        </p>
      </Container>
    </Section>
  );
}
