// Growthora Official Blog Dataset Fallback

export interface BlogPostData {
  id?: string;
  slug: string;
  title: string;
  category: string;
  date?: string;
  datePublished?: string;
  author?: string;
  readTime?: string;
  featured?: boolean;
  image?: string;
  bannerImage?: {
    url?: string;
    alt?: string;
    title?: string;
  };
  summary?: string;
  description?: string;
  link?: string;
  tags?: string[];
}

export const BLOG_POSTS: BlogPostData[] = [
  {
    id: 'blog-1',
    slug: 'make-in-india-2-0',
    title: 'Make in India 2.0: The 27 Priority Sectors and What They Mean for MSMEs',
    category: 'Government Scheme',
    date: '1 October 2026',
    author: 'GrowthOra',
    readTime: '7 min read',
    featured: true,
    image: '/images/insights/msme-innovative-scheme-banner.jpg',
    description: 'Explore the 27 priority sectors under Make in India 2.0 and the key financial, infrastructure, and policy incentives available for manufacturing MSMEs and startups.',
    link: '/blog/make-in-india-2-0'
  },
  {
    id: 'blog-2',
    slug: 'ai-startup-in-india-2026-guide-for-founders',
    title: 'AI Startup in India 2026: A Practical Guide for Founders',
    category: 'Startup Schemes',
    date: '23 September 2026',
    author: 'Growthora',
    readTime: '5 min read',
    featured: false,
    image: '/images/insights/100-crore-business-roadmap-india.png',
    description: 'Step-by-step guide for artificial intelligence startups navigating IP, funding, infrastructure grants, and government AI initiatives in India.',
    link: '/blog/ai-startup-in-india-2026-guide-for-founders'
  },
  {
    id: 'blog-3',
    slug: 'tide-2-0-scheme-funding-eligibility-apply',
    title: 'TIDE 2.0 Scheme: Funding, Eligibility and How to Apply',
    category: 'Government Scheme',
    date: '14 September 2026',
    author: 'Growthora',
    readTime: '7 min read',
    featured: false,
    image: '/images/insights/msme-subsidy-schemes-india-2026.jpg',
    description: 'How tech startups can leverage MeitY TIDE 2.0 grants for prototyping, validation, and commercialization through premier incubation centers.',
    link: '/blog/tide-2-0-scheme-funding-eligibility-apply'
  },
  {
    id: 'blog-4',
    slug: 'government-loan-for-startup-schemes-apply-2026',
    title: 'Government Loan for Startup: Schemes & How to Apply (2026)',
    category: 'Government Schemes',
    date: '3 September 2026',
    author: 'Raj Garg',
    readTime: '8 min read',
    featured: false,
    image: '/images/insights/cgtmse-eligibility-2026.jpg',
    description: 'Complete guide to collateral-free startup loans, CGTMSE coverage, Mudra Yojana, and low-interest bank schemes for Indian entrepreneurs.',
    link: '/blog/government-loan-for-startup-schemes-apply-2026'
  },
  {
    id: 'blog-5',
    slug: 'ramp-programme-msme-performance-enhancement',
    title: 'RAMP Programme: Raising and Accelerating MSME Performance',
    category: 'Government Scheme',
    date: '25 August 2026',
    author: 'Growthora',
    readTime: '6 min read',
    featured: false,
    image: '/images/insights/msme-business-loan-10-lakh.png',
    description: 'Detailed overview of the World Bank-assisted RAMP scheme designed to strengthen MSME market access, technology, and governance.',
    link: '/blog/ramp-programme-msme-performance-enhancement'
  },
  {
    id: 'blog-6',
    slug: 'scaling-msme-revenue-playbook-india',
    title: 'Scaling Your MSME from 1 Cr to 10 Cr Revenue: A Playbook',
    category: 'Business Growth',
    date: '18 August 2026',
    author: 'Growthora',
    readTime: '9 min read',
    featured: false,
    image: '/images/insights/breaking-5-crore-revenue-plateau-india.jpg',
    description: 'Practical strategies for product expansion, team building, financial structuring, and institutional funding for Indian MSMEs.',
    link: '/blog/scaling-msme-revenue-playbook-india'
  }
];
