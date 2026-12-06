import type { Metadata } from 'next';
import { SEO_DATA_51 } from '@/data/seoData51';
import MsmeBenefitsClient from './MsmeBenefitsClient';

const config = SEO_DATA_51['services/msme-benefits'];

export const metadata: Metadata = {
  title: {
    absolute: config.title,
  },
  description: config.description,
  alternates: {
    canonical: config.canonical,
  },
  openGraph: {
    title: config.title,
    description: config.description,
    url: config.url,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: config.title,
    description: config.description,
  },
};

export default function MsmeBenefitsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(config.jsonLd) }}
      />
      <MsmeBenefitsClient />
    </>
  );
}
