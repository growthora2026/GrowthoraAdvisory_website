import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: [

      "motion",
      "motion/react",
      "@portabletext/react",
      "@sanity/client",
      "groq-sdk",
      "gsap",
    ],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    // Next 16 defaults changed; keep the Next 15 values so images render exactly as before
    qualities: [50, 75, 95],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" }
    ],
  },
  async redirects() {
    return [
      // Base / generic redirects
      { source: "/eligibility", destination: "/check-your-elegibality", permanent: true },
      { source: "/check-eligibility", destination: "/check-your-elegibality", permanent: true },
      { source: "/scheme-eligibility", destination: "/check-your-elegibality", permanent: true },
      { source: "/bussiness-suchna", destination: "/business-suchna", permanent: true },
      { source: "/assessment", destination: "/book-a-consultation", permanent: true },
      { source: "/resources", destination: "/growthora-insights", permanent: true },
      { source: "/resources/blog", destination: "/growthora-insights", permanent: true },
      { source: "/resources/blog/:slug*", destination: "/growthora-insights/:slug*", permanent: true },
      { source: "/service", destination: "/services", permanent: true },
      { source: "/schems", destination: "/govtschemes", permanent: true },
      { source: "/schems/:slug*", destination: "/govtschemes/:slug*", permanent: true },
      { source: "/government-schemes", destination: "/govtschemes", permanent: true },
      { source: "/business-registration", destination: "/services/registration", permanent: true },
      { source: "/msme", destination: "/services/msme-benefits", permanent: true },
      { source: "/startup-funding", destination: "/services/finance-funding", permanent: true },

      // Services redirects
      { source: "/services/msme-support", destination: "/services/msme-benefits", permanent: true },
      { source: "/services/non-refundable-grant-support", destination: "/services/finance-funding", permanent: true },
      { source: "/services/branding", destination: "/services/digital-marketing", permanent: true },
      { source: "/branding", destination: "/services/digital-marketing", permanent: true },
      { source: "/services/company-registration", destination: "/services/registration", permanent: true },
      { source: "/services/business-certification", destination: "/services/certifications", permanent: true },
      { source: "/services/business-strategy", destination: "/services/certifications", permanent: true },
      { source: "/services/udyam-registration", destination: "/services/registration", permanent: true },
      { source: "/services/fssai-registration", destination: "/services/certifications", permanent: true },

      // Industries URL mapping
      { source: "/industries/service", destination: "/industries/services", permanent: true },
      { source: "/industries/trading", destination: "/industries/retail-ecommerce", permanent: true },
      { source: "/industries/media%2C-gaming-animation", destination: "/industries/media-gaming-animation", permanent: true },
      { source: "/industries/media,-gaming-animation", destination: "/industries/media-gaming-animation", permanent: true },

      // Blog categories -> Insights
      { source: "/blog/category/:slug*", destination: "/growthora-insights", permanent: true },

      // Malformed /blog/blog double paths
      { source: "/blog/blog/:slug*", destination: "/growthora-insights/:slug*", permanent: true },

      // Root-level legacy grant & scheme URLs -> exact insights / schemes
      { source: "/growth-grant-startups", destination: "/growthora-insights/growth-grant", permanent: true },
      { source: "/how-government-grants-work", destination: "/growthora-insights/how-government-grants", permanent: true },
      { source: "/verify-udyam-certificate-online", destination: "/growthora-insights/how-to-verify-udyam-certificate-online", permanent: true },
      { source: "/pm-fasal-bima-yojana", destination: "/growthora-insights/pm-fasal-bima-yojanaa-explained", permanent: true },
      { source: "/naif-agriculture-infrastructure-fund", destination: "/growthora-insights/naif-scheme-agriculture-infrastructure-fund", permanent: true },
      { source: "/social-fund-social-venture-fund", destination: "/growthora-insights/social-fund-how-social-venture-funds-work-in-india", permanent: true },
      { source: "/spark-grant-startups", destination: "/growthora-insights/spark-grant-equity-free-funding-for-startups", permanent: true },
      { source: "/ujjwala-yojana-2-0", destination: "/growthora-insights/ujjwala-yojana-2-0", permanent: true },
      { source: "/pitch-to-rise-startup-pitch-funding", destination: "/growthora-insights/pitch-to-rise-how-pitch-based-startup-funding-works", permanent: true },
      { source: "/pm-surya-ghar-yojana", destination: "/growthora-insights/pm-surya-ghar-yojana", permanent: true },
      { source: "/pro-fund-support-scheme", destination: "/growthora-insights/pro-fund-support", permanent: true },
      { source: "/download-msme-certificate", destination: "/growthora-insights/download-msme-certificate-udyam-certificate", permanent: true },
      { source: "/master-fund-fund-of-funds-startups", destination: "/growthora-insights/master-fund-how-india-s-fund-of-funds-for-startups-works", permanent: true },
      { source: "/agri-business-grant-acabc", destination: "/growthora-insights/agri-business-grant", permanent: true },
      { source: "/minimum-capital-requirement-llp", destination: "/growthora-insights/minimum-capital-requirement", permanent: true },
      { source: "/consortia-tender-marketing-scheme-ctms", destination: "/growthora-insights/consortia-tender-marketing-scheme-ctms", permanent: true },
      { source: "/start-up-support-scheme-nidhi-sss", destination: "/growthora-insights/start-up-support-scheme-sss-how-nidhi-sss-works", permanent: true },
      { source: "/tide-2-0-scheme", destination: "/growthora-insights/tide-2-0-scheme-funding", permanent: true },

      // Specific Schemes mapped directly to their live /govtschemes pages
      { source: "/schemes/kkt-program-tn", destination: "/govtschemes/kkt-program-tn", permanent: true },
      { source: "/schemes/ongc-startup-fund", destination: "/govtschemes/ongc-startup-fund", permanent: true },
      { source: "/schemes/tn-cluster-growth-plan", destination: "/govtschemes/tn-cluster-growth-plan", permanent: true },
      { source: "/schemes/arise-loan-tn", destination: "/govtschemes/arise-loan-tn", permanent: true },
      { source: "/schemes/start-up-support-scheme-sss", destination: "/govtschemes/start-up-support-scheme-sss", permanent: true },
      { source: "/schemes/act-grant-for-ngo", destination: "/govtschemes/act-grant-for-ngo", permanent: true },
      { source: "/schemes/sidbi-green-finance-loan", destination: "/govtschemes/sidbi-green-finance-loan", permanent: true },
      { source: "/schemes/nbfc-non-banking-financial-company", destination: "/govtschemes/nbfc-non-banking-financial-company", permanent: true },
      { source: "/schemes/ngo-elevation-program", destination: "/govtschemes/ngo-elevation-program", permanent: true },
      { source: "/schemes/uyegp-scheme-tn", destination: "/govtschemes/uyegp-scheme-tn", permanent: true },
      { source: "/schemes/capital-assistance-boost---tn", destination: "/govtschemes/capital-assistance-boost---tn", permanent: true },
      { source: "/schemes/capital-assistance-boost-tn", destination: "/govtschemes/capital-assistance-boost---tn", permanent: true },
      { source: "/schemes/g-initiate-capital", destination: "/govtschemes/g-initiate-capital", permanent: true },
      { source: "/schemes/empoweredge-mse-cgtmse", destination: "/govtschemes/cgtmse", permanent: true },
      { source: "/schemes/emergency-credit-line-guarantee-scheme-50", destination: "/govtschemes/emergency-credit-line-guarantee-scheme-50", permanent: true },
      { source: "/schemes/tide-20", destination: "/govtschemes/tide-20", permanent: true },
      { source: "/schemes/credit-boost-plan-credit-guarantee-scheme-for-startups", destination: "/govtschemes/credit-boost-plan-credit-guarantee-scheme-for-startups", permanent: true },
      { source: "/schemes/corestage-ventures-gujarat", destination: "/govtschemes/corestage-ventures-gujarat", permanent: true },
      { source: "/schemes/seed-fund-tn", destination: "/govtschemes/seed-fund", permanent: true },
      { source: "/schemes/venture-fund", destination: "/govtschemes/venture-fund", permanent: true },
      { source: "/schemes/dpiit-startup-recognition", destination: "/schemes/startup-india-seed-fund", permanent: true },
      { source: "/schemes/pms-procurement-marketing-support", destination: "/govtschemes/spr-scheme-single-point-registration-scheme-nsic-certificate", permanent: true },
      { source: "/schemes/mse-cdp", destination: "/govtschemes", permanent: true },

      // Growthora Insights aliases -> exact live articles
      { source: "/growthora-insights/vc-funding-for-startups-in-india", destination: "/growthora-insights/vc-funding-for-startups-in-india", permanent: true },
      { source: "/growthora-insights/udyam-registration-in-india-process-documents-eligibility-and-fees", destination: "/growthora-insights/udyam-registration-in-india-process-documents-eligibility-and-fees", permanent: true },
      { source: "/growthora-insights/gem-registration-in-india-process-documents-eligibility-and-fees", destination: "/growthora-insights/gem-registration-in-india-process-documents-eligibility-and-fees", permanent: true },
      { source: "/growthora-insights/e-prerana-karnataka-s-official-professional-tax-portal", destination: "/growthora-insights/e-prerana-karnataka-s-official-professional-tax-portal", permanent: true },
      { source: "/growthora-insights/credit-guarantee-scheme-for-startups", destination: "/growthora-insights/credit-guarantee-scheme-for-startups", permanent: true },
      { source: "/growthora-insights/import-export-code-iec-registration", destination: "/growthora-insights/import-export-code-iec-registration", permanent: true },
      { source: "/growthora-insights/aspire-scheme-full-form-objectives-eligibility", destination: "/growthora-insights/aspire-scheme-full-form-objectives-eligibility", permanent: true },
      { source: "/growthora-insights/istart-rajasthan", destination: "/growthora-insights/istart-rajasthan", permanent: true },

      // Blog articles -> exact matching Insights articles
      { source: "/blog/tide-2-0-scheme", destination: "/growthora-insights/tide-2-0-scheme-funding", permanent: true },
      { source: "/blog/up-pension-scheme-2026", destination: "/growthora-insights/up-pension-scheme", permanent: true },
      { source: "/blog/how-to-apply-import-export-license", destination: "/growthora-insights/how-to-apply-for-an-import-export-code-iec", permanent: true },
      { source: "/blog/consortia-tender-marketing-scheme-ctms", destination: "/growthora-insights/consortia-tender-marketing-scheme-ctms", permanent: true },
      { source: "/blog/consortia-and-tender-marketing-scheme-ctms-complete-guide-mses", destination: "/growthora-insights/consortia-and-tender-marketing-scheme-ctms", permanent: true },
      { source: "/blog/digital-kvic-empowering-village-industries-digital-era", destination: "/growthora-insights/digital-kvic-empowering-village-industries-in-the-digital-era", permanent: true },
      { source: "/blog/msme-loan-schemes-eligibility-interest-rates-2026", destination: "/growthora-insights/what-is-msme-loan-types-eligibility-2026", permanent: true },
      { source: "/blog/government-loan-for-startup-india-schemes-2026", destination: "/growthora-insights/government-loan-for-startup-india-schemes-2026", permanent: true },
      { source: "/blog/eli-scheme-2026-pm-vbay-guide", destination: "/growthora-insights/eli-scheme-2026-pm-vbry-guide", permanent: true },
      { source: "/blog/government-business-loan", destination: "/growthora-insights/government-business-loan-in-india-schemes-eligibility", permanent: true },
      { source: "/blog/dpr-full-form-explained-sector-wise-guide-growthora-process", destination: "/growthora-insights/dpr-full-form-explained-sector-wise-guide-growthora-process", permanent: true },
      { source: "/blog/e-prerana-karnataka-professional-tax-portal", destination: "/growthora-insights/e-prerana-karnataka-s-official-professional-tax-portal", permanent: true },
      { source: "/blog/arivu-education-loan-scheme-eligibility-how-to-apply", destination: "/growthora-insights/arivu-education-loan-scheme-eligibility-loan-amount-and-how-to-apply", permanent: true },
      { source: "/blog/nic-code-for-kirana-store-udyam-registration-guide", destination: "/growthora-insights/nic-code-for-kirana-store", permanent: true },
      { source: "/blog/payroll-herb-ap-employees-pay-slip-download-login-salary", destination: "/growthora-insights/payroll-herb-ap-employees-pay-slip-download-login-and-salary", permanent: true },
      { source: "/blog/gruha-jyothi-scheme-eligibility-benefits-how-to-apply", destination: "/growthora-insights/gruha-jyothi-scheme", permanent: true },
      { source: "/blog/how-to-check-fssai-license-number-real-or-fake", destination: "/growthora-insights/how-check-fssai-license-number-real-or-fake", permanent: true },
      { source: "/blog/epfo-amnesty-scheme-2026-eligibility-how-to-apply", destination: "/growthora-insights/epfo-amnesty-scheme-2026-eligibility-benefits-and-how-to-apply", permanent: true },
      { source: "/blog/idex-challenge-eligibility-grant-how-to-apply", destination: "/growthora-insights/idex-challenge-eligibility-grant-amount-and-how-to-apply", permanent: true },
      { source: "/blog/bharatkosh-payment-how-to-pay-track-status-download-receipt-2026", destination: "/growthora-insights/bharatkosh-payment-how-to-pay-track-status-and-download-your-receipt-2026", permanent: true },
      { source: "/blog/bharat-audyogik-vikas-yojna-bhavya-scheme-guide", destination: "/growthora-insights/bharat-audyogik-vikas-yojna-bhavya", permanent: true },
      { source: "/blog/corporate-mitra-scheme-2026-eligibility-registration", destination: "/growthora-insights/corporate-mitra-scheme-2026-eligibility-fees-and-registration-process", permanent: true },
      { source: "/blog/iay-pmayg-beneficiary-status-check-online-2026", destination: "/growthora-insights/iay-pmayg-beneficiary-status-how-to-check-online-in-2026", permanent: true },
      { source: "/blog/divyangan-swavalamban-yojana-gujarat-eligibility-loan-amount-apply", destination: "/growthora-insights/divyangjan-swavalamban-yojana-gujarat-eligibility-loan-amount-apply", permanent: true },
      { source: "/blog/iso-certification-msme-guide", destination: "/growthora-insights/iso-certification-msme-guide", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
      {
        source: "/:path*\\.(svg|jpg|jpeg|png|webp|avif|ico|mp4|webm|woff2|woff|ttf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/myhero/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/logos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Production only: dev chunk names never change, so caching them makes the
      // browser run stale JS after code changes or a Next.js upgrade
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                {
                  key: "Cache-Control",
                  value: "public, max-age=31536000, immutable",
                },
              ],
            },
          ]
        : []),
    ];
  },
};

export default nextConfig;
