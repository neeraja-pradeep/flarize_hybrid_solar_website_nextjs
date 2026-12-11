import { FaqAccordion, FaqJsonLd, type FaqItem } from '@/features/faq';
import { SECTION_IDS, WHATSAPP_ENQUIRY_TEXT } from '@/shared/config/site';
import { whatsappUrl } from '@/shared/lib/whatsapp';
import { ButtonLink } from '@/ui/button-link';
import { Container } from '@/ui/container';
import { Section } from '@/ui/section';
import { TYPE } from '@/ui/typography';

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <Section id={SECTION_IDS.faq} aria-labelledby="faq-h">
      <Container className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-[60px] max-lg:grid-cols-1 max-lg:gap-10">
        <div className="flex flex-col gap-5">
          <h2 id="faq-h" className={TYPE.h2}>
            Have any questions?
          </h2>
          <p className={TYPE.intro}>
            Straight answers on backup, batteries, subsidy and KSEB rules. No obligations, just clarity.
          </p>
          <div className="mt-2 flex flex-col gap-3.5 rounded-2xl bg-white p-6 inset-ring inset-ring-n200 transition-shadow duration-250 ease-standard hover:shadow-panel-hover hover:inset-ring-teal-light">
            <p className={TYPE.h3}>Talk to an engineer, not a salesperson.</p>
            <p>Send a photo of your KSEB bill and your roof. We reply with an honest view on hybrid versus on-grid.</p>
            <ButtonLink href={whatsappUrl(WHATSAPP_ENQUIRY_TEXT)} variant="outline" isFullWidth>
              Message us on WhatsApp
            </ButtonLink>
          </div>
        </div>
        <FaqAccordion items={faqs} />
      </Container>
      <FaqJsonLd items={faqs} />
    </Section>
  );
}
