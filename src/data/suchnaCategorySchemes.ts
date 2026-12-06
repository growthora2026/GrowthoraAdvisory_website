export interface CategorySchemeDetail {
  title: string;
  badge: string;
  badgeColor: string; // e.g., "text-orange-700 bg-orange-50 border-orange-200"
  subsidy: string;
  description: string;
  keyBenefits: string[];
  eligibility: string;
  maxAmount: string;
  officialMinistry: string;
}

export interface CategorySchemeGroup {
  categoryName: string;
  icon: string;
  tagline: string;
  totalSchemesCount: number;
  schemes: CategorySchemeDetail[];
}

export const CATEGORY_SCHEMES_MAP: Record<string, CategorySchemeGroup> = {
  "Manufacturing": {
    categoryName: "Manufacturing",
    icon: "🏭",
    tagline: "Heavy Machinery, Production Units, Fabrication & Processing",
    totalSchemesCount: 14,
    schemes: [
      {
        title: "PMEGP (Prime Minister's Employment Generation Programme)",
        badge: "Govt Capital Subsidy",
        badgeColor: "text-amber-700 bg-amber-50 border-amber-200",
        subsidy: "15% to 35% Govt Subsidy (Upto ₹50 Lakh)",
        description: "Margin money capital subsidy on setting up new manufacturing projects up to ₹50 Lakhs with bank loan linkage.",
        keyBenefits: ["15% to 35% non-refundable capital subsidy", "Low collateral requirements", "Includes working capital & machinery"],
        eligibility: "Individuals, SHGs, Partnership firms, Private Limited (New manufacturing units)",
        maxAmount: "₹50,00,000",
        officialMinistry: "Ministry of MSME, Govt of India",
      },
      {
        title: "CGTMSE Collateral-Free Credit Facility",
        badge: "Credit Guarantee",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "Upto ₹10 Crore (No Third-Party Collateral)",
        description: "100% institutional credit guarantee coverage for manufacturing micro and small enterprises without asking for third-party land or mortgage collateral.",
        keyBenefits: ["Zero third-party collateral needed", "Both term loan and working capital covered", "Concessional interest rate"],
        eligibility: "New & Existing Micro and Small Enterprises in Manufacturing",
        maxAmount: "₹10,00,00,000",
        officialMinistry: "Ministry of MSME & SIDBI",
      },
      {
        title: "MSME ZED (Zero Defect Zero Effect) Certification Subsidy",
        badge: "Quality & Technology",
        badgeColor: "text-blue-700 bg-blue-50 border-blue-200",
        subsidy: "Upto 80% Subsidy on Certification & Testing",
        description: "Financial support for manufacturing units to achieve international quality standards, energy efficiency, and clean manufacturing.",
        keyBenefits: ["80% subsidy for Micro, 60% for Small, 50% for Medium", "Additional ₹5 Lakh financial assistance for handholding", "Free testing at NABL accredited labs"],
        eligibility: "Manufacturing MSMEs with valid Udyam Registration",
        maxAmount: "₹5,00,000+",
        officialMinistry: "Ministry of MSME, Govt of India",
      },
      {
        title: "State Capital Investment & Power Tariff Subsidy",
        badge: "State MSME Policy",
        badgeColor: "text-purple-700 bg-purple-50 border-purple-200",
        subsidy: "15% - 25% Capital Subsidy + ₹1 - ₹2/unit Power Subsidy",
        description: "State-specific industrial incentives including electricity duty exemptions, stamp duty reimbursements, and SGST reimbursements.",
        keyBenefits: ["100% stamp duty exemption on land purchase", "SGST net reimbursement for 7 to 10 years", "Power tariff concession"],
        eligibility: "Manufacturing enterprises located in notified industrial areas/zones",
        maxAmount: "Upto ₹2 Crore",
        officialMinistry: "Respective State Industries & Commerce Dept",
      },
    ],
  },

  "IT & Technology": {
    categoryName: "IT & Technology",
    icon: "💻",
    tagline: "Software, SaaS, AI, Hardware, DeepTech & Digital Services",
    totalSchemesCount: 11,
    schemes: [
      {
        title: "MeitY TIDE 2.0 (Technology Incubation & Development of Entrepreneurs)",
        badge: "Govt Tech Grant",
        badgeColor: "text-sky-700 bg-sky-50 border-sky-200",
        subsidy: "Upto ₹7 Lakh Grant + ₹30 Lakh Seed Fund",
        description: "Support for emerging tech startups leveraging ICT, AI, IoT, Blockchain, and Robotics through premier incubation centers across India.",
        keyBenefits: ["Grant-in-Aid for proof-of-concept (POC)", "Equity-free prototyping capital", "Mentorship from IITs, IIMs and Premier Incubators"],
        eligibility: "Early-stage tech founders, innovators, and registered startups",
        maxAmount: "₹30,00,000",
        officialMinistry: "Ministry of Electronics & Information Technology (MeitY)",
      },
      {
        title: "Startup India Seed Fund Scheme (SISFS)",
        badge: "Seed Capital",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "Upto ₹20 Lakh Grant & ₹50 Lakh Convertible Debentures",
        description: "Financial assistance to tech startups for proof of concept, prototype development, product trials, and commercialization.",
        keyBenefits: ["Up to ₹20 Lakhs grant for validation & prototyping", "Up to ₹50 Lakhs for market-entry and commercialization", "Fast-track online disbursement"],
        eligibility: "DPIIT-recognized tech startups incorporated less than 2 years ago",
        maxAmount: "₹50,00,000",
        officialMinistry: "DPIIT, Ministry of Commerce & Industry",
      },
      {
        title: "STPI NGIS (Next Generation Incubation Scheme)",
        badge: "Incubation Grant",
        badgeColor: "text-indigo-700 bg-indigo-50 border-indigo-200",
        subsidy: "₹25 Lakh Seed Funding + ₹16,000/mo Founder Stipend",
        description: "Comprehensive support for Software Product Startups located in Tier-2/3 cities across India with infrastructure, cloud credits, and capital.",
        keyBenefits: ["₹25 Lakh seed funding per startup", "Monthly founder sustenance stipend", "Free cloud credits and testing lab access"],
        eligibility: "Software product companies & startups in Tier-2/3 cities",
        maxAmount: "₹25,00,000",
        officialMinistry: "Software Technology Parks of India (STPI) & MeitY",
      },
      {
        title: "MeitY SAMRIDH Accelerator Scheme",
        badge: "Scale-up Capital",
        badgeColor: "text-purple-700 bg-purple-50 border-purple-200",
        subsidy: "Upto ₹40 Lakh Matching Govt Equity Funding",
        description: "Scale-up capital and accelerator program matching investment from angel investors and VCs to accelerate customer acquisition and revenue.",
        keyBenefits: ["1:1 matching equity co-investment from government", "Access to national enterprise client network", "International market entry support"],
        eligibility: "Tech startups with a working product and early customer traction",
        maxAmount: "₹40,00,000",
        officialMinistry: "MeitY Startup Hub (MSH)",
      },
    ],
  },

  "Food Processing": {
    categoryName: "Food Processing",
    icon: "🥫",
    tagline: "Agro-Processing, Beverages, Packaged Foods, Spices & Cold Chain",
    totalSchemesCount: 9,
    schemes: [
      {
        title: "PMFME (PM Formalisation of Micro Food Processing Enterprises)",
        badge: "35% Capital Subsidy",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "35% Credit-Linked Capital Subsidy (Upto ₹10 Lakh)",
        description: "Flagship central scheme for individual micro food processing units, self-help groups, and FPOs to upgrade equipment, packaging, and branding.",
        keyBenefits: ["35% capital subsidy on machinery and plant", "Support for FSSAI compliance, lab testing & branding", "Seed capital for common infrastructure"],
        eligibility: "Micro food processing enterprises (Flour, bakery, dairy, spices, pickles, oil, snacks, etc.)",
        maxAmount: "₹10,00,000",
        officialMinistry: "Ministry of Food Processing Industries (MoFPI)",
      },
      {
        title: "MoFPI Cold Chain & Value Addition Infrastructure Scheme",
        badge: "Infrastructure Grant",
        badgeColor: "text-blue-700 bg-blue-50 border-blue-200",
        subsidy: "35% to 50% Capital Grant (Upto ₹10 Crore)",
        description: "Financial assistance for integrated cold chain, refrigerated transport, pack houses, and modern preservation infrastructure without gap.",
        keyBenefits: ["Up to 50% grant on eligible plant & machinery", "Zero loss supply-chain creation", "Includes blast freezing & cold storage"],
        eligibility: "Partnerships, Pvt Ltd, Cooperatives, FPOs investing in Cold Chain",
        maxAmount: "₹10,00,00,000",
        officialMinistry: "Ministry of Food Processing Industries (MoFPI)",
      },
      {
        title: "PMKSY (Pradhan Mantri Kisan Sampada Yojana) - Agro Clusters",
        badge: "Cluster Development",
        badgeColor: "text-amber-700 bg-amber-50 border-amber-200",
        subsidy: "Upto ₹5 Crore - ₹10 Crore Grant for Processing Units",
        description: "Creation and expansion of food processing and preservation capacities in notified Agro-Processing Clusters and Mega Food Parks.",
        keyBenefits: ["Direct grant-in-aid for modern food processing line", "Subsidized utility connection in food parks", "Export certification reimbursement"],
        eligibility: "Food processing business setup in agro-processing clusters",
        maxAmount: "₹10,00,00,000",
        officialMinistry: "MoFPI, Govt of India",
      },
      {
        title: "CGTMSE Collateral-Free Term Loan for Food MSMEs",
        badge: "Bank Loan Guarantee",
        badgeColor: "text-rose-700 bg-rose-50 border-rose-200",
        subsidy: "Upto ₹5 Crore Collateral-Free Bank Financing",
        description: "Institutional debt without property mortgage to purchase industrial extruders, bottling lines, packaging machines, and raw material inventory.",
        keyBenefits: ["No property mortgage needed", "Fast-track processing at nationalized banks", "Concessional interest rate for agri-processing"],
        eligibility: "Food processing units registered on Udyam",
        maxAmount: "₹5,00,00,000",
        officialMinistry: "Ministry of MSME & SIDBI",
      },
    ],
  },

  "Textile & Garments": {
    categoryName: "Textile & Garments",
    icon: "🧵",
    tagline: "Apparel, Weaving, Spinning, Technical Textiles & Fashion Garments",
    totalSchemesCount: 8,
    schemes: [
      {
        title: "ATUFS (Amended Technology Upgradation Fund Scheme)",
        badge: "Capital Investment Subsidy",
        badgeColor: "text-purple-700 bg-purple-50 border-purple-200",
        subsidy: "10% to 15% Capital Subsidy (Upto ₹30 Lakh - ₹5 Crore)",
        description: "Capital investment subsidy on benchmarked modern weaving, garmenting, knitting, and technical textile machinery.",
        keyBenefits: ["15% capital subsidy for garmenting & technical textiles", "10% capital subsidy for weaving and processing", "Reimbursement direct to bank loan account"],
        eligibility: "Textile, apparel, and garment manufacturing enterprises",
        maxAmount: "₹5,00,00,000",
        officialMinistry: "Ministry of Textiles, Govt of India",
      },
      {
        title: "SAMARTH (Scheme for Capacity Building in Textile Sector)",
        badge: "Skill & Wage Subsidy",
        badgeColor: "text-teal-700 bg-teal-50 border-teal-200",
        subsidy: "100% Training Cost Reimbursed by Govt",
        description: "Government-funded skill development and operator training programs to support workforce creation for garment and textile factories.",
        keyBenefits: ["Zero-cost training for garment workforce", "Direct stipend for trainees", "Placement assistance and wage subsidy"],
        eligibility: "Textile manufacturers, handloom clusters, and apparel exporters",
        maxAmount: "Full Training Grant",
        officialMinistry: "Ministry of Textiles",
      },
      {
        title: "PM-MITRA Mega Integrated Textile Region and Apparel Parks",
        badge: "Park Infrastructure",
        badgeColor: "text-blue-700 bg-blue-50 border-blue-200",
        subsidy: "Plug & Play Factory Sheds + 50% Infra Subsidy",
        description: "World-class integrated industrial ecosystem with zero logistics cost, clean energy, effluent treatment, and direct export terminal linkage.",
        keyBenefits: ["Plug-and-play factory infrastructure", "Subsidized water, power, and zero-liquid discharge", "Capital support for greenfield units"],
        eligibility: "Textile and garment manufacturing companies setting up in PM-MITRA zones",
        maxAmount: "₹300 Crore Cluster Budget",
        officialMinistry: "Ministry of Textiles & State Governments",
      },
      {
        title: "Textile MSE-CDP (Cluster Development Programme)",
        badge: "Common Facility Center",
        badgeColor: "text-amber-700 bg-amber-50 border-amber-200",
        subsidy: "Upto 70% to 90% Govt Grant (Upto ₹30 Crore)",
        description: "Assistance to set up Common Facility Centers (CFCs) for dyeing, testing labs, design studios, and raw material banks.",
        keyBenefits: ["70% to 90% government funding for cluster machinery", "Common effluent treatment plant setup", "Drastic reduction in operational production costs"],
        eligibility: "Group of textile MSMEs (Special Purpose Vehicle / Consortium)",
        maxAmount: "₹30,00,00,000",
        officialMinistry: "Ministry of MSME, Govt of India",
      },
    ],
  },

  "Agriculture & Allied": {
    categoryName: "Agriculture & Allied",
    icon: "🌾",
    tagline: "Farming, Dairy, Poultry, Horticulture, Organic Produce & Agro-Tech",
    totalSchemesCount: 12,
    schemes: [
      {
        title: "Agriculture Infrastructure Fund (AIF)",
        badge: "Interest Subvention",
        badgeColor: "text-teal-700 bg-teal-50 border-teal-200",
        subsidy: "3% Annual Interest Subvention + CGTMSE Fee Paid",
        description: "Medium to long-term debt financing for post-harvest management infrastructure, sorting/grading units, solar dryers, and primary processing.",
        keyBenefits: ["3% per annum interest reduction for 7 years", "Credit guarantee coverage up to ₹2 Crore under CGTMSE", "Zero property mortgage needed"],
        eligibility: "Agri-entrepreneurs, Startups, FPOs, PACS, Self-Help Groups, Individuals",
        maxAmount: "₹2,00,00,000",
        officialMinistry: "Ministry of Agriculture & Farmers Welfare",
      },
      {
        title: "National Horticulture Board (NHB) Commercial Schemes",
        badge: "Capital Subsidy",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "35% to 50% Back-Ended Capital Subsidy (Upto ₹1.12 Crore)",
        description: "Capital subsidy for hi-tech commercial horticulture, polyhouse farming, tissue culture, mushroom cultivation, and modern pack houses.",
        keyBenefits: ["35% subsidy for general areas, 50% for NE/Hilly areas", "Direct credit to term loan account", "Includes high-density plantation"],
        eligibility: "Individuals, Farmers, Agri-MSMEs, Companies",
        maxAmount: "₹1,12,00,000",
        officialMinistry: "National Horticulture Board (NHB)",
      },
      {
        title: "AHIDF (Animal Husbandry Infrastructure Development Fund)",
        badge: "Dairy & Meat Subsidy",
        badgeColor: "text-amber-700 bg-amber-50 border-amber-200",
        subsidy: "3% Interest Subvention + Upto 25% Credit Guarantee",
        description: "Financing and interest subsidy for modern dairy processing, meat processing, animal feed plants, and veterinary vaccine production.",
        keyBenefits: ["3% interest subvention for 8 years", "Credit guarantee up to 25% of loan amount", "Promoter contribution only 10%"],
        eligibility: "Dairy MSMEs, Private Companies, FPOs, Section 8 companies",
        maxAmount: "₹10,00,00,000+",
        officialMinistry: "Dept of Animal Husbandry and Dairying",
      },
      {
        title: "PM-KUSUM Solar Agricultural Scheme",
        badge: "Solar Energy Subsidy",
        badgeColor: "text-blue-700 bg-blue-50 border-blue-200",
        subsidy: "Upto 60% Govt Subsidy on Solar Pumps & Plants",
        description: "Massive subsidy to install solar water pumps and solar power plants on agricultural land with option to sell excess power back to grid.",
        keyBenefits: ["30% Central Subsidy + 30% State Subsidy", "Only 10% farmer investment required", "Steady recurring income from excess solar electricity"],
        eligibility: "Farmers, Group of Farmers, Agri-Cooperatives, FPOs",
        maxAmount: "60% of Total Project Cost",
        officialMinistry: "Ministry of New and Renewable Energy (MNRE)",
      },
    ],
  },

  "Healthcare": {
    categoryName: "Healthcare",
    icon: "🏥",
    tagline: "Clinics, Diagnostic Centers, Medical Devices, Pharma & Ayush",
    totalSchemesCount: 7,
    schemes: [
      {
        title: "Credit Guarantee Scheme for Healthcare Expansion (ECLGS / CGTMSE)",
        badge: "Concessional Healthcare Loan",
        badgeColor: "text-rose-700 bg-rose-50 border-rose-200",
        subsidy: "Upto ₹100 Crore at Capped Interest (7.5% - 7.95%)",
        description: "Specialized government credit guarantee scheme for hospitals, nursing homes, diagnostic centers, and pathology labs to buy advanced equipment.",
        keyBenefits: ["Concessional interest rate capped at 7.95%", "Up to 75% credit guarantee coverage", "Includes CT scan, MRI, ICU & OT machinery financing"],
        eligibility: "Hospitals, Clinics, Diagnostic Labs, Medical Imaging Centers",
        maxAmount: "₹100,00,00,000",
        officialMinistry: "National Credit Guarantee Trustee Company (NCGTC)",
      },
      {
        title: "Production Linked Incentive (PLI) for Medical Devices",
        badge: "Sales Incentive",
        badgeColor: "text-indigo-700 bg-indigo-50 border-indigo-200",
        subsidy: "5% Financial Incentive on Net Incremental Sales",
        description: "Direct cash incentives for manufacturing medical electronics, implants, surgical instruments, and diagnostic equipment in India.",
        keyBenefits: ["5% direct cash incentive on incremental sales for 5 years", "Priority procurement in government hospitals and tenders", "Fast-track CDSCO approvals"],
        eligibility: "Registered Medical Device Manufacturers & Startups",
        maxAmount: "₹120 Crore per Company",
        officialMinistry: "Department of Pharmaceuticals, Govt of India",
      },
      {
        title: "BIRAC BIG (Biotechnology Ignition Grant)",
        badge: "HealthTech Grant",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "Upto ₹50 Lakh Grant-in-Aid (100% Non-Dilutive)",
        description: "Equity-free grant for startups and healthcare innovators developing diagnostic kits, bio-devices, telemedicine, and drug delivery platforms.",
        keyBenefits: ["₹50 Lakh non-dilutive grant directly into bank account", "Access to national bio-incubator network", "Mentorship from clinical trials experts"],
        eligibility: "Healthcare startups, doctors, and biotech innovators under 5 years",
        maxAmount: "₹50,00,00",
        officialMinistry: "Biotechnology Industry Research Assistance Council (BIRAC)",
      },
      {
        title: "National Ayush Mission (NAM) MSME Incentives",
        badge: "Ayurveda & Herbal Grant",
        badgeColor: "text-amber-700 bg-amber-50 border-amber-200",
        subsidy: "50% Subsidy on Ayush GMP Certification & Lab Setup",
        description: "Financial assistance for manufacturing units producing Ayurveda, Yoga, Unani, Siddha, and Homeopathy medicines and herbal products.",
        keyBenefits: ["Capital subsidy on processing and packaging lines", "Quality testing and GMP certification reimbursement", "International expo participation grants"],
        eligibility: "Ayush pharmacies, herbal extractors, and wellness product manufacturers",
        maxAmount: "₹25,00,000",
        officialMinistry: "Ministry of Ayush, Govt of India",
      },
    ],
  },

  "Logistics & Transport": {
    categoryName: "Logistics & Transport",
    icon: "🚚",
    tagline: "Warehousing, Freight, Cold Chain Transport, 3PL & Fleet Operations",
    totalSchemesCount: 8,
    schemes: [
      {
        title: "PM Gati Shakti National Logistics Incentive Policy",
        badge: "Logistics Capital Subsidy",
        badgeColor: "text-blue-700 bg-blue-50 border-blue-200",
        subsidy: "15% - 25% Capital Subsidy for Warehouses & Silos",
        description: "Assistance to develop modern logistics hubs, multi-modal container depots, automated sorting centers, and cold chain distribution points.",
        keyBenefits: ["15% to 25% capital subsidy on logistics infrastructure", "Stamp duty and land conversion waivers", "Priority industrial road and rail connectivity"],
        eligibility: "Logistics operators, warehouse developers, 3PL firms, Transporters",
        maxAmount: "₹5,00,00,000",
        officialMinistry: "Logistics Division, DPIIT, Ministry of Commerce",
      },
      {
        title: "Commercial EV Fleet Subsidy (FAME-II / PM E-Drive Scheme)",
        badge: "Green Fleet Subsidy",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "₹10,000 to ₹50,000/kWh Direct Purchase Subsidy on EVs",
        description: "Direct upfront discount and capital subsidy on purchasing Electric Commercial 3-Wheelers, 4-Wheelers, Delivery Vans, and Trucks.",
        keyBenefits: ["Direct purchase price subsidy deducted at dealer invoice", "100% road tax and registration fee waiver in most states", "Subsidized EV charging station installation"],
        eligibility: "Logistics fleet operators, courier companies, goods delivery MSMEs",
        maxAmount: "Upto ₹2 Lakh per Vehicle",
        officialMinistry: "Ministry of Heavy Industries",
      },
      {
        title: "NABARD Warehousing Infrastructure Fund (WIF)",
        badge: "Soft Loan & Subsidy",
        badgeColor: "text-amber-700 bg-amber-50 border-amber-200",
        subsidy: "Concessional Term Loan + 25% Capital Subsidy",
        description: "Low-interest institutional loans for building scientific storage infrastructure, dry warehouses, cold storage, and cold chain logistics.",
        keyBenefits: ["Concessional interest rate for rural & peri-urban warehouses", "Long loan repayment tenure (up to 10 years)", "Includes solar rooftop subsidy on warehouse roof"],
        eligibility: "Warehousing companies, Cooperatives, Individual developers, Agri-MSMEs",
        maxAmount: "₹10,00,00,000",
        officialMinistry: "NABARD & Ministry of Agriculture",
      },
      {
        title: "CGTMSE Credit Guarantee for Transporters & Fleet Operators",
        badge: "Collateral-Free Loan",
        badgeColor: "text-purple-700 bg-purple-50 border-purple-200",
        subsidy: "Upto ₹5 Crore Collateral-Free Fleet Financing",
        description: "Bank loans for commercial vehicle purchase, warehouse material handling equipment, forklifts, and GPS tech integration without land mortgage.",
        keyBenefits: ["Zero property collateral needed", "Fast loan sanctioning across public & private banks", "Working capital overdraft facility included"],
        eligibility: "Transport operators & logistics MSMEs registered on Udyam",
        maxAmount: "₹5,00,00,000",
        officialMinistry: "Ministry of MSME & SIDBI",
      },
    ],
  },

  "Retail & Trading": {
    categoryName: "Retail & Trading",
    icon: "🛍️",
    tagline: "Retail Stores, Wholesale Traders, Distributors, E-Commerce & Supermarkets",
    totalSchemesCount: 9,
    schemes: [
      {
        title: "Pradhan Mantri Mudra Yojana (PMMY) - Shishu, Kishore & Tarun",
        badge: "Collateral-Free Business Loan",
        badgeColor: "text-amber-700 bg-amber-50 border-amber-200",
        subsidy: "Upto ₹20 Lakh Collateral-Free Bank Financing",
        description: "Low-interest collateral-free working capital and term loans specifically designed for small shopkeepers, traders, and retail outlets.",
        keyBenefits: ["Shishu (upto ₹50k), Kishore (upto ₹5L), Tarun (upto ₹20L)", "Zero processing fee for loans up to ₹5 Lakh", "Includes Mudra Debit Card for daily working capital"],
        eligibility: "Retail shopkeepers, Kirana owners, wholesalers, distributors, service traders",
        maxAmount: "₹20,00,000",
        officialMinistry: "Department of Financial Services, Ministry of Finance",
      },
      {
        title: "Retail & Wholesale Trade Inclusion in MSME Priority Sector Lending",
        badge: "RBI Priority Sector",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "Concessional Bank Interest (1.5% - 2% lower than commercial)",
        description: "Official RBI notification granting Retail and Wholesale traders MSME status, making them eligible for priority banking credit and government guarantees.",
        keyBenefits: ["Priority sector lower interest rates at all commercial banks", "Eligible for Udyam Registration benefits", "Access to emergency credit lines and subsidized OD"],
        eligibility: "All Retail & Wholesale Traders with valid GST / Udyam",
        maxAmount: "Upto ₹5 Crore",
        officialMinistry: "Ministry of MSME & Reserve Bank of India (RBI)",
      },
      {
        title: "TReDS (Trade Receivables Discounting System)",
        badge: "Cash Flow Liquidity",
        badgeColor: "text-blue-700 bg-blue-50 border-blue-200",
        subsidy: "Instant Invoice Discounting with No Balance-Sheet Debt",
        description: "Online institutional mechanism facilitating auction of trade receivables/invoices from corporates, PSUs, and Govt departments within 48-72 hours.",
        keyBenefits: ["Instant liquidity against unpaid customer invoices", "Lowest competitive interest rate via multi-bank bidding", "Without recourse to the MSME supplier"],
        eligibility: "MSME Suppliers, Distributors, Wholesale Traders",
        maxAmount: "100% of Invoice Value",
        officialMinistry: "Reserve Bank of India & Ministry of MSME",
      },
      {
        title: "Stand-Up India Scheme for Retail & Trading Enterprises",
        badge: "Composite Loan",
        badgeColor: "text-purple-700 bg-purple-50 border-purple-200",
        subsidy: "₹10 Lakh to ₹1 Crore Collateral-Free Composite Loan",
        description: "Bank loans between ₹10 Lakh and ₹1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman per bank branch.",
        keyBenefits: ["Combines term loan and working capital", "Marginal borrower margin (only 15%)", "Repayment tenure up to 7 years with 18 months moratorium"],
        eligibility: "Women and SC/ST entrepreneurs setting up retail trading enterprises",
        maxAmount: "₹1,00,00,000",
        officialMinistry: "Ministry of Finance & SIDBI",
      },
    ],
  },

  "Services": {
    categoryName: "Services",
    icon: "⚙️",
    tagline: "Consulting, Hospitality, Education, Facility Management, Repair & Freelancers",
    totalSchemesCount: 10,
    schemes: [
      {
        title: "CGTMSE Scheme for Service Sector Enterprises",
        badge: "Credit Guarantee",
        badgeColor: "text-indigo-700 bg-indigo-50 border-indigo-200",
        subsidy: "Upto ₹5 Crore Collateral-Free Bank Financing",
        description: "Comprehensive 85% - 100% credit guarantee cover for service providers (IT services, consulting, healthcare, restaurants, engineering services).",
        keyBenefits: ["Zero property collateral required", "Both Capex (office equipment, software, vehicles) and working capital covered", "Fast-track single-window bank sanction"],
        eligibility: "Micro and Small service enterprises with Udyam Registration",
        maxAmount: "₹5,00,00,000",
        officialMinistry: "Ministry of MSME & SIDBI",
      },
      {
        title: "Market Access Initiative (MAI) & Service Export Incentives",
        badge: "Export Promotion",
        badgeColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
        subsidy: "Upto 50% Reimbursement on Global Marketing & Expo",
        description: "Financial assistance for service exporters to participate in international trade fairs, client acquisition roadshows, and overseas market entry.",
        keyBenefits: ["50% airfare and stall rental reimbursement", "Export market research financial grant", "Assistance for statutory compliance in foreign markets"],
        eligibility: "Service providers exporting services (IT, Legal, Design, Consulting, Tourism, Medical)",
        maxAmount: "₹10,00,000 per Event",
        officialMinistry: "Department of Commerce, Govt of India",
      },
      {
        title: "National Skill Development Corporation (NSDC) Soft Loans",
        badge: "Education & Skill Grant",
        badgeColor: "text-blue-700 bg-blue-50 border-blue-200",
        subsidy: "Low-Interest Soft Loans (6% p.a.) + Infrastructure Grants",
        description: "Concessional capital for setting up modern training centers, ed-tech service hubs, technical vocational institutes, and digital labs.",
        keyBenefits: ["6% per annum subsidized interest rate", "Long repayment tenure with moratorium", "Govt certification affiliation for students"],
        eligibility: "Training institutes, Education service providers, Skill development companies",
        maxAmount: "₹5,00,00,000",
        officialMinistry: "Ministry of Skill Development and Entrepreneurship",
      },
      {
        title: "Stand-Up India Scheme for Greenfield Service Enterprises",
        badge: "Composite Debt",
        badgeColor: "text-purple-700 bg-purple-50 border-purple-200",
        subsidy: "₹10 Lakh to ₹1 Crore Loan for Women & SC/ST Service Founders",
        description: "Composite term loan + overdraft facility for starting a greenfield service enterprise (B2B services, diagnostic, event management, restaurants, logistics).",
        keyBenefits: ["Overdraft facility included with term loan", "Lowest base lending rate", "Comprehensive handholding support by SIDBI"],
        eligibility: "Women and SC/ST founders setting up new service business",
        maxAmount: "₹1,00,00,000",
        officialMinistry: "Ministry of Finance & SIDBI",
      },
    ],
  },
};

// Helper to resolve category group safely
export function getCategorySchemeGroup(rawCategory: string | undefined | null): CategorySchemeGroup {
  if (!rawCategory) return CATEGORY_SCHEMES_MAP["Manufacturing"];

  const query = rawCategory.trim().toLowerCase();

  // Match specific patterns
  if (query.includes("manufactur")) return CATEGORY_SCHEMES_MAP["Manufacturing"];
  if (query.includes("it") || query.includes("tech") || query.includes("software")) return CATEGORY_SCHEMES_MAP["IT & Technology"];
  if (query.includes("food") || query.includes("beverage") || query.includes("bakery") || query.includes("dairy")) return CATEGORY_SCHEMES_MAP["Food Processing"];
  if (query.includes("textile") || query.includes("garment") || query.includes("apparel") || query.includes("cloth")) return CATEGORY_SCHEMES_MAP["Textile & Garments"];
  if (query.includes("agri") || query.includes("farm") || query.includes("horticulture")) return CATEGORY_SCHEMES_MAP["Agriculture & Allied"];
  if (query.includes("health") || query.includes("clinic") || query.includes("hospital") || query.includes("pharma") || query.includes("ayush")) return CATEGORY_SCHEMES_MAP["Healthcare"];
  if (query.includes("logistic") || query.includes("transport") || query.includes("warehous") || query.includes("fleet")) return CATEGORY_SCHEMES_MAP["Logistics & Transport"];
  if (query.includes("retail") || query.includes("trad") || query.includes("shop") || query.includes("kirana") || query.includes("wholesal")) return CATEGORY_SCHEMES_MAP["Retail & Trading"];
  if (query.includes("service") || query.includes("consult")) return CATEGORY_SCHEMES_MAP["Services"];

  // Default fallback to Manufacturing
  return CATEGORY_SCHEMES_MAP["Manufacturing"];
}
