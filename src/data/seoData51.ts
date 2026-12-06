/**
 * 51 URL SEO Metadata & JSON-LD Structured Data Registry
 * Growthora Advisory Private Limited
 * Covers: 7 Service Pages, 15 Scheme Pages, 29 Growthora Insights Pages
 */

export interface PageSeoConfig {
  title: string;
  description: string;
  url: string;
  canonical: string;
  jsonLd: Record<string, any>;
}

export const SEO_DATA_51: Record<string, PageSeoConfig> = {
  // ==========================================
  // 3. SERVICE PAGES (1-7)
  // ==========================================
  "services/msme-benefits": {
    title: "MSME Government Benefits & Subsidy Advisory | Growthora",
    description: "Explore Growthora's MSME benefits advisory for identifying government schemes, subsidies, grants, credit support and state incentives for eligible businesses.",
    url: "https://growthoraadvisory.com/services/msme-benefits",
    canonical: "/services/msme-benefits",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/services/msme-benefits#webpage",
          "url": "https://growthoraadvisory.com/services/msme-benefits",
          "name": "MSME Government Benefits & Subsidy Advisory | Growthora",
          "description": "Explore Growthora's MSME benefits advisory for identifying government schemes, subsidies, grants, credit support and state incentives for eligible businesses.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/services/msme-benefits#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/services/msme-benefits#service" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/services/msme-benefits#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://growthoraadvisory.com/services" },
            { "@type": "ListItem", "position": 3, "name": "MSME Government Benefits & Schemes Advisory", "item": "https://growthoraadvisory.com/services/msme-benefits" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://growthoraadvisory.com/services/msme-benefits#service",
          "name": "MSME Government Benefits & Schemes Advisory",
          "serviceType": "MSME Government Benefits & Schemes Advisory",
          "url": "https://growthoraadvisory.com/services/msme-benefits",
          "description": "Explore Growthora's MSME benefits advisory for identifying government schemes, subsidies, grants, credit support and state incentives for eligible businesses.",
          "provider": { "@id": "https://growthoraadvisory.com/#organization" },
          "areaServed": { "@type": "Country", "name": "India" }
        }
      ]
    }
  },

  "services/finance-funding": {
    title: "Business Funding, Grants & Capital Advisory | Growthora",
    description: "Explore Growthora's finance and funding advisory for business loans, government grants, MSME funding, equity readiness, financial models and capital planning.",
    url: "https://growthoraadvisory.com/services/finance-funding",
    canonical: "/services/finance-funding",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/services/finance-funding#webpage",
          "url": "https://growthoraadvisory.com/services/finance-funding",
          "name": "Business Funding, Grants & Capital Advisory | Growthora",
          "description": "Explore Growthora's finance and funding advisory for business loans, government grants, MSME funding, equity readiness, financial models and capital planning.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/services/finance-funding#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/services/finance-funding#service" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/services/finance-funding#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://growthoraadvisory.com/services" },
            { "@type": "ListItem", "position": 3, "name": "Finance, Grants & Capital Advisory", "item": "https://growthoraadvisory.com/services/finance-funding" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://growthoraadvisory.com/services/finance-funding#service",
          "name": "Finance, Grants & Capital Advisory",
          "serviceType": "Finance, Grants & Capital Advisory",
          "url": "https://growthoraadvisory.com/services/finance-funding",
          "description": "Explore Growthora's finance and funding advisory for business loans, government grants, MSME funding, equity readiness, financial models and capital planning.",
          "provider": { "@id": "https://growthoraadvisory.com/#organization" },
          "areaServed": { "@type": "Country", "name": "India" }
        }
      ]
    }
  },

  "services/branding": {
    title: "Branding, Website Development & Growth Marketing | Growthora",
    description: "Build a stronger business brand with Growthora's logo and identity design, website development, SEO, social positioning, performance ads and lead generation.",
    url: "https://growthoraadvisory.com/services/branding",
    canonical: "/services/branding",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/services/branding#webpage",
          "url": "https://growthoraadvisory.com/services/branding",
          "name": "Branding, Website Development & Growth Marketing | Growthora",
          "description": "Build a stronger business brand with Growthora's logo and identity design, website development, SEO, social positioning, performance ads and lead generation.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/services/branding#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/services/branding#service" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/services/branding#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://growthoraadvisory.com/services" },
            { "@type": "ListItem", "position": 3, "name": "Brand Identity, Web & Growth Marketing", "item": "https://growthoraadvisory.com/services/branding" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://growthoraadvisory.com/services/branding#service",
          "name": "Brand Identity, Web & Growth Marketing",
          "serviceType": "Brand Identity, Web & Growth Marketing",
          "url": "https://growthoraadvisory.com/services/branding",
          "description": "Build a stronger business brand with Growthora's logo and identity design, website development, SEO, social positioning, performance ads and lead generation.",
          "provider": { "@id": "https://growthoraadvisory.com/#organization" },
          "areaServed": { "@type": "Country", "name": "India" }
        }
      ]
    }
  },

  "services/registration": {
    title: "Business Registration & Legal Setup Services | Growthora",
    description: "Get end-to-end support for business registration, legal entity setup, MCA filings, GST, MSME registration and related compliance documentation with Growthora.",
    url: "https://growthoraadvisory.com/services/registration",
    canonical: "/services/registration",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/services/registration#webpage",
          "url": "https://growthoraadvisory.com/services/registration",
          "name": "Business Registration & Legal Setup Services | Growthora",
          "description": "Get end-to-end support for business registration, legal entity setup, MCA filings, GST, MSME registration and related compliance documentation with Growthora.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/services/registration#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/services/registration#service" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/services/registration#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://growthoraadvisory.com/services" },
            { "@type": "ListItem", "position": 3, "name": "Business Registration & Legal Setup", "item": "https://growthoraadvisory.com/services/registration" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://growthoraadvisory.com/services/registration#service",
          "name": "Business Registration & Legal Setup",
          "serviceType": "Business Registration & Legal Setup",
          "url": "https://growthoraadvisory.com/services/registration",
          "description": "Get end-to-end support for business registration, legal entity setup, MCA filings, GST, MSME registration and related compliance documentation with Growthora.",
          "provider": { "@id": "https://growthoraadvisory.com/#organization" },
          "areaServed": { "@type": "Country", "name": "India" }
        }
      ]
    }
  },

  "services/certifications": {
    title: "Business Certifications & Quality Accreditations | Growthora",
    description: "Explore Growthora support for DPIIT recognition, Section 80-IAC, ISO, ZED, GeM, D-U-N-S, FSSAI and other business certifications and quality accreditations.",
    url: "https://growthoraadvisory.com/services/certifications",
    canonical: "/services/certifications",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/services/certifications#webpage",
          "url": "https://growthoraadvisory.com/services/certifications",
          "name": "Business Certifications & Quality Accreditations | Growthora",
          "description": "Explore Growthora support for DPIIT recognition, Section 80-IAC, ISO, ZED, GeM, D-U-N-S, FSSAI and other business certifications and quality accreditations.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/services/certifications#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/services/certifications#service" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/services/certifications#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://growthoraadvisory.com/services" },
            { "@type": "ListItem", "position": 3, "name": "Certifications, Badges & Quality Accreditations", "item": "https://growthoraadvisory.com/services/certifications" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://growthoraadvisory.com/services/certifications#service",
          "name": "Certifications, Badges & Quality Accreditations",
          "serviceType": "Certifications, Badges & Quality Accreditations",
          "url": "https://growthoraadvisory.com/services/certifications",
          "description": "Explore Growthora support for DPIIT recognition, Section 80-IAC, ISO, ZED, GeM, D-U-N-S, FSSAI and other business certifications and quality accreditations.",
          "provider": { "@id": "https://growthoraadvisory.com/#organization" },
          "areaServed": { "@type": "Country", "name": "India" }
        }
      ]
    }
  },

  "services/ipo": {
    title: "IPO & Capital Markets Advisory Services | Growthora",
    description: "Prepare for an IPO with Growthora advisory covering readiness, restructuring, DRHP support, merchant banker coordination, listing and governance.",
    url: "https://growthoraadvisory.com/services/ipo",
    canonical: "/services/ipo",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/services/ipo#webpage",
          "url": "https://growthoraadvisory.com/services/ipo",
          "name": "IPO & Capital Markets Advisory Services | Growthora",
          "description": "Prepare for an IPO with Growthora advisory covering readiness, restructuring, DRHP support, merchant banker coordination, listing and governance.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/services/ipo#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/services/ipo#service" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/services/ipo#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://growthoraadvisory.com/services" },
            { "@type": "ListItem", "position": 3, "name": "IPO & Capital Markets Advisory", "item": "https://growthoraadvisory.com/services/ipo" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://growthoraadvisory.com/services/ipo#service",
          "name": "IPO & Capital Markets Advisory",
          "serviceType": "IPO & Capital Markets Advisory",
          "url": "https://growthoraadvisory.com/services/ipo",
          "description": "Prepare for an IPO with Growthora advisory covering readiness, restructuring, DRHP support, merchant banker coordination, listing and governance.",
          "provider": { "@id": "https://growthoraadvisory.com/#organization" },
          "areaServed": { "@type": "Country", "name": "India" }
        }
      ]
    }
  },

  "services/valuation": {
    title: "Business Valuation & Financial Modeling | Growthora",
    description: "Get business valuation and financial modeling support for fundraising, strategic decisions and compliance, including DCF, market and asset-based methods.",
    url: "https://growthoraadvisory.com/services/valuation",
    canonical: "/services/valuation",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/services/valuation#webpage",
          "url": "https://growthoraadvisory.com/services/valuation",
          "name": "Business Valuation & Financial Modeling | Growthora",
          "description": "Get business valuation and financial modeling support for fundraising, strategic decisions and compliance, including DCF, market and asset-based methods.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/services/valuation#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/services/valuation#service" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/services/valuation#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://growthoraadvisory.com/services" },
            { "@type": "ListItem", "position": 3, "name": "Business Valuation & Financial Modeling", "item": "https://growthoraadvisory.com/services/valuation" }
          ]
        },
        {
          "@type": "Service",
          "@id": "https://growthoraadvisory.com/services/valuation#service",
          "name": "Business Valuation & Financial Modeling",
          "serviceType": "Business Valuation & Financial Modeling",
          "url": "https://growthoraadvisory.com/services/valuation",
          "description": "Get business valuation and financial modeling support for fundraising, strategic decisions and compliance, including DCF, market and asset-based methods.",
          "provider": { "@id": "https://growthoraadvisory.com/#organization" },
          "areaServed": { "@type": "Country", "name": "India" }
        }
      ]
    }
  },

  // ==========================================
  // 4. GOVERNMENT SCHEME PAGES (8-22)
  // ==========================================
  "schemes/pmegp": {
    title: "PMEGP Scheme 2026: Eligibility & Subsidy Guide | Growthora",
    description: "Understand PMEGP eligibility, subsidy structure, project limits, documents and application process for setting up eligible new micro-enterprises in India.",
    url: "https://growthoraadvisory.com/schemes/pmegp",
    canonical: "/schemes/pmegp",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/pmegp#webpage",
          "url": "https://growthoraadvisory.com/schemes/pmegp",
          "name": "PMEGP Scheme 2026: Eligibility & Subsidy Guide | Growthora",
          "description": "Understand PMEGP eligibility, subsidy structure, project limits, documents and application process for setting up eligible new micro-enterprises in India.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/pmegp#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/pmegp#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/pmegp#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Prime Minister's Employment Generation Programme (PMEGP)", "item": "https://growthoraadvisory.com/schemes/pmegp" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/pmegp#scheme",
          "name": "Prime Minister's Employment Generation Programme (PMEGP)",
          "url": "https://growthoraadvisory.com/schemes/pmegp",
          "description": "Understand PMEGP eligibility, subsidy structure, project limits, documents and application process for setting up eligible new micro-enterprises in India."
        }
      ]
    }
  },

  "schemes/80-iac-tax-exemption": {
    title: "Section 80-IAC Tax Exemption for Startups | Growthora",
    description: "Learn Section 80-IAC eligibility, tax holiday benefits, DPIIT requirements, documents and application steps for startups seeking income tax exemption.",
    url: "https://growthoraadvisory.com/schemes/80-iac-tax-exemption",
    canonical: "/schemes/80-iac-tax-exemption",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption#webpage",
          "url": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption",
          "name": "Section 80-IAC Tax Exemption for Startups | Growthora",
          "description": "Learn Section 80-IAC eligibility, tax holiday benefits, DPIIT requirements, documents and application steps for startups seeking income tax exemption.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Section 80-IAC Tax Exemption", "item": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption#scheme",
          "name": "Section 80-IAC Tax Exemption",
          "url": "https://growthoraadvisory.com/schemes/80-iac-tax-exemption",
          "description": "Learn Section 80-IAC eligibility, tax holiday benefits, DPIIT requirements, documents and application steps for startups seeking income tax exemption."
        }
      ]
    }
  },

  "schemes/msme-champions": {
    title: "MSME Champions Scheme: ZED, Lean & Innovation | Growthora",
    description: "Explore the MSME Champions framework covering ZED, Lean and innovation support, with eligibility, benefits, documentation and application guidance for MSMEs.",
    url: "https://growthoraadvisory.com/schemes/msme-champions",
    canonical: "/schemes/msme-champions",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/msme-champions#webpage",
          "url": "https://growthoraadvisory.com/schemes/msme-champions",
          "name": "MSME Champions Scheme: ZED, Lean & Innovation | Growthora",
          "description": "Explore the MSME Champions framework covering ZED, Lean and innovation support, with eligibility, benefits, documentation and application guidance for MSMEs.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/msme-champions#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/msme-champions#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/msme-champions#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "MSME Champions Scheme", "item": "https://growthoraadvisory.com/schemes/msme-champions" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/msme-champions#scheme",
          "name": "MSME Champions Scheme",
          "url": "https://growthoraadvisory.com/schemes/msme-champions",
          "description": "Explore the MSME Champions framework covering ZED, Lean and innovation support, with eligibility, benefits, documentation and application guidance for MSMEs."
        }
      ]
    }
  },

  "schemes/cgtmse": {
    title: "CGTMSE 2026: Eligibility & Credit Guarantee Guide | Growthora",
    description: "Understand CGTMSE eligibility, guarantee coverage, lender requirements, documents and application flow for eligible collateral-free MSE credit facilities.",
    url: "https://growthoraadvisory.com/schemes/cgtmse",
    canonical: "/schemes/cgtmse",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/cgtmse#webpage",
          "url": "https://growthoraadvisory.com/schemes/cgtmse",
          "name": "CGTMSE 2026: Eligibility & Credit Guarantee Guide | Growthora",
          "description": "Understand CGTMSE eligibility, guarantee coverage, lender requirements, documents and application flow for eligible collateral-free MSE credit facilities.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/cgtmse#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/cgtmse#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/cgtmse#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)", "item": "https://growthoraadvisory.com/schemes/cgtmse" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/cgtmse#scheme",
          "name": "Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)",
          "url": "https://growthoraadvisory.com/schemes/cgtmse",
          "description": "Understand CGTMSE eligibility, guarantee coverage, lender requirements, documents and application flow for eligible collateral-free MSE credit facilities."
        }
      ]
    }
  },

  "schemes/pm-kusum-yojana": {
    title: "PM-KUSUM 2026: Eligibility & Solar Support | Growthora",
    description: "Explore PM-KUSUM eligibility, scheme components, solar pump and power-plant support, documents and application steps for eligible farmers and rural applicants.",
    url: "https://growthoraadvisory.com/schemes/pm-kusum-yojana",
    canonical: "/schemes/pm-kusum-yojana",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/pm-kusum-yojana#webpage",
          "url": "https://growthoraadvisory.com/schemes/pm-kusum-yojana",
          "name": "PM-KUSUM 2026: Eligibility & Solar Support | Growthora",
          "description": "Explore PM-KUSUM eligibility, scheme components, solar pump and power-plant support, documents and application steps for eligible farmers and rural applicants.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/pm-kusum-yojana#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/pm-kusum-yojana#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/pm-kusum-yojana#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (PM-KUSUM)", "item": "https://growthoraadvisory.com/schemes/pm-kusum-yojana" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/pm-kusum-yojana#scheme",
          "name": "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (PM-KUSUM)",
          "url": "https://growthoraadvisory.com/schemes/pm-kusum-yojana",
          "description": "Explore PM-KUSUM eligibility, scheme components, solar pump and power-plant support, documents and application steps for eligible farmers and rural applicants."
        }
      ]
    }
  },

  "schemes/spark-grant": {
    title: "SPARK Grant 2026: Eligibility & Funding Guide | Growthora",
    description: "Learn about SPARK grant support under iDEX, including eligible innovators, defence and deeptech use cases, funding structure, documents and application process.",
    url: "https://growthoraadvisory.com/schemes/spark-grant",
    canonical: "/schemes/spark-grant",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/spark-grant#webpage",
          "url": "https://growthoraadvisory.com/schemes/spark-grant",
          "name": "SPARK Grant 2026: Eligibility & Funding Guide | Growthora",
          "description": "Learn about SPARK grant support under iDEX, including eligible innovators, defence and deeptech use cases, funding structure, documents and application process.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/spark-grant#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/spark-grant#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/spark-grant#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Support for Prototype and Research Kickstart (SPARK)", "item": "https://growthoraadvisory.com/schemes/spark-grant" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/spark-grant#scheme",
          "name": "Support for Prototype and Research Kickstart (SPARK)",
          "url": "https://growthoraadvisory.com/schemes/spark-grant",
          "description": "Learn about SPARK grant support under iDEX, including eligible innovators, defence and deeptech use cases, funding structure, documents and application process."
        }
      ]
    }
  },

  "schemes/mudra-loan": {
    title: "Mudra Loan 2026: Eligibility & Loan Categories | Growthora",
    description: "Understand PMMY Mudra Loan eligibility, Shishu, Kishore, Tarun and Tarun Plus categories, documents and application process for eligible micro enterprises.",
    url: "https://growthoraadvisory.com/schemes/mudra-loan",
    canonical: "/schemes/mudra-loan",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/mudra-loan#webpage",
          "url": "https://growthoraadvisory.com/schemes/mudra-loan",
          "name": "Mudra Loan 2026: Eligibility & Loan Categories | Growthora",
          "description": "Understand PMMY Mudra Loan eligibility, Shishu, Kishore, Tarun and Tarun Plus categories, documents and application process for eligible micro enterprises.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/mudra-loan#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/mudra-loan#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/mudra-loan#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Pradhan Mantri Mudra Yojana (PMMY)", "item": "https://growthoraadvisory.com/schemes/mudra-loan" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/mudra-loan#scheme",
          "name": "Pradhan Mantri Mudra Yojana (PMMY)",
          "url": "https://growthoraadvisory.com/schemes/mudra-loan",
          "description": "Understand PMMY Mudra Loan eligibility, Shishu, Kishore, Tarun and Tarun Plus categories, documents and application process for eligible micro enterprises."
        }
      ]
    }
  },

  "schemes/zed-scheme": {
    title: "MSME ZED 2026: Certification & Subsidy Guide | Growthora",
    description: "Explore MSME ZED Certification eligibility, Bronze, Silver and Gold levels, subsidy support, documentation and application process for Udyam-registered MSMEs.",
    url: "https://growthoraadvisory.com/schemes/zed-scheme",
    canonical: "/schemes/zed-scheme",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/zed-scheme#webpage",
          "url": "https://growthoraadvisory.com/schemes/zed-scheme",
          "name": "MSME ZED 2026: Certification & Subsidy Guide | Growthora",
          "description": "Explore MSME ZED Certification eligibility, Bronze, Silver and Gold levels, subsidy support, documentation and application process for Udyam-registered MSMEs.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/zed-scheme#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/zed-scheme#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/zed-scheme#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "MSME Sustainable (Zero Defect Zero Effect) Certification Scheme", "item": "https://growthoraadvisory.com/schemes/zed-scheme" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/zed-scheme#scheme",
          "name": "MSME Sustainable (Zero Defect Zero Effect) Certification Scheme",
          "url": "https://growthoraadvisory.com/schemes/zed-scheme",
          "description": "Explore MSME ZED Certification eligibility, Bronze, Silver and Gold levels, subsidy support, documentation and application process for Udyam-registered MSMEs."
        }
      ]
    }
  },

  "schemes/nidhi-prayas": {
    title: "NIDHI PRAYAS 2.0: Prototype Grant Guide | Growthora",
    description: "Learn NIDHI PRAYAS 2.0 eligibility, prototype grant support, incubator requirements, documents and application process for innovators and early-stage startups.",
    url: "https://growthoraadvisory.com/schemes/nidhi-prayas",
    canonical: "/schemes/nidhi-prayas",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/nidhi-prayas#webpage",
          "url": "https://growthoraadvisory.com/schemes/nidhi-prayas",
          "name": "NIDHI PRAYAS 2.0: Prototype Grant Guide | Growthora",
          "description": "Learn NIDHI PRAYAS 2.0 eligibility, prototype grant support, incubator requirements, documents and application process for innovators and early-stage startups.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/nidhi-prayas#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/nidhi-prayas#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/nidhi-prayas#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "NIDHI PRAYAS 2.0", "item": "https://growthoraadvisory.com/schemes/nidhi-prayas" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/nidhi-prayas#scheme",
          "name": "NIDHI PRAYAS 2.0",
          "url": "https://growthoraadvisory.com/schemes/nidhi-prayas",
          "description": "Learn NIDHI PRAYAS 2.0 eligibility, prototype grant support, incubator requirements, documents and application process for innovators and early-stage startups."
        }
      ]
    }
  },

  "schemes/startup-india-seed-fund": {
    title: "Startup India Seed Fund Scheme (SISFS) Guide | Growthora",
    description: "Review SISFS eligibility, seed funding structure, incubator route, required documents, application process and the current application status shown on the page.",
    url: "https://growthoraadvisory.com/schemes/startup-india-seed-fund",
    canonical: "/schemes/startup-india-seed-fund",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/startup-india-seed-fund#webpage",
          "url": "https://growthoraadvisory.com/schemes/startup-india-seed-fund",
          "name": "Startup India Seed Fund Scheme (SISFS) Guide | Growthora",
          "description": "Review SISFS eligibility, seed funding structure, incubator route, required documents, application process and the current application status shown on the page.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/startup-india-seed-fund#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/startup-india-seed-fund#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/startup-india-seed-fund#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Startup India Seed Fund Scheme (SISFS)", "item": "https://growthoraadvisory.com/schemes/startup-india-seed-fund" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/startup-india-seed-fund#scheme",
          "name": "Startup India Seed Fund Scheme (SISFS)",
          "url": "https://growthoraadvisory.com/schemes/startup-india-seed-fund",
          "description": "Review SISFS eligibility, seed funding structure, incubator route, required documents, application process and the current application status shown on the page."
        }
      ]
    }
  },

  "schemes/nsic-schemes": {
    title: "NSIC 2026: SPRS & Raw Material Assistance | Growthora",
    description: "Explore NSIC Single Point Registration and Raw Material Assistance, including MSME eligibility, procurement benefits, documents and application process.",
    url: "https://growthoraadvisory.com/schemes/nsic-schemes",
    canonical: "/schemes/nsic-schemes",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/nsic-schemes#webpage",
          "url": "https://growthoraadvisory.com/schemes/nsic-schemes",
          "name": "NSIC 2026: SPRS & Raw Material Assistance | Growthora",
          "description": "Explore NSIC Single Point Registration and Raw Material Assistance, including MSME eligibility, procurement benefits, documents and application process.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/nsic-schemes#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/nsic-schemes#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/nsic-schemes#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "NSIC Single Point Registration Scheme and Raw Material Assistance", "item": "https://growthoraadvisory.com/schemes/nsic-schemes" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/nsic-schemes#scheme",
          "name": "NSIC Single Point Registration Scheme and Raw Material Assistance",
          "url": "https://growthoraadvisory.com/schemes/nsic-schemes",
          "description": "Explore NSIC Single Point Registration and Raw Material Assistance, including MSME eligibility, procurement benefits, documents and application process."
        }
      ]
    }
  },

  "schemes/nidhi-ssp": {
    title: "NIDHI SSP: Seed Support for Incubated Startups | Growthora",
    description: "Understand NIDHI Seed Support Program eligibility, TBI incubation requirements, funding structure, documents and application process for eligible tech startups.",
    url: "https://growthoraadvisory.com/schemes/nidhi-ssp",
    canonical: "/schemes/nidhi-ssp",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],"areaServed":{"@type":"Country","name":"India"}
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/nidhi-ssp#webpage",
          "url": "https://growthoraadvisory.com/schemes/nidhi-ssp",
          "name": "NIDHI SSP: Seed Support for Incubated Startups | Growthora",
          "description": "Understand NIDHI Seed Support Program eligibility, TBI incubation requirements, funding structure, documents and application process for eligible tech startups.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/nidhi-ssp#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/nidhi-ssp#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/nidhi-ssp#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "NIDHI Seed Support Program (NIDHI SSP)", "item": "https://growthoraadvisory.com/schemes/nidhi-ssp" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/nidhi-ssp#scheme",
          "name": "NIDHI Seed Support Program (NIDHI SSP)",
          "url": "https://growthoraadvisory.com/schemes/nidhi-ssp",
          "description": "Understand NIDHI Seed Support Program eligibility, TBI incubation requirements, funding structure, documents and application process for eligible tech startups."
        }
      ]
    }
  },

  "schemes/standup-india": {
    title: "Stand-Up India Scheme: Eligibility & Loan Guide | Growthora",
    description: "Review Stand-Up India eligibility, loan structure, greenfield conditions, documents and the page's current status information for the original scheme.",
    url: "https://growthoraadvisory.com/schemes/standup-india",
    canonical: "/schemes/standup-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/standup-india#webpage",
          "url": "https://growthoraadvisory.com/schemes/standup-india",
          "name": "Stand-Up India Scheme: Eligibility & Loan Guide | Growthora",
          "description": "Review Stand-Up India eligibility, loan structure, greenfield conditions, documents and the page's current status information for the original scheme.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/standup-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/standup-india#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/standup-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Stand-Up India Scheme", "item": "https://growthoraadvisory.com/schemes/standup-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/standup-india#scheme",
          "name": "Stand-Up India Scheme",
          "url": "https://growthoraadvisory.com/schemes/standup-india",
          "description": "Review Stand-Up India eligibility, loan structure, greenfield conditions, documents and the page's current status information for the original scheme."
        }
      ]
    }
  },

  "schemes/cgss": {
    title: "Credit Guarantee Scheme for Startups (CGSS) | Growthora",
    description: "Learn CGSS eligibility, DPIIT recognition requirements, eligible debt providers, guarantee support, documentation and application considerations for startups.",
    url: "https://growthoraadvisory.com/schemes/cgss",
    canonical: "/schemes/cgss",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/cgss#webpage",
          "url": "https://growthoraadvisory.com/schemes/cgss",
          "name": "Credit Guarantee Scheme for Startups (CGSS) | Growthora",
          "description": "Learn CGSS eligibility, DPIIT recognition requirements, eligible debt providers, guarantee support, documentation and application considerations for startups.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/cgss#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/cgss#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/cgss#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "Credit Guarantee Scheme for Startups (CGSS)", "item": "https://growthoraadvisory.com/schemes/cgss" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/cgss#scheme",
          "name": "Credit Guarantee Scheme for Startups (CGSS)",
          "url": "https://growthoraadvisory.com/schemes/cgss",
          "description": "Learn CGSS eligibility, DPIIT recognition requirements, eligible debt providers, guarantee support, documentation and application considerations for startups."
        }
      ]
    }
  },

  "schemes/pm-svanidhi": {
    title: "PM SVANidhi 2026: Loan & Eligibility Guide | Growthora",
    description: "Explore PM SVANidhi eligibility, working capital loan structure, interest support, documents and application steps for eligible street vendors.",
    url: "https://growthoraadvisory.com/schemes/pm-svanidhi",
    canonical: "/schemes/pm-svanidhi",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/schemes/pm-svanidhi#webpage",
          "url": "https://growthoraadvisory.com/schemes/pm-svanidhi",
          "name": "PM SVANidhi 2026: Loan & Eligibility Guide | Growthora",
          "description": "Explore PM SVANidhi eligibility, working capital loan structure, interest support, documents and application steps for eligible street vendors.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/schemes/pm-svanidhi#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/schemes/pm-svanidhi#scheme" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/schemes/pm-svanidhi#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Schemes", "item": "https://growthoraadvisory.com/schemes" },
            { "@type": "ListItem", "position": 3, "name": "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)", "item": "https://growthoraadvisory.com/schemes/pm-svanidhi" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/schemes/pm-svanidhi#scheme",
          "name": "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
          "url": "https://growthoraadvisory.com/schemes/pm-svanidhi",
          "description": "Explore PM SVANidhi eligibility, working capital loan structure, interest support, documents and application steps for eligible street vendors."
        }
      ]
    }
  },

  // ==========================================
  // 5. GROWTHORA INSIGHTS PAGES (23-51)
  // ==========================================
  "growthora-insights/80-iac-tax-exemption-startup-india": {
    title: "80-IAC Tax Exemption: Startup Guide | Growthora",
    description: "Explore the 80-IAC tax exemption for eligible startups, including DPIIT requirements, benefits, documentation, application steps and practical planning points.",
    url: "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india",
    canonical: "/growthora-insights/80-iac-tax-exemption-startup-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india",
          "name": "80-IAC Tax Exemption: Startup Guide | Growthora",
          "description": "Explore the 80-IAC tax exemption for eligible startups, including DPIIT requirements, benefits, documentation, application steps and practical planning points.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "80-IAC Tax Exemption for Startups", "item": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india#topic",
          "name": "80-IAC Tax Exemption for Startups",
          "url": "https://growthoraadvisory.com/growthora-insights/80-iac-tax-exemption-startup-india"
        }
      ]
    }
  },

  "growthora-insights/zed-certification-msme-guide": {
    title: "ZED Certification for MSMEs: Benefits & Process | Growthora",
    description: "Understand MSME ZED Certification, its rating levels, business benefits, subsidy support, eligibility, documents and the step-by-step certification process.",
    url: "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide",
    canonical: "/growthora-insights/zed-certification-msme-guide",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide",
          "name": "ZED Certification for MSMEs: Benefits & Process | Growthora",
          "description": "Understand MSME ZED Certification, its rating levels, business benefits, subsidy support, eligibility, documents and the step-by-step certification process.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "ZED Certification for MSMEs", "item": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide#topic",
          "name": "ZED Certification for MSMEs",
          "url": "https://growthoraadvisory.com/growthora-insights/zed-certification-msme-guide"
        }
      ]
    }
  },

  "growthora-insights/duns-number-global-business-guide": {
    title: "D-U-N-S Number Guide for Global Businesses | Growthora",
    description: "Learn what a D-U-N-S Number is, why global businesses may need one, where it is used, what information is required and how the registration process works.",
    url: "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide",
    canonical: "/growthora-insights/duns-number-global-business-guide",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide",
          "name": "D-U-N-S Number Guide for Global Businesses | Growthora",
          "description": "Learn what a D-U-N-S Number is, why global businesses may need one, where it is used, what information is required and how the registration process works.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "D-U-N-S Number for Global Businesses", "item": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide#topic",
          "name": "D-U-N-S Number for Global Businesses",
          "url": "https://growthoraadvisory.com/growthora-insights/duns-number-global-business-guide"
        }
      ]
    }
  },

  "growthora-insights/iso-certification-complete-guide-2026": {
    title: "ISO Certification 2026: Standards, Cost & Benefits | Growthora",
    description: "Compare common ISO standards, certification costs, benefits, process, documents and possible government support for eligible MSMEs and businesses.",
    url: "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026",
    canonical: "/growthora-insights/iso-certification-complete-guide-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026",
          "name": "ISO Certification 2026: Standards, Cost & Benefits | Growthora",
          "description": "Compare common ISO standards, certification costs, benefits, process, documents and possible government support for eligible MSMEs and businesses.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "ISO Certification for Businesses", "item": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026#topic",
          "name": "ISO Certification for Businesses",
          "url": "https://growthoraadvisory.com/growthora-insights/iso-certification-complete-guide-2026"
        }
      ]
    }
  },

  "growthora-insights/100-crore-business-roadmap-india": {
    title: "₹100 Crore Business Roadmap for Indian Founders | Growthora",
    description: "Explore a strategic roadmap for founders aiming to scale toward a ₹100 crore business, covering systems, leadership, finance, market expansion and execution.",
    url: "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india",
    canonical: "/growthora-insights/100-crore-business-roadmap-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india",
          "name": "₹100 Crore Business Roadmap for Indian Founders | Growthora",
          "description": "Explore a strategic roadmap for founders aiming to scale toward a ₹100 crore business, covering systems, leadership, finance, market expansion and execution.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Building a ₹100 Crore Business", "item": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india#topic",
          "name": "Building a ₹100 Crore Business",
          "url": "https://growthoraadvisory.com/growthora-insights/100-crore-business-roadmap-india"
        }
      ]
    }
  },

  "growthora-insights/breaking-5-crore-revenue-plateau-india": {
    title: "Breaking the ₹5 Crore Revenue Plateau | Growthora",
    description: "Understand why growing businesses can stall around the ₹5 crore revenue stage and explore strategic levers for systems, leadership, sales and scalable growth.",
    url: "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india",
    canonical: "/growthora-insights/breaking-5-crore-revenue-plateau-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india",
          "name": "Breaking the ₹5 Crore Revenue Plateau | Growthora",
          "description": "Understand why growing businesses can stall around the ₹5 crore revenue stage and explore strategic levers for systems, leadership, sales and scalable growth.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Breaking the ₹5 Crore Revenue Plateau", "item": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india#topic",
          "name": "Breaking the ₹5 Crore Revenue Plateau",
          "url": "https://growthoraadvisory.com/growthora-insights/breaking-5-crore-revenue-plateau-india"
        }
      ]
    }
  },

  "growthora-insights/ceo-dashboard-25-business-metrics-india": {
    title: "CEO Dashboard: 25 Business Metrics to Track | Growthora",
    description: "Explore 25 business metrics founders and CEOs can track across revenue, profitability, cash flow, sales, customers, operations and team performance.",
    url: "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india",
    canonical: "/growthora-insights/ceo-dashboard-25-business-metrics-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india",
          "name": "CEO Dashboard: 25 Business Metrics to Track | Growthora",
          "description": "Explore 25 business metrics founders and CEOs can track across revenue, profitability, cash flow, sales, customers, operations and team performance.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "CEO Dashboard and Business Metrics", "item": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india#topic",
          "name": "CEO Dashboard and Business Metrics",
          "url": "https://growthoraadvisory.com/growthora-insights/ceo-dashboard-25-business-metrics-india"
        }
      ]
    }
  },

  "growthora-insights/business-expansion-strategy-india": {
    title: "Business Expansion: Branch vs Franchise vs Subsidiary | Growthora",
    description: "Compare branch, franchise and subsidiary expansion models for Indian businesses, including control, capital needs, risk, operations and strategic fit.",
    url: "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india",
    canonical: "/growthora-insights/business-expansion-strategy-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india",
          "name": "Business Expansion: Branch vs Franchise vs Subsidiary | Growthora",
          "description": "Compare branch, franchise and subsidiary expansion models for Indian businesses, including control, capital needs, risk, operations and strategic fit.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Business Expansion Strategy", "item": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india#topic",
          "name": "Business Expansion Strategy",
          "url": "https://growthoraadvisory.com/growthora-insights/business-expansion-strategy-india"
        }
      ]
    }
  },

  "growthora-insights/business-valuation-india-guide": {
    title: "Business Valuation in India: Company Worth Guide | Growthora",
    description: "Understand how business valuation works in India, including common valuation methods, financial drivers, investor expectations and practical preparation steps.",
    url: "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide",
    canonical: "/growthora-insights/business-valuation-india-guide",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide",
          "name": "Business Valuation in India: Company Worth Guide | Growthora",
          "description": "Understand how business valuation works in India, including common valuation methods, financial drivers, investor expectations and practical preparation steps.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Business Valuation in India", "item": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide#topic",
          "name": "Business Valuation in India",
          "url": "https://growthoraadvisory.com/growthora-insights/business-valuation-india-guide"
        }
      ]
    }
  },

  "growthora-insights/investor-ready-business-india": {
    title: "How to Build an Investor-Ready Business in India | Growthora",
    description: "Learn how to prepare a business for external capital by strengthening financials, governance, metrics, documentation and investor due diligence readiness.",
    url: "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india",
    canonical: "/growthora-insights/investor-ready-business-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india",
          "name": "How to Build an Investor-Ready Business in India | Growthora",
          "description": "Learn how to prepare a business for external capital by strengthening financials, governance, metrics, documentation and investor due diligence readiness.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Investor-Ready Business", "item": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india#topic",
          "name": "Investor-Ready Business",
          "url": "https://growthoraadvisory.com/growthora-insights/investor-ready-business-india"
        }
      ]
    }
  },

  "growthora-insights/5-year-business-plan-india": {
    title: "5-Year Business Plan: Strategic Growth Blueprint | Growthora",
    description: "Learn how to build a practical five-year business plan covering strategic goals, revenue, market expansion, operations, capital needs, milestones and execution.",
    url: "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india",
    canonical: "/growthora-insights/5-year-business-plan-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india",
          "name": "5-Year Business Plan: Strategic Growth Blueprint | Growthora",
          "description": "Learn how to build a practical five-year business plan covering strategic goals, revenue, market expansion, operations, capital needs, milestones and execution.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "5-Year Business Plan", "item": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india#topic",
          "name": "5-Year Business Plan",
          "url": "https://growthoraadvisory.com/growthora-insights/5-year-business-plan-india"
        }
      ]
    }
  },

  "growthora-insights/exit-strategy-business-india": {
    title: "Business Exit Strategy: Plan for Maximum Value | Growthora",
    description: "Explore business exit planning for founders, including value creation, succession, sale readiness, buyer preparation, timing and wealth considerations.",
    url: "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india",
    canonical: "/growthora-insights/exit-strategy-business-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india",
          "name": "Business Exit Strategy: Plan for Maximum Value | Growthora",
          "description": "Explore business exit planning for founders, including value creation, succession, sale readiness, buyer preparation, timing and wealth considerations.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Business Exit Strategy", "item": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india#topic",
          "name": "Business Exit Strategy",
          "url": "https://growthoraadvisory.com/growthora-insights/exit-strategy-business-india"
        }
      ]
    }
  },

  "growthora-insights/corporate-governance-competitive-advantage-india": {
    title: "Corporate Governance as a Growth Advantage | Growthora",
    description: "Understand how stronger corporate governance, boards, reporting, accountability and decision systems can support scale, investor confidence and durable growth.",
    url: "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india",
    canonical: "/growthora-insights/corporate-governance-competitive-advantage-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india",
          "name": "Corporate Governance as a Growth Advantage | Growthora",
          "description": "Understand how stronger corporate governance, boards, reporting, accountability and decision systems can support scale, investor confidence and durable growth.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Corporate Governance for Growing Companies", "item": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india#topic",
          "name": "Corporate Governance for Growing Companies",
          "url": "https://growthoraadvisory.com/growthora-insights/corporate-governance-competitive-advantage-india"
        }
      ]
    }
  },

  "growthora-insights/founder-to-professional-management-india": {
    title: "Founder-Led to Professional Management | Growthora",
    description: "Explore the transition from founder-led operations to professional management through stronger leadership, systems, delegation and accountability.",
    url: "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india",
    canonical: "/growthora-insights/founder-to-professional-management-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india",
          "name": "Founder-Led to Professional Management | Growthora",
          "description": "Explore the transition from founder-led operations to professional management through stronger leadership, systems, delegation and accountability.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Founder-Led to Professional Management", "item": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india#topic",
          "name": "Founder-Led to Professional Management",
          "url": "https://growthoraadvisory.com/growthora-insights/founder-to-professional-management-india"
        }
      ]
    }
  },

  "growthora-insights/private-limited-vs-llp-vs-opc-india": {
    title: "Private Limited vs LLP vs OPC in India 2026 | Growthora",
    description: "Compare Private Limited, LLP and OPC structures in India across ownership, compliance, funding readiness, taxation and suitability for different founder needs.",
    url: "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india",
    canonical: "/growthora-insights/private-limited-vs-llp-vs-opc-india",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india",
          "name": "Private Limited vs LLP vs OPC in India 2026 | Growthora",
          "description": "Compare Private Limited, LLP and OPC structures in India across ownership, compliance, funding readiness, taxation and suitability for different founder needs.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Private Limited vs LLP vs OPC in India", "item": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india#topic",
          "name": "Private Limited vs LLP vs OPC in India",
          "url": "https://growthoraadvisory.com/growthora-insights/private-limited-vs-llp-vs-opc-india"
        }
      ]
    }
  },

  "growthora-insights/pmfme-scheme-food-processing-subsidy": {
    title: "PMFME Scheme: Food Processing Subsidy Guide | Growthora",
    description: "Explore the PMFME scheme for micro food processing units, including eligibility, subsidy support, documentation, application steps and business preparation.",
    url: "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy",
    canonical: "/growthora-insights/pmfme-scheme-food-processing-subsidy",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy",
          "name": "PMFME Scheme: Food Processing Subsidy Guide | Growthora",
          "description": "Explore the PMFME scheme for micro food processing units, including eligibility, subsidy support, documentation, application steps and business preparation.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "PMFME Scheme for Food Processing Units", "item": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy#topic",
          "name": "PMFME Scheme for Food Processing Units",
          "url": "https://growthoraadvisory.com/growthora-insights/pmfme-scheme-food-processing-subsidy"
        }
      ]
    }
  },

  "growthora-insights/mudra-loan-vs-cgtmse-2026": {
    title: "Mudra Loan vs CGTMSE 2026: Key Differences | Growthora",
    description: "Compare Mudra Loan and CGTMSE for business funding, including borrower eligibility, loan structure, collateral approach, lender route and suitable use cases.",
    url: "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026",
    canonical: "/growthora-insights/mudra-loan-vs-cgtmse-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026",
          "name": "Mudra Loan vs CGTMSE 2026: Key Differences | Growthora",
          "description": "Compare Mudra Loan and CGTMSE for business funding, including borrower eligibility, loan structure, collateral approach, lender route and suitable use cases.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Mudra Loan vs CGTMSE", "item": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026#topic",
          "name": "Mudra Loan vs CGTMSE",
          "url": "https://growthoraadvisory.com/growthora-insights/mudra-loan-vs-cgtmse-2026"
        }
      ]
    }
  },

  "growthora-insights/iso-certification-msme-guide": {
    title: "ISO for MSMEs: Standards, Cost & Funding | Growthora",
    description: "Explore ISO certification for MSMEs, including common standards, expected cost factors, certification steps, documents, business benefits and funding support.",
    url: "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide",
    canonical: "/growthora-insights/iso-certification-msme-guide",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide",
          "name": "ISO for MSMEs: Standards, Cost & Funding | Growthora",
          "description": "Explore ISO certification for MSMEs, including common standards, expected cost factors, certification steps, documents, business benefits and funding support.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "ISO Certification for MSMEs", "item": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide#topic",
          "name": "ISO Certification for MSMEs",
          "url": "https://growthoraadvisory.com/growthora-insights/iso-certification-msme-guide"
        }
      ]
    }
  },

  "growthora-insights/dpiit-startup-india-recognition-2026": {
    title: "DPIIT Startup Recognition 2026: Step-by-Step | Growthora",
    description: "Learn the DPIIT Startup India recognition process, eligibility, documents, application steps, common issues and business benefits for qualifying startups.",
    url: "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026",
    canonical: "/growthora-insights/dpiit-startup-india-recognition-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026",
          "name": "DPIIT Startup Recognition 2026: Step-by-Step | Growthora",
          "description": "Learn the DPIIT Startup India recognition process, eligibility, documents, application steps, common issues and business benefits for qualifying startups.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "DPIIT Startup India Recognition", "item": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026#topic",
          "name": "DPIIT Startup India Recognition",
          "url": "https://growthoraadvisory.com/growthora-insights/dpiit-startup-india-recognition-2026"
        }
      ]
    }
  },

  "growthora-insights/pmegp-scheme-2026-guide": {
    title: "PMEGP 2026: Eligibility, Subsidy & Application | Growthora",
    description: "Understand PMEGP eligibility, subsidy structure, project categories, required documents, application steps and practical preparation for a new micro enterprise.",
    url: "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide",
    canonical: "/growthora-insights/pmegp-scheme-2026-guide",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide",
          "name": "PMEGP 2026: Eligibility, Subsidy & Application | Growthora",
          "description": "Understand PMEGP eligibility, subsidy structure, project categories, required documents, application steps and practical preparation for a new micro enterprise.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "PMEGP Scheme 2026 Guide", "item": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide#topic",
          "name": "PMEGP Scheme 2026 Guide",
          "url": "https://growthoraadvisory.com/growthora-insights/pmegp-scheme-2026-guide"
        }
      ]
    }
  },

  "growthora-insights/gem-registration-msme-2026": {
    title: "GeM Registration for MSMEs 2026: Complete Guide | Growthora",
    description: "Learn how MSMEs can register and sell on Government e-Marketplace, including seller requirements, documents, listing basics, bids and procurement readiness.",
    url: "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026",
    canonical: "/growthora-insights/gem-registration-msme-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026",
          "name": "GeM Registration for MSMEs 2026: Complete Guide | Growthora",
          "description": "Learn how MSMEs can register and sell on Government e-Marketplace, including seller requirements, documents, listing basics, bids and procurement readiness.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "GeM Registration for MSMEs", "item": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026#topic",
          "name": "GeM Registration for MSMEs",
          "url": "https://growthoraadvisory.com/growthora-insights/gem-registration-msme-2026"
        }
      ]
    }
  },

  "growthora-insights/msme-business-loan-10-lakh": {
    title: "₹10 Lakh MSME Business Loan 2026 | Growthora",
    description: "Explore routes for a ₹10 lakh MSME business loan, including eligibility, lender expectations, documents, credit readiness and practical application preparation.",
    url: "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh",
    canonical: "/growthora-insights/msme-business-loan-10-lakh",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh",
          "name": "₹10 Lakh MSME Business Loan 2026 | Growthora",
          "description": "Explore routes for a ₹10 lakh MSME business loan, including eligibility, lender expectations, documents, credit readiness and practical application preparation.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "₹10 Lakh MSME Business Loan", "item": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh#topic",
          "name": "₹10 Lakh MSME Business Loan",
          "url": "https://growthoraadvisory.com/growthora-insights/msme-business-loan-10-lakh"
        }
      ]
    }
  },

  "growthora-insights/msme-subsidy-schemes-india-2026": {
    title: "MSME Subsidy Schemes India 2026: Complete Guide | Growthora",
    description: "Explore major subsidy and support schemes for Indian MSMEs, with guidance on eligibility, incentives, documentation and how to shortlist relevant programs.",
    url: "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026",
    canonical: "/growthora-insights/msme-subsidy-schemes-india-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026",
          "name": "MSME Subsidy Schemes India 2026: Complete Guide | Growthora",
          "description": "Explore major subsidy and support schemes for Indian MSMEs, with guidance on eligibility, incentives, documentation and how to shortlist relevant programs.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "MSME Subsidy Schemes in India", "item": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026#topic",
          "name": "MSME Subsidy Schemes in India",
          "url": "https://growthoraadvisory.com/growthora-insights/msme-subsidy-schemes-india-2026"
        }
      ]
    }
  },

  "growthora-insights/gst-compliance-msme-2026": {
    title: "GST Compliance for MSMEs in 2026: Complete Guide | Growthora",
    description: "Understand key GST compliance areas for MSMEs, including registration, returns, input tax credit, documentation, reconciliations and penalty-risk reduction.",
    url: "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026",
    canonical: "/growthora-insights/gst-compliance-msme-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026",
          "name": "GST Compliance for MSMEs in 2026: Complete Guide | Growthora",
          "description": "Understand key GST compliance areas for MSMEs, including registration, returns, input tax credit, documentation, reconciliations and penalty-risk reduction.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "GST Compliance for MSMEs", "item": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026#topic",
          "name": "GST Compliance for MSMEs",
          "url": "https://growthoraadvisory.com/growthora-insights/gst-compliance-msme-2026"
        }
      ]
    }
  },

  "growthora-insights/stand-up-india-scheme-2026": {
    title: "Stand-Up India: Eligibility, Loan & Status Guide | Growthora",
    description: "Review Stand-Up India eligibility, loan structure, beneficiary conditions, documentation and the scheme status information relevant to founders in 2026.",
    url: "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026",
    canonical: "/growthora-insights/stand-up-india-scheme-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026",
          "name": "Stand-Up India: Eligibility, Loan & Status Guide | Growthora",
          "description": "Review Stand-Up India eligibility, loan structure, beneficiary conditions, documentation and the scheme status information relevant to founders in 2026.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Stand-Up India Scheme", "item": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026#topic",
          "name": "Stand-Up India Scheme",
          "url": "https://growthoraadvisory.com/growthora-insights/stand-up-india-scheme-2026"
        }
      ]
    }
  },

  "growthora-insights/udyam-registration-2026": {
    title: "Udyam Registration 2026: MSME Benefits & Process | Growthora",
    description: "Learn how Udyam Registration works, who can register, what information is required and how MSME classification connects with business benefits and schemes.",
    url: "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026",
    canonical: "/growthora-insights/udyam-registration-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026",
          "name": "Udyam Registration 2026: MSME Benefits & Process | Growthora",
          "description": "Learn how Udyam Registration works, who can register, what information is required and how MSME classification connects with business benefits and schemes.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Udyam Registration 2026", "item": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026#topic",
          "name": "Udyam Registration 2026",
          "url": "https://growthoraadvisory.com/growthora-insights/udyam-registration-2026"
        }
      ]
    }
  },

  "growthora-insights/msme-financial-model-template": {
    title: "MSME Financial Model & Project Report Guide | Growthora",
    description: "Learn what lenders expect in an MSME financial model and project report, including projections, assumptions, cash flow, ratios, funding needs and presentation.",
    url: "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template",
    canonical: "/growthora-insights/msme-financial-model-template",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template",
          "name": "MSME Financial Model & Project Report Guide | Growthora",
          "description": "Learn what lenders expect in an MSME financial model and project report, including projections, assumptions, cash flow, ratios, funding needs and presentation.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "MSME Financial Model and Project Report", "item": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template#topic",
          "name": "MSME Financial Model and Project Report",
          "url": "https://growthoraadvisory.com/growthora-insights/msme-financial-model-template"
        }
      ]
    }
  },

  "growthora-insights/udyam-registration-step-by-step": {
    title: "Udyam Registration Step-by-Step Guide 2026 | Growthora",
    description: "Follow the Udyam Registration process step by step and understand how enterprise classification can affect MSME benefits, schemes, finance and compliance.",
    url: "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step",
    canonical: "/growthora-insights/udyam-registration-step-by-step",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step",
          "name": "Udyam Registration Step-by-Step Guide 2026 | Growthora",
          "description": "Follow the Udyam Registration process step by step and understand how enterprise classification can affect MSME benefits, schemes, finance and compliance.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "Udyam Registration Step-by-Step", "item": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step#topic",
          "name": "Udyam Registration Step-by-Step",
          "url": "https://growthoraadvisory.com/growthora-insights/udyam-registration-step-by-step"
        }
      ]
    }
  },

  "growthora-insights/cgtmse-eligibility-2026": {
    title: "CGTMSE Eligibility 2026: Guide & Common Mistakes | Growthora",
    description: "Understand CGTMSE eligibility, lender expectations, borrower conditions, documentation and common application mistakes that can weaken an MSE credit proposal.",
    url: "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026",
    canonical: "/growthora-insights/cgtmse-eligibility-2026",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://growthoraadvisory.com/#organization",
          "name": "Growthora Advisory Private Limited",
          "alternateName": "Growthora",
          "url": "https://growthoraadvisory.com/",
          "email": "info@growthoraadvisory.com",
          "telephone": "+91 90054 27979",
          "sameAs": ["https://www.linkedin.com/company/growthora-advisory-private-limited/"],
          "areaServed": { "@type": "Country", "name": "India" }
        },
        {
          "@type": "WebSite",
          "@id": "https://growthoraadvisory.com/#website",
          "url": "https://growthoraadvisory.com/",
          "name": "Growthora",
          "publisher": { "@id": "https://growthoraadvisory.com/#organization" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "WebPage",
          "@id": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026#webpage",
          "url": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026",
          "name": "CGTMSE Eligibility 2026: Guide & Common Mistakes | Growthora",
          "description": "Understand CGTMSE eligibility, lender expectations, borrower conditions, documentation and common application mistakes that can weaken an MSE credit proposal.",
          "isPartOf": { "@id": "https://growthoraadvisory.com/#website" },
          "breadcrumb": { "@id": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026#breadcrumb" },
          "mainEntity": { "@id": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026#topic" },
          "inLanguage": "en-IN"
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026#breadcrumb",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://growthoraadvisory.com/" },
            { "@type": "ListItem", "position": 2, "name": "Growthora Insights", "item": "https://growthoraadvisory.com/growthora-insights" },
            { "@type": "ListItem", "position": 3, "name": "CGTMSE Eligibility 2026", "item": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026" }
          ]
        },
        {
          "@type": "Thing",
          "@id": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026#topic",
          "name": "CGTMSE Eligibility 2026",
          "url": "https://growthoraadvisory.com/growthora-insights/cgtmse-eligibility-2026"
        }
      ]
    }
  }
};
