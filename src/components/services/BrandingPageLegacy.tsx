import type { Metadata } from 'next';
import { SEO_DATA_51 } from '@/data/seoData51';
import BrandingClient from './BrandingClientLegacy';

const config = SEO_DATA_51['services/branding'];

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

export default function BrandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(config.jsonLd) }}
      />
      <BrandingClient />
    </>
  );
}
