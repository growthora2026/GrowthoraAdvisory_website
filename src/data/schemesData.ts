export interface Scheme {
  id: string;
  slug?: string;
  name: string;
  fullName: string;
  logoText: string;
  badge: string;
  badgeColor?: string;
  categories: string[];
  chips: string[];
  description: string;
  fundingAmount: string;
  subsidyRate: string;
  eligibility: string;
  objective: string;
  documentsNeeded: string[];
  targetSectors: string[];
  supportTypes: string[]; // e.g. "Funding", "Subsidy", "Grant", "Credit Guarantee", "Startup Support", "Certification"
  businessTypes: string[]; // e.g. "Manufacturing", "Services", "Trading", "Startup", "Agriculture", "Food Processing"
  fundingTiers: string[]; // e.g. "Below ₹10L", "₹10L – ₹50L", "₹50L – ₹1Cr", "₹1Cr – ₹5Cr", "Above ₹5Cr", "Not Sure"
  matchScore?: number;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  count: number;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "msme",
    name: "MSME & Manufacturing",
    iconName: "Building2",
    count: 24,
    description: "Credit support, technology upgradation and cluster development for micro and small enterprises."
  },
  {
    id: "startup",
    name: "Startup & Innovation",
    iconName: "Rocket",
    count: 18,
    description: "Seed grants, proof of concept funding, and mentorship for scalable startups."
  },
  {
    id: "subsidy",
    name: "Subsidy & Incentives",
    iconName: "Percent",
    count: 20,
    description: "Capital subsidies, interest subvention, and GST reimbursement schemes."
  },
  {
    id: "credit",
    name: "Credit & Loans",
    iconName: "Coins",
    count: 16,
    description: "Collateral-free loans, working capital limits, and credit guarantee schemes."
  },
  {
    id: "export",
    name: "Export & Global Trade",
    iconName: "Globe",
    count: 12,
    description: "Market access initiatives, duty drawbacks, and export promotion incentives."
  },
  {
    id: "skill",
    name: "Skill Development",
    iconName: "Award",
    count: 10,
    description: "Workforce training grants, entrepreneurship development programs, and certifications."
  },
  {
    id: "agri",
    name: "Agriculture & Food",
    iconName: "Sprout",
    count: 14,
    description: "Food processing infrastructure grants, cold chain subsidies, and FPO credit."
  },
  {
    id: "green",
    name: "Green & Sustainability",
    iconName: "Leaf",
    count: 8,
    description: "Renewable energy adoption, solar installation subsidies, and zero-defect zero-effect support."
  },
];

export const SCHEMES: Scheme[] = [
  {
    id: "pmegp",
    slug: "pmegp",
    name: "PMEGP",
    fullName: "Prime Minister's Employment Generation Programme (PMEGP)",
    logoText: "PMEGP",
    badge: "Popular",
    categories: ["msme", "subsidy", "credit"],
    chips: ["Funding", "Subsidy", "MSME"],
    description: "Credit-linked subsidy scheme offering financial assistance for setting up new micro-enterprises in manufacturing and service sectors.",
    fundingAmount: "Up to ₹50 Lakhs",
    subsidyRate: "15% – 35% Subsidy",
    eligibility: "Any individual above 18 years, 8th pass for projects above ₹10L in manufacturing or ₹5L in service.",
    objective: "To generate continuous and sustainable employment opportunities in rural and urban areas.",
    documentsNeeded: [
      "Aadhaar Card & PAN Card",
      "Detailed Project Report (DPR)",
      "Educational Qualification Certificate",
      "Caste / Category Certificate (if applicable)",
      "Rural Area Certificate (if applicable)"
    ],
    targetSectors: ["Manufacturing", "Services", "Rural Enterprises", "Agri-Processing"],
    supportTypes: ["Funding", "Subsidy"],
    businessTypes: ["Manufacturing", "Services", "Food Processing", "Agriculture"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"]
  },
  {
    id: "mudra-loan",
    slug: "mudra-loan",
    name: "Mudra Loan (PMMY)",
    fullName: "Pradhan Mantri Mudra Yojana (PMMY)",
    logoText: "MUDRA",
    badge: "Collateral Free",
    categories: ["credit", "msme"],
    chips: ["Micro Credit", "No Collateral", "Working Capital"],
    description: "Collateral-free institutional loans up to ₹10 Lakhs across Shishu, Kishore, and Tarun categories for non-farm micro enterprises.",
    fundingAmount: "Up to ₹10 Lakhs",
    subsidyRate: "Subsidized Interest",
    eligibility: "Non-farm small/micro enterprises in manufacturing, trading, services, and allied agriculture.",
    objective: "To fund the unfunded micro enterprises with formal banking credit.",
    documentsNeeded: [
      "Aadhaar & PAN Card",
      "Business Address Proof",
      "Machinery / Inventory Quotation",
      "Bank Statements (6 months)"
    ],
    targetSectors: ["Trading", "Services", "Manufacturing", "Allied Agri"],
    supportTypes: ["Funding", "Credit Guarantee"],
    businessTypes: ["Manufacturing", "Services", "Trading", "Agriculture"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"]
  },
  {
    id: "startup-india-seed-fund",
    slug: "startup-india-seed-fund",
    name: "Startup India",
    fullName: "Startup India Seed Fund Scheme (SISFS)",
    logoText: "#startupindia",
    badge: "For Startups",
    categories: ["startup", "grant"],
    chips: ["Grant", "Startup", "Innovation"],
    description: "Financial assistance to early-stage DPIIT-recognized startups for proof of concept, prototype development, product trials, and market entry.",
    fundingAmount: "Up to ₹50 Lakhs",
    subsidyRate: "100% Grant / Debt",
    eligibility: "DPIIT-recognized startup incorporated not more than 2 years ago, with a business idea to develop a product or service with market fit.",
    objective: "To provide financial assistance to startups for proof of concept, prototype development, and commercialization.",
    documentsNeeded: [
      "DPIIT Certificate of Recognition",
      "Company Registration Certificate & MOA",
      "Pitch Deck & Product Demonstration",
      "Proof of Concept (PoC) Details",
      "Bank Account Details"
    ],
    targetSectors: ["Technology", "Healthcare", "EdTech", "CleanTech", "FinTech", "Hardware"],
    supportTypes: ["Grant", "Startup Support", "Funding"],
    businessTypes: ["Startup", "Services", "Food Processing", "Manufacturing"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"]
  },
  {
    id: "cgtmse",
    slug: "cgtmse",
    name: "CGTMSE",
    fullName: "Credit Guarantee Fund Trust for Micro and Small Enterprises",
    logoText: "CGTMSE",
    badge: "High Growth",
    categories: ["msme", "credit"],
    chips: ["Credit Guarantee", "Loan", "MSME"],
    description: "Collateral-free credit facility up to ₹5 Crore for micro and small enterprises through scheduled commercial banks and financial institutions.",
    fundingAmount: "Up to ₹5 Crore",
    subsidyRate: "75% – 85% Guarantee",
    eligibility: "New and existing Micro and Small Enterprises engaged in manufacturing or service activities.",
    objective: "To make collateral-free credit available to first-generation entrepreneurs and MSMEs.",
    documentsNeeded: [
      "Udyam Registration Certificate",
      "Audited Financial Statements (last 2-3 years)",
      "Business Plan & Projected Cash Flows",
      "KYC Documents of Promoters",
      "GST Returns (last 12 months)"
    ],
    targetSectors: ["Manufacturing", "IT/ITeS", "Retail Trade", "Logistics", "Services"],
    supportTypes: ["Credit Guarantee", "Funding"],
    businessTypes: ["Manufacturing", "Services", "Trading", "Startup", "Food Processing"],
    fundingTiers: ["₹50L – ₹1Cr", "₹1Cr – ₹5Cr", "Above ₹5Cr", "Not Sure"]
  },
  {
    id: "pm-kusum-yojana",
    slug: "pm-kusum-yojana",
    name: "PM KUSUM Yojana",
    fullName: "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan",
    logoText: "PM-KUSUM",
    badge: "Up to 60% Solar Subsidy",
    categories: ["agri", "solar", "subsidy", "msme"],
    chips: ["60% Subsidy", "Solar Agriculture", "Grid-Tied Power Plants"],
    description: "Central government scheme providing up to 60% capital subsidy on standalone solar agriculture pumps and decentralized solar power plants up to 2 MW with 25-year DISCOM power purchase agreements.",
    fundingAmount: "Up to 60% Subsidy + 30% Loan",
    subsidyRate: "60% Capital Subsidy",
    eligibility: "Farmers, Farmer Producer Organizations (FPOs), Panchayats, Cooperatives & Agri-entrepreneurs.",
    objective: "To de-dieselise the farm sector, provide solar irrigation, and generate stable annual revenue through solar power export to the grid.",
    documentsNeeded: [
      "Land Ownership Records (7/12, Jamabandi, Khasra)",
      "Aadhaar Card & PAN Card of Applicant",
      "Bank Account Details & Cancelled Cheque",
      "Electricity Connection Details / Discom NOC",
      "Water Source Availability Certificate"
    ],
    targetSectors: ["Agriculture", "Irrigation", "Renewable Energy", "Rural Power", "Agri-Infrastructure"],
    supportTypes: ["Subsidy", "Solar Funding"],
    businessTypes: ["Individual Farmer", "FPO", "Cooperative", "Panchayat", "Agriculture"],
    fundingTiers: ["₹10L – ₹50L", "₹50L – ₹1Cr", "Above ₹1Cr", "Not Sure"]
  },
  {
    id: "spark-grant",
    slug: "spark-grant",
    name: "SPARK Grant",
    fullName: "Support for Prototype and Research Kickstart (SPARK) Grant",
    logoText: "SPARK",
    badge: "Up to ₹1.5 Cr Grant",
    categories: ["startup", "grant", "msme"],
    chips: ["100% Non-Dilutive Grant", "Defence & Deeptech", "Prototype R&D"],
    description: "Central government innovation grant providing up to ₹1.5 Crore (expandable up to ₹10 Crore under iDEX Prime) to startups and MSMEs developing breakthrough technologies, defence prototypes, and dual-use aerospace innovations.",
    fundingAmount: "Up to ₹1.5 Crore Grant",
    subsidyRate: "100% Non-Dilutive Grant",
    eligibility: "DPIIT-recognized Startups, MSMEs, and individual innovators developing innovative technology prototypes.",
    objective: "To foster indigenous innovation in defence, aerospace, AI, quantum computing, and high-tech manufacturing by funding prototype development without equity dilution.",
    documentsNeeded: [
      "DPIIT Recognition Certificate / MSME Udyam",
      "Technical Proposal & Proof of Concept (PoC)",
      "Detailed R&D Milestone & Budget Plan",
      "Audited Financials / Bank Statement",
      "Patent / IP Disclosures (if applicable)"
    ],
    targetSectors: ["Defence & Aerospace", "AI & Robotics", "Drones & UAVs", "Cybersecurity", "Deeptech", "Electronics"],
    supportTypes: ["Grant", "R&D Funding"],
    businessTypes: ["Startup", "MSME", "Private Limited", "Innovator"],
    fundingTiers: ["₹50L – ₹1Cr", "₹1Cr – ₹5Cr", "Above ₹5Cr", "Not Sure"]
  },
  {
    id: "80-iac-tax-exemption",
    slug: "80-iac-tax-exemption",
    name: "80-IAC Tax Exemption",
    fullName: "Section 80-IAC Income Tax Exemption for Startups",
    logoText: "80-IAC",
    badge: "100% Tax Holiday",
    categories: ["startup", "tax-exemption", "msme"],
    chips: ["100% Tax Deduction", "3-Year Tax Holiday", "DPIIT Startups"],
    description: "100% tax deduction on business profits for 3 consecutive financial years within the first 10 years of incorporation for eligible DPIIT-recognized startups.",
    fundingAmount: "100% Tax Exemption",
    subsidyRate: "Zero Corporate Tax for 3 Years",
    eligibility: "DPIIT-recognized Private Limited Companies and LLPs incorporated on or after April 1, 2016 with annual turnover up to ₹100 Cr.",
    objective: "To help innovative Indian startups retain working capital and accelerate expansion through a 3-year corporate tax holiday.",
    documentsNeeded: [
      "DPIIT Recognition Certificate",
      "MOA / AOA / LLP Agreement",
      "Audited Financial Statements & ITRs",
      "Innovation Pitch Deck & Business Plan",
      "Product Demo Video / Technical Proof"
    ],
    targetSectors: ["IT & Software", "Fintech", "Healthtech", "Manufacturing", "E-Commerce", "Agritech", "Deeptech"],
    supportTypes: ["Tax Exemption", "Startup Benefits"],
    businessTypes: ["Private Limited", "LLP", "Startup"],
    fundingTiers: ["₹1Cr – ₹5Cr", "Above ₹5Cr", "Not Sure"]
  },
  {
    id: "standup-india",
    slug: "standup-india",
    name: "Stand-Up India",
    fullName: "Stand-Up India Scheme for Women & SC/ST",
    logoText: "Stand-Up",
    badge: "Women & SC/ST",
    categories: ["credit", "msme"],
    chips: ["Women Entrepreneurs", "SC/ST", "Loan"],
    description: "Composite bank loans between ₹10 Lakhs and ₹1 Crore for women and SC/ST entrepreneurs setting up greenfield enterprises.",
    fundingAmount: "₹10L – ₹1 Crore",
    subsidyRate: "Low Margin Money (15%)",
    eligibility: "SC/ST and/or women entrepreneurs above 18 years setting up first-time business.",
    objective: "To support entrepreneurship among women and SC/ST communities.",
    documentsNeeded: [
      "Aadhaar & PAN Card",
      "Caste Certificate (if SC/ST)",
      "Bankable Project Report",
      "Rent Agreement / Factory Deed"
    ],
    targetSectors: ["Manufacturing", "Services", "Trading", "Agri-Allied"],
    supportTypes: ["Funding", "Credit Guarantee"],
    businessTypes: ["Manufacturing", "Services", "Trading", "Agriculture", "Food Processing"],
    fundingTiers: ["₹10L – ₹50L", "₹50L – ₹1Cr", "Not Sure"]
  },
  {
    id: "zed-scheme",
    slug: "zed-scheme",
    name: "MSME ZED",
    fullName: "Zero Defect Zero Effect (ZED) Certification Scheme",
    logoText: "ZED",
    badge: "Quality Grant",
    categories: ["msme", "green"],
    chips: ["Certification", "Quality", "Subsidy"],
    description: "Financial assistance up to ₹5 Lakhs for MSMEs to adopt sustainable, zero-defect manufacturing practices and obtain Bronze, Silver, or Gold certification.",
    fundingAmount: "Up to ₹5 Lakhs",
    subsidyRate: "Up to 80% Subsidy",
    eligibility: "All manufacturing MSMEs registered with Udyam Registration Portal.",
    objective: "To encourage MSMEs to manufacture goods with zero defects and zero environmental impact.",
    documentsNeeded: [
      "Udyam Certificate",
      "Factory Pollution Control Clearance",
      "Factory License & Quality SOPs"
    ],
    targetSectors: ["Manufacturing", "Engineering", "Textiles", "Auto Components", "Chemicals"],
    supportTypes: ["Certification", "Subsidy", "Grant"],
    businessTypes: ["Manufacturing", "Food Processing"],
    fundingTiers: ["Below ₹10L", "Not Sure"]
  },
  {
    id: "nidhi-prayas",
    slug: "nidhi-prayas",
    name: "NIDHI PRAYAS 2.0",
    fullName: "NIDHI - PRomoting and Accelerating Young and ASpiring innovators & startups (PRAYAS 2.0)",
    logoText: "PRAYAS",
    badge: "Up to ₹10L Grant",
    categories: ["startup", "grant"],
    chips: ["100% Prototyping Grant", "Idea to Prototype", "DST Govt of India"],
    description: "Flagship Department of Science & Technology (DST) grant offering up to ₹10 Lakhs in non-dilutive financial assistance to innovators and early-stage tech startups to build physical prototypes at DST-recognized PRAYAS Centres.",
    fundingAmount: "Up to ₹10 Lakhs Grant",
    subsidyRate: "100% Non-Dilutive Grant",
    eligibility: "Individual innovators, students, researchers, and DPIIT startups with a technology-based idea ready for prototype development.",
    objective: "To enable rapid conversion of innovative ideas into tangible proof-of-concept prototypes with dedicated maker-space lab support.",
    documentsNeeded: [
      "Aadhaar & PAN Card of Innovator/Founder",
      "Detailed Prototyping Plan & Technical Milestone Roadmap",
      "Bill of Materials (BOM) & Equipment Cost Estimation",
      "DPIIT Certificate (if registered startup)",
      "Endorsement / NOC from Academic Institution / Incubator"
    ],
    targetSectors: ["Hardware & Electronics", "IoT & Robotics", "CleanTech", "MedTech", "Agritech", "Deeptech"],
    supportTypes: ["Grant", "Startup Support"],
    businessTypes: ["Startup", "Individual Innovator", "Student Researcher"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"]
  },
  {
    id: "nidhi-ssp",
    slug: "nidhi-ssp",
    name: "NIDHI SSP",
    fullName: "NIDHI - Seed Support Program (SSP)",
    logoText: "NIDHI-SSP",
    badge: "Up to ₹1 Cr Seed Support",
    categories: ["startup", "credit"],
    chips: ["Seed Capital", "Up to ₹1 Crore", "Equity / Soft Loan"],
    description: "Department of Science & Technology (DST) seed funding program providing up to ₹100 Lakhs (₹1 Crore) in early-stage risk capital (soft loan/equity/convertible debt) to incubated tech startups for market validation and product launch.",
    fundingAmount: "Up to ₹1 Crore",
    subsidyRate: "Concessional Soft Loan / Equity",
    eligibility: "Technology startups physically or virtually incubated at a DST-recognized Technology Business Incubator (TBI) with a working prototype.",
    objective: "To bridge the critical funding gap between prototype stage and commercial scale-up / venture capital investment.",
    documentsNeeded: [
      "TBI Incubation Agreement / Recommendation Letter",
      "Certificate of Incorporation & DPIIT Certificate",
      "Detailed Business Plan & Financial Projections (3 Years)",
      "Patent / IP Filing Details",
      "Audited Balance Sheet / Bank Statements"
    ],
    targetSectors: ["Deeptech", "Healthcare & Biotech", "Clean Energy", "AI & Robotics", "Advanced Manufacturing", "SaaS & Enterprise"],
    supportTypes: ["Funding", "Startup Support"],
    businessTypes: ["Startup", "Private Limited", "Incubated Company"],
    fundingTiers: ["₹10L – ₹50L", "₹50L – ₹1Cr", "Above ₹1Cr", "Not Sure"]
  },
  {
    id: "pm-svanidhi",
    slug: "pm-svanidhi",
    name: "PM SVANidhi",
    fullName: "Pradhan Mantri Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
    logoText: "SVANidhi",
    badge: "Collateral-Free Micro Loan",
    categories: ["credit", "subsidy", "msme"],
    chips: ["Up to ₹50,000 Loan", "7% Interest Subsidy", "Digital Cashback"],
    description: "Collateral-free working capital micro-loans of ₹10,000, ₹20,000, and ₹50,000 with 7% annual interest subsidy (DBT) and up to ₹1,200 annual digital cashback rewards for street vendors and small traders.",
    fundingAmount: "Up to ₹50,000",
    subsidyRate: "7% Interest Subsidy + ₹1200 Cashback",
    eligibility: "Street vendors and micro-retailers in urban/peri-urban areas holding Vending ID or Town Vending Committee Letter of Recommendation.",
    objective: "To facilitate collateral-free working capital credit, promote digital financial inclusion, and reward timely repayments.",
    documentsNeeded: [
      "Aadhaar Card linked to mobile number",
      "Vending Certificate (CoV) / Identity Card / LoR from Municipality",
      "Bank Account Details & Passbook Copy",
      "Active UPI ID / QR Code Merchant Setup"
    ],
    targetSectors: ["Street Vendors", "Food & Beverage", "Retail Traders", "Services", "Artisans"],
    supportTypes: ["Funding", "Subsidy", "Credit Guarantee"],
    businessTypes: ["Individual", "Sole Proprietorship", "Street Vendor", "Micro Retailer"],
    fundingTiers: ["Below ₹10L", "Not Sure"]
  }
];

export const SUCCESS_STORIES = [
  {
    id: "story-1",
    quote: "Growthora helped us identify the exact scheme we qualified for and guided us through the entire PMEGP application process. Truly a reliable growth partner.",
    name: "Rohit Mehta",
    title: "Founder, Mehta Precision Tools",
    avatar: "RM",
    rating: 5,
    sector: "Manufacturing"
  },
  {
    id: "story-2",
    quote: "Their team simplified the complex documentation process for the PMFME subsidy, which enabled us to expand our organic food processing unit without collateral hurdles.",
    name: "Priya Sharma",
    title: "Director, Shree Foods & Spices",
    avatar: "PS",
    rating: 5,
    sector: "Food Processing"
  },
  {
    id: "story-3",
    quote: "Professional, knowledgeable and always available. We secured a collateral-free loan through CGTMSE within 45 days of applying with Growthora's assistance.",
    name: "Amit Patel",
    title: "CEO, Patel Engineering Works",
    avatar: "AP",
    rating: 5,
    sector: "Industrial Engineering"
  }
];

export const TRUST_POINTS = [
  { icon: "ShieldCheck", label: "100+ Government Schemes" },
  { icon: "CheckCircle2", label: "100% Verified Information" },
  { icon: "Sparkles", label: "End-to-End Handholding" },
  { icon: "MapPin", label: "Pan-India Assistance" },
];
