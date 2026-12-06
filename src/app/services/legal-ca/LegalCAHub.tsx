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

const LEGAL_CA_DATA: ServiceGroup[] = [
  {
    group: "Post Registration Compliance",
    items: [
      {
        id: "post-registration",
        label: "Post Registration Compliance",
        title: "Post Registration Compliance",
        description:
          "Registering your company is only the beginning - every registered business in India must fulfil mandatory ongoing compliance requirements to maintain its legal standing, avoid penalties, and operate without regulatory interruption. Post-registration compliance encompasses annual ROC filings, tax returns, financial statements, board meetings, statutory registers, and numerous government reporting obligations that must be completed accurately and on time, every year.",
        keyBenefits: [
          "Uninterrupted Legal Business Status: Timely compliance filings maintain your company's active standing with the Registrar of Companies",
          "Heavy Penalty Avoidance: Missed filings attract compounding daily penalties and director disqualification risks",
          "Clean Financial Audit Trail: Organised compliance records support banking, fundraising, and due diligence processes",
          "Director Protection: Proper compliance protects directors from personal liability and disqualification proceedings",
          "Investor & Bank Confidence: Clean compliance history is a prerequisite for investment rounds and institutional lending",
          "Business Reputation Maintenance: Companies with pending compliance violations face serious credibility damage in the market",
        ],
        bestFor: ["Private Limited Companies", "LLPs", "Partnership Firms", "Startups", "Growing Businesses"],
        whatWeDo: [
          "Annual ROC Filing Management: Preparing and filing AOC-4 (financial statements) and MGT-7 (annual return) accurately",
          "Board Meeting & Resolutions Support: Drafting board resolutions, AGM minutes, and statutory meeting documentation",
          "Statutory Register Maintenance: Maintaining all mandatory registers including members, directors, and charges registers",
          "Income Tax & Audit Coordination: Coordinating with your CA for annual tax filings, audit reports, and statutory certifications",
          "Compliance Calendar Management: Tracking all filing deadlines and proactively notifying you to ensure zero missed deadlines",
          "MCA & Government Portal Management: Handling all Registrar of Companies filings and portal-based government submissions",
        ],
        whyChoose: [
          "Compliance Failures Have Compounding Consequences: Late filing fees multiply quickly and can reach lakhs of rupees",
          "Directors Face Personal Liability Risk: Non-compliance can result in director disqualification and personal financial liability",
          "Fundraising Requires Clean Records: Every investor and lender conducts compliance due diligence before committing capital",
          "Proactive Management Costs Less: Staying compliant year-round is dramatically cheaper than resolving accumulated defaults",
          "Compliance Is a Business Asset: Companies with perfect compliance records command higher valuations and better financing terms",
        ],
      },
    ],
  },
  {
    group: "Legal Compliance",
    items: [
      {
        id: "legal-compliance",
        label: "Legal Compliance",
        title: "Legal Compliance",
        description:
          "Legal compliance is the comprehensive framework of laws, regulations, and obligations that every business must follow to operate legally and ethically in India. From GST and TDS filings to labour law adherence, environment regulations, and industry-specific licensing requirements - the Indian regulatory landscape is complex, multi-layered, and constantly evolving. Growthora provides structured legal compliance support that keeps your business on the right side of every applicable law.",
        keyBenefits: [
          "Comprehensive Regulatory Coverage: Systematic compliance management across taxation, labour, corporate, and industry-specific laws",
          "Serious Penalty Prevention: Proactive compliance eliminates the fines, notices, and legal proceedings that disrupt operations",
          "Operational Risk Reduction: Proper legal compliance removes the constant background risk of regulatory action and closure",
          "Stakeholder Trust Building: Compliant businesses build significantly stronger trust with customers, partners, banks, and investors",
          "Governance Quality Improvement: Systematic compliance creates better internal documentation and management practices",
          "Litigation Risk Minimization: Clean legal records dramatically reduce your exposure to civil and criminal business disputes",
        ],
        bestFor: ["MSMEs", "Manufacturing Companies", "Service Businesses", "Startups", "Growing Enterprises"],
        whatWeDo: [
          "Legal Compliance Audit: Comprehensive assessment of all compliance obligations applicable to your specific business type",
          "Regulatory Framework Guidance: Explaining all relevant laws, deadlines, and requirements in clear, actionable terms",
          "Labour Law Compliance Support: Managing PF, ESI, Professional Tax, Shops & Establishment Act, and labour law filings",
          "Tax Compliance Management: Supporting GST returns, TDS filings, advance tax payments, and income tax obligations",
          "Documentation Review & Preparation: Reviewing existing documents and preparing required compliance records and filings",
          "Ongoing Compliance Management: Providing continuous monitoring, deadline tracking, and proactive compliance guidance",
        ],
        whyChoose: [
          "Non-Compliance Is Never an Option: The question isn't whether to comply - it's how to do it most efficiently and cost-effectively",
          "Compliance Creates Competitive Advantage: Businesses with clean legal records access better banking, contracts, and partnerships",
          "Early Investment Prevents Massive Future Costs: Resolving compliance violations retrospectively costs far more than ongoing compliance",
          "Regulatory Scrutiny Is Increasing: Indian regulatory enforcement is becoming more sophisticated and stringent every year",
          "Compliance Is a Culture, Not a Checkbox: Businesses that embrace compliance build stronger, more sustainable long-term operations",
        ],
      },
    ],
  },
  {
    group: "Licence",
    items: [
      {
        id: "business-licences",
        label: "Business Licences",
        title: "Business Licences",
        description:
          "Business licenses are legally mandated permits that authorise your business to operate within specific industries, locations, and functional categories. Operating without required licenses exposes your business to closure orders, heavy fines, and criminal liability. Growthora helps businesses navigate the complex multi-tier Indian licensing framework - identifying every applicable license, managing the complete application process, and ensuring you are fully authorised to operate.",
        keyBenefits: [
          "Complete Legal Operational Authority: Every required license obtained ensures your business is fully authorised at all levels",
          "Business Closure Risk Elimination: Proper licensing removes the existential risk of forced shutdown by regulatory authorities",
          "Customer & Partner Confidence: Visible compliance credentials build deep trust with customers and business partners",
          "Government Contract Eligibility: Proper licensing is mandatory for participation in government tenders and procurement",
          "Business Expansion Enabler: Appropriate licenses allow you to scale operations, hire employees, and enter new markets legally",
          "Financial Institution Access: Banks and lenders require valid licenses before providing business accounts and credit facilities",
        ],
        bestFor: ["Retail Businesses", "Food & Hospitality Businesses", "Manufacturing Units", "Service Providers", "Professional Firms"],
        whatWeDo: [
          "License Identification & Audit: Comprehensively identifying every license applicable to your business type, location, and activities",
          "Application Documentation Preparation: Organising all required identity, property, business, and NOC documents for each license",
          "Government Application Filing: Accurately submitting license applications through appropriate municipal, state, and central portals",
          "Follow-Up & Inspector Coordination: Managing communication with licensing authorities and coordinating any required inspections",
          "License Renewal Management: Tracking renewal deadlines and managing timely renewals to prevent license lapses",
          "Multi-License Coordination: Simultaneously managing applications for multiple licenses to minimise total time-to-compliance",
        ],
        whyChoose: [
          "Operating Unlicensed Is a Criminal Offence: Many business license violations carry criminal penalties beyond financial fines",
          "Licenses Are Non-Negotiable Prerequisites: You cannot legally hire employees, sign leases, or open bank accounts without them",
          "Regulatory Enforcement Is Intensifying: Municipal and state authorities are increasing license verification and compliance drives",
          "Renewal Lapses Create Operational Crises: An expired license can halt your business just as seriously as never having one",
          "Licensed Businesses Command Market Premium: Fully compliant businesses attract better customers, better staff, and better terms",
        ],
        extraSection: {
          heading: "Types of Licences We Support",
          items: [
            "Trade License (Municipal Corporation)",
            "Shop & Establishment License",
            "Professional Service Licenses",
            "Industry-Specific Operational Licenses",
            "Import-Export Code (IEC)",
          ],
        },
      },
    ],
  },
  {
    group: "Agreement Drafting",
    items: [
      {
        id: "agreement-drafting",
        label: "Agreement Drafting",
        title: "Agreement Drafting",
        description:
          "Business agreements are the legal architecture of every commercial relationship - they define rights, obligations, protections, and remedies that govern how business gets done. A poorly drafted or missing agreement is an open invitation to disputes, financial losses, and costly litigation. Growthora drafts professionally structured, legally precise business agreements that protect your interests, create absolute clarity, and build the contractual foundation for trusted, durable business relationships.",
        keyBenefits: [
          "Ironclad Business Protection: Legally precise agreements eliminate ambiguity and create enforceable protections for your interests",
          "Dispute Prevention Architecture: Well-drafted contracts prevent misunderstandings that routinely escalate into expensive litigation",
          "Professional Relationship Framework: Clear agreements establish mutual expectations that create stronger, more trusting partnerships",
          "Payment & Delivery Assurance: Contracts with clear payment terms, milestones, and penalties protect your cash flow and delivery",
          "Intellectual Property Security: Proper agreements protect your ideas, innovations, and confidential information from misuse",
          "Legal Enforceability: Professionally drafted agreements are fully enforceable in Indian courts when disputes arise",
        ],
        bestFor: ["All Businesses", "Startups", "Agencies & Freelancers", "MSMEs", "Technology Companies"],
        whatWeDo: [
          "Agreement Needs Assessment: Understanding your specific business relationship, risks, and protection requirements in detail",
          "Custom Agreement Drafting: Creating legally precise, business-specific agreements tailored to your exact requirements",
          "Clause-by-Clause Review: Explaining every provision in plain language so you fully understand what you're signing",
          "Existing Agreement Review: Identifying risks, unfavourable clauses, and missing protections in agreements presented to you",
          "Negotiation Support: Advising on clause modifications and counter-proposals to protect your interests in negotiations",
          "Agreement Repository Management: Organising and maintaining your business agreement library for easy reference and renewal",
        ],
        whyChoose: [
          "Verbal Agreements Create Expensive Disputes: The absence of written contracts is the single biggest cause of business litigation",
          "Agreements Protect Your Most Valuable Assets: Properly drafted contracts safeguard your money, IP, relationships, and reputation",
          "Prevention Is Exponentially Cheaper Than Litigation: Legal dispute resolution costs magnitudes more than proper agreement drafting",
          "Professional Contracts Signal Business Maturity: Businesses with proper agreements command more respect and better terms",
          "Legal Certainty Enables Confident Decision-Making: Knowing your rights and obligations allows you to focus on business growth",
        ],
        extraSection: {
          heading: "Types of Agreements We Support",
          items: [
            "Partnership & Shareholder Agreements",
            "Client Service Agreements",
            "Vendor & Supplier Contracts",
            "Employment & Consultant Agreements",
            "NDA & Confidentiality Agreements",
            "Business Collaboration & MOU Agreements",
          ],
        },
      },
    ],
  },
  {
    group: "Patent & IP",
    items: [
      {
        id: "patent-ip",
        label: "Patent & Intellectual Property (IP)",
        title: "Patent & Intellectual Property (IP)",
        description:
          "Intellectual Property rights are the legal framework that converts your innovations, creative works, brand identity, and inventions into protected, monetisable business assets. Without IP protection, your most valuable business differentiators - your unique products, technology, brand, and creative work - are vulnerable to copying and exploitation. Growthora helps businesses understand, file for, and enforce comprehensive IP protection that transforms innovation into durable competitive advantage.",
        keyBenefits: [
          "Exclusive Commercial Rights: Legal monopoly over your invention, brand, design, or creative work within the protection period",
          "Competitive Moat Creation: Protected IP creates insurmountable barriers that prevent competitors from copying your innovations",
          "Significant Business Valuation Enhancement: IP assets are formal balance sheet items that substantially increase company value",
          "Licensing Revenue Generation: Protected IP can be licensed to other businesses, creating additional passive income streams",
          "Investor & Partner Confidence: Formal IP protection demonstrates business sophistication and development investment to investors",
          "Legal Enforcement Authority: Registered IP gives you the legal standing to pursue infringers and seek damages through courts",
        ],
        bestFor: ["Technology Companies", "Product Innovators", "Creative Businesses", "R&D Enterprises", "Startups with Unique Solutions"],
        whatWeDo: [
          "IP Strategy Consultation: Identifying all protectable IP assets in your business and developing a comprehensive protection strategy",
          "Patent Application Filing: Preparing and filing provisional and complete patent applications with the Indian Patent Office",
          "Copyright Registration Support: Registering literary, artistic, software, and creative works for full legal protection",
          "Design Registration Filing: Protecting unique product designs and visual elements from unauthorised copying",
          "IP Portfolio Management: Maintaining, renewing, and strategically expanding your intellectual property portfolio",
          "IP Infringement Advisory: Advising on enforcement options when competitors violate your intellectual property rights",
        ],
        whyChoose: [
          "Innovation Without Protection Is a Gift to Competitors: Unprotected innovations can be legally copied the moment they're disclosed",
          "IP Is Your Most Valuable Business Asset: For tech and creative businesses, IP often represents 60-80% of total business value",
          "First Filer Wins: IP law rewards those who file first - waiting creates permanent risk of losing protection rights",
          "Global Expansion Requires Global IP: International patent and trademark filings protect your innovations in target markets",
          "IP Creates Revenue Beyond Your Core Business: Licensing and cross-licensing arrangements create significant secondary income streams",
        ],
        extraSection: {
          heading: "Types of IP Support We Provide",
          items: [
            "Patent Registration (Products & Processes)",
            "Copyright Registration (Creative Works & Software)",
            "Trademark Registration (Brands & Logos)",
            "Industrial Design Registration",
            "Trade Secret Protection Strategy",
          ],
        },
      },
    ],
  },
];

export function LegalCAHub() {
  return (
    <ServiceHub
      data={LEGAL_CA_DATA}
      sidebarPrompt="Not sure which legal service applies to your business?"
    />
  );
}
