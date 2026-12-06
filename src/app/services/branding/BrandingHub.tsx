"use client";

import { ServiceHub } from "@/components/ServiceHub";

type SubService = {
  id: string;
  label: string;
  title: string;
  description: string;
  keyBenefits: string[];
  bestFor: string[];
  whatWeDo: string[];
  whyChoose: string[];
  extraSection?: { heading: string; items: string[] };
};

type ServiceGroup = {
  group: string;
  items: SubService[];
};

const BRANDING_DATA: ServiceGroup[] = [
  {
    group: "Logo Design",
    items: [
      {
        id: "logo-design",
        label: "Logo Design",
        title: "Logo Design",
        description:
          "A logo is the single most visible representation of your entire business identity - it communicates your values, quality, and personality in an instant. Growthora designs logos that are not just visually appealing, but strategically crafted to create instant brand recognition, communicate your unique business positioning, and remain timeless as your company grows into a major brand.",
        keyBenefits: [
          "Powerful First Impression Creation: A professionally designed logo instantly communicates quality, trust, and credibility",
          "Distinctive Brand Identity: A unique logo visually differentiates your business from every competitor in the market",
          "Universal Recognition Building: Consistent logo use across touchpoints creates the powerful brand recall customers respond to",
          "Scalable Visual Asset: Professional logos work flawlessly across all formats - digital, print, signage, merchandise, and packaging",
          "Professional Business Image: A polished logo signals serious, established business to customers, partners, and investors",
          "Brand Value Foundation: Your logo is the cornerstone asset upon which your entire brand equity is built over time",
        ],
        bestFor: ["New Startups", "Rebranding Businesses", "Personal Brands", "Agencies", "Growing Companies"],
        whatWeDo: [
          "Brand Identity Discovery Consultation: Understanding your business vision, values, target audience, and competitive landscape",
          "Custom Logo Concept Development: Creating multiple original logo concepts that reflect your unique brand personality",
          "Typography & Color System Design: Selecting fonts and color palettes that communicate your brand's character consistently",
          "Iterative Design Refinement: Refining concepts based on your feedback until the design perfectly represents your brand",
          "Brand Guideline Documentation: Delivering usage guidelines ensuring your logo is consistently applied across all materials",
        ],
        whyChoose: [
          "Your Logo Is Always Working For You: Every business card, email, website, and packaging impression reinforces your brand",
          "Professional Design Pays for Itself: Quality logos increase perceived value, allowing premium pricing and better client quality",
          "First Impressions Are Permanent: 50 milliseconds - that's how long customers take to form an impression of your brand visuals",
          "Consistency Creates Trust: A well-designed logo system creates the visual consistency that builds deep customer confidence",
          "Differentiates in Crowded Markets: In markets where products are similar, brand aesthetics drive customer preference and loyalty",
        ],
      },
    ],
  },
  {
    group: "Website Development",
    items: [
      {
        id: "website-development",
        label: "Website Development",
        title: "Website Development",
        description:
          "Your website is your most powerful and always-available business representative - working 24/7 to build credibility, educate prospects, and convert visitors into customers. Growthora develops modern, high-performance, mobile-first websites that don't just look impressive but are strategically architected to serve your specific business goals - whether that's generating leads, establishing authority, or selling products online.",
        keyBenefits: [
          "24/7 Business Presence: Your website operates continuously, generating leads and building credibility even when your office is closed",
          "Instant Credibility Establishment: A professional website immediately establishes your business as serious and trustworthy",
          "Lead Generation Engine: Well-designed websites with clear CTAs systematically convert visitor interest into qualified inquiries",
          "Mobile-First Customer Experience: Responsive design ensures perfect performance across all devices your customers use",
          "SEO Foundation Building: Properly structured websites create the technical foundation for strong organic search rankings",
          "Competitive Parity & Superiority: A superior website positions your business ahead of competitors in the digital-first buying journey",
        ],
        bestFor: ["Startups", "Service Businesses", "E-commerce Brands", "Agencies", "Corporate Companies"],
        whatWeDo: [
          "Website Strategy & Planning: Defining your website's goals, structure, user journeys, and conversion optimization strategy",
          "UI/UX Design & Prototyping: Creating intuitive, visually striking designs that guide users toward your business objectives",
          "Full-Stack Website Development: Building responsive, fast-loading websites using modern technology stacks",
          "Landing Page Development: Creating high-converting campaign landing pages for product launches and marketing campaigns",
          "Performance & Speed Optimization: Ensuring your website loads fast, ranks well, and delivers exceptional user experiences",
          "Ongoing Maintenance & Support: Providing regular updates, security patches, and technical support post-launch",
        ],
        whyChoose: [
          "Customers Judge Your Business by Your Website: In 2025, a poor website is equivalent to a dirty, unprofessional office",
          "Your Website Works While You Sleep: It's your only salesperson available around the clock, across every time zone",
          "Organic Traffic Is Free, High-Quality Revenue: A well-built website generates leads at dramatically lower cost than paid ads",
          "Digital-First Buying Has Made Websites Non-Negotiable: Over 70% of customers research online before any purchase decision",
          "A Great Website Scales With Your Business: Unlike physical assets, your website's capacity grows with minimal incremental cost",
        ],
      },
    ],
  },
  {
    group: "SEO",
    items: [
      {
        id: "seo",
        label: "SEO",
        title: "SEO (Search Engine Optimization)",
        description:
          "SEO (Search Engine Optimization) is the strategic discipline of positioning your website to rank prominently when potential customers search for your products or services on Google. Unlike paid advertising that stops when you stop spending, great SEO builds a compound, self-reinforcing organic presence that generates high-quality leads at decreasing cost over time - making it the highest ROI long-term digital investment for most businesses.",
        keyBenefits: [
          "Premium Google Search Positioning: Rank on Page 1 for high-intent keywords that your ideal customers are actively searching",
          "Compound Organic Traffic Growth: SEO improvements build upon each other, delivering increasing traffic without increasing spend",
          "Highest-Quality Lead Generation: Organic search visitors have explicit purchase intent - making them far more valuable than social media traffic",
          "Dramatically Reduced Customer Acquisition Cost: Organic traffic eliminates per-click costs that erode paid advertising margins",
          "Permanent Digital Asset Building: Unlike ads that disappear when paused, SEO rankings are a durable business asset",
          "Authority & Trust Signal: Top Google rankings communicate to customers that your business is the most credible in your category",
        ],
        bestFor: ["Local Service Businesses", "E-commerce Websites", "Startups", "Professional Service Firms", "Competitive Industries"],
        whatWeDo: [
          "Comprehensive Keyword Research: Identifying the highest-value search terms your target customers use to find businesses like yours",
          "Technical SEO Audit & Optimization: Fixing crawlability, indexing, site speed, schema markup, and Core Web Vitals issues",
          "On-Page SEO Implementation: Optimizing title tags, meta descriptions, header structure, and content for target keywords",
          "Content Strategy & Creation: Developing SEO-optimized content that ranks for target keywords and converts visitors to leads",
          "Link Building & Domain Authority Growth: Building high-quality backlinks that signal expertise and authority to Google",
          "Monthly Reporting & Strategy Refinement: Tracking rankings, traffic, and conversions with data-driven strategy adjustments",
        ],
        whyChoose: [
          "Paid Ads Stop When Budget Stops: SEO builds permanent rankings that continue delivering value indefinitely",
          "Google Processes 8.5 Billion Searches Daily: Your customers are actively searching for your solution - be there when they look",
          "Page 1 Gets 75% of All Clicks: If you're not on Page 1 for your key terms, you're essentially invisible to searching customers",
          "SEO Compounds Like Interest Over Time: Early investments continue delivering increasing returns for years into the future",
          "Organic Visitors Are Pre-Qualified Buyers: People who find you via search have explicitly expressed need - conversion rates are much higher",
        ],
      },
    ],
  },
  {
    group: "Social Media Marketing",
    items: [
      {
        id: "social-media-marketing",
        label: "Social Media Marketing",
        title: "Social Media Marketing",
        description:
          "Social Media Marketing transforms your brand's social presence from passive posting into an active, strategic customer acquisition and retention engine. Growthora creates data-driven social media strategies, produces high-quality content, and manages your presence across platforms to build genuine audience communities, drive consistent engagement, and convert followers into paying customers.",
        keyBenefits: [
          "Brand Awareness Amplification: Systematic content strategy builds your brand presence across millions of potential customers",
          "Direct Customer Relationship Building: Social media enables real-time, authentic conversations that build lasting customer loyalty",
          "Cost-Effective Reach at Scale: Social platforms provide access to precisely targeted audiences at far lower costs than traditional media",
          "Content as Compounding Asset: Quality social content builds an evergreen library that continues attracting customers over time",
          "Real-Time Market Intelligence: Social listening provides direct customer feedback that informs product and business decisions",
          "Purchase Intent Creation: Strategic content nurtures cold audiences into warm prospects ready to engage with your business",
        ],
        bestFor: ["B2C Brands", "Retail & Hospitality", "Service Businesses", "Startups", "Personal Brands"],
        whatWeDo: [
          "Social Media Strategy Development: Building a platform-specific content strategy aligned with your business goals and audience",
          "Content Calendar Planning: Creating structured monthly content plans that balance engagement, education, and promotion",
          "High-Quality Content Creation: Designing visually compelling posts, reels, stories, and carousel content for each platform",
          "Community Management: Actively monitoring, responding, and engaging with your audience to build genuine relationships",
          "Campaign Planning & Execution: Developing targeted campaigns for product launches, promotions, and brand awareness objectives",
          "Performance Analytics & Optimization: Tracking key metrics and continuously refining strategy based on engagement data",
        ],
        whyChoose: [
          "Your Customers Are Already on Social Media: 467 million Indians use social platforms - your brand needs to be where they spend time",
          "Social Proof Drives Purchase Decisions: Engaged social presence with positive comments creates powerful purchase confidence",
          "Content Marketing Reduces Sales Friction: Educated, engaged audiences convert at dramatically higher rates than cold prospects",
          "Algorithm-Driven Organic Reach: Quality content gets amplified by platform algorithms, delivering free exposure at scale",
          "Social Commerce Is Rapidly Growing: Direct product discovery and purchase journeys increasingly originate on social platforms",
        ],
        extraSection: {
          heading: "Platforms We Support",
          items: ["Instagram", "Facebook", "LinkedIn", "YouTube", "Twitter/X"],
        },
      },
    ],
  },
  {
    group: "Ads & Lead Generation",
    items: [
      {
        id: "ads-lead-generation",
        label: "Ads & Lead Generation",
        title: "Ads & Lead Generation",
        description:
          "Performance advertising and systematic lead generation are the fastest pathways to predictable, scalable customer acquisition. Growthora creates and manages targeted Google and Meta advertising campaigns engineered to deliver qualified prospects - not just clicks and impressions - directly into your sales funnel. We optimize every element of your advertising system for maximum lead quality and minimum cost per acquisition.",
        keyBenefits: [
          "Instant High-Intent Customer Reach: Paid ads put your business in front of customers actively searching for exactly what you offer",
          "Precisely Targeted Audience Delivery: Reach your ideal customer by demographics, interests, location, behavior, and search intent",
          "Predictable, Scalable Lead Volume: Performance advertising creates a reliable, repeatable lead generation system you can scale",
          "Measurable ROI Transparency: Every rupee spent is tracked against leads generated, cost per lead, and revenue attributed",
          "Rapid Market Testing: Quickly test new markets, messages, and offers without long development cycles",
          "Competitive Positioning Amplifier: Outbid competitors for top placement on the exact search terms driving purchase decisions",
        ],
        bestFor: ["Service Businesses", "Real Estate Companies", "E-commerce Brands", "High-Growth Startups", "B2B Companies"],
        whatWeDo: [
          "Performance Advertising Strategy: Designing a complete paid advertising strategy aligned with your revenue and lead goals",
          "Google Ads Campaign Management: Creating and optimizing Search, Display, and Shopping campaigns for maximum ROI",
          "Meta Ads Campaign Execution: Building targeted Facebook and Instagram campaigns for lead generation and brand awareness",
          "Landing Page Optimization: Designing high-converting landing pages that maximize lead capture from your ad traffic",
          "Audience Targeting & Segmentation: Building precise audience definitions based on demographics, behavior, and purchase intent",
          "Performance Monitoring & Optimization: Daily monitoring and systematic optimization to continuously improve campaign ROI",
        ],
        whyChoose: [
          "Speed to Market Is Business-Critical: Paid advertising generates leads in days, not months - when you need customers now",
          "Complete Control Over Spending & Scaling: Start small, prove ROI, then scale investment as results justify - no fixed commitments",
          "Data-Driven Optimization Creates Compounding Returns: Systematic campaign improvements deliver better results with every iteration",
          "Competitive Intelligence Advantage: Ad performance data reveals exactly what messaging and offers resonate with your market",
          "Fills Your Pipeline While Other Channels Develop: Paid ads provide immediate leads while organic and content channels mature",
        ],
      },
    ],
  },
  {
    group: "Branding Solutions",
    items: [
      {
        id: "branding-solutions",
        label: "Branding Solutions",
        title: "Branding Solutions",
        description:
          "Branding is the cumulative sum of every impression, interaction, and experience customers have with your business - it's what people think and feel when they hear your name. Growthora develops comprehensive branding systems that go far beyond aesthetics, building strategically coherent brand identities that command premium positioning, create fierce customer loyalty, and communicate your business's unique value with clarity and conviction.",
        keyBenefits: [
          "Strategic Market Positioning: A powerful brand positions your business in customers' minds in exactly the way you intend",
          "Premium Price Justification: Strong brands command significantly higher prices for identical products compared to unbranded competitors",
          "Customer Loyalty Creation: Emotional brand connections create advocates who choose you repeatedly and recommend you actively",
          "Consistent Omnichannel Identity: Unified brand systems ensure your business looks and feels consistent across every touchpoint",
          "Talent & Partnership Attraction: Strong brands attract better employees, partners, and investors who want to associate with quality",
          "Long-Term Business Equity Building: Brand equity is a durable, appreciating business asset that compounds over time",
        ],
        bestFor: ["Startups Building Foundations", "Rebranding Businesses", "Corporate Brands", "Growing Enterprises", "Personal Brands"],
        whatWeDo: [
          "Brand Strategy & Positioning Development: Defining your brand's purpose, values, personality, voice, and competitive positioning",
          "Visual Identity System Design: Creating a comprehensive visual system including logo, colors, typography, and design language",
          "Brand Messaging & Communication Framework: Developing your brand story, tagline, key messages, and communication principles",
          "Brand Guidelines Documentation: Producing comprehensive brand standards that ensure consistent application across all materials",
          "Marketing Collateral Creation: Designing business cards, brochures, presentations, and digital assets aligned with brand standards",
          "Brand Audit & Refresh Services: Evaluating existing brand health and refreshing elements to maintain modern relevance",
        ],
        whyChoose: [
          "Brand Is Your Most Durable Competitive Advantage: Products can be copied; a powerful brand cannot be duplicated",
          "Strong Brands Reduce Customer Acquisition Costs: Brand recognition and trust make every marketing activity dramatically more effective",
          "Consistency Builds Recognition Exponentially: Consistent brand application creates cumulative awareness that accelerates over time",
          "Your Brand Lives in Customers' Minds 24/7: A strong brand keeps your business top-of-mind even when customers aren't actively buying",
          "Brand Equity Is Real Financial Value: Strong brands trade at significant premiums during acquisitions and investment rounds",
        ],
      },
    ],
  },
];

export function BrandingHub() {
  return (
    <ServiceHub
      data={BRANDING_DATA}
      sidebarPrompt="Not sure which branding service fits your business?"
    />
  );
}
