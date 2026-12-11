import type { Metadata } from 'next';
import { getHybridFaqs } from '@/features/faq/server/faq.queries';
import {
  AssessmentSection,
  BenefitsSection,
  DecideSection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  HowItWorksSection,
  LifeSection,
  ProjectsSection,
  ServiceAreaSection,
  StatsSection,
  SupportSection,
} from '@/features/hybrid-solar';
import {
  getCompanyStats,
  getHybridBenefits,
  getHybridProjects,
  getLifeMoments,
  getServiceArea,
  getSupportServices,
  getSystemComparison,
} from '@/features/hybrid-solar/server/content.queries';

const TITLE = 'Hybrid solar for Kerala homes';
const DESCRIPTION =
  'Hybrid solar for Kerala homes: lower bills and backup for fans, lights, fridge and Wi-Fi through KSEB power cuts. Check if hybrid suits your home and book a free site visit.';
const SOCIAL_DESCRIPTION =
  'Lower bills and backup through KSEB power cuts. Free site visit, three reviewed options, no obligation.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { title: `${TITLE} | Flarize`, description: SOCIAL_DESCRIPTION, url: '/' },
  twitter: { title: `${TITLE} | Flarize`, description: SOCIAL_DESCRIPTION },
};

export default async function HybridSolarPage() {
  const [stats, benefits, moments, comparison, projects, services, faqs, serviceArea] = await Promise.all([
    getCompanyStats(),
    getHybridBenefits(),
    getLifeMoments(),
    getSystemComparison(),
    getHybridProjects(),
    getSupportServices(),
    getHybridFaqs(),
    getServiceArea(),
  ]);

  return (
    <>
      <HeroSection />
      <StatsSection stats={stats} />
      <BenefitsSection benefits={benefits} />
      <LifeSection moments={moments} />
      <HowItWorksSection />
      <DecideSection comparison={comparison} />
      <ProjectsSection projects={projects} />
      <SupportSection services={services} />
      <AssessmentSection />
      <FaqSection faqs={faqs} />
      <FinalCtaSection />
      <ServiceAreaSection area={serviceArea} />
    </>
  );
}
