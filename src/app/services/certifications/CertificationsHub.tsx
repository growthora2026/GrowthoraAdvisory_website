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
};

type ServiceGroup = {
  group: string;
  items: SubService[];
};

const CERTIFICATIONS_DATA: ServiceGroup[] = [
  {
    group: "Startup Scheme",
    items: [
      {
        id: "startup-india",
        label: "Startup India Certificate",
        title: "Startup India Certificate",
        description:
          "The Startup India Certificate, issued by DPIIT (Department for Promotion of Industry and Internal Trade), is India's most valuable official government recognition for innovative startups. This single certification is the master key that unlocks an entire ecosystem of government support, tax benefits, funding opportunities, and institutional credibility - transforming your startup's standing overnight with investors, banks, and customers.",
        keyBenefits: [
          "Official DPIIT Government Recognition: Receive the most prestigious official startup status issued by the Government of India",
          "Three-Year Income Tax Exemption: Eligible startups pay zero income tax for three consecutive financial years",
          "Self-Certification Labour & Environment: Reduced compliance burden through self-certification for 9 labor and 3 environment laws",
          "Fast-Track Patent Processing: 80% rebate on patent filing fees and expedited examination for recognized startups",
          "Access to ₹10,000 Cr Startup Fund: Eligibility for the government's dedicated Fund of Funds for Startups (FFS)",
          "Investor Confidence Booster: DPIIT recognition signals government validation that dramatically improves investor trust",
        ],
        bestFor: ["Innovative Startups", "Technology Companies", "Product-Based Businesses", "Early-Stage Ventures"],
        whatWeDo: [
          "DPIIT Eligibility Assessment: Verifying that your startup meets all DPIIT recognition criteria before application",
          "Application Documentation Preparation: Organizing all required business, financial, and innovation documents accurately",
          "Portal Registration & Filing: Completing your official Startup India portal registration and certificate application",
          "Innovation Description Crafting: Writing a compelling innovation narrative that clearly meets DPIIT evaluation standards",
          "Post-Certification Guidance: Advising on how to leverage your DPIIT status to access all associated benefits and schemes",
        ],
        whyChoose: [
          "Single Certificate, Dozens of Benefits: No other business certification provides as comprehensive a bundle of advantages",
          "Tax Savings Fund Your Growth: Three years of zero income tax can be reinvested directly into product and market development",
          "Government Stamp of Approval: DPIIT recognition is the strongest possible signal to investors that your startup is credible",
          "Reduces Compliance Burden: Self-certification provisions save significant time and legal costs during critical growth years",
          "Opens Every Government Door: DPIIT status is a prerequisite for many government procurement, tender, and funding programs",
        ],
      },
      {
        id: "zero-tax",
        label: "Section 80-IAC",
        title: "Section 80-IAC",
        description:
          "DPIIT-recognized startups are eligible to apply for complete income tax exemption under Section 80-IAC of the Income Tax Act for any three consecutive years out of the first ten years since incorporation. This powerful financial benefit allows startups to retain 100% of their profits during critical early growth phases - freeing up capital that would otherwise be paid as taxes to reinvest directly into product development, team building, and market expansion.",
        keyBenefits: [
          "Complete Income Tax Exemption: Zero income tax liability for three full consecutive financial years under Section 80-IAC",
          "Maximized Profit Retention: Keep 100% of your profits during early growth years when capital efficiency matters most",
          "Accelerated Reinvestment Capacity: Tax savings can be channeled directly into R&D, hiring, marketing, and product scaling",
          "Improved Cash Flow Management: Eliminating tax outflows significantly strengthens working capital position",
          "Competitive Startup Advantage: Tax-free operation provides a structural financial advantage over non-recognized competitors",
        ],
        bestFor: ["DPIIT-Recognized Startups", "Profitable Early-Stage Companies", "Technology Businesses", "Innovation Ventures"],
        whatWeDo: [
          "Section 80-IAC Eligibility Assessment: Verifying that your startup qualifies for the Inter-Ministerial Board (IMB) approval",
          "IMB Application Preparation: Preparing a complete, compelling application for the Inter-Ministerial Board review",
          "Financial Documentation Organization: Structuring all required financial statements, business plans, and tax documents",
          "Compliance Strategy Guidance: Advising on maintaining compliant books and records to sustain exemption status",
          "Post-Approval Tax Planning: Helping you strategically deploy the three-year exemption window for maximum business benefit",
        ],
        whyChoose: [
          "Real Money Saved, Real Growth Funded: Tax savings translate directly into additional capital for business building",
          "Only Available During Peak Investment Phase: The three-year window aligns perfectly with when startups need capital most",
          "Requires DPIIT Recognition First: This benefit is exclusively accessible to officially recognized Startup India companies",
          "Improves Investor Return Metrics: Tax-free profits improve financial ratios that matter to investors during fundraising",
          "Creates Space for Experimentation: Financial breathing room allows startups to take bolder product and market risks",
        ],
      },
      {
        id: "seed-funding",
        label: "SEED Funding",
        title: "SEED Funding",
        description:
          "The Startup India SEED Fund Scheme provides crucial early-stage financial assistance to DPIIT-recognized startups for proof-of-concept development, prototype creation, product testing, market entry trials, and initial commercialization. SEED Funding is disbursed through DPIIT-approved incubators who evaluate, mentor, and support startups through their most critical early growth phase.",
        keyBenefits: [
          "Government-Backed Early Capital: Receive non-dilutive seed funding from the Government of India's dedicated startup fund",
          "Prototype & POC Development Support: Funds the critical product validation work that early-stage startups desperately need",
          "Market Entry Financing: Provides capital for initial sales, marketing, and customer acquisition at the early stage",
          "Incubator Ecosystem Access: SEED Fund incubators provide workspace, mentorship, and industry connections alongside capital",
          "Bridge to Larger Investment: SEED Fund success creates the traction evidence needed to raise angel and VC rounds",
        ],
        bestFor: ["DPIIT-Recognized Startups", "New Product Ventures", "Technology Innovators", "First-Time Founders"],
        whatWeDo: [
          "SEED Fund Eligibility Verification: Confirming your startup meets DPIIT recognition and SEED Fund program requirements",
          "Incubator Identification & Introduction: Connecting you with the most suitable DPIIT-approved incubators for your sector",
          "Funding Proposal Development: Creating a compelling business case and financial plan for incubator review",
          "Application Documentation Preparation: Organizing all startup, innovation, and financial documents for the application",
          "End-to-End Application Support: Managing the full SEED Fund application process from submission to approval",
        ],
        whyChoose: [
          "Government-Trusted, Incubator-Delivered: Dual oversight of government and incubator ensures quality support alongside capital",
          "Non-Dilutive for Eligible Startups: Grants and soft loans preserve your equity during the most vulnerable startup stage",
          "Creates Structured Early-Stage Support: Incubator mentorship alongside capital dramatically increases survival and success rates",
          "Validates Your Startup Credibility: SEED Fund selection is powerful external validation of your business concept",
          "Builds the Foundation for Future Raises: Successful SEED Fund deployment creates compelling evidence for investor conversations",
        ],
      },
      {
        id: "shram-suvidha",
        label: "Shram Suvidha",
        title: "SHRAM SUVIDHA",
        description:
          "Shram Suvidha is India's unified online labour compliance portal introduced by the Ministry of Labour & Employment to simplify, centralize, and digitize labour law compliance for businesses. It provides a single platform for registrations, returns filing, inspections, and compliance management across multiple central labour laws - dramatically reducing the compliance burden for businesses with employees.",
        keyBenefits: [
          "Unified Labour Compliance Platform: Single portal manages compliances across multiple central labour laws simultaneously",
          "Simplified Registration Process: One portal, one Labour Identification Number (LIN) for all central labour law registrations",
          "Transparency & Accountability: Computerized inspection scheduling reduces inspector discretion and compliance harassment",
          "Reduced Documentation Burden: Centralized filing eliminates the need to maintain separate records for each labour law",
          "Proactive Compliance Management: Digital platform enables easy tracking of compliance status and upcoming deadlines",
        ],
        bestFor: ["Manufacturing Businesses", "MSMEs with Employees", "Service Companies", "Construction Firms", "Growing Enterprises"],
        whatWeDo: [
          "Shram Suvidha Portal Registration: Completing your Labour Identification Number (LIN) registration on the Shram Suvidha portal",
          "Labour Law Compliance Mapping: Identifying all central labour laws applicable to your business type and employee count",
          "Documentation Preparation & Organization: Preparing all required compliance documents, returns, and registration materials",
          "Portal Application Filing: Accurately submitting all registrations and returns on the Shram Suvidha platform",
          "Ongoing Compliance Advisory: Advising on routine compliance requirements, filing schedules, and regulatory updates",
        ],
        whyChoose: [
          "Mandatory for Legal Business Operation: Businesses with employees must comply with central labour laws or face serious penalties",
          "Protects Business from Arbitrary Inspections: Computerized inspection scheduling reduces unplanned compliance disruptions",
          "Builds Workforce Trust & Confidence: Proper labour compliance signals to employees that you are a responsible employer",
          "Avoids Costly Penalties & Litigation: Proactive compliance is dramatically cheaper than reacting to labour law violations",
          "Positions You for Institutional Contracts: Many corporate clients require verified labour compliance before vendor empanelment",
        ],
      },
      {
        id: "gem-cert",
        label: "GeM Registration",
        title: "GeM Registration",
        description:
          "Government e-Marketplace (GeM) registration grants your business direct access to India's official online government procurement platform where central and state departments, PSUs, and government organizations buy goods and services. As a certified GeM seller, your business gains visibility to thousands of institutional buyers and participates in a transparent, corruption-free procurement ecosystem that provides stable, recurring government revenue.",
        keyBenefits: [
          "Direct Government Procurement Access: Sell your products and services to all central and state government departments directly",
          "Massive Institutional Buyer Network: Immediate exposure to thousands of ministries, departments, PSUs, and agencies",
          "Transparent Zero-Corruption System: Fully digitized, rule-based procurement eliminates favoritism and manipulation",
          "Stable Recurring Revenue Stream: Government orders provide predictable, reliable income with assured payment timelines",
          "National Business Reach: A single GeM registration gives you access to buyers across every state in India",
        ],
        bestFor: ["Product Manufacturers", "Service Providers", "IT & Technology Companies", "MSMEs & Startups", "Suppliers"],
        whatWeDo: [
          "GeM Seller Registration: Completing your official seller account setup and verification on the GeM portal",
          "Seller Profile Optimization: Building a complete, compelling seller profile that attracts maximum government buyer attention",
          "Product & Service Cataloguing: Accurately listing your offerings with compliant descriptions, HSN codes, and pricing",
          "Bid Documentation Support: Guiding you through tender identification, evaluation, and bid submission processes",
          "Compliance & Renewal Guidance: Advising on GeM seller compliance requirements and account maintenance best practices",
        ],
        whyChoose: [
          "Government Is India's Biggest Buyer: Access the world's largest institutional procurement market with a single registration",
          "Zero Commission Structure: GeM platform charges minimal fees, ensuring maximum margins on every government order",
          "Guaranteed Payment Security: Government buyers operate under mandatory payment timeline regulations protecting sellers",
          "Diversifies Revenue Streams: Government contracts reduce dependency on private market volatility and payment risks",
          "Elevates Business Market Standing: GeM seller status is a powerful credibility signal to private sector clients as well",
        ],
      },
    ],
  },
  {
    group: "ISO Certificate",
    items: [
      {
        id: "iso",
        label: "ISO Certificate",
        title: "ISO Certificate",
        description:
          "ISO (International Organization for Standardization) Certification is globally recognized proof that your business operates according to internationally accepted quality management, environmental, information security, or food safety standards. An ISO certificate is not just a plaque on the wall - it is a powerful market differentiator that opens doors to enterprise contracts, international business, and institutional partnerships that are simply inaccessible to uncertified competitors.",
        keyBenefits: [
          "International Quality Recognition: Demonstrates compliance with globally accepted standards recognized in 165+ countries",
          "Enterprise & Government Contract Eligibility: Many large organizations and government tenders require ISO certification as a prerequisite",
          "Operational Excellence Framework: ISO systems improve processes, reduce waste, and build systematic quality management",
          "Customer Confidence Amplifier: ISO certification signals consistent, reliable quality that builds deep customer trust",
          "Export Market Access: International buyers require ISO certification before engaging with Indian suppliers and vendors",
          "Competitive Market Differentiation: ISO-certified businesses stand clearly apart from uncertified competitors in procurement decisions",
        ],
        bestFor: ["Manufacturers", "IT & Service Companies", "Export-Oriented Businesses", "Healthcare Providers", "Growing Enterprises"],
        whatWeDo: [
          "ISO Standard Selection Consultation: Identifying the right ISO certification (9001, 27001, 14001, 22000, etc.) for your business",
          "Gap Analysis & Readiness Assessment: Evaluating current processes against ISO requirements to identify improvement areas",
          "Quality Management System Development: Helping design and document the processes, procedures, and controls required",
          "Pre-Audit Preparation Support: Preparing your team and documentation for the certification body audit",
          "Certification Body Coordination: Coordinating with accredited ISO certification bodies for smooth audit and certificate issuance",
        ],
        whyChoose: [
          "Opens Doors That Remain Closed to Competitors: Enterprise clients and government tenders increasingly mandate ISO certification",
          "Creates Systematic Business Excellence: ISO implementation permanently improves how your business operates and delivers",
          "Internationally Portable Credibility: A single ISO certificate is recognized and respected across 165+ countries globally",
          "Reduces Business Risk: Systematic quality management identifies and eliminates process risks before they become costly problems",
          "Increases Business Valuation: Certified quality systems make your business significantly more attractive to investors and acquirers",
        ],
      },
    ],
  },
  {
    group: "DUNS Number",
    items: [
      {
        id: "duns",
        label: "DUNS Number Registration",
        title: "DUNS Number Registration",
        description:
          "A DUNS (Data Universal Numbering System) Number, issued by Dun & Bradstreet, is a unique 9-digit global business identifier used by corporations, governments, and international organizations worldwide to verify, assess, and track business entities. For Indian businesses pursuing international contracts, US government procurement, global supplier registrations, or international partnerships, a DUNS number is often a mandatory prerequisite and critical credibility signal.",
        keyBenefits: [
          "Global Business Identity: Unique 9-digit identifier recognized by corporations and governments across 200+ countries",
          "US Government Contract Eligibility: Required for businesses bidding on US federal government contracts and grants",
          "International Supplier Verification: Major global corporations use DUNS to vet suppliers before initiating business relationships",
          "Improved Business Credit Profile: DUNS enables building an international business credit history with D&B credit ratings",
          "Export & Partnership Facilitation: International buyers and partners increasingly require DUNS verification before engagement",
          "Enhanced Corporate Credibility: A verified DUNS number signals that your business meets international corporate identity standards",
        ],
        bestFor: ["Export Businesses", "IT & Technology Companies", "International Suppliers", "Businesses Seeking Global Expansion"],
        whatWeDo: [
          "DUNS Number Application: Completing the official D&B business registration process accurately and efficiently",
          "Business Information Verification: Ensuring all company details submitted match official government and legal records",
          "Documentation Preparation: Organizing all required business identity, registration, and financial documents",
          "D&B Business Profile Optimization: Setting up a complete, professional D&B profile that builds international credibility",
          "Application Filing & Follow-Up: Managing the complete DUNS registration process from submission to number issuance",
        ],
        whyChoose: [
          "Essential for US & Global Procurement: Without a DUNS number, you simply cannot participate in many international tenders",
          "Builds International Business Trust: Global corporations use DUNS verification as their standard supplier due diligence tool",
          "Creates Your International Business Identity: DUNS is to global business what Aadhaar is to Indian citizens - a verified identity",
          "Opens Doors to International Financing: International lenders and investors use DUNS for business financial assessments",
          "Accelerates Global Business Relationships: Pre-verified DUNS status speeds up international onboarding and partnership processes",
        ],
      },
    ],
  },
  {
    group: "ZED Certification",
    items: [
      {
        id: "zed",
        label: "ZED Certification",
        title: "ZED Certification",
        description:
          "ZED (Zero Defect Zero Effect) Certification is a flagship Government of India program under the Ministry of MSME designed to help small and medium manufacturers achieve world-class quality standards while minimizing their environmental footprint. ZED-certified businesses demonstrate their commitment to producing defect-free products with zero adverse environmental impact - a powerful differentiator in domestic and international markets.",
        keyBenefits: [
          "Manufacturing Quality Transformation: Systematic improvement frameworks that drive defect reduction and quality excellence",
          "Government Financial Incentives: Significant subsidies on ZED certification fees for MSMEs - up to 80% subsidy for micro enterprises",
          "Environmental Responsibility Recognition: Formal certification of your commitment to sustainable, eco-friendly production practices",
          "Export Market Competitive Advantage: ZED certification meets international quality and sustainability buyer requirements",
          "Process Efficiency Improvement: ZED implementation identifies and eliminates production bottlenecks and waste systematically",
          "Government Tender Preference: ZED-certified MSMEs receive preference in government procurement decisions",
        ],
        bestFor: ["MSME Manufacturers", "Production Industries", "Export-Oriented Units", "Industrial Businesses", "Auto & Engineering Firms"],
        whatWeDo: [
          "ZED Eligibility & Readiness Assessment: Evaluating your manufacturing processes against ZED certification rating requirements",
          "Quality System Gap Analysis: Identifying specific quality and environmental improvements needed for ZED compliance",
          "Documentation & Process Preparation: Developing quality manuals, process documentation, and compliance records",
          "ZED Assessment Coordination: Managing the complete ZED assessment process with certified ZED consultants",
          "Subsidy & Benefit Application: Helping you access maximum government subsidies available for ZED certification costs",
        ],
        whyChoose: [
          "Government Subsidizes Your Quality Journey: Up to 80% subsidy on ZED certification fees makes improvement highly cost-effective",
          "Builds Internationally Competitive Manufacturing: ZED standards are aligned with global quality and sustainability requirements",
          "Creates Durable Operational Improvements: Quality and process improvements implemented for ZED deliver lasting benefits",
          "Differentiates Your Products in Buyer Evaluations: ZED certification is visible proof of quality commitment to enterprise buyers",
          "Supports India's Make in India Vision: ZED-certified businesses are the backbone of India's manufacturing quality transformation",
        ],
      },
    ],
  },
  {
    group: "FSSAI",
    items: [
      {
        id: "fssai",
        label: "FSSAI Registration",
        title: "FSSAI Registration",
        description:
          "FSSAI (Food Safety and Standards Authority of India) Registration or License is a mandatory legal requirement for any business involved in manufacturing, processing, packaging, storage, distribution, or sale of food products in India. Operating a food business without FSSAI registration is a serious legal violation. Beyond compliance, the FSSAI license number on your packaging is a powerful consumer trust signal that signals food safety commitment.",
        keyBenefits: [
          "Full Legal Food Business Authorization: Operate your food business with complete government-mandated legal compliance",
          "Consumer Trust Foundation: The FSSAI logo on packaging instantly communicates food safety and quality assurance",
          "Market Expansion Enabler: FSSAI license is required for listing on food delivery platforms, retail chains, and supermarkets",
          "Export & Institutional Sales Access: International buyers and large institutional food buyers mandate FSSAI certification",
          "Penalty & Seizure Protection: FSSAI registration protects your business from fines, seizures, and business closure orders",
          "Enhanced Brand Credibility: Government-certified food safety status builds lasting customer loyalty and brand reputation",
        ],
        bestFor: ["Restaurants & Cafes", "Food Manufacturers & Processors", "Cloud Kitchens", "Catering Businesses", "Food Startups"],
        whatWeDo: [
          "FSSAI License Type Selection: Identifying the correct license type - Basic Registration, State License, or Central License - for your business scale",
          "Documentation Preparation: Organizing all required business, premises, and food safety documents for smooth application",
          "FSSAI Portal Application Filing: Accurately completing and submitting your application on the official FoSCoS portal",
          "Application Status Tracking: Monitoring your application progress and responding promptly to any regulatory queries",
          "Renewal & Compliance Advisory: Guiding you through annual renewal processes and ongoing food safety compliance requirements",
        ],
        whyChoose: [
          "Non-Negotiable Legal Requirement: No food business can legally operate in India without appropriate FSSAI registration or license",
          "Protects Public Health & Your Business: FSSAI compliance ensures your food meets safety standards that protect customers and your reputation",
          "Required by Every Digital Food Platform: Swiggy, Zomato, BigBasket, and all major platforms require FSSAI before listing",
          "Builds Long-Term Customer Trust: Food safety certification is increasingly a primary purchase decision factor for consumers",
          "Foundation for Business Scaling: FSSAI compliance is the mandatory prerequisite for expanding into retail, exports, and institutions",
        ],
      },
    ],
  },
];

export function CertificationsHub() {
  return (
    <ServiceHub
      data={CERTIFICATIONS_DATA}
      sidebarPrompt="Not sure which certification your business needs?"
    />
  );
}
