import type { Metadata } from 'next';
import { SEO_DATA_51 } from '@/data/seoData51';
import ValuationClient from './ValuationClient';

const pageSeo = SEO_DATA_51['services/valuation'];

export const metadata: Metadata = {
  title: {
    absolute: pageSeo.title,
  },
  description: pageSeo.description,
  alternates: {
    canonical: pageSeo.canonical,
  },
  openGraph: {
    title: pageSeo.title,
    description: pageSeo.description,
    url: pageSeo.canonical,
    siteName: 'Growthora',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageSeo.title,
    description: pageSeo.description,
  },
};

export default function ValuationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSeo.jsonLd) }}
      />
      <ValuationClient />
    </>
  );
}
