"use client";

import { ServiceHub } from "@/components/ServiceHub";

/* ── Sub-service data ──────────────────────────────────────────────────────── */
type SubService = {
  id: string;
  label: string;
  title: string;
  description: string;
  keyBenefits: string[];
  bestFor: string[];
  whatWeDo: string[];
  whyChoose: string[];
};

type ServiceGroup = {
  group: string;
  items: SubService[];
};

const REGISTRATION_DATA: ServiceGroup[] = [
  {
    group: "Company Registration",
    items: [
      {
        id: "llp",
        label: "Limited Liability Partnership (LLP)",
        title: "Limited Liability Partnership (LLP)",
        description:
          "A Limited Liability Partnership combines the operational flexibility of a traditional partnership with the robust legal protection of limited liability. It is the ideal corporate structure for professional services, boutique agencies, specialized consulting firms, and rapidly growing businesses.",
        keyBenefits: [
          "Limited Liability Protection: Safeguards partners from corporate debts and liabilities",
          "Distinct Legal Identity: Operates as a separate legal business entity under law",
          "Simplified Compliance: Enjoys lower annual compliance burdens compared to a Private Limited Company",
          "Optimized for Services: Highly suitable for service-based businesses and knowledge professionals",
        ],
        bestFor: ["Consultants", "Agencies", "Professional Firms", "Small Growing Businesses"],
        whatWeDo: [
          "Name Approval Assistance: Streamlining the MCA name reservation process",
          "LLP Incorporation Filing: Handling the comprehensive FiLLiP documentation and submission",
          "PAN & TAN Allocation: Fast-tracking essential tax registration applications",
          "LLP Agreement Drafting: Preparing custom partnership agreements tailored to your business rules",
          "End-to-End Compliance Guidance: Delivering seamless, expert support at every stage of registration",
        ],
        whyChoose: [
          "Enhanced Safety: Significantly safer and more secure than a general partnership firm",
          "Asset Protection: Ensures personal assets remain entirely protected from corporate risk",
          "Effortless Management: Offers structured internal management with clear partnership clauses",
          "Cost-Effective Architecture: Low setup costs and economical ongoing maintenance",
          "Superior Operational Flexibility: Allows easy capital changes and seamless transfer of ownership",
        ],
      },
      {
        id: "proprietorship",
        label: "Proprietorship Registration",
        title: "Proprietorship Registration",
        description:
          "The simplest and most cost-effective structure for solo entrepreneurs. Quick to establish with minimal compliance burden - ideal for freelancers, independent consultants, and early-stage businesses testing their first venture.",
        keyBenefits: [
          "Zero Setup Complexity: Fastest business structure to activate in India",
          "Complete Control: Owner retains full decision-making authority and all profits",
          "Minimal Regulatory Burden: No annual statutory filings, no ROC compliance",
          "Lowest Compliance Cost: Negligible recurring costs beyond GST and income tax",
        ],
        bestFor: ["Freelancers", "Independent Consultants", "Small Traders", "Early-Stage Founders"],
        whatWeDo: [
          "Business Name Registration: Establishing a recognized trade name for the proprietorship",
          "GST Linkage: Registering under GST if turnover threshold is met or crossed-state supply exists",
          "Bank Account Support: Facilitating current account setup with proper documentation",
          "License Procurement: Identifying and obtaining necessary trade and local body licenses",
          "PAN Alignment: Ensuring income tax compliance is correctly structured under owner's PAN",
        ],
        whyChoose: [
          "Fastest way to start a legitimate business in India with no minimum capital",
          "Business income flows directly into the owner's hands with no double taxation",
          "No mandatory audits below turnover threshold - lower annual cost burden",
          "Easy to convert to a Private Limited or LLP as the business scales",
          "Requires minimum documentation - ideal for first-time business owners",
        ],
      },
      {
        id: "pvt-ltd",
        label: "Private Limited Company",
        title: "Private Limited Company",
        description:
          "India's most trusted corporate structure for startups and growth-focused businesses. Offers strong liability protection, equity fundraising capability, and a credible identity that satisfies investors, lenders, and large enterprise clients.",
        keyBenefits: [
          "Limited Liability: Shareholders are protected; personal assets are never at risk",
          "Equity-Ready: Structured to accept institutional investment, angel funding, and VC rounds",
          "Perpetual Existence: The company survives independently of any individual shareholder",
          "Maximum Credibility: Preferred by lenders, investors, and enterprise procurement teams",
        ],
        bestFor: ["Startups Raising Funding", "Tech Companies", "Scale-Focused Businesses", "Multi-Founder Teams"],
        whatWeDo: [
          "DIN & DSC Procurement: Director Identification Numbers and Digital Signatures for all founders",
          "Name Approval via RUN: MCA name reservation with conflict and trademark checks",
          "SPICe+ Filing: Comprehensive incorporation form covering MOA, AOA, PAN, and TAN",
          "MOA & AOA Drafting: Objects clause and governance rules tailored to your business plan",
          "Compliance Calendar Setup: Structured annual filing roadmap from day one",
        ],
        whyChoose: [
          "Strongly preferred by institutional investors, VCs, and angel networks in India",
          "Adds significant credibility for enterprise client onboarding and RFP responses",
          "Enables ESOP issuance - a critical lever for attracting early technical talent",
          "Perpetual existence ensures the company survives founder changes or exits",
          "Most scheme-eligible structure for government grants, DPIIT recognition, and SIDBI programs",
        ],
      },
      {
        id: "partnership",
        label: "Partnership Firm Registration",
        title: "Partnership Firm Registration",
        description:
          "A straightforward structure for two or more people running a business together, governed by a formal partnership deed that clearly defines rights, responsibilities, and profit-sharing between all partners.",
        keyBenefits: [
          "Simple Formation: Minimal documentation and no complex government filings required",
          "Flexible Profit Sharing: Partners can define any profit ratio in the deed",
          "Shared Decision Making: Distributed management leverages all partners' expertise",
          "Low Compliance Overhead: No ROC filings, simpler annual obligations",
        ],
        bestFor: ["Family Businesses", "Professional Practices", "Small Trading Firms", "Co-Founders Without Startup Intent"],
        whatWeDo: [
          "Partnership Deed Drafting: Comprehensive deed covering roles, profit ratios, exit clauses, and dispute resolution",
          "Firm PAN Registration: PAN in the firm's name, separate from each partner's personal PAN",
          "GST Registration Linkage: Ensuring GST is correctly registered in the partnership firm's name",
          "Bank Account Support: Facilitating current account opening with the partnership deed",
          "Regulatory Compliance Review: Identifying applicable local licenses and trade registrations",
        ],
        whyChoose: [
          "Quick to form and simple to dissolve - low structural risk for early-stage collaborations",
          "Partners have complete control without external governance requirements or board obligations",
          "Flexible profit and loss distribution aligned to partner contribution or agreement",
          "No mandatory statutory audit below prescribed turnover threshold",
          "Can be converted to LLP or Private Limited if scale demands a stronger structure",
        ],
      },
    ],
  },
  {
    group: "Trademark Registration",
    items: [
      {
        id: "trademark",
        label: "Trademark Registration",
        title: "Trademark Registration",
        description:
          "A registered trademark gives your brand name, logo, or tagline exclusive legal protection across India. It prevents competitors from copying your identity and is a prerequisite for many platform listings, investor due diligence processes, and export documentation.",
        keyBenefits: [
          "Exclusive Brand Ownership: Legally enforceable right to use your mark in the registered class",
          "Legal Deterrent: Registered ™ symbol discourages copying and enables infringement action",
          "Platform Eligibility: Required for Amazon Brand Registry, Flipkart, and major marketplaces",
          "Brand Valuation: IP assets increase enterprise value and appear on investor term sheets",
        ],
        bestFor: ["Product Brands", "D2C Businesses", "SaaS Companies", "Any Recognizable Identity"],
        whatWeDo: [
          "Trademark Search & Clearance: Comprehensive database search to identify conflicts before filing",
          "Class Identification: Identifying the correct Nice Classification classes for your business",
          "TM-A Application Filing: End-to-end filing on the official IP India trademark portal",
          "Examination Response: Handling objections raised by the trademark examiner",
          "Registration Certificate Tracking: Following through to the final TM registration certificate",
        ],
        whyChoose: [
          "Prevents brand dilution and identity theft by competitors and domain squatters",
          "Enables Amazon and Flipkart Brand Registry - critical for D2C and e-commerce businesses",
          "Adds measurable IP value to the business, increasing investor and acquirer interest",
          "Protects against cybersquatting and unauthorized use of your brand on digital platforms",
          "Once registered, valid for 10 years and renewable indefinitely at low cost",
        ],
      },
    ],
  },
  {
    group: "GST Registration",
    items: [
      {
        id: "gst",
        label: "GST Registration",
        title: "GST Registration",
        description:
          "GST registration is mandatory for businesses exceeding the turnover threshold and for any business supplying across state borders or selling through e-commerce platforms. It enables input tax credit recovery and is required for most B2B contracts and government tenders.",
        keyBenefits: [
          "Legal Compliance: Avoid penalties and prosecution under the CGST Act",
          "Input Tax Credit: Recover GST paid on business expenses and reduce effective tax burden",
          "Interstate Trade Enabled: Mandatory for any supply crossing state boundaries",
          "B2B & Tender Prerequisite: Most corporate and government buyers require a valid GSTIN",
        ],
        bestFor: ["Businesses Above ₹40L Turnover", "E-Commerce Sellers", "Interstate Suppliers", "B2B Service Providers"],
        whatWeDo: [
          "PAN & Business Document Review: Verifying all prerequisite documents before application",
          "GST Portal Registration: End-to-end application on the GST Network portal",
          "GSTIN Procurement: Obtaining the unique 15-digit Goods and Services Tax Identification Number",
          "HSN/SAC Code Identification: Mapping your products or services to the correct tax codes",
          "First Return Filing Support: Guiding through GSTR-1 and GSTR-3B for the initial months",
        ],
        whyChoose: [
          "Avoid substantial penalties for unregistered supply - non-compliance risk is high and costly",
          "Claim Input Tax Credit to reduce your effective cost on business purchases and services",
          "Required by most corporate procurement teams as a vendor prerequisite before onboarding",
          "Enables e-commerce selling on all major Indian platforms including Amazon, Flipkart, and Meesho",
          "One registration covers all your business activities across India under a single GSTIN",
        ],
      },
    ],
  },
  {
    group: "MSME / Udyam Registration",
    items: [
      {
        id: "msme",
        label: "MSME / Udyam Registration",
        title: "MSME / Udyam Registration",
        description:
          "Udyam registration is the Government of India's official recognition as a Micro, Small, or Medium Enterprise. It unlocks priority-sector lending, scheme eligibility, and procurement preferences that materially reduce the cost of capital and operations for qualifying businesses.",
        keyBenefits: [
          "Priority Sector Lending: Banks are mandated to lend a percentage of credit to MSMEs at lower rates",
          "Scheme & Subsidy Access: Gateway to CGTMSE, PMMY, Stand-Up India, and dozens more schemes",
          "Government Tender Preference: MSMEs receive price preference and purchase preference in public procurement",
          "Delayed Payment Protection: MSME Act mandates payment within 45 days; recourse through MSME Samadhaan",
        ],
        bestFor: ["Manufacturing Units", "Service Businesses", "Eligible Traders", "Any Business Seeking Scheme Benefits"],
        whatWeDo: [
          "Eligibility Assessment: Verifying investment and turnover against current MSME classification norms",
          "Udyam Portal Registration: Completing the Aadhaar and PAN-linked registration on the official portal",
          "Certificate Procurement: Obtaining the Udyam Registration Certificate with unique URN",
          "Aadhaar & PAN Linkage: Ensuring all identity verification requirements are met correctly",
          "Scheme Eligibility Mapping: Identifying the specific schemes and benefits unlocked post-registration",
        ],
        whyChoose: [
          "Free to register - no government fee; takes hours not weeks when documentation is ready",
          "Unlocks CGTMSE collateral-free loans up to ₹5 Cr - the single most valuable benefit for most MSMEs",
          "Mandatory prerequisite for numerous MSME-targeted government grants and subsidy schemes",
          "Provides statutory protection against payment delays from larger buyers and corporates",
          "Recognized across all banks, financial institutions, and government procurement systems",
        ],
      },
    ],
  },
  {
    group: "GeM Registration",
    items: [
      {
        id: "gem",
        label: "GeM Registration",
        title: "GeM Registration",
        description:
          "The Government e-Marketplace (GeM) is India's official procurement portal for all Central and State government entities. A seller registration gives direct access to government buyers across departments - without intermediaries, commissions, or tender complexity.",
        keyBenefits: [
          "Direct Government Buyer Access: Sell to 10,000+ government departments and PSUs",
          "No Commissions or Middlemen: Transparent direct procurement model",
          "Large Predictable Orders: Government procurement runs on fixed budgets and annual cycles",
          "Institutional Credibility: GeM seller status signals compliance and reliability to all buyers",
        ],
        bestFor: ["Manufacturers", "Service Providers", "Traders", "Any Business That Can Supply to Government"],
        whatWeDo: [
          "Seller Account Creation: End-to-end registration on the GeM portal with all required documentation",
          "OEM / Reseller Status Setup: Identifying and configuring the correct seller category for your business",
          "Category & Product Listing: Cataloguing your products and services in the correct GeM categories",
          "GeM Caution Money Guidance: Advising on deposit requirements and compliance thresholds",
          "Order Management Orientation: Training on bid response, order acceptance, and delivery confirmation",
        ],
        whyChoose: [
          "Government procurement is one of India's largest and most consistent buying pools",
          "No middlemen, no commissions - full order value flows directly to the seller",
          "Accelerates B2G revenue with transparent, rule-based procurement from verified buyers",
          "Strong advantage for MSME-registered businesses, who get preference in government purchasing",
          "Passive lead generation - government buyers browse and approach registered sellers directly",
        ],
      },
    ],
  },
];

export function RegistrationHub() {
  return (
    <ServiceHub
      data={REGISTRATION_DATA}
      sidebarPrompt="Not sure which registration applies to your business?"
    />
  );
}
