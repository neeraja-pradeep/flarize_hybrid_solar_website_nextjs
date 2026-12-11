import { anchor, FLARIZE_URL, SECTION_IDS } from '@/shared/config/site';
import { whatsappUrl } from '@/shared/lib/whatsapp';
import { ButtonLink } from '@/ui/button-link';
import { Container } from '@/ui/container';
import { DesktopNav } from './desktop-nav';
import { MobileMenu } from './mobile-menu';
import { Wordmark } from './wordmark';

/** Sticky site header (DS SiteHeader). */
export function SiteHeader() {
  const whatsappHref = whatsappUrl();
  return (
    <header id={SECTION_IDS.top} className="sticky top-0 z-50 bg-white shadow-[0_1px_0_var(--color-n200)]">
      <Container className="flex h-header items-center justify-between gap-6">
        <div className="flex items-center gap-12">
          <Wordmark href={`${FLARIZE_URL}/`} />
          <DesktopNav />
        </div>
        <div className="flex items-center gap-3">
          <ButtonLink href={whatsappHref} variant="outline" size="compact" className="max-nav:hidden">
            WhatsApp us
          </ButtonLink>
          <ButtonLink
            href={anchor(SECTION_IDS.assessment)}
            size="compact"
            className="max-md:px-3.5 max-md:text-sm max-xs:px-2.5 max-xs:text-[13px]"
          >
            Book free site visit
          </ButtonLink>
          <MobileMenu whatsappHref={whatsappHref} />
        </div>
      </Container>
    </header>
  );
}
