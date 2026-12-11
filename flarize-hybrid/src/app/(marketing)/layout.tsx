import { SiteFooter, SiteHeader } from '@/features/site-shell';
import { anchor, SECTION_IDS } from '@/shared/config/site';

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href={anchor(SECTION_IDS.main)}
        className="absolute -top-20 left-4 z-90 rounded-lg bg-teal px-5 py-3 font-semibold text-white no-underline focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id={SECTION_IDS.main}>{children}</main>
      <SiteFooter />
    </>
  );
}
