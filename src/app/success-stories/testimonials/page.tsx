import type { Metadata } from 'next';
import AllTestimonialsPage from '@/components/success-stories/AllTestimonialsPage';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Client Testimonials & Video Success Stories | Growthora',
  description:
    'Watch verified Growthora client testimonials and video success stories from entrepreneurs across India.',
  alternates: {
    canonical: `${SITE.url}/success-stories/testimonials`,
  },
  openGraph: {
    title: 'Client Testimonials & Video Success Stories | Growthora',
    description:
      'Watch verified Growthora client testimonials and video success stories from entrepreneurs across India.',
    url: `${SITE.url}/success-stories/testimonials`,
    type: 'website',
  },
};

export default function TestimonialsPage() {
  return <AllTestimonialsPage />;
}
