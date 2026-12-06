import type { Metadata } from 'next';
import EligibilityChecker from '@/components/eligibility/EligibilityChecker';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Government Scheme Eligibility & Readiness Checker | Growthora',
  description:
    'Free AI-assisted deterministic eligibility assessment for Indian MSMEs, startups, and manufacturers across 100+ Central and State subsidy schemes (PMEGP, Mudra, CGTMSE, ZED).',
  alternates: {
    canonical: `${SITE.url}/Growthora-eligiblitychecker`,
  },
  openGraph: {
    title: 'Government Scheme Eligibility & Readiness Checker | Growthora',
    description:
      'Check your business eligibility across 100+ verified Indian Government schemes. Instant score, quick wins roadmap, and expert application assistance.',
    url: `${SITE.url}/Growthora-eligiblitychecker`,
    type: 'website',
  },
};

export default function GrowthoraEligibilityCheckerPage() {
  return (
    <main>
      <EligibilityChecker />
    </main>
  );
}
