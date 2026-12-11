import { CallbackForm } from '@/features/leads';
import { COMPANY, CONTACT } from '@/shared/config/site';
import { whatsappUrl } from '@/shared/lib/whatsapp';
import { Container } from '@/ui/container';
import { Icon } from '@/ui/icon';
import { FOOTER_NAV } from '../navigation';
import { CopyrightYear } from './copyright-year';
import { Wordmark } from './wordmark';

const CONTACT_LINK = 'inline-flex min-h-11 items-center gap-2 font-semibold text-teal no-underline hover:text-ink';

/** Teal footer with the call-back form, brand card and link columns (DS SiteFooter). */
export function SiteFooter() {
  return (
    <footer className="rounded-t-3xl bg-footer-glow pt-16 pb-8 text-white max-md:pt-10 max-md:pb-6">
      <Container>
        <div className="flex items-center justify-between gap-12 pb-14 max-lg:flex-col max-lg:items-stretch max-lg:gap-7 max-lg:pb-10">
          <div>
            <h2 className="text-[clamp(36px,5vw,64px)] leading-[1.05] font-bold text-white">
              Ready to go
              <br />
              hybrid with us?
            </h2>
            <p className="mt-3 text-base text-n300">
              Leave your number. An engineer calls you back within 12 working hours.
            </p>
          </div>
          <CallbackForm />
        </div>
        <div className="flex items-start justify-between gap-14 rounded-2xl bg-white p-10 text-n800 max-xl:flex-col max-xl:gap-10 max-md:px-5 max-md:py-6">
          <div className="flex max-w-[407px] flex-col gap-3.5 max-xl:max-w-none">
            <Wordmark className="text-[32px]" />
            <p>
              Flarize, powered by Golden Ray, brings accessible solar energy to Kerala homes. Our mission is to put you
              in charge of your own power.
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              <li>
                <a href={CONTACT.phoneHref} className={CONTACT_LINK}>
                  <Icon name="phone" size={20} />
                  {CONTACT.phoneLabel}
                </a>
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener" className={CONTACT_LINK}>
                  <Icon name="whatsapp" size={20} />
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
          <nav
            aria-label="Footer"
            className="flex gap-12 max-xl:grid max-xl:w-full max-xl:grid-cols-4 max-xl:gap-6 max-md:grid-cols-2 max-md:gap-y-7"
          >
            {FOOTER_NAV.map((column) => (
              <div key={column.title} className="flex min-w-32 flex-col gap-1 max-xl:min-w-0 max-md:gap-0">
                <p className="mb-2 text-base font-semibold text-ink">{column.title}</p>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex min-h-9 items-center text-base/6 text-n800 no-underline hover:text-teal hover:underline hover:underline-offset-3 max-md:min-h-11 max-md:text-[14px]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="mt-7 text-center text-sm text-white/72">
          © <CopyrightYear /> {COMPANY.legalName}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
