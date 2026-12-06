import { SITE } from "@/lib/site";

const ORG_ID = `${SITE.url}/#organization`;
const LEGAL_NAME = "Growthora Advisory Private Limited";
const LOGO = `${SITE.url}/logo.png`;

const SOCIAL_PROFILES = [
  "https://www.instagram.com/growthora_advisory",
  "https://www.linkedin.com/company/growthora-advisory-private-limited/",
];

/**
 * Builds the sitewide Organization + WebSite JSON-LD graph.
 *
 * Modelled as a ProfessionalService so search engines and AI assistants can
 * place Growthora correctly as a business-advisory firm serving India.
 *
 * @returns A schema.org graph object ready to JSON-stringify into a
 *   `<script type="application/ld+json">` tag.
 */
export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: SITE.name,
        legalName: LEGAL_NAME,
        url: SITE.url,
        description: SITE.description,
        slogan: SITE.tagline,
        foundingDate: "2018",
        email: SITE.email,
        telephone: SITE.phone,
        logo: { "@type": "ImageObject", url: LOGO },
        image: LOGO,
        priceRange: "₹₹",
        areaServed: { "@type": "Country", name: "India" },
        knowsAbout: [
          "MSME funding",
          "Collateral-free business loans",
          "CGTMSE scheme",
          "Government schemes and subsidies",
          "Udyam registration",
          "GST registration",
          "Company registration",
          "Startup India (DPIIT) recognition",
          "GST and ROC compliance",
          "ISO, FSSAI and ZED certification",
          "Project reports and financial modelling",
          "Branding and growth marketing",
          "Business strategy and expansion",
        ],
        sameAs: SOCIAL_PROFILES,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: SITE.phone,
          email: SITE.email,
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        address: SITE.offices
          .filter((o) => o.status === "active")
          .map((o) => {
            const addr: Record<string, string> = {
              "@type": "PostalAddress",
              addressLocality: o.city,
              addressCountry: "IN",
            };
            if (o.line) addr.streetAddress = o.line;
            return addr;
          }),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

type Crumb = { name: string; url: string };

/** BreadcrumbList schema from an ordered list of {name, url} crumbs. */
export function breadcrumbList(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url.startsWith("http") ? c.url : `${SITE.url}${c.url}`,
    })),
  };
}

/** Service schema for a service offering, tied to the Organization as provider. */
export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  offers?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType ?? input.name,
    url: `${SITE.url}${input.path}`,
    areaServed: { "@type": "Country", name: "India" },
    provider: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
    },
    ...(input.offers && input.offers.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${input.name} services`,
            itemListElement: input.offers.map((o) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: o },
            })),
          },
        }
      : {}),
  };
}

/**
 * GovernmentService schema for a scheme page. Growthora is the advisory
 * provider that helps businesses access the scheme run by `fundingOrg`.
 */
export function schemeSchema(input: {
  name: string;
  description: string;
  path: string;
  fundingOrg: string;
  areaServed: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name: input.name,
    description: input.description,
    url: `${SITE.url}${input.path}`,
    serviceType: "Government scheme advisory",
    areaServed: input.areaServed
      ? { "@type": "AdministrativeArea", name: input.areaServed }
      : { "@type": "Country", name: "India" },
    provider: { "@type": "GovernmentOrganization", name: input.fundingOrg },
    serviceOperator: { "@id": ORG_ID },
  };
}

/** FAQPage schema from a list of {q, a} pairs. Aids AI-search citation. */
export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** ItemList schema for a directory/listing page. */
export function itemList(input: { name: string; description?: string; items: Crumb[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    numberOfItems: input.items.length,
    itemListElement: input.items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: it.url.startsWith("http") ? it.url : `${SITE.url}${it.url}`,
    })),
  };
}
