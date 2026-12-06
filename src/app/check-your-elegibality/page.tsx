import type { Metadata } from 'next';
import EligibilityChecker from '@/components/eligibility/EligibilityChecker';
import { SITE } from '@/lib/site';
import '@/styles/suchna.css';

export const metadata: Metadata = {
  title: 'Check Your Company Scheme Eligibility | MSME & Startup Grants | Growthora',
  description:
    'Free government scheme eligibility checker for Indian MSMEs, startups, and companies. Instantly check eligibility across 100+ Central and State subsidy schemes (PMEGP, Mudra, CGTMSE, SISFS, ZED).',
  alternates: {
    canonical: `${SITE.url}/check-your-elegibality`,
  },
  openGraph: {
    title: 'Check Your Company Scheme Eligibility | Growthora',
    description:
      'Check which government schemes, grants, and subsidies your enterprise qualifies for. Free instant score, actionable readiness roadmap, and application filing assistance.',
    url: `${SITE.url}/check-your-elegibality`,
    type: 'website',
  },
};

const eligibilityJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Growthora Government Scheme Eligibility Checker',
  url: 'https://growthoraadvisory.com/check-your-elegibality',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'All',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'INR',
  },
  description:
    'Free instant eligibility checker for Indian companies, startups, and MSMEs across 100+ verified Central & State government schemes.',
};

export default function CheckYourEligibilityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eligibilityJsonLd) }}
      />
      <main>
        <EligibilityChecker />
      </main>
    </>
  );
}

