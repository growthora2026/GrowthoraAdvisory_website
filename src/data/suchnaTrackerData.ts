export interface TrackerSchemeItem {
  id: string;
  scheme: string;
  heading: string;
  subheading: string;
  category: "Subsidy" | "Loan" | "Registration" | "Guarantee";
  status: "Verification Pending" | "Documents Under Review" | "Approved" | "Application Submitted" | "Sanction in Progress";
  statusBadge: {
    bg: string;
    text: string;
    border: string;
    dot: string;
  };
  progress: number;
  progressGradient: string;
  currentStage: string;
  iconType: "clock" | "document" | "check" | "edit" | "shield";
  iconTheme: {
    bg: string;
    text: string;
    border: string;
  };
  // Rich details for popup modal
  nodalMinistry: string;
  subsidyBenefit: string;
  applicantEntity: string;
  submissionDate: string;
  lastUpdated: string;
  estimatedDisbursal: string;
  verificationAuthority: string;
  overview: string;
  timeline: {
    stage: string;
    title: string;
    description: string;
    date: string;
    status: "completed" | "active" | "upcoming";
  }[];
  documentsList: {
    name: string;
    verified: boolean;
  }[];
  advisoryNote: string;
  keyStats: {
    label: string;
    value: string;
  }[];
}

export const TRACKER_ITEMS: TrackerSchemeItem[] = [
  {
    id: "APP-8921",
    scheme: "PMEGP",
    heading: "PMEGP Capital Subsidy",
    subheading: "Manufacturing DPR • DIC Clearance & 35% Margin Money",
    category: "Subsidy",
    status: "Verification Pending",
    statusBadge: {
      bg: "bg-amber-50",
      text: "text-amber-800",
      border: "border-amber-200",
      dot: "bg-amber-500",
    },
    progress: 70,
    progressGradient: "from-amber-500 via-orange-500 to-amber-600",
    currentStage: "Stage 3 of 4: Bank Field Inspection & Nodal Clearance",
    iconType: "clock",
    iconTheme: {
      bg: "bg-amber-50",
      text: "text-amber-600",
      border: "border-amber-100",
    },
    nodalMinistry: "Ministry of MSME & KVIC (Govt. of India)",
    subsidyBenefit: "Up to ₹50 Lakhs (35% Govt. Margin Subsidy = ₹17.5 Lakhs)",
    applicantEntity: "Micro Food & Agri Processing Enterprise (Rural)",
    submissionDate: "12 Jan 2026",
    lastUpdated: "Today, 11:30 AM",
    estimatedDisbursal: "Within 7-10 working days",
    verificationAuthority: "District Industries Centre (DIC) Mumbai & SBI Nodal Desk",
    overview: "Your PMEGP Detailed Project Report (DPR) has cleared DIC District Task Force scrutiny. The file is currently under field appraisal at the nodal bank branch for margin money subsidy sanction.",
    timeline: [
      {
        stage: "Stage 1",
        title: "Online Application & DPR Filed",
        description: "Project DPR, Aadhaar e-KYC & quotation submitted on KVIC e-portal.",
        date: "12 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 2",
        title: "District Task Force Committee (DIC) Clearance",
        description: "Scrutiny completed and forwarded to Lead Nodal Bank for sanction.",
        date: "24 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 3",
        title: "Bank Field Inspection & Credit Appraisal",
        description: "Branch manager field inspection and credit scoring under processing.",
        date: "Active Now",
        status: "active",
      },
      {
        stage: "Stage 4",
        title: "Margin Money Subsidy Credit & Disbursement",
        description: "Direct credit of 35% margin money into project subsidy TDR account.",
        date: "Est. 15 Feb 2026",
        status: "upcoming",
      },
    ],
    documentsList: [
      { name: "Detailed Project Report (DPR)", verified: true },
      { name: "Udyam Registration Certificate", verified: true },
      { name: "Plant & Machinery Quotation", verified: true },
      { name: "Land/Lease Agreement Proof", verified: true },
      { name: "EDP Training Certificate", verified: true },
    ],
    advisoryNote: "Keep the manufacturing facility site layout and machine supplier invoices ready for the lead bank officer's physical site inspection scheduled this week.",
    keyStats: [
      { label: "Subsidy Amount", value: "₹17.50 Lakhs (35%)" },
      { label: "Promoter Share", value: "5% (Special Category)" },
      { label: "Bank Term Loan", value: "₹30.00 Lakhs" },
      { label: "Nodal Portal", value: "KVIC PMEGP e-Portal" },
    ],
  },
  {
    id: "APP-7634",
    scheme: "Mudra Loan",
    heading: "Mudra Tarun Business Loan",
    subheading: "Working Capital & Plant Machinery • SBI Nodal Desk",
    category: "Loan",
    status: "Documents Under Review",
    statusBadge: {
      bg: "bg-orange-50",
      text: "text-orange-800",
      border: "border-orange-200",
      dot: "bg-orange-500",
    },
    progress: 40,
    progressGradient: "from-orange-500 to-amber-500",
    currentStage: "Stage 2 of 4: GST Turnover & Credit Scoring Audit",
    iconType: "document",
    iconTheme: {
      bg: "bg-orange-50",
      text: "text-orange-600",
      border: "border-orange-100",
    },
    nodalMinistry: "Department of Financial Services (DFS), Ministry of Finance",
    subsidyBenefit: "Up to ₹10 Lakhs (Collateral-Free with Concessional ROI)",
    applicantEntity: "Light Engineering & Fabrication Services",
    submissionDate: "28 Jan 2026",
    lastUpdated: "Yesterday, 04:15 PM",
    estimatedDisbursal: "Within 5-7 working days",
    verificationAuthority: "Public Sector Lending Partner (SBI)",
    overview: "Application submitted under Mudra Tarun category for machinery procurement without collateral. Financial statements and bank statement analysis are currently underway.",
    timeline: [
      {
        stage: "Stage 1",
        title: "Digital Mudra Portal Application",
        description: "Application ingested with GST credentials & past 12-month bank statements.",
        date: "28 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 2",
        title: "Financial Ratio & Cashflow Audit",
        description: "Credit manager reviewing debt-service coverage ratio and sales ledger.",
        date: "Active Now",
        status: "active",
      },
      {
        stage: "Stage 3",
        title: "Credit Committee Sanction Letter",
        description: "Sanction letter generation with zero third-party collateral guarantee.",
        date: "Est. 08 Feb 2026",
        status: "upcoming",
      },
      {
        stage: "Stage 4",
        title: "Overdraft Limit & Term Loan Credit",
        description: "Direct disbursement to machinery supplier account & CC limit activation.",
        date: "Est. 12 Feb 2026",
        status: "upcoming",
      },
    ],
    documentsList: [
      { name: "12-Month Banking Statement", verified: true },
      { name: "2-Year ITR & Balance Sheets", verified: true },
      { name: "Supplier Proforma Invoice", verified: true },
      { name: "GST 3B & GSTR-1 Filings", verified: false },
    ],
    advisoryNote: "Bank credit officer has requested the latest Q3 GST outward return copy. All other financial parameters comfortably exceed the sanction threshold.",
    keyStats: [
      { label: "Loan Sanction", value: "₹10.00 Lakhs" },
      { label: "Interest Rate", value: "8.50% - 9.25% p.a." },
      { label: "Collateral", value: "Nil (100% Zero)" },
      { label: "Tenure", value: "5 Years (6m Moratorium)" },
    ],
  },
  {
    id: "UDYAM-9912",
    scheme: "MSME Registration",
    heading: "MSME Udyam Direct Registration",
    subheading: "Ministry of MSME Official Certificate & Priority Lending Pass",
    category: "Registration",
    status: "Approved",
    statusBadge: {
      bg: "bg-emerald-50",
      text: "text-emerald-800",
      border: "border-emerald-200",
      dot: "bg-emerald-500",
    },
    progress: 100,
    progressGradient: "from-emerald-500 to-teal-600",
    currentStage: "Stage 4 of 4: Enterprise Certificate Issued & Synced",
    iconType: "check",
    iconTheme: {
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      border: "border-emerald-100",
    },
    nodalMinistry: "Ministry of Micro, Small and Medium Enterprises, Govt. of India",
    subsidyBenefit: "100% Free Lifetime Pass • Priority Lending & Tender EMD Waiver",
    applicantEntity: "Textile & Apparel Manufacturing SME",
    submissionDate: "05 Jan 2026",
    lastUpdated: "Approved (Active Lifetime)",
    estimatedDisbursal: "Delivered (Valid Lifetime)",
    verificationAuthority: "Central Udyam Portal (Govt. of India)",
    overview: "Enterprise registration is successfully approved by the Ministry of MSME. Enterprise is eligible for collateral-free bank loans, 50% discount on patents, and exemption from government tender security deposit (EMD).",
    timeline: [
      {
        stage: "Stage 1",
        title: "Aadhaar & PAN Self-Declaration",
        description: "Applicant e-KYC and digital authorization completed on central server.",
        date: "05 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 2",
        title: "CBDT PAN & GSTIN Database Sync",
        description: "Turnover & investment in plant & machinery verified via direct CBDT API.",
        date: "05 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 3",
        title: "NIC Industry Classification (NIC 14101)",
        description: "Apparel manufacturing code tagged with Micro Enterprise status.",
        date: "06 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 4",
        title: "Official Udyam Certificate Dispatched",
        description: "Digital certificate with dynamic QR validation generated and issued.",
        date: "06 Jan 2026",
        status: "completed",
      },
    ],
    documentsList: [
      { name: "Aadhaar e-KYC Verification", verified: true },
      { name: "PAN Card Linked to Enterprise", verified: true },
      { name: "GSTIN Profile Ingestion", verified: true },
      { name: "Bank Account Verification", verified: true },
    ],
    advisoryNote: "Your Udyam Certificate is live and verifiable via QR code. Use your Udyam Registration Number to claim priority bank lending, ISO audit reimbursements, and GeM tender privileges.",
    keyStats: [
      { label: "Category", value: "Micro Enterprise" },
      { label: "Patent Subsidy", value: "50% Govt. Grant" },
      { label: "Tender EMD", value: "100% Exempted" },
      { label: "Validity", value: "Permanent Lifetime" },
    ],
  },
  {
    id: "APP-5410",
    scheme: "Stand Up India",
    heading: "Stand-Up India Greenfield Venture",
    subheading: "Greenfield Enterprise for Women & SC/ST Entrepreneurs • ₹1 Cr",
    category: "Loan",
    status: "Application Submitted",
    statusBadge: {
      bg: "bg-blue-50",
      text: "text-blue-800",
      border: "border-blue-200",
      dot: "bg-blue-500",
    },
    progress: 25,
    progressGradient: "from-blue-500 to-indigo-600",
    currentStage: "Stage 1 of 4: Handholding Agency Pre-Sanction Scrutiny",
    iconType: "edit",
    iconTheme: {
      bg: "bg-blue-50",
      text: "text-blue-600",
      border: "border-blue-100",
    },
    nodalMinistry: "Department of Financial Services & SIDBI",
    subsidyBenefit: "₹10 Lakhs to ₹1 Crore Composite Facility (Term Loan + Working Capital)",
    applicantEntity: "Greenfield Solar Installation & Renewable Energy Services",
    submissionDate: "01 Feb 2026",
    lastUpdated: "2 hours ago",
    estimatedDisbursal: "Within 20 working days",
    verificationAuthority: "Lead District Manager (LDM) & Partner Bank",
    overview: "Stand-Up India greenfield loan proposal submitted for new women-led business enterprise. Handholding agency is currently reviewing the technical feasibility and promoter equity contribution.",
    timeline: [
      {
        stage: "Stage 1",
        title: "Stand-Up India Portal Registration",
        description: "Greenfield project report and promoter credentials filed online.",
        date: "01 Feb 2026",
        status: "completed",
      },
      {
        stage: "Stage 2",
        title: "Handholding Agency Technical Review",
        description: "Expert agency reviewing technical viability and margin money allocation.",
        date: "Active Now",
        status: "active",
      },
      {
        stage: "Stage 3",
        title: "LDM Joint Appraisal Meeting",
        description: "Lead District Manager and scheduled commercial bank appraisal interview.",
        date: "Est. 12 Feb 2026",
        status: "upcoming",
      },
      {
        stage: "Stage 4",
        title: "Sanction Letter & Credit Guarantee Issuance",
        description: "Final approval with credit guarantee cover under NCGTC.",
        date: "Est. 28 Feb 2026",
        status: "upcoming",
      },
    ],
    documentsList: [
      { name: "Greenfield DPR & Feasibility", verified: true },
      { name: "Women Entrepreneur Proof", verified: true },
      { name: "Promoter Net Worth Statement", verified: true },
      { name: "Pollution NOC / Permissions", verified: false },
    ],
    advisoryNote: "Handholding support has been assigned by SIDBI. Prepare for the joint appraisal interaction with the Lead District Manager to fast-track in-principle sanction.",
    keyStats: [
      { label: "Loan Size", value: "₹75.00 Lakhs" },
      { label: "Promoter Margin", value: "15% (with subsidy)" },
      { label: "Coverage", value: "NCGTC Guarantee" },
      { label: "Repayment", value: "7 Years (18m Moratorium)" },
    ],
  },
  {
    id: "APP-3180",
    scheme: "CGTMSE",
    heading: "CGTMSE Credit Guarantee",
    subheading: "Collateral-Free Credit Guarantee upto ₹5 Crore • PNB Nodal",
    category: "Guarantee",
    status: "Sanction in Progress",
    statusBadge: {
      bg: "bg-purple-50",
      text: "text-purple-800",
      border: "border-purple-200",
      dot: "bg-purple-500",
    },
    progress: 85,
    progressGradient: "from-purple-500 via-indigo-500 to-purple-600",
    currentStage: "Stage 3 of 4: MLI Guarantee Fee Computation",
    iconType: "shield",
    iconTheme: {
      bg: "bg-purple-50",
      text: "text-purple-600",
      border: "border-purple-100",
    },
    nodalMinistry: "Ministry of MSME & CGTMSE Trust (SIDBI)",
    subsidyBenefit: "Up to ₹5 Crore Credit Facility (85% Guarantee Coverage)",
    applicantEntity: "Precision Component & Auto Ancillary Unit",
    submissionDate: "18 Jan 2026",
    lastUpdated: "Today, 09:45 AM",
    estimatedDisbursal: "Within 3-4 working days",
    verificationAuthority: "Punjab National Bank (Member Lending Institution)",
    overview: "In-principle credit facility of ₹2.00 Crore approved by bank under CGTMSE trust guarantee without third-party collateral or personal property mortgage.",
    timeline: [
      {
        stage: "Stage 1",
        title: "Bank Term Loan Proposal & DPR",
        description: "Expansion proposal and balance sheets appraised by bank risk committee.",
        date: "18 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 2",
        title: "Credit Committee In-Principle Sanction",
        description: "Sanction granted with waiver of physical asset mortgage requirements.",
        date: "28 Jan 2026",
        status: "completed",
      },
      {
        stage: "Stage 3",
        title: "CGTMSE Trust Cover Ingestion",
        description: "Annual guarantee fee (AGF) matrix calculated at subsidized 0.37% rate.",
        date: "Active Now",
        status: "active",
      },
      {
        stage: "Stage 4",
        title: "Final Sanction Letter & Disbursement",
        description: "Limit ready for drawdown in working capital cash credit account.",
        date: "Est. 06 Feb 2026",
        status: "upcoming",
      },
    ],
    documentsList: [
      { name: "3-Year Audited Financials", verified: true },
      { name: "CMA Data & Cashflow Forecast", verified: true },
      { name: "Board Resolution & KYC", verified: true },
      { name: "CGTMSE Undertaking Letter", verified: true },
    ],
    advisoryNote: "Annual guarantee fee (AGF) matrix calculated at 0.37%. Letter of sanction is ready for applicant signature and immediate account limit activation.",
    keyStats: [
      { label: "Sanctioned Limit", value: "₹2.00 Crore" },
      { label: "Guarantee Cover", value: "85% (Micro/Small)" },
      { label: "Collateral Required", value: "₹0 (Nil)" },
      { label: "AGF Subsidy", value: "10% Concession" },
    ],
  },
];
