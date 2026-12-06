export interface SchemePageData {
  slug: string;
  categoryBadge: string;
  title: string;
  subtitle: string;
  description: string;
  applyLinkText: string;
  heroImage?: string;
  metrics: {
    label: string;
    value: string;
  }[];
  whoCanApply: {
    title: string;
    description: string;
  }[];
  keyFeatures: {
    title: string;
    description: string;
    iconName?: string;
  }[];
  benefits: string[];
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  documentsRequired: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  ctaHeading: string;
  ctaSubheading: string;
}

export const SCHEME_DETAIL_PAGES: Record<string, SchemePageData> = {
  "mudra-loan": {
    slug: "mudra-loan",
    heroImage: "/images/schemes/mudra-loan-hero.jpg",

    categoryBadge: "MSME Micro Credit Scheme",

    title: "Mudra Loan Scheme 2026 (PMMY) – Collateral-Free Business Loans up to ₹20 Lakh",

    subtitle: "Pradhan Mantri Mudra Yojana (PMMY)",

    description:
      "Government-backed collateral-free credit scheme providing institutional finance to eligible micro enterprises for income-generating activities in manufacturing, trading, services and agriculture-allied sectors. PMMY offers loans across Shishu, Kishore, Tarun and Tarun Plus categories, with eligible funding up to ₹20 Lakh.",

    applyLinkText: "Check Mudra Loan Eligibility →",

    metrics: [
      {
        label: "Loan Limit",
        value: "Up to ₹20L"
      },
      {
        label: "Loan Categories",
        value: "4 Tiers"
      },
      {
        label: "Collateral",
        value: "Not Required"
      },
      {
        label: "Loan Type",
        value: "Term + Working Capital"
      }
    ],

    whoCanApply: [
      {
        title: "Eligible Micro Enterprises",
        description:
          "Eligible individuals and micro business enterprises with viable income-generating activities in manufacturing, trading, services or permitted agriculture-allied activities can apply."
      },
      {
        title: "New & Existing Businesses",
        description:
          "PMMY can support eligible new businesses as well as existing micro enterprises requiring funding for establishment, working capital, equipment or expansion."
      },
      {
        title: "Eligible Activities",
        description:
          "Funding is available for non-agricultural income-generating activities and eligible allied agricultural activities such as poultry, dairy and beekeeping."
      },
      {
        title: "Shishu to Tarun",
        description:
          "Shishu covers loans up to ₹50,000, Kishore covers above ₹50,000 up to ₹5 Lakh, and Tarun covers above ₹5 Lakh up to ₹10 Lakh."
      },
      {
        title: "Tarun Plus Eligibility",
        description:
          "Loans above ₹10 Lakh and up to ₹20 Lakh are available under Tarun Plus only to entrepreneurs who have previously availed and successfully repaid a Tarun category loan."
      },
      {
        title: "Lender Assessment",
        description:
          "Applicants must satisfy the KYC, business viability, repayment capacity and credit appraisal requirements of the concerned Member Lending Institution."
      }
    ],

    keyFeatures: [
      {
        title: "Four Loan Categories",
        description:
          "PMMY provides four funding categories based on business funding requirements: Shishu, Kishore, Tarun and Tarun Plus."
      },
      {
        title: "Loans up to ₹20 Lakh",
        description:
          "The maximum PMMY limit has been enhanced to ₹20 Lakh through the Tarun Plus category for eligible borrowers who have successfully repaid an earlier Tarun loan."
      },
      {
        title: "Collateral-Free Credit",
        description:
          "Collateral security is not required for eligible loans sanctioned under Pradhan Mantri Mudra Yojana, subject to PMMY and lender guidelines."
      },
      {
        title: "Term & Working Capital",
        description:
          "PMMY can meet eligible term finance as well as working capital requirements for qualifying micro-enterprise activities."
      },
      {
        title: "Wide Lending Network",
        description:
          "PMMY loans are offered through eligible Public Sector Banks, Private Sector Banks, Foreign Banks, Regional Rural Banks, Small Finance Banks, NBFCs, MFIs and NBFC-MFIs."
      },
      {
        title: "Credit Guarantee Support",
        description:
          "Eligible PMMY loans are supported through the Credit Guarantee Fund for Micro Units (CGFMU) managed by NCGTC, subject to applicable guarantee scheme provisions."
      }
    ],

    benefits: [
      "Access collateral-free institutional business credit of up to ₹20 Lakh under applicable PMMY categories.",

      "Choose from Shishu, Kishore, Tarun and Tarun Plus categories based on funding requirement and borrower eligibility.",

      "Use eligible credit for working capital, business equipment, machinery, expansion and other approved income-generating business requirements.",

      "Access funding through a wide network of banks, Regional Rural Banks, Small Finance Banks, NBFCs and Micro Finance Institutions.",

      "Eligible agriculture-allied activities such as poultry, dairy and beekeeping can also be financed under PMMY.",

      "Successful Tarun borrowers can progress to Tarun Plus and access eligible credit above ₹10 Lakh and up to ₹20 Lakh."
    ],

    processSteps: [
      {
        step: "01",
        title: "Check Loan Category",
        description:
          "Determine whether your funding requirement falls under Shishu, Kishore, Tarun or Tarun Plus and verify your eligibility for the applicable category."
      },
      {
        step: "02",
        title: "Prepare Business Documents",
        description:
          "Prepare KYC, business information, financial records, quotations and project or business details required by the selected lending institution."
      },
      {
        step: "03",
        title: "Submit Loan Application",
        description:
          "Apply through an eligible Member Lending Institution or through the Jan Samarth portal where the PMMY application facility is available."
      },
      {
        step: "04",
        title: "Credit Appraisal & Disbursement",
        description:
          "The lender evaluates business viability, repayment capacity and credit eligibility. Upon approval and completion of formalities, the sanctioned credit facility is disbursed."
      }
    ],

    documentsRequired: [
      "Aadhaar Card, PAN Card and other applicable KYC documents",
      "Applicant and business address proof",
      "Business registration or constitution documents, where applicable",
      "Bank account statements as required by the lending institution",
      "Business plan or project report for applicable loan proposals",
      "Machinery, equipment or asset quotations, where applicable",
      "GST, Income Tax or financial records, where applicable",
      "Proof of existing business activity for expansion cases, where applicable",
      "Previous Tarun loan and successful repayment records for Tarun Plus applicants",
      "Category or other supporting certificates where applicable"
    ],

    faqs: [
      {
        question: "What are the four categories under the Mudra Loan Scheme?",
        answer:
          "PMMY has four loan categories: Shishu for loans up to ₹50,000, Kishore for loans above ₹50,000 and up to ₹5 Lakh, Tarun for loans above ₹5 Lakh and up to ₹10 Lakh, and Tarun Plus for loans above ₹10 Lakh and up to ₹20 Lakh."
      },
      {
        question: "Who can get a ₹20 Lakh Mudra loan under Tarun Plus?",
        answer:
          "Tarun Plus is available to eligible entrepreneurs who have previously availed a Mudra loan under the Tarun category and successfully repaid that loan. Eligible Tarun Plus loans can exceed ₹10 Lakh and go up to ₹20 Lakh."
      },
      {
        question: "Is collateral security required for Mudra Loans?",
        answer:
          "No. PMMY is designed to provide collateral-free institutional credit to eligible micro enterprises, subject to the lending institution's credit assessment and applicable scheme guidelines."
      },
      {
        question: "Who can apply for a Mudra Loan?",
        answer:
          "An eligible applicant with a viable business plan for an income-generating micro enterprise in manufacturing, trading, services or permitted agriculture-allied activities can apply, subject to the lender's eligibility and credit appraisal norms."
      },
      {
        question: "Which institutions provide Mudra Loans?",
        answer:
          "PMMY loans are provided through eligible Public Sector Banks, Private Sector Banks, Foreign Banks, Regional Rural Banks, Small Finance Banks, NBFCs, MFIs and NBFC-MFIs."
      },
      {
        question: "What is the interest rate under the Mudra Loan Scheme?",
        answer:
          "PMMY does not prescribe a single subsidized interest rate. Interest rates are determined by the respective lending institution in accordance with applicable RBI guidelines and its approved lending policy."
      },
      {
        question: "Is there any government subsidy under Mudra Loan?",
        answer:
          "PMMY itself is a credit scheme and does not provide a direct capital subsidy. Benefits under another government scheme, where independently eligible, are governed by that scheme's specific rules and should not be treated as an automatic PMMY subsidy."
      },
      {
        question: "Does the Government guarantee 100% of every Mudra Loan?",
        answer:
          "No. Eligible PMMY loans can receive credit guarantee support through the Credit Guarantee Fund for Micro Units (CGFMU), but it should not be described as a blanket 100% government guarantee to every individual borrower."
      },
      {
        question: "How can I apply for a Mudra Loan?",
        answer:
          "Applicants can approach an eligible PMMY Member Lending Institution directly or use the Jan Samarth portal for schemes and lenders available through the platform."
      },
      {
        question: "How does Growthora assist with Mudra Loan applications?",
        answer:
          "Growthora assists with preliminary eligibility assessment, documentation, business or project report preparation and structuring of the loan proposal. Final sanction, loan amount, interest rate and disbursement remain subject to the lending institution's appraisal and approval."
      }
    ],

    ctaHeading:
      "Explore Collateral-Free Mudra Business Loans up to ₹20 Lakh",

    ctaSubheading:
      "Get support with eligibility assessment, business documentation, project report preparation and Mudra loan application guidance."
  },

  "pmegp": {
    slug: "pmegp",

    categoryBadge: "Government Funding Scheme",

    title: "PMEGP Scheme 2026 – 15% to 35% Subsidy on Projects up to ₹50 Lakh",

    subtitle: "Prime Minister's Employment Generation Programme (PMEGP)",

    description:
      "Government credit-linked margin money subsidy scheme for setting up new micro-enterprises in the non-farm sector. Eligible applicants can receive 15% to 35% subsidy, with subsidy-admissible project cost up to ₹50 Lakh for manufacturing and ₹20 Lakh for business/service units.",

    applyLinkText: "Apply Now →",

    heroImage: "/images/schemes/pmegp-hero.jpg",

    metrics: [
      {
        label: "Manufacturing",
        value: "Up to ₹50L"
      },
      {
        label: "Service / Business",
        value: "Up to ₹20L"
      },
      {
        label: "Subsidy",
        value: "15%-35%"
      },
      {
        label: "Units Assisted",
        value: "10.84 Lakh+"
      }
    ],

    whoCanApply: [
      {
        title: "Age & Income",
        description:
          "Any individual above 18 years of age can apply. There is no income ceiling for setting up an eligible project under PMEGP."
      },
      {
        title: "Education Criteria",
        description:
          "Minimum VIII standard pass qualification is required for projects above ₹10 Lakh in manufacturing and above ₹5 Lakh in the business/service sector."
      },
      {
        title: "New Enterprises",
        description:
          "PMEGP assistance for the first loan is available for new viable micro-enterprises. Activities falling under the scheme's negative list are not eligible."
      },
      {
        title: "Eligible Applicants",
        description:
          "Individuals, eligible Self Help Groups, registered societies, production cooperative societies and charitable trusts may apply subject to applicable PMEGP conditions."
      },
      {
        title: "Special Categories",
        description:
          "SC, ST, OBC, minorities, women, ex-servicemen, transgender persons, differently-abled persons and applicants from notified NER, aspirational, hill and border areas receive enhanced assistance."
      },
      {
        title: "Family Eligibility",
        description:
          "Only one person from a family is eligible for financial assistance for setting up a new enterprise under PMEGP, as defined under scheme guidelines."
      }
    ],

    keyFeatures: [
      {
        title: "15% to 35% Margin Money Subsidy",
        description:
          "General category applicants receive 15% subsidy in urban areas and 25% in rural areas. Special category applicants receive 25% in urban areas and 35% in rural areas."
      },
      {
        title: "Manufacturing Projects",
        description:
          "Margin money subsidy is admissible on project cost up to ₹50 Lakh for eligible new manufacturing units."
      },
      {
        title: "Business & Service Projects",
        description:
          "Margin money subsidy is admissible on project cost up to ₹20 Lakh for eligible business and service sector units."
      },
      {
        title: "Low Beneficiary Contribution",
        description:
          "General category beneficiaries contribute 10% of project cost, while eligible special category beneficiaries contribute 5%."
      },
      {
        title: "EDP Training",
        description:
          "EDP training is mandatory for claiming margin money subsidy, except for projects up to ₹2 Lakh. Training is at least 5 days for projects up to ₹5 Lakh and at least 10 days for projects above ₹5 Lakh."
      },
      {
        title: "Online Application",
        description:
          "Applications for new PMEGP units are submitted online through the official PMEGP portal and processed through the designated implementing agency and financing bank."
      }
    ],

    benefits: [
      "General category applicants are eligible for 15% margin money subsidy in urban areas and 25% in rural areas.",

      "Special category applicants are eligible for 25% subsidy in urban areas and up to 35% in rural areas.",

      "Beneficiary contribution is 10% for general category and 5% for eligible special category applicants.",

      "Banks generally finance the balance project cost after the beneficiary's own contribution, subject to credit appraisal and sanction.",

      "Repayment may generally range from 3 to 7 years after the initial moratorium prescribed by the financing bank or financial institution.",

      "Successful existing PMEGP, REGP or eligible MUDRA units may apply for second financial assistance for upgradation, with subsidy-admissible project cost up to ₹1 Crore for manufacturing and ₹25 Lakh for business/service units."
    ],

    processSteps: [
      {
        step: "01",
        title: "Online Application",
        description:
          "Submit the PMEGP application online with Aadhaar authentication, applicant details, proposed activity and required supporting documents."
      },
      {
        step: "02",
        title: "Project Report & Scrutiny",
        description:
          "Submit a viable project report detailing project cost, capital expenditure, working capital, expected revenue and employment generation. The implementing agency carries out preliminary scrutiny."
      },
      {
        step: "03",
        title: "Bank Appraisal & Sanction",
        description:
          "The eligible application is forwarded to the selected financing bank, which independently evaluates technical feasibility, financial viability and repayment capacity before taking a credit decision."
      },
      {
        step: "04",
        title: "EDP, Disbursement & Subsidy",
        description:
          "After completing applicable EDP requirements and loan formalities, the bank processes disbursement and margin money subsidy. The subsidy is subject to the prescribed three-year lock-in and subsequent adjustment as per PMEGP guidelines."
      }
    ],

    documentsRequired: [
      "Aadhaar Card of the applicant",
      "PAN Card and bank account details",
      "Educational Qualification Certificate, where applicable",
      "Special Category / Caste Certificate, where applicable",
      "Rural Area Certificate, where applicable",
      "Detailed Project Report (DPR) / Project Report",
      "Project cost estimates and machinery / equipment quotations, as required by the bank",
      "Entity registration documents for eligible non-individual applicants, where applicable"
    ],

    faqs: [
      {
        question: "What is the maximum project cost eligible for subsidy under PMEGP?",
        answer:
          "Margin money subsidy under PMEGP is admissible on project cost up to ₹50 Lakh for manufacturing units and ₹20 Lakh for business/service units. Banks may finance project costs above these ceilings, but the excess amount is not eligible for PMEGP margin money subsidy."
      },
      {
        question: "How much government subsidy is available under PMEGP?",
        answer:
          "General category applicants are eligible for 15% subsidy in urban areas and 25% in rural areas. Eligible special category applicants receive 25% subsidy in urban areas and 35% in rural areas."
      },
      {
        question: "How much own contribution is required under PMEGP?",
        answer:
          "The beneficiary contribution is 10% of project cost for general category applicants and 5% for eligible special category applicants."
      },
      {
        question: "Is collateral security required for PMEGP loans?",
        answer:
          "As per applicable banking and RBI norms, banks should not insist on collateral security for eligible PMEGP loans up to ₹10 Lakh. For higher amounts, security or eligible credit guarantee coverage is governed by applicable bank, RBI and CGTMSE norms."
      },
      {
        question: "What is the repayment period for a PMEGP loan?",
        answer:
          "The repayment schedule may generally range from 3 to 7 years after an initial moratorium period, as prescribed by the concerned bank or financial institution."
      },
      {
        question: "Is EDP training compulsory under PMEGP?",
        answer:
          "EDP training is mandatory for claiming margin money subsidy, except for projects up to ₹2 Lakh. The prescribed duration is at least 5 days for projects up to ₹5 Lakh and at least 10 days for projects above ₹5 Lakh."
      },
      {
        question: "Can an existing business apply under PMEGP?",
        answer:
          "The first PMEGP assistance is meant for new eligible enterprises. However, qualifying existing PMEGP, REGP and MUDRA units may apply under the second-loan component for upgradation, subject to profitability, repayment and other scheme conditions."
      },
      {
        question: "How much funding is available under the PMEGP second-loan scheme?",
        answer:
          "For eligible upgradation projects, the maximum subsidy-admissible project cost is ₹1 Crore for manufacturing and ₹25 Lakh for business/service units. The subsidy rate is 15% for all eligible categories and 20% in NER and Hill States."
      }
    ],

    ctaHeading:
      "Explore 15% to 35% PMEGP Subsidy for Your New Business",

    ctaSubheading:
      "Get support with PMEGP eligibility assessment, project report preparation, documentation and application guidance."
  },

  "spark-grant": {
    slug: "spark-grant",
    heroImage: "/images/schemes/spark-grant-hero.jpg",
    categoryBadge: "Defence & Deeptech Innovation Grant",
    title: "SPARK Grant Scheme 2026 – Up to ₹1.5 Cr Non-Dilutive Prototype & R&D Grant for Startups",
    subtitle: "Support for Prototype and Research Kickstart (SPARK) under iDEX & Defence Innovation Organisation (DIO)",
    description: "SPARK Grant by iDEX (Innovations for Defence Excellence) provides financial grant support of up to ₹1.5 Crore (and up to ₹10 Cr under iDEX Prime) to Indian startups, MSMEs, and individual innovators developing dual-use prototypes, aerospace, defence, AI, drone, and high-tech solutions.",
    applyLinkText: "Apply Now →",
    metrics: [
      { label: "Grant Support", value: "Up to ₹1.5 Cr" },
      { label: "Equity Dilution", value: "0% (Non-Dilutive)" },
      { label: "Target", value: "Startups & MSMEs" },
      { label: "Focus", value: "Dual-Use Tech & R&D" }
    ],
    whoCanApply: [
      {
        title: "DPIIT-Recognised Startups",
        description: "Startups registered with DPIIT having high-potential innovations in defence, aerospace, cyber, AI, robotics, or advanced hardware."
      },
      {
        title: "Registered MSMEs",
        description: "Manufacturing and technology MSMEs with valid Udyam Registration looking to accelerate prototype development and deeptech R&D."
      },
      {
        title: "Individual Innovators",
        description: "Researchers, tech founders, and innovators with breakthrough solutions (must incorporate an Indian startup entity before grant disbursement)."
      },
      {
        title: "Indian-Owned Entities",
        description: "Companies incorporated in India where at least 51% shareholding is held by Indian citizens or Indian-controlled entities."
      },
      {
        title: "TRL Level 3+ Innovators",
        description: "Innovations at Proof-of-Concept (PoC) or lab prototype stage ready for engineering validation and minimum viable product development."
      },
      {
        title: "Dual-Use Tech Creators",
        description: "Enterprises designing innovative technologies with large civilian commercial markets as well as strategic defence/security applications."
      }
    ],
    keyFeatures: [
      {
        title: "Milestone-Based Grant Tranches",
        description: "100% non-dilutive grant funds disbursed in structured milestones tied to technical prototype deliverables."
      },
      {
        title: "Direct Tri-Services Access",
        description: "Direct access to Indian Armed Forces (Army, Navy, Air Force, Coast Guard) for trials, testing, and operational feedback."
      },
      {
        title: "Defence Innovation Hubs",
        description: "Partner Incubator mentorship, testing facilities, and lab infrastructure across top IITs, IIMs, and defence research centers."
      },
      {
        title: "Fast-Track Procurement Gateway",
        description: "Successful prototypes get expedited paths to Defence Acquisition Procedure (DAP) and commercial procurement contracts."
      },
      {
        title: "Zero Equity Dilution",
        description: "Founders retain 100% equity and intellectual property (IP) rights with no government equity stake."
      },
      {
        title: "Scale to iDEX Prime",
        description: "High-performing ventures can qualify for up to ₹10 Crore scale-up grants under iDEX Prime challenges."
      }
    ],
    benefits: [
      "Up to ₹1.5 Crore grant-in-aid to cover prototype design, testing, tooling, fabrication, software, and R&D manpower.",
      "100% equity retention and founder ownership of all created Intellectual Property (IP/Patents).",
      "Access to world-class test ranges, firing ranges, and certified military testing facilities across India.",
      "Handholding by dedicated DIO Partner Incubators (IIT Madras, IIT Bombay, SINE, CIE, etc.).",
      "Direct gateway to government defence procurement orders under Make-II and Buy (Indian-IDDM) categories.",
      "Global prestige and enhanced valuation boost from top venture capital and deeptech angel investors."
    ],
    processSteps: [
      {
        step: "01",
        title: "Challenge Selection & Proposal",
        description: "Identify eligible Defence India Startup Challenge (DISC) / Open Challenge problem statement and formulate technical pitch."
      },
      {
        step: "02",
        title: "iDEX Portal Application",
        description: "Submit comprehensive technical proposal, milestone timelines, financial budget, and DPIIT startup proofs on the iDEX portal."
      },
      {
        step: "03",
        title: "High-Powered Screening & Pitching",
        description: "Present prototype design and feasibility before the High-Powered Selection Committee (HPSC) and Defence domain experts."
      },
      {
        step: "04",
        title: "Agreement Signing & Tranche 1 Release",
        description: "Execute tripartite agreement with DIO & Partner Incubator to receive initial advance grant tranche."
      },
      {
        step: "05",
        title: "Milestone Execution & Field Trials",
        description: "Build prototype, achieve technical milestones, conduct live field testing with Armed Forces, and claim subsequent milestone grants."
      }
    ],
    documentsRequired: [
      "DPIIT Startup Recognition Certificate & Udyam Certificate",
      "Certificate of Incorporation, MOA & AOA / Partnership Deed",
      "Detailed Project Report (DPR) with Technology Readiness Level (TRL) roadmap",
      "Milestone-Wise Budget Breakdown & Itemized Expense Estimates",
      "Patent / IP Documentation & Prior Art Search Report (if applicable)",
      "Audited Financials / Net Worth Certificate of Promoters",
      "Director / Founder Identification (PAN, Aadhaar, Shareholding Pattern >51% Indian)",
      "Letter of Recommendation / Incubation Proof from Recognized Incubator (Optional/Plus)"
    ],
    faqs: [
      {
        question: "What is the SPARK Grant under iDEX?",
        answer: "Support for Prototype & Research Kickstart (SPARK) is a flagship grant-in-aid scheme under Innovations for Defence Excellence (iDEX) by DIO, Ministry of Defence, providing up to ₹1.5 Crore grant for defence and dual-use tech innovation."
      },
      {
        question: "Is the SPARK grant repayable or equity-diluting?",
        answer: "No. The SPARK grant is 100% non-dilutive grant-in-aid. Startups do not need to repay the grant, nor do they give away equity or intellectual property rights."
      },
      {
        question: "Who is eligible to apply for SPARK?",
        answer: "DPIIT-recognised Indian startups, MSMEs, and individual innovators (>51% Indian shareholding) with prototype solutions in defence, aerospace, telecom, AI, optics, and dual-use deeptech."
      },
      {
        question: "How is the ₹1.5 Cr grant disbursed?",
        answer: "The grant is disbursed in 4 to 5 milestone-based installments upon validation of physical prototype development stages and technical reports by DIO."
      },
      {
        question: "How does Growthora help in securing SPARK Grants?",
        answer: "Growthora provides end-to-end guidance: problem statement matching, DPR drafting, milestone budgeting, pitch deck preparation, partner incubator coordination, and compliance reporting."
      }
    ],
    ctaHeading: "Ready to Apply for SPARK Grant & Secure Up to ₹1.5 Cr for Your Tech Prototype?",
    ctaSubheading: "Get expert grant drafting, technical milestone planning, and pitch preparation from Growthora's deeptech advisors."
  },

  "pm-kusum-yojana": {
    slug: "pm-kusum-yojana",
    heroImage: "/images/schemes/pm-kusum-yojana-hero.jpg",

    categoryBadge: "Central Solar Agriculture & Power Scheme",

    title: "PM-KUSUM Yojana 2026 – Up to 60% Solar Subsidy & 25-Year Guaranteed Income",

    subtitle: "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (Components A, B & C)",

    description:
      "PM-KUSUM Yojana is the flagship initiative of the Ministry of New and Renewable Energy (MNRE) enabling farmers, FPOs, and rural entrepreneurs to install standalone solar water pumps with 60% capital subsidy (30% Central + 30% State) and set up 500 kW to 2 MW grid-connected solar power plants on barren or agricultural land with guaranteed 25-year Power Purchase Agreements (PPA) with state DISCOMs.",

    applyLinkText: "Apply for PM KUSUM Subsidy →",

    metrics: [
      {
        label: "Solar Subsidy",
        value: "Up to 60%"
      },
      {
        label: "Farmer Share",
        value: "Only 10%"
      },
      {
        label: "Bank Loan Support",
        value: "Up to 30%"
      },
      {
        label: "PPA Contract",
        value: "25-Year Income"
      }
    ],

    whoCanApply: [
      {
        title: "Individual Farmers",
        description:
          "Farmers owning cultivable, barren, fallow, pasture or marshy land seeking solar irrigation pumps or power generation income."
      },
      {
        title: "Farmer Producer Organizations (FPOs)",
        description:
          "Registered FPOs, farmer collectives, and primary agricultural credit societies (PACS) setting up shared solar energy assets."
      },
      {
        title: "Water User Associations (WUAs)",
        description:
          "Rural water user associations and cooperative societies seeking solarized community pumping stations."
      },
      {
        title: "Gram Panchayats & Cooperatives",
        description:
          "Village local bodies and rural cooperatives installing decentralized ground-mounted solar plants on community land."
      },
      {
        title: "Rural Agri-Entrepreneurs & Developers",
        description:
          "Landowners, MSMEs, and project developers seeking to set up 500 kW to 2 MW solar power plants under Component A."
      },
      {
        title: "Grid-Connected Pump Owners",
        description:
          "Farmers with existing electric agricultural connections converting to solar-powered feeder lines under Component C."
      }
    ],

    keyFeatures: [
      {
        title: "Component A: Solar Power Plants (0.5MW to 2MW)",
        description:
          "Installation of decentralized, ground-mounted grid-connected solar power plants of capacity 500 kW to 2 MW within 5 km of 33/11 kV sub-stations with guaranteed feed-in tariffs."
      },
      {
        title: "Component B: Standalone Solar Pumps (up to 7.5 HP)",
        description:
          "Installation of individual standalone solar-powered agriculture pumps of capacity up to 7.5 HP in off-grid areas with up to 60% government subsidy."
      },
      {
        title: "Component C: Feeder Level Solarisation",
        description:
          "Solarisation of grid-connected agricultural pumps and agricultural feeders, allowing farmers to irrigate in daytime and sell surplus solar electricity back to the utility grid."
      },
      {
        title: "60% Combined Capital Subsidy",
        description:
          "Central Financial Assistance (CFA) provides 30% subsidy and State Government contributes 30% subsidy. The farmer invests only 10%, with the remaining 30% funded via bank term loan."
      },
      {
        title: "25-Year Guaranteed Income PPA",
        description:
          "State distribution utilities (DISCOMs) sign long-term 25-year Power Purchase Agreements (PPAs) to purchase generated solar power at pre-fixed tariffs."
      },
      {
        title: "End-to-End Growthora Facilitation",
        description:
          "Growthora manages technical feasibility, DPR preparation, vendor selection, state nodal agency portal filings, DISCOM connectivity approvals, and bank loan syndication."
      }
    ],

    benefits: [
      "Up to 60% combined capital subsidy on standalone solar agriculture pumps.",
      "Complete elimination of recurring diesel fuel costs and unpredictable power bills.",
      "Guaranteed stable monthly income for 25 years by feeding surplus solar energy into the grid.",
      "Reliable daytime solar electricity for agricultural irrigation without power cuts.",
      "Low capital outlay with only 10% farmer equity and 30% institutional bank loan support.",
      "Contribution to clean green energy, reduced carbon footprint, and enhanced rural income."
    ],

    processSteps: [
      {
        step: "01",
        title: "Feasibility Assessment & Component Selection",
        description:
          "Determine the suitable scheme component (A, B, or C), evaluate land area, water table depth, HP requirement, or proximity to nearest 33/11 kV DISCOM substation."
      },
      {
        step: "02",
        title: "DPR & Technical Documentation",
        description:
          "Prepare the Detailed Project Report (DPR), single-line diagrams, land records verification, and financial viability model with Growthora's renewable energy team."
      },
      {
        step: "03",
        title: "State Nodal Agency (SNA) Application",
        description:
          "Submit application on the official state renewable energy portal along with land records (7/12, Khasra), Aadhaar, bank details, and requisite processing fees."
      },
      {
        step: "04",
        title: "DISCOM Connectivity Approval & Vendor Installation",
        description:
          "Obtain grid connectivity clearance from DISCOM. Empanelled MNRE-certified solar vendors supply, erect, and test the solar pump or power plant."
      },
      {
        step: "05",
        title: "Inspection, Net-Metering & Subsidy Disbursement",
        description:
          "State Nodal Agency and DISCOM conduct joint physical commissioning and install bidirectional net-meters, releasing the subsidy directly."
      }
    ],

    documentsRequired: [
      "Aadhaar Card, PAN Card, and Passport Photographs of Applicant",
      "Land Ownership Documents (7/12 extract, Khasra, Khatauni, Jamabandi)",
      "Bank Account Passbook / Cancelled Cheque for subsidy transfer",
      "Electricity Connection Consumer ID & DISCOM Bills (for Component C)",
      "Water Source Availability Certificate / Borewell Details",
      "NOC from Gram Panchayat / Land Lease Agreement (if leasing land)",
      "Detailed Project Report (DPR) for Component A (0.5 MW to 2 MW Solar Power Plants)"
    ],

    faqs: [
      {
        question: "What is PM-KUSUM Yojana?",
        answer:
          "PM-KUSUM (Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan) is a central government scheme launched by MNRE to provide subsidies for solar agricultural pumps and solar power generation plants across India."
      },
      {
        question: "How much subsidy is provided under PM KUSUM Component B?",
        answer:
          "Under Component B, farmers receive 30% Central Financial Assistance (CFA) + 30% State Government subsidy, making a total 60% capital subsidy. In Northeastern and Himalayan states/UTs, subsidy goes up to 80%."
      },
      {
        question: "What are the three components of PM KUSUM?",
        answer:
          "Component A: 500 kW to 2 MW ground-mounted grid-connected solar power plants. Component B: Standalone solar pumps up to 7.5 HP. Component C: Solarisation of grid-connected agriculture pumps and solar feeders."
      },
      {
        question: "How much land is required for a 1 MW solar power plant under Component A?",
        answer:
          "Approximately 4 to 5 acres of uncultivated or barren land is required for setting up a 1 MW solar power plant."
      },
      {
        question: "Can farmers sell surplus power back to the grid under PM KUSUM?",
        answer:
          "Yes. Under Component A and Component C, farmers and developers can sell generated electricity to local distribution companies (DISCOMs) under a 25-year Power Purchase Agreement (PPA) at pre-fixed feed-in tariffs."
      },
      {
        question: "How does Growthora assist farmers and enterprises with PM-KUSUM?",
        answer:
          "Growthora handles technical feasibility, Detailed Project Report (DPR) preparation, state nodal agency portal filings, DISCOM connectivity clearances, and bank loan syndication end-to-end."
      }
    ],

    ctaHeading:
      "Solarize Your Farm & Earn Steady Revenue with PM-KUSUM Yojana",

    ctaSubheading:
      "Connect with Growthora's renewable energy and agricultural subsidy experts to get your solar pump and power plant approved seamlessly."
  },

  "pmfme": {
    slug: "pmfme",
    heroImage: "/images/schemes/pmfme-hero.jpg",

    categoryBadge: "Food Processing Sector Scheme",

    title: "PMFME Scheme 2026: Get 35% Subsidy up to ₹10 Lakh for Food Processing Units",

    subtitle: "PM Formalisation of Micro Food Processing Enterprises Scheme",

    description:
      "Centrally Sponsored Scheme providing financial, technical and business support for setting up new and upgrading existing micro food processing enterprises. Eligible individual units can receive a 35% credit-linked capital subsidy on eligible project cost, subject to a maximum subsidy of ₹10 Lakh per unit.",

    applyLinkText: "Check PMFME Eligibility →",

    metrics: [
      {
        label: "Subsidy Rate",
        value: "35%"
      },
      {
        label: "Max Subsidy",
        value: "₹10 Lakh"
      },
      {
        label: "Beneficiary Share",
        value: "Min. 10%"
      },
      {
        label: "Scheme Status",
        value: "Till 30 Sep 2026"
      }
    ],

    whoCanApply: [
      {
        title: "New & Existing Micro Units",
        description:
          "Eligible new micro food processing enterprises and existing units seeking expansion, formalisation or technology upgradation can be considered under PMFME."
      },
      {
        title: "Eligible Applicants",
        description:
          "Eligible applicants may include individuals, proprietorship firms, partnership firms, FPOs, NGOs, cooperatives, SHGs and private limited companies, subject to applicable scheme conditions."
      },
      {
        title: "Age Criteria",
        description:
          "Individual applicants should be above 18 years of age. Current modified guidelines do not prescribe a minimum educational qualification for individual applicants."
      },
      {
        title: "ODOP & Non-ODOP",
        description:
          "Enterprises linked to the district's One District One Product are preferred, but eligible non-ODOP food processing proposals may also be considered under the modified guidelines."
      },
      {
        title: "Beneficiary Contribution",
        description:
          "The beneficiary must contribute a minimum of 10% of the project cost, while the balance eligible funding is generally financed through a bank loan."
      },
      {
        title: "Food Processing Activity",
        description:
          "The proposed enterprise must undertake an eligible food processing activity and comply with applicable PMFME exclusions, food safety and statutory requirements."
      }
    ],

    keyFeatures: [
      {
        title: "35% Credit-Linked Capital Subsidy",
        description:
          "Eligible individual micro food processing units can receive 35% subsidy on eligible project cost, subject to a maximum ceiling of ₹10 Lakh per unit."
      },
      {
        title: "New & Existing Units Supported",
        description:
          "The modified PMFME guidelines permit support for setting up eligible new micro food processing units as well as expansion or upgradation of existing enterprises."
      },
      {
        title: "Common Infrastructure Support",
        description:
          "Eligible groups and organizations can receive 35% credit-linked capital subsidy for approved common infrastructure projects, with support up to ₹3 Crore under the applicable component."
      },
      {
        title: "Seed Capital for SHGs",
        description:
          "Eligible SHG members engaged in food processing can receive seed capital of up to ₹40,000 per member for working capital and purchase of small tools, subject to applicable scheme limits."
      },
      {
        title: "Marketing & Branding Support",
        description:
          "Eligible groups of FPOs, SHGs, cooperatives and SPVs can receive up to 50% financial assistance for approved branding and marketing activities."
      },
      {
        title: "Capacity Building & Handholding",
        description:
          "PMFME supports entrepreneurship training, food safety compliance, packaging, bookkeeping, marketing and other business formalisation requirements."
      }
    ],

    benefits: [
      "35% credit-linked capital subsidy on eligible project cost with a maximum subsidy of ₹10 Lakh per eligible individual unit.",

      "Minimum beneficiary contribution of 10%, with the remaining eligible project funding generally supported through institutional bank finance.",

      "Support for both eligible new food processing enterprises and expansion or technology upgradation of existing micro units.",

      "ODOP-linked businesses receive preference, while eligible non-ODOP food processing enterprises can also be considered under modified guidelines.",

      "Eligible SHG members can receive seed capital support of up to ₹40,000 per member for working capital and small tools.",

      "Eligible groups can access support for common infrastructure, branding, marketing, training and business formalisation."
    ],

    processSteps: [
      {
        step: "01",
        title: "Check Activity & Eligibility",
        description:
          "Verify that the proposed food processing activity and applicant structure meet PMFME eligibility conditions and check the applicable ODOP product for the district."
      },
      {
        step: "02",
        title: "Prepare Project Report",
        description:
          "Prepare a bankable project report covering machinery, eligible project cost, technical civil work, production capacity, raw materials, sales projections and funding requirement."
      },
      {
        step: "03",
        title: "Submit PMFME Application",
        description:
          "Submit the application through the prescribed PMFME application mechanism with applicant, enterprise, project and supporting documentation while the applicable application window remains available."
      },
      {
        step: "04",
        title: "Bank Appraisal & Sanction",
        description:
          "The lending bank assesses project viability, applicant contribution, repayment capacity and other credit parameters before sanctioning the eligible loan."
      },
      {
        step: "05",
        title: "Subsidy Processing",
        description:
          "After fulfilment of the applicable scheme and loan conditions, the credit-linked capital subsidy is processed through the prescribed PMFME and banking mechanism."
      }
    ],

    documentsRequired: [
      "Aadhaar Card and PAN Card of the applicant",
      "Applicant and Enterprise Address Proof",
      "Business Constitution / Registration Documents, where applicable",
      "Udyam Registration details, where applicable",
      "FSSAI Registration / Licence or undertaking to obtain applicable food safety registration",
      "Detailed Project Report / Business Plan",
      "Machinery and Equipment Quotations",
      "Bank Account Details and Statements as required by the lender",
      "Premises Ownership / Lease / Rent Documents, where applicable",
      "ODOP and other supporting documents as applicable to the project"
    ],

    faqs: [
      {
        question: "How much subsidy is available under the PMFME Scheme?",
        answer:
          "Eligible individual micro food processing units can receive a credit-linked capital subsidy equal to 35% of the eligible project cost, subject to a maximum subsidy of ₹10 Lakh per unit."
      },
      {
        question: "How much own contribution is required under PMFME?",
        answer:
          "The beneficiary must contribute at least 10% of the project cost. The remaining eligible requirement is generally financed through a bank loan, subject to lender appraisal and scheme conditions."
      },
      {
        question: "Can a new food processing unit apply under PMFME?",
        answer:
          "Yes. Under the modified PMFME guidelines, both eligible new and existing micro food processing enterprises can be considered for assistance."
      },
      {
        question: "Is PMFME available only for ODOP products?",
        answer:
          "No. ODOP-based proposals receive preference, but eligible non-ODOP micro food processing proposals can also be considered under the modified individual-enterprise guidelines."
      },
      {
        question: "What support is available for SHGs?",
        answer:
          "Eligible SHG members engaged in food processing can receive seed capital of up to ₹40,000 per member for working capital and purchase of small tools, subject to applicable PMFME conditions."
      },
      {
        question: "How much support is available for common infrastructure?",
        answer:
          "Eligible common infrastructure projects can receive a 35% credit-linked capital subsidy on eligible project cost, with assistance up to ₹3 Crore under the applicable PMFME component."
      },
      {
        question: "Does PMFME support branding and marketing?",
        answer:
          "Yes. Eligible groups such as FPOs, SHGs, cooperatives and qualifying SPVs can receive financial assistance of up to 50% for approved branding and marketing activities."
      },
      {
        question: "Is PMFME currently active in 2026?",
        answer:
          "Yes. The PMFME Scheme, originally extended through FY 2025-26, has been temporarily extended by the Department of Expenditure up to 30 September 2026."
      },
      {
        question: "How does Growthora assist with PMFME applications?",
        answer:
          "Growthora assists with preliminary eligibility assessment, project report preparation, financial projections, documentation and application guidance. Final loan sanction and subsidy approval remain subject to the bank and PMFME authorities."
      }
    ],

    ctaHeading:
      "Explore 35% PMFME Subsidy up to ₹10 Lakh for Your Food Processing Business",

    ctaSubheading:
      "Get support with PMFME eligibility assessment, project report preparation, documentation and bank-linked subsidy application."
  },

  "80-iac-tax-exemption": {
    slug: "80-iac-tax-exemption",
    heroImage: "/images/schemes/80-iac-tax-exemption-hero.jpg",

    categoryBadge: "Startup India Tax Holiday Scheme",

    title: "Section 80-IAC Tax Exemption – 100% Tax Holiday for 3 Consecutive Years for Startups",

    subtitle: "Income Tax Exemption under Section 80-IAC of the Income Tax Act, 1961 for DPIIT Recognized Startups",

    description:
      "Section 80-IAC offers eligible DPIIT-recognized startups a 100% deduction on operational profits for any three consecutive financial years out of the first ten years from incorporation. This government incentive provides a complete corporate tax holiday, allowing high-growth startups to retain critical cash flow and reinvest capital into research, scaling, and talent acquisition.",

    applyLinkText: "Apply for 80-IAC Tax Exemption →",

    metrics: [
      {
        label: "Tax Deduction",
        value: "100% Profit Deduction"
      },
      {
        label: "Tax Holiday",
        value: "3 Consecutive Years"
      },
      {
        label: "Eligibility Window",
        value: "First 10 Years"
      },
      {
        label: "Turnover Limit",
        value: "Up to ₹100 Crore"
      }
    ],

    whoCanApply: [
      {
        title: "DPIIT Recognized Startups",
        description:
          "The applicant must hold a valid DPIIT Certificate of Recognition issued by the Department for Promotion of Industry and Internal Trade under the Startup India initiative."
      },
      {
        title: "Eligible Entity Structure",
        description:
          "The startup must be incorporated as a Private Limited Company or registered as a Limited Liability Partnership (LLP). Sole proprietorships and partnership firms are not eligible."
      },
      {
        title: "Incorporation Timeline",
        description:
          "The company or LLP must have been incorporated on or after 1st April 2016."
      },
      {
        title: "Annual Turnover Ceiling",
        description:
          "The total annual turnover of the entity must not have exceeded ₹100 Crore in any financial year since its incorporation."
      },
      {
        title: "Innovation & Scalability Requirement",
        description:
          "The entity must be working towards innovation, development, or improvement of products, processes, or services, or have a scalable business model with high potential for employment generation or wealth creation."
      },
      {
        title: "Original Business Entity",
        description:
          "The startup must be a freshly formed entity and not created by splitting up or reconstructing an existing business enterprise."
      }
    ],

    keyFeatures: [
      {
        title: "100% Profit Deduction",
        description:
          "Eligible startups receive a complete 100% tax deduction on business profits and gains, effectively reducing corporate income tax liability to zero for the 3 chosen consecutive years."
      },
      {
        title: "Strategic 3-Year Selection Window",
        description:
          "Founders have the flexibility to choose any block of 3 consecutive assessment years within the first 10 years from incorporation, enabling maximum tax savings when profits are highest."
      },
      {
        title: "Inter-Ministerial Board (IMB) Certification",
        description:
          "Approval is granted by the Inter-Ministerial Board comprising representatives from DPIIT, Department of Science & Technology (DST), and Department of Biotechnology (DBT)."
      },
      {
        title: "Formal CBDT Approval Notification",
        description:
          "Once certified by the IMB, the Central Board of Direct Taxes (CBDT) issues a formal approval notification under the Income Tax Act for claiming deductions in Schedule VI-A."
      },
      {
        title: "Enhanced Investor Credibility",
        description:
          "Obtaining Section 80-IAC accreditation signals institutional vetting of your business model and technology innovation, creating high trust among venture capitalists and angel investors."
      },
      {
        title: "Synergy with Angel Tax & Funding",
        description:
          "Works in synergy with Section 56(2)(viib) angel tax exemption and unlocks priority eligibility for government grants, seed funds, and GeM procurement quotas."
      }
    ],

    benefits: [
      "Zero corporate income tax liability for 3 consecutive financial years.",
      "100% tax deduction on business profits under Section 80-IAC of the Income Tax Act, 1961.",
      "Preserve substantial operating cash flows to reinvest into R&D, product development, and customer acquisition.",
      "Flexibility to pick the 3 consecutive profitable years within the 10-year window after incorporation.",
      "Prestige and validation from the Inter-Ministerial Board (IMB) demonstrating proven innovation.",
      "End-to-end documentation, technical pitch deck preparation, and CBDT liaison handled by Growthora."
    ],

    processSteps: [
      {
        step: "01",
        title: "DPIIT Recognition Verification",
        description:
          "Verify that the entity is an incorporated Pvt Ltd or LLP with active DPIIT recognition and eligible MOA/LLP objectives."
      },
      {
        step: "02",
        title: "Innovation Pitch & Technical Dossier",
        description:
          "Prepare the comprehensive innovation narrative, technical product documentation, pitch deck, video demo, and scalability proofs required for IMB scrutiny."
      },
      {
        step: "03",
        title: "Form-1 Application Filing",
        description:
          "Submit the Section 80-IAC application on the official Startup India portal along with audited balance sheets, P&L statements, and ITR filings."
      },
      {
        step: "04",
        title: "IMB Board Evaluation & Clarifications",
        description:
          "The Inter-Ministerial Board assesses the application. Growthora assists in resolving technical queries or presentation requirements raised by board members."
      },
      {
        step: "05",
        title: "CBDT Notification & Tax Filing",
        description:
          "Receive the formal CBDT approval certificate and claim the 100% deduction under Section 80-IAC in Schedule VI-A of ITR-6 / ITR-5."
      }
    ],

    documentsRequired: [
      "DPIIT Certificate of Recognition",
      "Certificate of Incorporation (COI) & Company PAN",
      "Memorandum & Articles of Association (MOA & AOA) / LLP Agreement",
      "Audited Financial Statements & Balance Sheets for the last 3 financial years (or since inception)",
      "Income Tax Returns (ITR-6 / ITR-5) filed since incorporation",
      "Comprehensive Business Pitch Deck highlighting innovation, technology, and market problem solved",
      "Product Demo Video Link or Working Technical Architecture document",
      "Patent / Trademark Certificates or Intellectual Property filings (if applicable)"
    ],

    faqs: [
      {
        question: "What is Section 80-IAC tax exemption?",
        answer:
          "Section 80-IAC of the Income Tax Act, 1961 provides eligible DPIIT-recognized startups with a 100% deduction on profits for any 3 consecutive financial years out of the first 10 years from incorporation."
      },
      {
        question: "Is DPIIT recognition alone sufficient for 80-IAC tax exemption?",
        answer:
          "No. DPIIT recognition is the preliminary prerequisite. Startups must apply separately for Inter-Ministerial Board (IMB) certification and obtain CBDT approval to claim the 80-IAC deduction."
      },
      {
        question: "Can an LLP claim Section 80-IAC tax exemption?",
        answer:
          "Yes. Both Private Limited Companies and Limited Liability Partnerships (LLPs) incorporated on or after 1 April 2016 are eligible for Section 80-IAC tax exemption."
      },
      {
        question: "Can a startup choose which 3 years to claim the tax holiday?",
        answer:
          "Yes. Founders can strategically select any 3 consecutive financial years within the 10-year window to match the period of highest profitability and maximize tax savings."
      },
      {
        question: "What is the maximum turnover limit under Section 80-IAC?",
        answer:
          "The startup's annual turnover must not exceed ₹100 Crore in any financial year since incorporation."
      },
      {
        question: "How long does the 80-IAC approval process take?",
        answer:
          "The evaluation by the Inter-Ministerial Board (IMB) typically takes 60 to 90 days from the date of submission, depending on board review cycles and technical documentation completeness."
      },
      {
        question: "How does Growthora help startups obtain 80-IAC certification?",
        answer:
          "Growthora manages the end-to-end process: evaluating eligibility, crafting compelling innovation pitch decks and technical briefs, submitting the portal application, addressing IMB queries, and guiding tax filing compliance."
      }
    ],

    ctaHeading:
      "Claim Your 3-Year 100% Tax Holiday Under Section 80-IAC",

    ctaSubheading:
      "Partner with Growthora's startup advisory and chartered accountancy team to secure your Inter-Ministerial Board (IMB) certification and zero corporate tax status."
  },

  "clcss": {
    slug: "clcss",
    heroImage: "/images/schemes/clcss-hero.jpg",

    categoryBadge: "Technology Upgradation Subsidy Scheme",

    title: "CLCSS Scheme – 15% Capital Subsidy up to ₹15 Lakh for Technology Upgradation",

    subtitle: "Credit Linked Capital Subsidy Scheme for Technology Upgradation",

    description:
      "Government technology upgradation scheme that provided eligible Micro and Small Enterprises with an upfront capital subsidy of 15% on institutional finance up to ₹1 Crore for purchasing approved new plant and machinery. The maximum subsidy available was ₹15 Lakh. The CLCS component is no longer open for fresh applications.",

    applyLinkText: "Scheme Closed – View Details →",

    metrics: [
      {
        label: "Capital Subsidy",
        value: "15%"
      },
      {
        label: "Max Subsidy",
        value: "₹15 Lakh"
      },
      {
        label: "Eligible Credit",
        value: "Up to ₹1 Cr"
      },
      {
        label: "Status",
        value: "Discontinued"
      }
    ],

    whoCanApply: [
      {
        title: "Micro & Small Enterprises",
        description:
          "Eligible Micro and Small Enterprises could avail assistance for technology upgradation through institutional finance under the applicable CLCSS guidelines."
      },
      {
        title: "Approved Plant & Machinery",
        description:
          "The subsidy was available for eligible new plant and machinery incorporating approved, well-established and improved technologies specified under the scheme."
      },
      {
        title: "Institutional Term Loan",
        description:
          "The enterprise was required to obtain an eligible term loan from a participating Primary Lending Institution for acquisition of approved plant and machinery."
      },
      {
        title: "Eligible MSE Registration",
        description:
          "The beneficiary unit was required to qualify as a Micro or Small Enterprise and hold the applicable MSME registration required under the scheme."
      },
      {
        title: "Technology Upgradation",
        description:
          "Assistance was intended for technology induction or upgradation that could improve productivity, product quality, working conditions or environmental performance."
      },
      {
        title: "Specified Sectors",
        description:
          "The original CLCSS framework covered approved technologies across 51 identified products and sub-sectors."
      }
    ],

    keyFeatures: [
      {
        title: "15% Upfront Capital Subsidy",
        description:
          "Eligible MSEs could receive an upfront capital subsidy equal to 15% of eligible institutional credit used for approved technology upgradation."
      },
      {
        title: "Maximum ₹15 Lakh Subsidy",
        description:
          "The subsidy was calculated on eligible institutional credit up to ₹1 Crore, resulting in a maximum capital subsidy of ₹15 Lakh."
      },
      {
        title: "Approved Technology Requirement",
        description:
          "Plant and machinery had to meet the technology and sector eligibility requirements prescribed under the CLCSS framework."
      },
      {
        title: "New Machinery Requirement",
        description:
          "The scheme supported acquisition of eligible new plant and machinery. Second-hand or fabricated machinery was not eligible under applicable provisions."
      },
      {
        title: "Bank-Led Application",
        description:
          "MSEs did not claim the subsidy directly from the Ministry. The financing Primary Lending Institution submitted eligible subsidy claims through the prescribed online system."
      },
      {
        title: "Three-Year Subsidy Retention",
        description:
          "The released subsidy was generally retained in a Term Deposit Receipt for three years in accordance with applicable CLCSS conditions before adjustment to the beneficiary's loan account."
      }
    ],

    benefits: [
      "Provided 15% upfront capital subsidy on eligible institutional credit for approved technology upgradation.",

      "Maximum subsidy support was capped at ₹15 Lakh on eligible institutional credit up to ₹1 Crore.",

      "Encouraged eligible MSEs to replace or upgrade outdated production technology with approved modern plant and machinery.",

      "Supported improvements in productivity, quality, manufacturing capability and working conditions.",

      "Subsidy was routed through participating lending institutions instead of requiring a separate direct claim by the enterprise.",

      "Eligible technology investments could support modernization and greater competitiveness of Micro and Small Enterprises."
    ],

    processSteps: [
      {
        step: "01",
        title: "Verify Technology Eligibility",
        description:
          "The enterprise had to verify that the proposed plant and machinery and applicable technology were eligible under the approved CLCSS sector and technology list."
      },
      {
        step: "02",
        title: "Obtain Institutional Term Loan",
        description:
          "The eligible MSE obtained a term loan from a participating Primary Lending Institution for acquisition of approved plant and machinery."
      },
      {
        step: "03",
        title: "Subsidy Claim by Lending Institution",
        description:
          "The Primary Lending Institution uploaded the eligible subsidy claim through the prescribed Online Application and Tracking System and routed it through the designated Nodal Agency."
      },
      {
        step: "04",
        title: "Subsidy Release & Retention",
        description:
          "After approval and subject to availability of funds and scheme conditions, the subsidy was released through the Nodal Agency and lending institution and retained according to the applicable TDR provisions."
      }
    ],

    documentsRequired: [
      "Applicable MSME / Udyam / UAM registration details",
      "PAN and business constitution documents",
      "Term Loan Sanction Letter from the eligible lending institution",
      "Plant and Machinery Quotations / Invoices",
      "Details demonstrating eligibility of the proposed technology",
      "Project Report / Technology Upgradation Proposal, where required",
      "Machinery Purchase and Installation Documents",
      "Loan Disbursement and Account Details",
      "Additional declarations and certificates prescribed by the lending institution or nodal agency"
    ],

    faqs: [
      {
        question: "What was the maximum subsidy under CLCSS?",
        answer:
          "CLCSS provided an upfront capital subsidy of 15% on eligible institutional credit up to ₹1 Crore, resulting in a maximum subsidy of ₹15 Lakh."
      },
      {
        question: "Is CLCSS currently open for new applications?",
        answer:
          "No. The Credit Linked Capital Subsidy component of CLCS-TUS was operational up to 31 March 2020. It should not currently be presented as an open scheme for fresh subsidy applications."
      },
      {
        question: "Which businesses were eligible under CLCSS?",
        answer:
          "Eligible Micro and Small Enterprises obtaining institutional credit for approved new plant and machinery and qualifying technology upgradation could be considered under the scheme, subject to the applicable sector and technology requirements."
      },
      {
        question: "How many sectors were covered under CLCSS?",
        answer:
          "The traditional CLCSS framework covered approved technologies across 51 identified products and sub-sectors."
      },
      {
        question: "Was second-hand machinery eligible under CLCSS?",
        answer:
          "No. Eligible assistance was intended for approved new plant and machinery. Second-hand and fabricated machinery were not eligible under the applicable scheme provisions."
      },
      {
        question: "Did an MSME apply directly to the Ministry for CLCSS subsidy?",
        answer:
          "No. The MSE approached an eligible lending institution for institutional finance. The lending institution processed and submitted the eligible subsidy claim through the prescribed CLCSS system."
      },
      {
        question: "Is there any similar technology subsidy currently available for SC/ST MSEs?",
        answer:
          "A separate Special Credit Linked Capital Subsidy Scheme (SCLCSS) operates for eligible SC/ST-owned Micro and Small Enterprises. It is a separate scheme with its own eligibility conditions, assistance structure and application process."
      },
      {
        question: "How does Growthora help with technology upgradation funding?",
        answer:
          "Growthora can assist with eligibility assessment, technology funding research, project reports and identification of currently available MSME technology upgradation, capital subsidy and financing programmes."
      }
    ],

    ctaHeading:
      "CLCSS Closed – Explore Current MSME Technology Upgradation Schemes",

    ctaSubheading:
      "Get support with identifying currently available technology subsidies, machinery finance programmes and MSME modernization schemes."
  },

  "startup-india-seed-fund": {
    slug: "startup-india-seed-fund",
    heroImage: "/images/schemes/startup-india-seed-fund-hero.jpg",

    categoryBadge: "Startup Seed Funding Scheme",

    title: "Startup India Seed Fund Scheme (SISFS) – Up to ₹20 Lakh Grant + ₹50 Lakh Debt Support",

    subtitle: "DPIIT Startup India Seed Fund Scheme (SISFS)",

    description:
      "Government seed funding scheme for eligible DPIIT-recognized early-stage startups to support proof of concept, prototype development, product trials, market entry, commercialization and scaling through selected incubators.",

    applyLinkText: "Applications Closed – View Scheme Details →",

    metrics: [
      {
        label: "Grant Support",
        value: "Up to ₹20 Lakh"
      },
      {
        label: "Debt / Convertible",
        value: "Up to ₹50 Lakh"
      },
      {
        label: "Debt Tenure",
        value: "Up to 5 Years"
      },
      {
        label: "Application Status",
        value: "Closed"
      }
    ],

    whoCanApply: [
      {
        title: "DPIIT-Recognized Startup",
        description:
          "The applicant must be a DPIIT-recognized startup incorporated not more than 2 years before the date of SISFS application."
      },
      {
        title: "Eligible Startup Entity",
        description:
          "The entity must qualify as a DPIIT-recognized startup, such as a Private Limited Company, Registered Partnership Firm or Limited Liability Partnership."
      },
      {
        title: "Scalable Business Idea",
        description:
          "The startup must have a product or service idea with market fit, viable commercialization potential and scope for scaling."
      },
      {
        title: "Technology-Based Solution",
        description:
          "Technology should be used in the core product, service, business model, distribution model or methodology used to solve the targeted problem."
      },
      {
        title: "Prior Government Support Limit",
        description:
          "The startup should not have received more than ₹10 Lakh of monetary support under any other Central or State Government scheme, excluding specified prizes, subsidized workspace, founder allowance and access to labs or prototyping facilities."
      },
      {
        title: "Indian Promoter Shareholding",
        description:
          "Indian promoters must hold at least 51% shareholding in the startup at the time of application, subject to applicable Companies Act and SEBI regulations."
      }
    ],

    keyFeatures: [
      {
        title: "Grant up to ₹20 Lakh",
        description:
          "Eligible startups can receive up to ₹20 Lakh as a milestone-based grant for validation of proof of concept, prototype development or product trials."
      },
      {
        title: "Debt Support up to ₹50 Lakh",
        description:
          "Eligible startups can receive up to ₹50 Lakh for market entry, commercialization or scaling through convertible debentures, debt or debt-linked instruments."
      },
      {
        title: "Interest Rate Protection",
        description:
          "Debt or debt-linked support under SISFS carries an interest rate not exceeding the prevailing repo rate, subject to the terms fixed by the incubator."
      },
      {
        title: "Up to 5-Year Tenure",
        description:
          "The tenure for debt or debt-linked funding can be fixed for up to 60 months, with a moratorium of up to 12 months."
      },
      {
        title: "Unsecured Seed Funding",
        description:
          "Debt and debt-linked assistance under SISFS is unsecured, and no promoter or third-party guarantee is required under the scheme guidelines."
      },
      {
        title: "Incubator-Led Support",
        description:
          "Selected startups receive funding through approved incubators along with support for testing, validation, mentoring, commercialization and investor networking."
      }
    ],

    benefits: [
      "Up to ₹20 Lakh milestone-based grant for proof of concept, prototype development and product trials.",

      "Up to ₹50 Lakh through debt, convertible debentures or debt-linked instruments for market entry, commercialization and scaling.",

      "Debt funding can carry an interest rate not exceeding the prevailing repo rate.",

      "Debt tenure can extend up to 5 years with a moratorium of up to 12 months, subject to incubator-approved terms.",

      "Debt support is unsecured and does not require promoter or third-party guarantees.",

      "Selected incubators provide mentoring, product validation support, business capability development and investor or ecosystem networking."
    ],

    processSteps: [
      {
        step: "01",
        title: "DPIIT Recognition",
        description:
          "The startup must first hold valid DPIIT recognition and satisfy all SISFS eligibility conditions applicable on the date of application."
      },
      {
        step: "02",
        title: "Online SISFS Application",
        description:
          "Eligible startups submitted their applications online through the SISFS portal and could select up to three approved incubators in order of preference."
      },
      {
        step: "03",
        title: "ISMC Evaluation",
        description:
          "Applications are evaluated by the Incubator Seed Management Committee based on need, feasibility, impact, novelty, team capability, fund utilization and presentation."
      },
      {
        step: "04",
        title: "Selection & Agreement",
        description:
          "Selected startups undergo due diligence and enter into a legal agreement with the incubator defining funding amount, milestones and applicable financing terms."
      },
      {
        step: "05",
        title: "Milestone-Based Disbursement",
        description:
          "Approved seed funding is released to the startup's bank account in accordance with agreed milestones and applicable grant or debt conditions."
      }
    ],

    documentsRequired: [
      "DPIIT Certificate of Recognition",
      "Certificate of Incorporation / Registration",
      "Startup Pitch Deck",
      "Details of Product, Service, Technology or Innovation",
      "Proof of Concept / Prototype / Product Trial Details, where available",
      "Founders' and Promoters' Details",
      "Shareholding Pattern",
      "Funding Requirement and Utilization Plan",
      "Details of Previous Government Financial Support",
      "Startup Bank Account Details",
      "Financial Projections and Business Plan, where required by the incubator"
    ],

    faqs: [
      {
        question: "How much funding can a startup receive under SISFS?",
        answer:
          "An eligible startup can receive up to ₹20 Lakh as a grant for proof of concept, prototype development or product trials, and up to ₹50 Lakh through convertible debentures, debt or debt-linked instruments for market entry, commercialization or scaling. A startup may avail grant support and debt or convertible support each once under the scheme."
      },
      {
        question: "Can a proprietorship apply for SISFS?",
        answer:
          "No. Only DPIIT-recognized startups are eligible. Eligible startup entity structures include Private Limited Companies, Registered Partnership Firms and Limited Liability Partnerships, subject to DPIIT recognition requirements."
      },
      {
        question: "How old can a startup be when applying for SISFS?",
        answer:
          "The startup must not have been incorporated more than 2 years before the date of application under SISFS."
      },
      {
        question: "Is SISFS funding collateral-free?",
        answer:
          "The debt, convertible debenture and debt-linked assistance under SISFS is unsecured. No promoter or third-party guarantee is required under the scheme guidelines."
      },
      {
        question: "What is the interest rate on SISFS debt funding?",
        answer:
          "The interest rate for convertible debenture, debt or debt-linked funding cannot exceed the prevailing repo rate. The final terms are fixed by the selected incubator."
      },
      {
        question: "What is the repayment tenure under SISFS?",
        answer:
          "The tenure for debt or debt-linked assistance cannot exceed 60 months, or 5 years. A moratorium of up to 12 months may also be provided."
      },
      {
        question: "How many incubators could a startup apply to?",
        answer:
          "A startup could select up to three SISFS-approved incubators in order of preference through the online application portal."
      },
      {
        question: "How long does startup selection take?",
        answer:
          "Under the SISFS guidelines, the Incubator Seed Management Committee is expected to select startups within 45 days of receipt of the application. For grants, the first installment to a selected startup is to be released within the prescribed scheme timeline, subject to selection, due diligence and agreement execution."
      },
      {
        question: "Are new SISFS applications currently open?",
        answer:
          "No. The final extended deadline for startup applications under SISFS was 31 May 2026. Incubators were required to complete startup selection by 30 June 2026. The scheme has been extended for continued disbursement and completion of already approved activities."
      },
      {
        question: "How does Growthora assist startups after closure of SISFS applications?",
        answer:
          "Growthora can assist with DPIIT recognition, pitch decks, financial models, project documentation and evaluation of alternative startup grants, seed funds, incubator programmes and debt funding opportunities currently open to eligible startups."
      }
    ],

    ctaHeading:
      "SISFS Applications Closed – Explore Alternative Startup Funding Schemes",

    ctaSubheading:
      "Get support with DPIIT recognition, pitch deck preparation, financial modelling and identification of currently available startup grants, incubator programmes and funding schemes."
  },

  "cgtmse": {
    slug: "cgtmse",
    heroImage: "/images/schemes/cgtmse-hero.jpg",

    categoryBadge: "Collateral-Free Credit Guarantee",

    title: "CGTMSE Scheme 2026: Credit Guarantee Cover for MSE Loans up to ₹10 Crore",

    subtitle: "Credit Guarantee Fund Trust for Micro and Small Enterprises",

    description:
      "Government-backed credit guarantee scheme facilitating collateral-free credit for eligible Micro and Small Enterprises. Under CGS-I, eligible fund-based and non-fund-based credit facilities can be covered up to ₹10 Crore per borrower through eligible Member Lending Institutions, with guarantee coverage of up to 90% depending on the borrower category.",

    applyLinkText: "Check CGTMSE Eligibility →",

    metrics: [
      {
        label: "Credit Coverage",
        value: "Up to ₹10 Cr"
      },
      {
        label: "Guarantee Cover",
        value: "Up to 90%"
      },
      {
        label: "Security",
        value: "Collateral-Free"
      },
      {
        label: "Lenders",
        value: "Eligible MLIs"
      }
    ],

    whoCanApply: [
      {
        title: "Micro & Small Enterprises",
        description:
          "New and existing eligible Micro and Small Enterprises engaged in manufacturing, services, trading and other activities permitted under CGTMSE can be considered for guarantee-backed credit."
      },
      {
        title: "Udyam Registration",
        description:
          "A valid Udyam Registration Number is mandatory for obtaining new guarantee coverage under the CGTMSE scheme."
      },
      {
        title: "Viable Business Proposal",
        description:
          "The lending institution independently assesses business viability, repayment capacity and creditworthiness before sanctioning the credit facility."
      },
      {
        title: "Women Entrepreneurs",
        description:
          "Eligible women entrepreneurs can receive enhanced guarantee coverage of up to 90% under the applicable CGTMSE provisions."
      },
      {
        title: "Special Category MSEs",
        description:
          "Eligible SC/ST entrepreneurs, persons with disabilities, transgender entrepreneurs, ZED-certified MSEs and MSEs in Aspirational Districts can receive guarantee coverage of up to 85%."
      },
      {
        title: "Existing MSE Borrowers",
        description:
          "Eligible existing credit facilities may also be considered for coverage, subject to CGTMSE conditions regarding account status, restructuring and lender eligibility."
      }
    ],

    keyFeatures: [
      {
        title: "Coverage up to ₹10 Crore",
        description:
          "Under CGS-I, eligible fund-based and non-fund-based credit facilities can be covered up to ₹10 Crore per eligible borrower. Credit above ₹10 Crore may be sanctioned by the lender, but CGTMSE coverage remains restricted to the applicable ceiling."
      },
      {
        title: "Guarantee Cover up to 90%",
        description:
          "Guarantee coverage generally ranges from 75% to 90% depending on the borrower category, location and applicable CGTMSE provisions."
      },
      {
        title: "Revised Annual Guarantee Fee",
        description:
          "Standard Annual Guarantee Fee rates under CGS-I range from 0.37% to 1.20% depending on the credit slab, before applicable risk-based adjustments, discounts and category concessions."
      },
      {
        title: "Hybrid Security Model",
        description:
          "Under Hybrid Security, the lender may take collateral for part of the credit facility while the remaining unsecured portion can be covered under CGTMSE up to the applicable scheme ceiling."
      },
      {
        title: "Trading Activities Covered",
        description:
          "Eligible retail and wholesale trading activities are aligned with other eligible activities for guarantee coverage, fees and applicable credit ceilings."
      },
      {
        title: "Term & Working Capital Credit",
        description:
          "Eligible term loans, working capital facilities and qualifying fund-based or non-fund-based facilities can be considered for CGTMSE guarantee coverage."
      }
    ],

    benefits: [
      "Helps eligible Micro and Small Enterprises access credit without providing collateral security or third-party guarantees under the standard CGTMSE model.",

      "Supports eligible term loans, working capital facilities and qualifying fund-based or non-fund-based credit facilities.",

      "Women entrepreneurs are eligible for enhanced guarantee coverage of up to 90% under applicable CGTMSE provisions.",

      "Eligible SC/ST entrepreneurs, persons with disabilities, transgender entrepreneurs, ZED-certified MSEs and MSEs in Aspirational Districts can receive up to 85% guarantee coverage.",

      "MSEs located in the North East Region, Jammu & Kashmir and Ladakh are generally eligible for guarantee coverage of up to 80%.",

      "Eligible social, geographic and ZED-certified categories may receive concessions in the applicable Annual Guarantee Fee, subject to CGTMSE rules."
    ],

    processSteps: [
      {
        step: "01",
        title: "Prepare Loan Proposal",
        description:
          "Prepare the business proposal, financial information, project report and supporting documents required by the chosen Member Lending Institution."
      },
      {
        step: "02",
        title: "Apply to Member Lending Institution",
        description:
          "Apply for the required term loan, working capital or other eligible credit facility with a CGTMSE-registered Member Lending Institution."
      },
      {
        step: "03",
        title: "Credit Appraisal & Sanction",
        description:
          "The Member Lending Institution independently evaluates project viability, repayment capacity and credit risk before sanctioning and disbursing the eligible credit facility."
      },
      {
        step: "04",
        title: "CGTMSE Guarantee Cover",
        description:
          "After sanction or disbursement as applicable, the Member Lending Institution submits the guarantee application to CGTMSE and obtains guarantee cover upon fulfilment of scheme conditions and payment of applicable fee."
      }
    ],

    documentsRequired: [
      "Udyam Registration Certificate / Udyam Registration Number",
      "PAN, Aadhaar and KYC documents of Proprietor / Partners / Directors",
      "Business Constitution and Registration Documents, where applicable",
      "Financial Statements and Income Tax Returns, as required by the lender",
      "GST Returns, where applicable",
      "Bank Account Statements, as required by the Member Lending Institution",
      "Detailed Project Report / Business Plan for project-based funding, where required",
      "Machinery, Equipment or Project Cost Quotations, where applicable"
    ],

    faqs: [
      {
        question: "What is the maximum credit facility covered under CGTMSE?",
        answer:
          "Under CGS-I, eligible fund-based and non-fund-based credit facilities can be covered up to ₹10 Crore per eligible borrower. A lender may sanction a higher credit facility, but CGTMSE guarantee coverage is restricted to the applicable scheme ceiling."
      },
      {
        question: "What percentage of a CGTMSE loan is guaranteed?",
        answer:
          "Guarantee coverage depends on the borrower category. General eligible borrowers are generally covered up to 75%, women entrepreneurs up to 90%, eligible SC/ST, PwD, transgender, Aspirational District and ZED-certified MSEs up to 85%, and eligible MSEs in the North East Region, Jammu & Kashmir and Ladakh generally up to 80%."
      },
      {
        question: "Does the borrower apply directly to CGTMSE?",
        answer:
          "No. The borrower approaches a CGTMSE-registered Member Lending Institution for the credit facility. The lender appraises and sanctions the loan and then applies to CGTMSE for guarantee coverage."
      },
      {
        question: "Is Udyam Registration mandatory for CGTMSE?",
        answer:
          "Yes. Udyam Registration Number is mandatory when the Member Lending Institution submits a new application for guarantee coverage under CGTMSE."
      },
      {
        question: "Is collateral security required under CGTMSE?",
        answer:
          "The standard CGTMSE model supports eligible credit facilities extended without collateral security or third-party guarantees. Under the Hybrid Security model, collateral may be taken for part of the facility while the eligible unsecured portion is covered under CGTMSE."
      },
      {
        question: "What is the Annual Guarantee Fee under CGTMSE?",
        answer:
          "For CGS-I guarantees approved or renewed on or after 1 April 2025, standard Annual Guarantee Fee rates range from 0.37% for the lowest credit slab to 1.20% for the ₹8 Crore to ₹10 Crore slab. Actual fees can vary due to MLI risk-based pricing and applicable concessions."
      },
      {
        question: "Does CGTMSE provide subsidized interest rates?",
        answer:
          "No. CGTMSE provides credit guarantee cover and does not prescribe or subsidize the loan interest rate. The lending institution determines the applicable interest rate in accordance with RBI guidelines and its lending policy."
      },
      {
        question: "Can retail and wholesale businesses get CGTMSE coverage?",
        answer:
          "Yes. Eligible retail and wholesale trading activities are covered under CGTMSE and are aligned with other eligible activities for guarantee coverage, applicable ceiling and guarantee fee."
      },
      {
        question: "Can NBFC loans be covered under CGTMSE?",
        answer:
          "Yes, eligible CGTMSE-registered NBFCs can provide covered credit under CGS-II. However, CGS-II has its own applicable credit ceilings, guarantee terms and fee provisions, which may differ from the ₹10 Crore CGS-I ceiling applicable to eligible banks and select financial institutions."
      },
      {
        question: "How does Growthora assist with CGTMSE-backed funding?",
        answer:
          "Growthora assists businesses with eligibility assessment, preparation of financial information and project reports, structuring of credit proposals and coordination with eligible lending institutions. Final credit sanction and CGTMSE coverage remain subject to the lender and CGTMSE rules."
      }
    ],

    ctaHeading:
      "Explore CGTMSE Credit Guarantee Support up to ₹10 Crore",

    ctaSubheading:
      "Get support with eligibility assessment, DPR preparation, credit proposal structuring and coordination with eligible Member Lending Institutions."
  },

  "standup-india": {
    slug: "standup-india",
    heroImage: "/images/schemes/standup-india-hero.jpg",

    categoryBadge: "Inclusive Entrepreneurship Scheme",

    title: "Stand-Up India Scheme – ₹10 Lakh to ₹1 Crore Loans for Women & SC/ST Entrepreneurs",

    subtitle: "Department of Financial Services (DFS), Ministry of Finance",

    description:
      "Government entrepreneurship credit scheme that facilitated composite bank loans from ₹10 Lakh to ₹1 Crore for eligible women and SC/ST entrepreneurs to establish greenfield enterprises in manufacturing, services, trading and eligible agriculture-allied activities. The original Stand-Up India Scheme was operational up to 31 March 2025.",

    applyLinkText: "Scheme Closed – View Details →",

    metrics: [
      {
        label: "Loan Range",
        value: "₹10L - ₹1 Cr"
      },
      {
        label: "Repayment",
        value: "Up to 7 Years"
      },
      {
        label: "Beneficiaries",
        value: "Women & SC/ST"
      },
      {
        label: "Status",
        value: "Closed Mar 2025"
      }
    ],

    whoCanApply: [
      {
        title: "Women Entrepreneurs",
        description:
          "Women entrepreneurs above 18 years of age were eligible to establish a new greenfield enterprise under the scheme."
      },
      {
        title: "SC / ST Entrepreneurs",
        description:
          "Scheduled Caste and Scheduled Tribe entrepreneurs above 18 years of age were eligible for assistance for setting up qualifying greenfield enterprises."
      },
      {
        title: "Greenfield Enterprise",
        description:
          "The enterprise had to be a first-time venture of the beneficiary in manufacturing, services, trading or eligible activities allied to agriculture."
      },
      {
        title: "Ownership Requirement",
        description:
          "For non-individual enterprises, at least 51% of the shareholding and controlling stake had to be held by an eligible SC/ST or woman entrepreneur."
      },
      {
        title: "No Loan Default",
        description:
          "The borrower was required not to be in default to any bank or financial institution."
      },
      {
        title: "Eligible Sectors",
        description:
          "Eligible greenfield projects included manufacturing, services, trading and activities allied to agriculture."
      }
    ],

    keyFeatures: [
      {
        title: "₹10 Lakh to ₹1 Crore Composite Loan",
        description:
          "Scheduled Commercial Banks could provide composite loans between ₹10 Lakh and ₹1 Crore covering eligible term loan and working capital requirements."
      },
      {
        title: "Up to 85% of Project Cost",
        description:
          "The composite loan could generally cover up to 85% of the project cost, subject to the beneficiary contribution and convergence support prescribed under the scheme."
      },
      {
        title: "Margin Money up to 15%",
        description:
          "Margin money requirement was up to 15% of project cost and could be supported through convergence with eligible Central or State Government schemes. The borrower was required to contribute at least 10% of project cost from own funds."
      },
      {
        title: "Repayment up to 7 Years",
        description:
          "The loan could be repaid over a period of up to 7 years, including a moratorium period of up to 18 months."
      },
      {
        title: "Competitive Interest Rate",
        description:
          "The applicable interest rate was required to be the lowest applicable rate of the bank for the borrower category, subject to the ceiling prescribed under Stand-Up India guidelines."
      },
      {
        title: "Credit Guarantee Option",
        description:
          "Banks could obtain eligible guarantee support under the Credit Guarantee Fund Scheme for Stand-Up India Loans, while collateral requirements remained subject to the lending bank's decision and applicable scheme norms."
      }
    ],

    benefits: [
      "Composite institutional credit between ₹10 Lakh and ₹1 Crore for eligible greenfield enterprises.",

      "Funding could cover both eligible term loan and working capital requirements under a single composite facility.",

      "Repayment period of up to 7 years, including a moratorium of up to 18 months.",

      "Margin money requirement of up to 15%, with eligible Central or State Government scheme convergence permitted.",

      "Minimum borrower contribution was 10% of the total project cost.",

      "Entrepreneurs could access handholding support for training, business setup, project preparation and other implementation requirements through the Stand-Up India ecosystem."
    ],

    processSteps: [
      {
        step: "01",
        title: "Check Eligibility",
        description:
          "The applicant had to qualify as an eligible woman or SC/ST entrepreneur and propose a qualifying greenfield enterprise."
      },
      {
        step: "02",
        title: "Prepare Project Proposal",
        description:
          "Prepare the project report, project cost estimates, business plan, financial projections and supporting documents required by the lending bank."
      },
      {
        step: "03",
        title: "Apply Through Eligible Bank",
        description:
          "Applications were submitted through Scheduled Commercial Banks and could also be initiated through the Stand-Up India or Jan Samarth digital ecosystem while the scheme was operational."
      },
      {
        step: "04",
        title: "Bank Appraisal & Sanction",
        description:
          "The lending bank independently evaluated the project's viability, repayment capacity, promoter contribution, security and applicable guarantee arrangements before sanctioning the loan."
      }
    ],

    documentsRequired: [
      "Aadhaar Card, PAN Card and applicable KYC documents",
      "Caste Certificate for SC/ST applicants",
      "Business and Residential Address Proof",
      "Detailed Project Report / Business Plan",
      "Project Cost Estimates and Machinery / Equipment Quotations",
      "Bank Statements and Financial Information as required by the lender",
      "Entity Constitution Documents, where applicable",
      "Shareholding and Controlling Stake Details for non-individual enterprises",
      "Proof of Own Contribution / Margin Money",
      "Additional licenses, registrations or approvals applicable to the proposed business"
    ],

    faqs: [
      {
        question: "What was the maximum loan amount under Stand-Up India?",
        answer:
          "Stand-Up India facilitated composite loans between ₹10 Lakh and ₹1 Crore through Scheduled Commercial Banks for eligible greenfield enterprises."
      },
      {
        question: "Who was eligible under Stand-Up India?",
        answer:
          "Eligible beneficiaries included SC/ST entrepreneurs and women entrepreneurs above 18 years of age setting up qualifying greenfield enterprises."
      },
      {
        question: "What was the margin money requirement?",
        answer:
          "The scheme envisaged margin money of up to 15% of project cost, which could be supported through convergence with eligible Central or State Government schemes. However, the borrower had to contribute at least 10% of the project cost from their own funds."
      },
      {
        question: "Was Stand-Up India completely collateral-free?",
        answer:
          "No. It should not be described as universally collateral-free. Banks could require primary security and could take collateral or use eligible credit guarantee coverage under the Credit Guarantee Fund Scheme for Stand-Up India Loans, depending on the lender's appraisal and applicable norms."
      },
      {
        question: "What was the repayment period under Stand-Up India?",
        answer:
          "The loan could be repaid over a period of up to 7 years, including a moratorium period of up to 18 months."
      },
      {
        question: "Were trading and agriculture-allied businesses eligible?",
        answer:
          "Yes. Eligible greenfield enterprises could operate in manufacturing, services, trading and activities allied to agriculture."
      },
      {
        question: "Is the Stand-Up India Scheme currently open?",
        answer:
          "No. The original Stand-Up India Scheme was operational up to 31 March 2025. It should not currently be presented as an open application scheme."
      },
      {
        question: "Has a replacement scheme been announced?",
        answer:
          "Yes. Union Budget 2025-26 announced a new scheme for 5 lakh first-time women, Scheduled Caste and Scheduled Tribe entrepreneurs, proposing term loans up to ₹2 Crore over five years and incorporating lessons from Stand-Up India. However, this should not be presented as an active replacement scheme until the Government formally operationalises it."
      },
      {
        question: "How can Growthora help after closure of Stand-Up India?",
        answer:
          "Growthora can assist with eligibility assessment, project report preparation, financial modelling and identification of currently available MSME, women entrepreneur, SC/ST entrepreneur and government-backed credit schemes."
      }
    ],

    ctaHeading:
      "Stand-Up India Closed – Explore Current Funding Options for Women & SC/ST Entrepreneurs",

    ctaSubheading:
      "Get assistance with eligibility assessment, project report preparation and identification of currently available government-backed business funding schemes."
  },

  "zed-scheme": {
    slug: "zed-scheme",
    heroImage: "/images/schemes/zed-scheme-hero.jpg",

    categoryBadge: "MSME Quality & Sustainability Scheme",

    title: "MSME ZED Scheme 2026: Get Up to 100% Subsidy on ZED Certification",

    subtitle: "MSME Sustainable (Zero Defect Zero Effect) Certification Scheme",

    description:
      "Government initiative supporting Udyam-registered MSMEs in adopting Zero Defect Zero Effect practices for improved quality, productivity and environmental sustainability. Eligible enterprises can receive subsidies on Bronze, Silver and Gold ZED Certification, along with support for testing, consultancy and technology upgradation.",

    applyLinkText: "Check ZED Eligibility →",

    metrics: [
      {
        label: "Certification Subsidy",
        value: "Up to 100%"
      },
      {
        label: "Handholding",
        value: "Up to ₹2 Lakh"
      },
      {
        label: "Technology Support",
        value: "Up to ₹3 Lakh"
      },
      {
        label: "Levels",
        value: "Bronze, Silver, Gold"
      }
    ],

    whoCanApply: [
      {
        title: "Udyam-Registered MSMEs",
        description:
          "All eligible Micro, Small and Medium Enterprises registered on the Udyam Registration portal can participate in MSME Sustainable ZED Certification and avail applicable benefits."
      },
      {
        title: "Micro Enterprises",
        description:
          "Eligible Micro Enterprises can receive an 80% subsidy on the applicable ZED certification cost."
      },
      {
        title: "Small Enterprises",
        description:
          "Eligible Small Enterprises can receive a 60% subsidy on the applicable ZED certification cost."
      },
      {
        title: "Medium Enterprises",
        description:
          "Eligible Medium Enterprises can receive a 50% subsidy on the applicable ZED certification cost."
      },
      {
        title: "Women-Owned MSMEs",
        description:
          "Eligible women-owned MSMEs can receive 100% subsidy on the applicable ZED certification cost."
      },
      {
        title: "Special Category MSMEs",
        description:
          "An additional 10% subsidy is available for eligible SC/ST-owned MSMEs and enterprises located in NER, Himalayan, LWE, Island territories and Aspirational Districts, subject to scheme conditions."
      }
    ],

    keyFeatures: [
      {
        title: "Three Certification Levels",
        description:
          "The ZED journey is structured across Bronze, Silver and Gold certification levels, with progressively higher quality, productivity, safety, environmental and sustainability requirements."
      },
      {
        title: "Revised Certification Costs",
        description:
          "Current certification costs are ₹8,000 for Bronze, ₹32,000 for Silver and ₹72,000 for Gold before applicable Government subsidies and incentives."
      },
      {
        title: "₹10,000 Joining Reward",
        description:
          "Eligible MSMEs receive a joining reward of ₹10,000, which can effectively make Bronze Certification free when availed in accordance with scheme provisions."
      },
      {
        title: "Handholding up to ₹2 Lakh",
        description:
          "ZED-certified MSMEs can receive financial assistance of up to ₹2 Lakh for approved consultancy and handholding support to improve systems and progress toward higher ZED levels."
      },
      {
        title: "Technology Support up to ₹3 Lakh",
        description:
          "Financial support of up to ₹3 Lakh is available for eligible technology upgradation focused on Zero Effect solutions, pollution control and cleaner technologies."
      },
      {
        title: "Testing & Certification Support",
        description:
          "Eligible MSMEs can receive up to 75% financial assistance for approved testing, system certification and product certification expenses, subject to a maximum subsidy of ₹50,000."
      }
    ],

    benefits: [
      "80% certification cost subsidy for eligible Micro Enterprises, 60% for Small Enterprises and 50% for Medium Enterprises.",

      "100% subsidy on applicable ZED certification cost for eligible women-owned MSMEs.",

      "₹10,000 joining reward, which can effectively make Bronze Certification free when availed as per scheme conditions.",

      "Up to ₹2 Lakh financial assistance for approved handholding and consultancy support.",

      "Up to ₹3 Lakh support for eligible Zero Effect technology upgradation and cleaner technology solutions.",

      "Up to 75% support for eligible testing, quality, system and product certification expenses, capped at ₹50,000.",

      "Additional 10% certification subsidy for eligible SC/ST-owned MSMEs and specified geographical categories.",

      "Additional 5% subsidy for eligible MSMEs that are part of SFURTI or MSE-CDP programmes."
    ],

    processSteps: [
      {
        step: "01",
        title: "Udyam Registration",
        description:
          "Ensure that the enterprise has a valid Udyam Registration and meets the eligibility requirements for participation in the ZED Certification Scheme."
      },
      {
        step: "02",
        title: "Register on ZED Portal",
        description:
          "Register for MSME Sustainable ZED Certification using the enterprise's Udyam details and complete the required onboarding and ZED pledge process."
      },
      {
        step: "03",
        title: "Select Certification Level",
        description:
          "Choose the applicable Bronze, Silver or Gold certification level and submit the required information and evidence against the prescribed ZED assessment parameters."
      },
      {
        step: "04",
        title: "Assessment",
        description:
          "The enterprise undergoes assessment by an authorized assessment agency as prescribed under the ZED guidelines, including applicable onsite assessment requirements."
      },
      {
        step: "05",
        title: "Certification & Incentives",
        description:
          "On successful assessment, the MSME receives the applicable ZED Certification and can access eligible certification subsidy, handholding, testing and technology upgradation benefits."
      }
    ],

    documentsRequired: [
      "Valid Udyam Registration Number",
      "Enterprise and Authorized Applicant Details",
      "Applicable statutory registrations and licences",
      "Quality, Safety and Environmental Management Records, as applicable",
      "Standard Operating Procedures and process records, as applicable",
      "Energy, waste, production and quality-related evidence required for the selected ZED level",
      "Testing / Product Certification documents, where applicable",
      "Supporting documents required by the ZED portal or assessment agency"
    ],

    faqs: [
      {
        question: "What are the certification levels under MSME ZED?",
        answer:
          "MSME Sustainable ZED Certification has three progressive levels: Bronze, Silver and Gold. Each higher level evaluates the enterprise against broader quality, productivity, safety, environmental and sustainability requirements."
      },
      {
        question: "What are the current ZED certification costs?",
        answer:
          "The current certification costs are ₹8,000 for Bronze, ₹32,000 for Silver and ₹72,000 for Gold before applicable subsidies and incentives."
      },
      {
        question: "How much ZED subsidy is available to Micro Enterprises?",
        answer:
          "Eligible Micro Enterprises receive an 80% subsidy on the applicable ZED certification cost. Additional category-based incentives may also apply subject to scheme conditions."
      },
      {
        question: "Do women-owned MSMEs receive 100% ZED subsidy?",
        answer:
          "Yes. Under the current MSME Sustainable ZED framework, eligible women-owned MSMEs receive 100% subsidy on the applicable ZED certification cost."
      },
      {
        question: "Is Bronze Certification free?",
        answer:
          "A ₹10,000 joining reward is available under the scheme. Since the current Bronze Certification cost is ₹8,000, the reward can effectively make Bronze Certification free for eligible MSMEs when availed according to scheme provisions."
      },
      {
        question: "How much handholding support is available?",
        answer:
          "Eligible ZED-certified MSMEs can receive financial assistance of up to ₹2 Lakh for approved consultancy and handholding support."
      },
      {
        question: "How much technology upgradation support is available?",
        answer:
          "Eligible ZED-certified MSMEs can receive financial support of up to ₹3 Lakh for approved Zero Effect solutions, cleaner technologies and pollution-control measures."
      },
      {
        question: "Is testing and product certification supported?",
        answer:
          "Yes. The scheme provides financial assistance of up to 75% of eligible testing, quality, system or product certification costs, subject to a maximum subsidy of ₹50,000."
      },
      {
        question: "Do ZED-certified MSMEs automatically get lower bank interest rates?",
        answer:
          "No universal interest-rate concession applies to every ZED-certified MSME. Certain financial institutions offer their own incentives, including concessions in processing fees or interest rates, subject to the individual institution's policies."
      },
      {
        question: "Is the MSME ZED Scheme active in 2026?",
        answer:
          "Yes. The Ministry of MSME continues to report registrations and ZED certifications during 2026, and the scheme remains part of the Government's MSME competitiveness and sustainability initiatives."
      },
      {
        question: "How does Growthora assist with ZED Certification?",
        answer:
          "Growthora can assist with preliminary eligibility assessment, gap analysis, documentation, SOP preparation and audit-readiness support for ZED Certification. Final assessment and certification are carried out through the authorized ZED framework."
      }
    ],

    ctaHeading:
      "Upgrade Your MSME with ZED Certification and Government Support",

    ctaSubheading:
      "Get assistance with ZED eligibility assessment, documentation, gap analysis and certification readiness."
  },
  "nsic-schemes": {
    slug: "nsic-schemes",
    heroImage: "/images/schemes/nsic-schemes-hero.jpg",

    categoryBadge: "Government Procurement & Raw Material Support",

    title: "NSIC Schemes 2026: Single Point Registration & Raw Material Assistance for MSMEs",

    subtitle: "National Small Industries Corporation (NSIC)",

    description:
      "NSIC supports eligible MSMEs through Government Purchase registration under the Single Point Registration Scheme (SPRS) and raw material procurement assistance. Eligible MSEs can access tender-related benefits, while manufacturing and service MSMEs can obtain raw material credit support against an approved Bank Guarantee.",

    applyLinkText: "Explore NSIC Schemes →",

    metrics: [
      {
        label: "EMD Benefit",
        value: "Exempt"
      },
      {
        label: "Reserved Items",
        value: "358"
      },
      {
        label: "RMA Exposure",
        value: "Up to ₹10 Cr"
      },
      {
        label: "RMA Credit",
        value: "Up to 180 Days"
      }
    ],

    whoCanApply: [
      {
        title: "Micro & Small Enterprises",
        description:
          "Micro and Small Enterprises with valid Udyam Registration engaged in manufacturing or services can apply for NSIC Single Point Registration Scheme. Traders are not eligible under SPRS."
      },
      {
        title: "Government Suppliers",
        description:
          "MSEs with products or services suitable for Government procurement can register under SPRS to access applicable tender and public procurement benefits."
      },
      {
        title: "Commercially Operational Units",
        description:
          "MSEs that have commenced commercial production or service delivery can apply. Units with less than one year of existence may be issued provisional SPRS registration subject to applicable limits."
      },
      {
        title: "Raw Material Assistance",
        description:
          "Manufacturing and service MSMEs holding valid Udyam Registration can apply for NSIC Raw Material Assistance for indigenous or imported raw material procurement."
      },
      {
        title: "Bank Guarantee Requirement",
        description:
          "Credit-based Raw Material Assistance is provided against an acceptable Bank Guarantee from an approved bank and is subject to NSIC appraisal."
      },
      {
        title: "Trading Restriction under RMA",
        description:
          "Pure trading activities are not eligible for Raw Material Assistance. The facility is intended for eligible manufacturing and service MSMEs."
      }
    ],

    keyFeatures: [
      {
        title: "Tender Fee & EMD Benefits",
        description:
          "MSEs holding valid NSIC SPRS registration are eligible for free tender sets and exemption from Earnest Money Deposit under applicable Government procurement provisions."
      },
      {
        title: "L1 + 15% Purchase Preference",
        description:
          "Where the L1 bidder is not an MSE, participating MSEs quoting within the L1 + 15% price band may be allowed to supply a portion of up to 25% of the requirement by matching the L1 price, subject to tender and procurement policy conditions."
      },
      {
        title: "358 Reserved Items",
        description:
          "A list of 358 items is reserved for exclusive procurement from eligible Micro and Small Enterprises under the applicable Government procurement framework."
      },
      {
        title: "25% MSE Procurement Goal",
        description:
          "Central Ministries, Departments and CPSEs have an annual procurement goal of at least 25% from Micro and Small Enterprises, including sub-targets for SC/ST-owned and women-owned MSEs."
      },
      {
        title: "Raw Material Credit up to 180 Days",
        description:
          "NSIC Raw Material Assistance facilitates procurement of indigenous and imported raw materials with credit support normally available for up to 180 days."
      },
      {
        title: "RMA Exposure up to ₹10 Crore",
        description:
          "Maximum exposure to a single unit under RMA is up to ₹10 Crore for manufacturing units and ₹6 Crore for service units. Separate exposure limits apply to infrastructure units and group companies."
      }
    ],

    benefits: [
      "Exemption from Earnest Money Deposit for eligible MSEs holding valid SPRS registration.",

      "Free issue of tender sets under applicable Government procurement provisions.",

      "Opportunity to participate in the L1 + 15% purchase preference mechanism and supply up to 25% of tender requirement by matching L1, where applicable.",

      "Access to 358 items reserved for exclusive procurement from the MSE sector.",

      "Raw material procurement assistance for eligible indigenous and imported materials with credit support normally up to 180 days.",

      "NSIC may provide raw material assistance up to 95% of the accepted Bank Guarantee value, subject to sanctioned limits and scheme conditions.",

      "Bulk procurement arrangements can help participating MSMEs access supplier rates and purchasing economies."
    ],

    processSteps: [
      {
        step: "01",
        title: "Choose NSIC Support",
        description:
          "Identify whether the enterprise requires SPRS registration for Government procurement benefits, Raw Material Assistance, or both."
      },
      {
        step: "02",
        title: "Submit Application",
        description:
          "SPRS applications are submitted through the prescribed NSIC online system. Raw Material Assistance applications are submitted in the prescribed format to the appropriate NSIC field or branch office."
      },
      {
        step: "03",
        title: "Verification & Appraisal",
        description:
          "For SPRS, applicable unit and store-item inspection is carried out through the prescribed process. For RMA, NSIC conducts preliminary appraisal and unit inspection before deciding the eligible limit."
      },
      {
        step: "04",
        title: "Registration / Limit Sanction",
        description:
          "Eligible SPRS applicants receive the registration certificate and approved monetary limit. Eligible RMA applicants receive a sanctioned assistance limit subject to Bank Guarantee and agreement requirements."
      },
      {
        step: "05",
        title: "Use Scheme Benefits",
        description:
          "SPRS-registered MSEs can use applicable procurement benefits, while RMA beneficiaries can request NSIC to release payment directly to approved raw material suppliers against sanctioned assistance."
      }
    ],

    documentsRequired: [
      "Valid Udyam Registration Certificate",
      "PAN and applicable KYC documents of Proprietor / Partners / Directors",
      "Business Constitution Documents, where applicable",
      "Manufacturing / Service Activity and Product Details",
      "Plant & Machinery Details for applicable SPRS registration",
      "Financial Statements and Income Tax Returns as required",
      "Bank Statements as required by NSIC",
      "GST Registration, where applicable",
      "Factory / Business Premises Documents, where applicable",
      "Quality Certifications and Test Reports, where applicable",
      "Bank Guarantee and Bank Sanction Details for credit-based Raw Material Assistance",
      "Raw Material Requirement and Supplier Quotations / Invoices for RMA"
    ],

    faqs: [
      {
        question: "What is NSIC Single Point Registration Scheme (SPRS)?",
        answer:
          "SPRS registers eligible Udyam-registered Micro and Small Enterprises for participation in Government purchases and provides applicable benefits such as free tender sets, EMD exemption, purchase preference and consortia support."
      },
      {
        question: "Who can register under NSIC SPRS?",
        answer:
          "Micro and Small Enterprises engaged in manufacturing or services and holding valid Udyam Registration can apply. Traders are not eligible for SPRS registration."
      },
      {
        question: "How long is an NSIC SPRS certificate valid?",
        answer:
          "A regular SPRS certificate is valid for 2 years from the date of registration and can subsequently be renewed, subject to applicable NSIC conditions."
      },
      {
        question: "What is the L1 + 15% purchase preference benefit?",
        answer:
          "If the L1 bidder is not an MSE, eligible participating MSEs quoting within L1 + 15% may be allowed to supply a portion of up to 25% of the tender requirement after matching the L1 price, subject to the applicable procurement policy and tender conditions."
      },
      {
        question: "What is the Government procurement target for MSEs?",
        answer:
          "Central Ministries, Departments and CPSEs have an annual procurement goal of at least 25% from Micro and Small Enterprises. Within this target, 4% is earmarked for SC/ST-owned MSEs and 3% for women-owned MSEs."
      },
      {
        question: "What is NSIC Raw Material Assistance?",
        answer:
          "Raw Material Assistance helps eligible MSMEs procure indigenous or imported raw materials through NSIC. Credit assistance is normally available for up to 180 days against an acceptable Bank Guarantee."
      },
      {
        question: "What is the maximum Raw Material Assistance limit?",
        answer:
          "Current NSIC guidelines prescribe maximum single-unit exposure of ₹10 Crore for a manufacturing unit and ₹6 Crore for a service unit. Infrastructure units and group companies have separate exposure limits."
      },
      {
        question: "How much of the Bank Guarantee can NSIC finance under RMA?",
        answer:
          "NSIC can provide assistance up to 95% of the Bank Guarantee value, subject to the sanctioned limit, appraisal and applicable scheme conditions."
      },
      {
        question: "What is the current interest rate under Raw Material Assistance?",
        answer:
          "For assistance availed on or after 10 July 2026, rates vary according to enterprise category and SME credit rating. Current normal rates range from 9.25% to 10.75% per annum for assistance up to 180 days, subject to NSIC's applicable rate schedule."
      },
      {
        question: "Is GeM registration automatically included with NSIC SPRS?",
        answer:
          "No. NSIC SPRS provides Government procurement benefits under the applicable Public Procurement Policy, while GeM seller registration and individual bid eligibility are governed separately by GeM and the specific tender conditions."
      },
      {
        question: "How does Growthora assist with NSIC schemes?",
        answer:
          "Growthora can assist with preliminary eligibility assessment, SPRS documentation, inspection readiness, Raw Material Assistance documentation and Government procurement advisory. Final registration, credit limit and scheme approval remain subject to NSIC."
      }
    ],

    ctaHeading:
      "Explore NSIC Government Procurement & Raw Material Support",

    ctaSubheading:
      "Get support with SPRS registration, documentation, inspection preparation and Raw Material Assistance applications."
  },
  "cgss": {
    slug: "cgss",

    categoryBadge: "Credit Guarantee for Startups",

    title: "Credit Guarantee Scheme for Startups (CGSS) – Credit Guarantee Cover up to ₹20 Crore",

    subtitle: "Department for Promotion of Industry and Internal Trade (DPIIT)",

    description:
      "Government-backed credit guarantee scheme supporting eligible debt funding of up to ₹20 Crore per borrower for DPIIT-recognised startups through eligible Member Institutions, including Scheduled Commercial Banks, Financial Institutions, qualifying NBFCs and SEBI-registered AIFs.",

    applyLinkText: "Check CGSS Eligibility →",

    heroImage: "/images/schemes/cgss-hero.jpg",

    metrics: [
      {
        label: "Max Debt",
        value: "Up to ₹20 Cr"
      },
      {
        label: "Guarantee Cover",
        value: "Up to 85%"
      },
      {
        label: "Funding Support",
        value: "Collateral-Free"
      },
      {
        label: "Target",
        value: "DPIIT Startups"
      }
    ],

    whoCanApply: [
      {
        title: "DPIIT Recognition",
        description:
          "The entity must be a startup recognised by DPIIT as per applicable Government notifications."
      },
      {
        title: "Default & NPA Status",
        description:
          "The startup must not be in default to any lending or investing institution and must not be classified as a Non-Performing Asset under RBI guidelines."
      },
      {
        title: "Member Institution Certification",
        description:
          "The startup's eligibility must be certified by the eligible Member Institution for the purpose of CGSS guarantee cover."
      }
    ],

    keyFeatures: [
      {
        title: "Transaction-Based Guarantee",
        description:
          "Guarantee cover is 85% of the amount in default for loan amounts up to ₹10 Crore and 75% for loan amounts exceeding ₹10 Crore, subject to a maximum guarantee cover of ₹20 Crore per borrower."
      },
      {
        title: "Umbrella Guarantee for AIFs",
        description:
          "For eligible SEBI-registered Alternative Investment Funds, guarantee cover is based on actual losses or up to 5% of pooled investment in startups, whichever is lower, subject to scheme limits."
      },
      {
        title: "Multiple Debt Instruments",
        description:
          "Eligible facilities may include venture debt, working capital, subordinated or mezzanine debt, debentures, optionally convertible debt and other eligible fund-based or non-fund-based credit facilities."
      }
    ],

    benefits: [
      "Access eligible debt facilities of up to ₹20 Crore per borrower under the CGSS framework, subject to lender approval.",
      "Supports collateral-free debt funding for eligible DPIIT-recognised startups through participating Member Institutions.",
      "Enables startups to raise debt capital without necessarily diluting promoter or investor equity."
    ],

    processSteps: [
      {
        step: "01",
        title: "DPIIT Recognition & Eligibility",
        description:
          "Confirm valid DPIIT startup recognition and ensure compliance with CGSS borrower eligibility conditions."
      },
      {
        step: "02",
        title: "Apply Through Member Institution",
        description:
          "Approach an eligible Member Institution or apply through the Jan Samarth Portal for the required credit facility."
      },
      {
        step: "03",
        title: "Credit Assessment & Sanction",
        description:
          "The Member Institution evaluates the commercial viability, repayment capacity and eligibility of the startup before sanctioning the credit facility."
      },
      {
        step: "04",
        title: "NCGTC Guarantee Cover",
        description:
          "After sanction, the Member Institution applies to NCGTC for guarantee cover under CGSS, subject to fulfilment of scheme conditions."
      }
    ],

    documentsRequired: [
      "DPIIT Certificate of Recognition",
      "KYC and Business Entity Documents",
      "Audited Financial Statements and GST Returns, where applicable",
      "Bank Statements and Financial Records",
      "Business Plan, Funding Proposal or Detailed Project Report, as required by the lender"
    ],

    faqs: [
      {
        question: "What is the maximum funding limit under CGSS?",
        answer:
          "The maximum amount of eligible debt that can be covered under the revised CGSS framework is up to ₹20 Crore per borrower, subject to lender approval and applicable scheme conditions."
      },
      {
        question: "What is the guarantee coverage under CGSS?",
        answer:
          "For transaction-based guarantees, CGSS provides cover of 85% of the amount in default for loan amounts up to ₹10 Crore and 75% for loan amounts exceeding ₹10 Crore, subject to a maximum guarantee cover of ₹20 Crore per borrower."
      },
      {
        question: "Who is eligible for CGSS?",
        answer:
          "DPIIT-recognised startups that are not in default to any lending or investing institution, are not classified as NPAs under RBI guidelines, and whose eligibility is certified by the Member Institution can be considered under CGSS."
      },
      {
        question: "Which institutions can provide funding under CGSS?",
        answer:
          "Eligible Member Institutions include Scheduled Commercial Banks, Financial Institutions, qualifying RBI-registered NBFCs and SEBI-registered Alternative Investment Funds."
      }
    ],

    ctaHeading: "Explore Startup Debt Support up to ₹20 Cr under CGSS",

    ctaSubheading:
      "Our team assists with eligibility assessment, funding proposals, DPR preparation and coordination with eligible Member Institutions."
  },
  "msme-champions": {
    slug: "msme-champions",
    heroImage: "/images/schemes/msme-champions-hero.png",

    categoryBadge: "MSME Competitiveness & Innovation",

    title: "MSME Champions Scheme – ZED, Lean & Innovation Support for MSMEs",

    subtitle: "Ministry of Micro, Small and Medium Enterprises",

    description:
      "MSME Champions is an umbrella framework of the Ministry of MSME focused on improving quality, productivity, sustainability and innovation through MSME Sustainable (ZED), MSME Competitive (Lean) and MSME Innovative components covering Incubation, Design and Intellectual Property Rights.",

    applyLinkText: "Explore Active Components →",

    metrics: [
      {
        label: "ZED Subsidy",
        value: "Up to 100%"
      },
      {
        label: "Incubation Support",
        value: "Up to ₹15 Lakh"
      },
      {
        label: "Design Assistance",
        value: "Up to ₹40 Lakh"
      },
      {
        label: "Lean Subsidy",
        value: "90%"
      }
    ],

    whoCanApply: [
      {
        title: "Udyam-Registered MSMEs",
        description:
          "Eligible Micro, Small and Medium Enterprises with valid Udyam Registration can access applicable components of the MSME Champions framework, subject to component-specific eligibility conditions."
      },
      {
        title: "ZED Applicants",
        description:
          "Udyam-registered MSMEs can participate in MSME Sustainable ZED Certification and access applicable certification, handholding, testing and technology-upgradation support."
      },
      {
        title: "Lean Manufacturing MSMEs",
        description:
          "The current MSME Competitive Lean implementation primarily supports Udyam-registered manufacturing MSMEs seeking productivity, quality and process improvements."
      },
      {
        title: "Design Projects",
        description:
          "Eligible manufacturing MSMEs with valid Udyam Registration can seek professional design intervention for new product development, improvement and value addition."
      },
      {
        title: "IPR Applicants",
        description:
          "Udyam-registered MSMEs can seek eligible reimbursement for domestic and foreign patents, trademarks, geographical indications and design registrations."
      },
      {
        title: "Innovators & Incubatees",
        description:
          "Entrepreneurs, students and other innovators can develop qualifying innovative ideas through approved Host Institutes and Business Incubators under the Incubation component."
      }
    ],

    keyFeatures: [
      {
        title: "MSME Sustainable (ZED)",
        description:
          "Supports Bronze, Silver and Gold ZED Certification. Certification subsidy is 80% for Micro, 60% for Small and 50% for Medium Enterprises, while eligible women-owned MSMEs can receive 100% subsidy."
      },
      {
        title: "MSME Competitive (Lean)",
        description:
          "Provides Lean implementation support using tools such as 5S, Kaizen, Visual Control, Poka-Yoke and process optimization. Intermediate and Advanced levels receive 90% subsidy on eligible consultant implementation costs."
      },
      {
        title: "Incubation Support up to ₹15 Lakh",
        description:
          "Financial assistance of up to ₹15 Lakh per approved idea is provided to the Host Institute for developing and nurturing innovative ideas under the Incubation component."
      },
      {
        title: "Design Assistance up to ₹40 Lakh",
        description:
          "Government support for approved Design Projects is 75% of project cost for Micro Enterprises and 60% for Small and Medium Enterprises, subject to a maximum assistance of ₹40 Lakh."
      },
      {
        title: "IPR Reimbursement",
        description:
          "Eligible reimbursement ceilings include up to ₹5 Lakh for a foreign patent, ₹1 Lakh for a domestic patent, ₹2 Lakh for GI registration, ₹15,000 for design registration and ₹10,000 for trademark registration."
      },
      {
        title: "ZED Technology & Handholding Support",
        description:
          "Eligible ZED-certified MSMEs can receive up to ₹2 Lakh for approved handholding and consultancy and up to ₹3 Lakh for eligible Zero Effect technology upgradation."
      }
    ],

    benefits: [
      "Eligible women-owned MSMEs can receive up to 100% subsidy on applicable ZED Certification costs.",

      "Micro Enterprises receive 80%, Small Enterprises 60% and Medium Enterprises 50% subsidy on applicable ZED Certification costs.",

      "MSME Competitive Lean provides 90% subsidy on eligible consultant implementation costs at Intermediate and Advanced levels.",

      "Approved innovative ideas can receive incubation assistance of up to ₹15 Lakh per idea through an eligible Host Institute.",

      "Eligible Design Projects can receive Government assistance up to ₹40 Lakh for professional design intervention and prototype or product development.",

      "Eligible MSMEs can claim specified reimbursement for patents, trademarks, geographical indications and design registrations.",

      "The programmes help MSMEs improve productivity, quality, resource efficiency, innovation capability and domestic and global competitiveness."
    ],

    processSteps: [
      {
        step: "01",
        title: "Select the Relevant Component",
        description:
          "Choose MSME Sustainable ZED, MSME Competitive Lean or an MSME Innovative vertical such as Incubation, Design or IPR based on the enterprise requirement."
      },
      {
        step: "02",
        title: "Verify Udyam & Eligibility",
        description:
          "Confirm valid Udyam Registration and review the specific eligibility, activity and financial assistance conditions of the selected component."
      },
      {
        step: "03",
        title: "Apply on Component Portal",
        description:
          "Submit the application through the respective official ZED, Lean or MSME Innovative portal with the required enterprise, project and supporting information."
      },
      {
        step: "04",
        title: "Assessment / Evaluation",
        description:
          "The application, project or enterprise is assessed under the process applicable to the selected component, which may include document verification, expert evaluation, consultancy or onsite assessment."
      },
      {
        step: "05",
        title: "Receive Applicable Support",
        description:
          "After successful approval and fulfilment of component-specific conditions, the MSME can access applicable certification subsidy, consultancy support, grant assistance or reimbursement."
      }
    ],

    documentsRequired: [
      "Valid Udyam Registration Certificate / Udyam Registration Number",
      "PAN and applicable enterprise KYC documents",
      "Business Constitution / Registration Documents, where applicable",
      "Project Proposal / Concept Note for Design or Incubation support",
      "Technical and Product Details, where applicable",
      "Financial Statements or business information as required by the selected component",
      "Patent / Trademark / GI / Design filing and registration documents for IPR reimbursement",
      "Design Consultant / Project Cost Details for Design Projects",
      "Process, Production and Quality Records for Lean or ZED applications",
      "Additional documents prescribed by the respective component portal"
    ],

    faqs: [
      {
        question: "What is the MSME Champions Scheme?",
        answer:
          "MSME Champions is a Ministry of MSME umbrella initiative designed to improve competitiveness, sustainability and innovation. Its principal components are MSME Sustainable (ZED), MSME Competitive (Lean) and MSME Innovative, covering Incubation, Design and IPR."
      },
      {
        question: "How much support is available under MSME Innovative Incubation?",
        answer:
          "Up to ₹15 Lakh per approved idea can be provided to an eligible Host Institute for development and nurturing of the idea."
      },
      {
        question: "How much financial assistance is available for an MSME Design Project?",
        answer:
          "Government support is 75% of approved project cost for Micro Enterprises and 60% for Small and Medium Enterprises, subject to a maximum assistance of ₹40 Lakh per approved Design Project."
      },
      {
        question: "Is ₹5 Lakh available for every type of IPR registration?",
        answer:
          "No. ₹5 Lakh is the maximum reimbursement for an eligible foreign patent. The ceilings are up to ₹1 Lakh for a domestic patent, ₹2 Lakh for GI registration, ₹15,000 for design registration and ₹10,000 for trademark registration."
      },
      {
        question: "How much subsidy is available under MSME Competitive Lean?",
        answer:
          "The Basic level is free. Eligible Intermediate and Advanced Lean implementation costs receive 90% Government subsidy on consultant fees, subject to scheme conditions."
      },
      {
        question: "What are the Lean implementation cost limits?",
        answer:
          "The maximum implementation cost is ₹1.20 Lakh for the Intermediate level and ₹2.40 Lakh for the Advanced level, excluding applicable taxes. The Government contribution is generally 90% of eligible consultant fees."
      },
      {
        question: "How much subsidy is available under ZED?",
        answer:
          "ZED Certification subsidy is 80% for Micro Enterprises, 60% for Small Enterprises and 50% for Medium Enterprises. Eligible women-owned MSMEs receive 100% subsidy on applicable ZED Certification costs."
      },
      {
        question: "Is the MSME Champions Scheme active in 2026?",
        answer:
          "The original MSME Champions umbrella framework was sanctioned for the period 2021-22 to 2025-26. However, its constituent ZED, Lean and MSME Innovative portals continue to show implementation and application activity during 2026. Applicants should therefore follow the current status and notices of the specific component they wish to use."
      },
      {
        question: "Can students directly receive the ₹15 Lakh incubation grant?",
        answer:
          "The assistance is not normally paid as a direct ₹15 Lakh grant to an individual student or entrepreneur. Approved innovative ideas are supported through eligible Host Institutes or Business Incubators under the Incubation component."
      },
      {
        question: "How does Growthora assist under MSME Champions components?",
        answer:
          "Growthora can assist with preliminary eligibility assessment, project documentation, Design and Incubation proposals, IPR reimbursement documentation, and ZED or Lean readiness. Final approval and financial assistance remain subject to the concerned Ministry portal, implementing agency and scheme conditions."
      }
    ],

    ctaHeading:
      "Explore ZED, Lean & MSME Innovative Support for Your Business",

    ctaSubheading:
      "Get assistance with eligibility assessment, documentation, project proposals and applications under applicable MSME Champions components."
  },
  "nidhi-prayas": {
    slug: "nidhi-prayas",
    heroImage: "/images/schemes/nidhi-prayas-hero.jpg",
    categoryBadge: "DST Prototyping Innovation Grant",
    title: "NIDHI PRAYAS 2.0 Scheme – Up to ₹10 Lakhs Non-Dilutive Prototyping Grant for Innovators",
    subtitle: "PRomoting and Accelerating Young and ASpiring innovators & startups (DST Govt of India)",
    description: "Flagship grant scheme by the Department of Science & Technology (DST) providing up to ₹10 Lakhs in 100% non-dilutive prototype grant support to young innovators, researchers, and early-stage tech startups to transform technical concepts and proof-of-concepts into tangible hardware and software prototypes.",
    applyLinkText: "Apply for PRAYAS Grant →",
    metrics: [
      { label: "Grant Support", value: "Up to ₹10 Lakhs" },
      { label: "Equity Dilution", value: "0% Non-Dilutive" },
      { label: "Duration", value: "Up to 18 Months" },
      { label: "Target", value: "Idea-to-Prototype" }
    ],
    whoCanApply: [
      {
        title: "Individual Innovators & Students",
        description: "Individual tech inventors, engineers, and student innovators working on breakthrough technological innovations."
      },
      {
        title: "Early-Stage Startups",
        description: "DPIIT-recognised startups incorporated for less than 3 years with an innovative product roadmap."
      },
      {
        title: "Academic Researchers",
        description: "Faculty, scientists, and researchers looking to translate university lab research into commercial hardware prototypes."
      },
      {
        title: "Indian Citizens",
        description: "Indian nationals or startup entities with minimum 51% Indian citizen shareholding."
      },
      {
        title: "TRL Level 2-3 Innovators",
        description: "Innovators with validated proof-of-concept (PoC) seeking maker-space labs to build functional minimum viable products."
      },
      {
        title: "Deeptech & Hardware Pioneers",
        description: "Projects spanning IoT, Robotics, Medtech, Cleantech, Agritech, EV tech, and Advanced Manufacturing."
      }
    ],
    keyFeatures: [
      {
        title: "100% Grant-in-Aid Support",
        description: "Up to ₹10 Lakhs non-dilutive financial assistance covering fabrication, raw materials, testing, and prototype tooling."
      },
      {
        title: "PRAYAS Centre (PC) Lab Access",
        description: "Dedicated access to high-end prototyping maker-spaces, 3D printers, CNC machines, and testing equipment across top TBIs."
      },
      {
        title: "Structured 18-Month Runway",
        description: "Up to 18 months of milestone-based incubation handholding to build, test, and validate the prototype."
      },
      {
        title: "Zero Equity / Zero Repayment",
        description: "Founders retain 100% intellectual property (IP) and 100% equity with no repayment obligation."
      },
      {
        title: "Direct Pipeline to NIDHI EIR & SSP",
        description: "Successful PRAYAS prototypes receive fast-track entry into NIDHI EIR fellowship and NIDHI Seed Support Program."
      },
      {
        title: "Expert Technical Mentorship",
        description: "Direct mentorship from industry specialists, incubator managers, and domain scientists."
      }
    ],
    benefits: [
      "Up to ₹10 Lakhs non-dilutive grant to convert technical ideas into working physical or digital prototypes.",
      "Access to state-of-the-art fabrication labs (FabLabs), CAD tools, and electronics testing benches.",
      "Complete ownership of all generated patents, design rights, and intellectual property.",
      "No collateral, no bank loan interest, and zero equity dilution for the innovator.",
      "Opportunity to showcase functional prototypes to angel investors, venture capitalists, and corporate buyers.",
      "Priority consideration for downstream funding schemes including SISFS, BIRAC BIG, and NIDHI SSP."
    ],
    processSteps: [
      {
        step: "01",
        title: "PRAYAS Centre Selection",
        description: "Select a DST-recognized PRAYAS Centre (TBI) and align with current open call application cycle."
      },
      {
        step: "02",
        title: "Application & DPR Submission",
        description: "Submit detailed innovation pitch, technical concept note, milestone timelines, and bill of materials (BOM)."
      },
      {
        step: "03",
        title: "Monitoring Committee (PMC) Pitch",
        description: "Present the prototype design, technological feasibility, and commercial roadmap before the PRAYAS Monitoring Committee."
      },
      {
        step: "04",
        title: "Agreement Signing & Grant Tranches",
        description: "Sign incubation & grant agreement with the host TBI and receive milestone-linked grant disbursements."
      },
      {
        step: "05",
        title: "Prototype Validation & Graduation",
        description: "Complete prototype fabrication, conduct lab testing, and prepare for seed funding and product launch."
      }
    ],
    documentsRequired: [
      "Aadhaar Card, PAN Card & Resume of Innovator/Founders",
      "Detailed Project Concept Note & Technology Readiness Level (TRL) Status",
      "Milestone Schedule & Itemized Bill of Materials (BOM) Budget",
      "DPIIT Startup Recognition Certificate & Incorporation Deed (if incorporated)",
      "Patent / Prior Art Search & IP Declaration (if applicable)",
      "Endorsement Letter / NOC from Institution or Employer (if student/employed)",
      "Bank Account Details & Cancelled Cheque"
    ],
    faqs: [
      {
        question: "What is NIDHI PRAYAS 2.0?",
        answer: "NIDHI PRAYAS (PRomoting and Accelerating Young and ASpiring innovators & startups) is a flagship scheme by the Department of Science & Technology (DST), Govt. of India, providing up to ₹10 Lakhs grant to convert innovative ideas into physical prototypes."
      },
      {
        question: "Is the ₹10 Lakhs PRAYAS grant repayable?",
        answer: "No. The PRAYAS grant is 100% non-dilutive grant-in-aid. There is no loan repayment and the government takes 0% equity."
      },
      {
        question: "Can an individual without a registered company apply?",
        answer: "Yes. Individual innovators, researchers, and students can apply. If selected, you may build your prototype as an individual or incorporate a startup company during the program."
      },
      {
        question: "What expenses are covered under the PRAYAS grant?",
        answer: "The grant covers prototype fabrication, raw materials, testing, third-party component sourcing, tooling, and specialized lab consumables."
      },
      {
        question: "How does Growthora assist in NIDHI PRAYAS applications?",
        answer: "Growthora helps innovators identify suitable PRAYAS Centres, draft technical concept proposals, prepare milestone BOM budgets, and train for the PMC presentation."
      }
    ],
    ctaHeading: "Ready to Build Your Tech Prototype with NIDHI PRAYAS 2.0?",
    ctaSubheading: "Get expert guidance on DST PRAYAS application drafting, prototyping milestones, and incubator pitch preparation."
  },
  "nidhi-ssp": {
    slug: "nidhi-ssp",
    heroImage: "/images/schemes/nidhi-ssp-hero.jpg",
    categoryBadge: "DST Seed Capital & Scale-Up Scheme",
    title: "NIDHI SSP (Seed Support Program) – Up to ₹1 Cr Seed Capital for Incubated Startups",
    subtitle: "National Initiative for Developing and Harnessing Innovations - Seed Support Program (DST)",
    description: "Flagship seed funding program by the Department of Science & Technology (DST) providing up to ₹100 Lakhs (₹1 Crore) in early-stage risk capital (soft loan, equity, or convertible debentures) to tech startups incubated at DST-recognized Technology Business Incubators (TBIs).",
    applyLinkText: "Apply for NIDHI Seed Support →",
    metrics: [
      { label: "Seed Funding", value: "Up to ₹1 Crore" },
      { label: "Instrument", value: "Equity / Soft Loan / CCD" },
      { label: "Eligibility", value: "TBI Incubated Startups" },
      { label: "Focus", value: "Market Scale & Commercialization" }
    ],
    whoCanApply: [
      {
        title: "TBI Incubated Startups",
        description: "Startups physically or virtually incubated at a DST-supported Technology Business Incubator (TBI)."
      },
      {
        title: "DPIIT-Recognised Companies",
        description: "Private Limited Companies registered with DPIIT with valid incorporation documentation."
      },
      {
        title: "Working Prototype / MVP Ready",
        description: "Enterprises with an engineered prototype, minimum viable product (MVP), or initial pilot customer validation."
      },
      {
        title: "Tech-Driven Innovations",
        description: "Startups in Deeptech, Biotech, Medtech, Cleantech, AI/ML, SaaS, Robotics, and Advanced Manufacturing."
      },
      {
        title: "Indian Citizen Majority",
        description: "Companies with at least 51% shareholding held by resident Indian promoters."
      },
      {
        title: "Commercial Scale-Up Ready",
        description: "Ventures requiring capital for product trials, certifications, market launch, and early revenue scaling."
      }
    ],
    keyFeatures: [
      {
        title: "Substantial Seed Capital",
        description: "Up to ₹100 Lakhs (average ₹25L to ₹100L) per startup for commercialization and market scale-up."
      },
      {
        title: "Flexible Financing Instruments",
        description: "Disbursed as equity shares, compulsory convertible debentures (CCDs), or soft loans with low interest rates."
      },
      {
        title: "TBI Seed Committee Appraisal",
        description: "Streamlined local evaluation by the TBI's Seed Support Management Committee (SSMC) for fast-track sanctions."
      },
      {
        title: "Bridge to Series A Funding",
        description: "De-risks early-stage ventures and prepares them for institutional venture capital and angel syndicates."
      },
      {
        title: "Comprehensive Ecosystem Support",
        description: "Access to TBI labs, pilot testing facilities, customer networks, and intellectual property support."
      },
      {
        title: "Founder-Friendly Terms",
        description: "Competitive valuation terms and fair moratorium periods for soft loans designed for tech entrepreneurs."
      }
    ],
    benefits: [
      "Direct infusion of up to ₹1 Crore seed capital without crippling collateral demands.",
      "Accelerates product launch, commercial manufacturing, pilot client deployments, and regulatory certifications.",
      "High credibility boost from government DST backing attracting downstream venture investors.",
      "Ongoing mentorship from seasoned entrepreneurs, venture partners, and domain scientists at host TBIs.",
      "Working capital relief to build sales teams, establish supply chains, and scale revenue operations.",
      "Fast-track IP filing, international patent grants, and export readiness support."
    ],
    processSteps: [
      {
        step: "01",
        title: "TBI Incubation & Eligibility",
        description: "Secure active incubation status (physical or virtual) with a DST-approved Technology Business Incubator (TBI)."
      },
      {
        step: "02",
        title: "Seed Support Application",
        description: "Submit comprehensive business plan, commercialization strategy, financial model, and seed capital budget."
      },
      {
        step: "03",
        title: "SSMC Evaluation & Diligence",
        description: "Present before the Seed Support Management Committee (SSMC) comprising TBI leadership, investors, and tech experts."
      },
      {
        step: "04",
        title: "Term Sheet & Investment Agreement",
        description: "Finalize valuation terms, investment structure (equity/debt/CCD), and execute seed investment agreement."
      },
      {
        step: "05",
        title: "Tranche Disbursement & Scale-Up",
        description: "Receive milestone-linked seed capital funds and deploy capital towards market launch and scaling."
      }
    ],
    documentsRequired: [
      "DPIIT Startup Certificate & Certificate of Incorporation",
      "TBI Incubation Letter & Recommendation of TBI Leadership",
      "Detailed Business Plan & 3-Year Financial Projections",
      "Pitch Deck covering Problem, Solution, MVP, TAM, and Traction",
      "Cap Table & Shareholding Pattern of Promoters (>51% Indian)",
      "Product Demo / MVP Validation Reports & Customer Letters of Intent (LOIs)",
      "Audited Financial Statements & Bank Statements for the last 12 months"
    ],
    faqs: [
      {
        question: "What is NIDHI SSP (Seed Support Program)?",
        answer: "NIDHI Seed Support Program (SSP) is an initiative by the Department of Science & Technology (DST), Govt. of India, providing up to ₹1 Crore in seed capital to tech startups incubated at recognized TBIs."
      },
      {
        question: "What is the funding structure of NIDHI SSP?",
        answer: "Funding is structured as equity investment, convertible debt (CCDs), or concessional soft loans depending on the startup's stage and TBI guidelines."
      },
      {
        question: "Is incubation at a TBI mandatory for NIDHI SSP?",
        answer: "Yes, the applicant startup must be incubated (either physically or virtually) at a DST-supported Technology Business Incubator (TBI)."
      },
      {
        question: "How does Growthora help startups secure NIDHI SSP funding?",
        answer: "Growthora assists startups in TBI onboarding, financial modeling, valuation analysis, pitch deck formulation, and SSMC committee presentation preparation."
      }
    ],
    ctaHeading: "Scale Your Incubated Tech Startup with NIDHI SSP Seed Capital",
    ctaSubheading: "Get end-to-end advisory on TBI alignment, business plan structuring, valuation, and SSMC committee presentation."
  },

  "pm-svanidhi": {
    slug: "pm-svanidhi",
    heroImage: "/images/schemes/pm-svanidhi-hero.jpg",
    categoryBadge: "Micro Credit & Digital Empowerment",
    title: "PM SVANidhi Scheme 2026 – Up to ₹50,000 Collateral-Free Working Capital Loan for Micro Vendors",
    subtitle: "Pradhan Mantri Street Vendor's AtmaNirbhar Nidhi (MoHUA & SIDBI)",
    description: "Flagship central government credit scheme providing affordable, collateral-free working capital micro-loans of ₹10,000, ₹20,000, and ₹50,000 with 7% interest subsidy (DBT) and up to ₹1,200 annual digital cashback incentives for street vendors, hawkers, and micro-retailers.",
    applyLinkText: "Apply for PM SVANidhi Loan →",
    metrics: [
      { label: "Loan Amount", value: "Up to ₹50,000" },
      { label: "Collateral", value: "0% (No Guarantee)" },
      { label: "Interest Subsidy", value: "7% p.a. (DBT)" },
      { label: "Digital Cashback", value: "Up to ₹1,200/yr" }
    ],
    whoCanApply: [
      {
        title: "Urban & Peri-Urban Street Vendors",
        description: "Vendors and hawkers operating in urban areas, town municipalities, and surrounding peri-urban or rural growth corridors."
      },
      {
        title: "Fruit, Vegetable & Food Sellers",
        description: "Small traders vending fruits, vegetables, tea, snacks, packaged food, street cuisine, juice, and daily essentials."
      },
      {
        title: "Artisans & Small Service Providers",
        description: "Cobblers, tailors, barbers, laundrymen, potters, handicraft makers, bookbinders, and flower sellers."
      },
      {
        title: "Holders of Vending ID / CoV",
        description: "Vendors possessing a valid Certificate of Vending (CoV) or Identity Card issued by the Urban Local Body (ULB)."
      },
      {
        title: "Surveyed Vendors with LoR",
        description: "Vendors identified in the municipal town vending survey or possessing a Letter of Recommendation (LoR) from Town Vending Committee (TVC)."
      },
      {
        title: "Micro-Retailers Seeking Formal Credit",
        description: "Micro-business owners looking to build formal CIBIL credit scores and transition away from informal high-interest moneylenders."
      }
    ],
    keyFeatures: [
      {
        title: "Tiered Graduated Loans",
        description: "Progressive loan tranches: 1st tranche ₹10,000 (12 months), 2nd tranche ₹20,000 (18 months), and 3rd tranche ₹50,000 (36 months)."
      },
      {
        title: "7% Direct Interest Subsidy",
        description: "Government pays 7% interest subvention, credited directly to the vendor's bank account on a quarterly basis upon timely repayment."
      },
      {
        title: "No Collateral or Processing Fee",
        description: "100% collateral-free loan backed by credit guarantee cover; no processing charges or penalty on pre-closure."
      },
      {
        title: "Monthly Digital Cashback",
        description: "Earn monthly cash rewards up to ₹100 (₹1,200 annually) for conducting digital receipt collections and QR code transactions."
      },
      {
        title: "Paperless Digital Disbursal",
        description: "End-to-end digital processing on the PM SVANidhi portal with rapid direct benefit bank disbursement within 48 to 72 hours."
      },
      {
        title: "SVANidhi Se Samriddhi Inclusion",
        description: "Enrolment of vendor families into 8 central government socio-economic welfare schemes (PMJJBY, PMSBY, PM-JAY, Ration, etc.)."
      }
    ],
    benefits: [
      "Access to low-cost institutional working capital without pledging any assets or gold collateral.",
      "Effective interest rate drops significantly with the 7% government interest subvention subsidy.",
      "Builds a verified credit score enabling future eligibility for Mudra loans and business credit lines.",
      "Monthly cashbacks incentivize digital payments, enhancing daily profit margins and accounting transparency.",
      "No penalty for early prepayment or prepayment foreclosure of loans.",
      "Complete family social security coverage through SVANidhi Se Samriddhi welfare linkage."
    ],
    processSteps: [
      {
        step: "01",
        title: "Vending Status & LoR Verification",
        description: "Verify your Certificate of Vending (CoV) or generate a Letter of Recommendation (LoR) from your Urban Local Body / TVC."
      },
      {
        step: "02",
        title: "Aadhaar & Bank Account Linkage",
        description: "Ensure mobile number is linked to Aadhaar and active bank account enabled with UPI QR code."
      },
      {
        step: "03",
        title: "Online Portal Filing",
        description: "Submit online loan application on PM SVANidhi portal selecting preferred Lending Institution (PSB, RRB, NBFC-MFI, Cooperative)."
      },
      {
        step: "04",
        title: "Bank Approval & Sanction",
        description: "Lending institution verifies municipal survey record and approves digital loan sanction."
      },
      {
        step: "05",
        title: "Disbursement & Digital QR Setup",
        description: "Loan funds credited to bank account; onboarding to BHIM / UPI QR soundbox for collecting digital transaction cashbacks."
      }
    ],
    documentsRequired: [
      "Aadhaar Card linked to active mobile number",
      "Vending Certificate (CoV) / Identity Card issued by Municipality / Urban Local Body",
      "Letter of Recommendation (LoR) from Town Vending Committee (if ID card unavailable)",
      "Bank Account Passbook / Statement (showing Account No. and IFSC Code)",
      "Active UPI ID / QR Code Merchant registration proof (for cashback eligibility)",
      "Recent passport-size photograph of applicant",
      "Ration Card / Voter ID / Utility Bill (proof of residence)",
      "Udyam Assist Certificate (optional/auto-generated)"
    ],
    faqs: [
      {
        question: "What is PM SVANidhi Scheme?",
        answer: "PM SVANidhi (Pradhan Mantri Street Vendor's AtmaNirbhar Nidhi) is a central government micro-credit scheme launched by MoHUA to provide affordable working capital loans of ₹10,000, ₹20,000, and ₹50,000 to urban and semi-urban street vendors."
      },
      {
        question: "Is any collateral or guarantee required for PM SVANidhi?",
        answer: "No collateral or third-party guarantor is required. The loans are 100% collateral-free and covered under a dedicated credit guarantee trust."
      },
      {
        question: "How does the 7% interest subsidy work?",
        answer: "The government pays a 7% interest subsidy per annum on timely or early repayment, which is credited directly (DBT) to the borrower's savings bank account every quarter."
      },
      {
        question: "How can I upgrade to the ₹20,000 and ₹50,000 loan tranches?",
        answer: "On successful and timely repayment of the 1st loan of ₹10,000 within 12 months, you automatically become eligible for the 2nd tranche of ₹20,000. Timely repayment of the 2nd tranche qualifies you for the 3rd tranche of ₹50,000."
      },
      {
        question: "How does Growthora help street vendors and micro-retailers?",
        answer: "Growthora provides handholding in checking municipal survey status, applying for Letters of Recommendation (LoR), digital portal filing, and merchant QR cashback onboarding."
      }
    ],
    ctaHeading: "Ready to Apply for PM SVANidhi & Access Up to ₹50,000 Working Capital?",
    ctaSubheading: "Get complete assistance with municipal LoR validation, online portal filing, and digital cashback setup from Growthora."
  }
};

// Aliases for scheme slugs
SCHEME_DETAIL_PAGES["pmegp-scheme"] = SCHEME_DETAIL_PAGES["pmegp"];
SCHEME_DETAIL_PAGES["pmmy-mudra-loan"] = SCHEME_DETAIL_PAGES["mudra-loan"];
SCHEME_DETAIL_PAGES["mudra-scheme"] = SCHEME_DETAIL_PAGES["mudra-loan"];
SCHEME_DETAIL_PAGES["mudra"] = SCHEME_DETAIL_PAGES["mudra-loan"];
SCHEME_DETAIL_PAGES["cgtmse-scheme"] = SCHEME_DETAIL_PAGES["cgtmse"];
SCHEME_DETAIL_PAGES["pmfme-scheme"] = SCHEME_DETAIL_PAGES["pmfme"];
SCHEME_DETAIL_PAGES["pm-kusum"] = SCHEME_DETAIL_PAGES["pm-kusum-yojana"];
SCHEME_DETAIL_PAGES["kusum-yojana"] = SCHEME_DETAIL_PAGES["pm-kusum-yojana"];
SCHEME_DETAIL_PAGES["kusum"] = SCHEME_DETAIL_PAGES["pm-kusum-yojana"];
SCHEME_DETAIL_PAGES["pmkusum"] = SCHEME_DETAIL_PAGES["pm-kusum-yojana"];
SCHEME_DETAIL_PAGES["pm-kusum-scheme"] = SCHEME_DETAIL_PAGES["pm-kusum-yojana"];
SCHEME_DETAIL_PAGES["spark"] = SCHEME_DETAIL_PAGES["spark-grant"];
SCHEME_DETAIL_PAGES["spark-scheme"] = SCHEME_DETAIL_PAGES["spark-grant"];
SCHEME_DETAIL_PAGES["idex-spark"] = SCHEME_DETAIL_PAGES["spark-grant"];
SCHEME_DETAIL_PAGES["spark-idex"] = SCHEME_DETAIL_PAGES["spark-grant"];
SCHEME_DETAIL_PAGES["tufs"] = SCHEME_DETAIL_PAGES["spark-grant"];
SCHEME_DETAIL_PAGES["tufs-scheme"] = SCHEME_DETAIL_PAGES["spark-grant"];
SCHEME_DETAIL_PAGES["atufs"] = SCHEME_DETAIL_PAGES["spark-grant"];
SCHEME_DETAIL_PAGES["clcss-scheme"] = SCHEME_DETAIL_PAGES["clcss"];
SCHEME_DETAIL_PAGES["80-iac"] = SCHEME_DETAIL_PAGES["80-iac-tax-exemption"];
SCHEME_DETAIL_PAGES["section-80-iac"] = SCHEME_DETAIL_PAGES["80-iac-tax-exemption"];
SCHEME_DETAIL_PAGES["80-iac-scheme"] = SCHEME_DETAIL_PAGES["80-iac-tax-exemption"];
SCHEME_DETAIL_PAGES["80-iac-tax-exemption-startup-india"] = SCHEME_DETAIL_PAGES["80-iac-tax-exemption"];
SCHEME_DETAIL_PAGES["80iac"] = SCHEME_DETAIL_PAGES["80-iac-tax-exemption"];
SCHEME_DETAIL_PAGES["stand-up-india"] = SCHEME_DETAIL_PAGES["standup-india"];
SCHEME_DETAIL_PAGES["stand-up-india-scheme"] = SCHEME_DETAIL_PAGES["standup-india"];
SCHEME_DETAIL_PAGES["msme-zed-scheme"] = SCHEME_DETAIL_PAGES["zed-scheme"];
SCHEME_DETAIL_PAGES["zed"] = SCHEME_DETAIL_PAGES["zed-scheme"];
SCHEME_DETAIL_PAGES["zed-certification"] = SCHEME_DETAIL_PAGES["zed-scheme"];
SCHEME_DETAIL_PAGES["sisfs"] = SCHEME_DETAIL_PAGES["startup-india-seed-fund"];
SCHEME_DETAIL_PAGES["startup-india"] = SCHEME_DETAIL_PAGES["startup-india-seed-fund"];
SCHEME_DETAIL_PAGES["startup-india-scheme"] = SCHEME_DETAIL_PAGES["startup-india-seed-fund"];
SCHEME_DETAIL_PAGES["nsic"] = SCHEME_DETAIL_PAGES["nsic-schemes"];
SCHEME_DETAIL_PAGES["nsic-scheme"] = SCHEME_DETAIL_PAGES["nsic-schemes"];
SCHEME_DETAIL_PAGES["champions"] = SCHEME_DETAIL_PAGES["msme-champions"];
SCHEME_DETAIL_PAGES["champions-scheme"] = SCHEME_DETAIL_PAGES["msme-champions"];
SCHEME_DETAIL_PAGES["nidhi-prayas-2-0"] = SCHEME_DETAIL_PAGES["nidhi-prayas"];
SCHEME_DETAIL_PAGES["nidhi-prayas-2"] = SCHEME_DETAIL_PAGES["nidhi-prayas"];
SCHEME_DETAIL_PAGES["prayas"] = SCHEME_DETAIL_PAGES["nidhi-prayas"];
SCHEME_DETAIL_PAGES["prayas-scheme"] = SCHEME_DETAIL_PAGES["nidhi-prayas"];
SCHEME_DETAIL_PAGES["fund-of-funds"] = SCHEME_DETAIL_PAGES["nidhi-prayas"];
SCHEME_DETAIL_PAGES["sri-fund"] = SCHEME_DETAIL_PAGES["nidhi-prayas"];
SCHEME_DETAIL_PAGES["nidhi-seed-support"] = SCHEME_DETAIL_PAGES["nidhi-ssp"];
SCHEME_DETAIL_PAGES["nidhi-ssp-scheme"] = SCHEME_DETAIL_PAGES["nidhi-ssp"];
SCHEME_DETAIL_PAGES["nidhi-prayas-ssp"] = SCHEME_DETAIL_PAGES["nidhi-ssp"];
SCHEME_DETAIL_PAGES["cgssd"] = SCHEME_DETAIL_PAGES["nidhi-ssp"];
SCHEME_DETAIL_PAGES["cgssd-scheme"] = SCHEME_DETAIL_PAGES["nidhi-ssp"];
SCHEME_DETAIL_PAGES["svanidhi"] = SCHEME_DETAIL_PAGES["pm-svanidhi"];
SCHEME_DETAIL_PAGES["pm-svanidhi-scheme"] = SCHEME_DETAIL_PAGES["pm-svanidhi"];

/**
 * Resolves scheme page data from any slug format:
 * - "pmegp"
 * - "schemes/pmegp"
 * - "/schemes/pmegp"
 * - "/schemes/pmegp-scheme"
 */
export function getSchemePageBySlug(rawSlug: string): SchemePageData | undefined {
  if (!rawSlug) return undefined;

  // Clean leading/trailing slashes and prefixes
  let clean = rawSlug.trim().toLowerCase();
  clean = clean.replace(/^#\/?/, '');
  clean = clean.replace(/^\/+|\/+$/g, '');
  if (clean.startsWith('schemes/')) {
    clean = clean.replace(/^schemes\//, '');
  }

  return SCHEME_DETAIL_PAGES[clean];
}

export function getAllSchemeSlugs(): string[] {
  return Object.keys(SCHEME_DETAIL_PAGES);
}


