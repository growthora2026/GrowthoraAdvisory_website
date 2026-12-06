import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { Suspense } from 'react';
import { ALL_INSIGHTS } from '@/data/insightsData';
import { INSIGHTS } from '@/lib/site';
import { SEO_DATA_51 } from '@/data/seoData51';
import InsightsClient from '../InsightsClient';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return ALL_INSIGHTS.map((item: any) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const seoKey = `growthora-insights/${slug}`;
  const seoData = SEO_DATA_51[seoKey];

  const article = ALL_INSIGHTS.find((item: any) => item.slug === slug) || INSIGHTS.find((item: any) => item.slug === slug);

  if (!article && !seoData) {
    return {
      title: {
        absolute: 'Growthora Insights | Knowledge & Advisory Hub',
      },
      description: 'Expert insights on MSME government schemes, subsidies, business funding and registrations in India.',
    };
  }

  const title = seoData ? seoData.title : ((article as any)?.title || 'Growthora Insights');
  const description = seoData ? seoData.description : ((article as any)?.description || (article as any)?.summary || '');
  const canonical = seoData ? seoData.canonical : `https://growthoraadvisory.com/growthora-insights/${slug}`;

  const rawImage = (article as any)?.image || (article as any)?.bannerImage?.url || '/services/card_reg_pvt_ltd.jpg';
  const imageUrl = rawImage.startsWith('http')
    ? rawImage
    : `https://growthoraadvisory.com${rawImage}`;

  return {
    title: {
      absolute: title,
    },
    description: description,
    keywords: [(article as any)?.category || 'Insights', (article as any)?.badge || 'Business', 'MSME', 'Startup', 'India Business', 'Funding', 'Compliance'],
    alternates: { canonical: canonical },
    openGraph: {
      title: title,
      description: description,
      type: 'article',
      url: canonical,
      publishedTime: (article as any)?.date || (article as any)?.datePublished,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: [imageUrl],
    },
  };
}

export default async function InsightSlugPage({ params }: Props) {
  const { slug } = await params;
  const article = ALL_INSIGHTS.find((item: any) => item.slug === slug) || INSIGHTS.find((item: any) => item.slug === slug);
  const seoKey = `growthora-insights/${slug}`;
  const seoData = SEO_DATA_51[seoKey];

  if (!article && !seoData) {
    redirect('/growthora-insights');
  }

  return (
    <>
      {seoData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(seoData.jsonLd) }}
        />
      )}
      <Suspense fallback={<div style={{ minHeight: '80vh', background: '#FAF9F6' }} />}>
        <InsightsClient initialSlug={slug} />
      </Suspense>
    </>
  );
}
