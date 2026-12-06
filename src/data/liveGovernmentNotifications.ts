export interface GovtNotificationItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceBadge: {
    bg: string;
    text: string;
    border: string;
  };
  category: "Circular" | "Notification" | "Policy" | "Scheme Update" | "Subsidy" | "Tender";
  publishDate: string;
  timeAgo: string;
  officialUrl: string;
  pdfUrl?: string;
  verifiedTime: string;
  state: string;
  schemeSlug: string;
  deadline?: string;
  tags: string[];
  isNew?: boolean;
}

export const LIVE_GOVT_NOTIFICATIONS: GovtNotificationItem[] = [
  {
    id: "notif-msme-pmegp-2026",
    title: "PMEGP 2026 Revised Margin Money & Manufacturing Cap Guidelines",
    summary: "Ministry of MSME issued revised margin money subsidy disbursement norms through KVIC portal. Capex subsidy up to ₹50 Lakh for manufacturing and ₹20 Lakh for service units.",
    source: "Ministry of MSME",
    sourceBadge: {
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
    },
    category: "Scheme Update",
    publishDate: "11 Oct 2026",
    timeAgo: "15 mins ago",
    officialUrl: "https://www.msme.gov.in/whats-new",
    pdfUrl: "https://kviconline.gov.in/pmegp/pmegpweb/docs/pmegpguidelines.pdf",
    verifiedTime: "Today, 09:30 AM",
    state: "All India",
    schemeSlug: "pmegp",
    deadline: "Open round-the-year",
    tags: ["PMEGP", "Margin Money", "KVIC", "Manufacturing Subsidy"],
    isNew: true,
  },
  {
    id: "notif-cgtmse-10cr-limit",
    title: "CGTMSE Official Circular: Guarantee Coverage Enhanced up to ₹10 Crore",
    summary: "Credit Guarantee Fund Trust for Micro and Small Enterprises officially operationalized collateral-free coverage expansion up to ₹10 Crore for green energy, tech & export MSMEs.",
    source: "CGTMSE",
    sourceBadge: {
      bg: "bg-blue-50",
      text: "text-blue-700",
      border: "border-blue-200",
    },
    category: "Circular",
    publishDate: "11 Oct 2026",
    timeAgo: "42 mins ago",
    officialUrl: "https://www.cgtmse.in/Default.aspx",
    pdfUrl: "https://www.cgtmse.in/circulars",
    verifiedTime: "Today, 09:05 AM",
    state: "All India",
    schemeSlug: "cgtmse",
    tags: ["CGTMSE", "Collateral-Free", "Bank Guarantee", "₹10 Cr"],
    isNew: true,
  },
  {
    id: "notif-rbi-priority-lending",
    title: "RBI Circular: MSME Priority Sector Lending Restructuring Window Extended",
    summary: "Reserve Bank of India issued operational circular on NPA classification relief and working capital enhancement for micro and small enterprises undergoing technology upgrades.",
    source: "RBI",
    sourceBadge: {
      bg: "bg-purple-50",
      text: "text-purple-700",
      border: "border-purple-200",
    },
    category: "Circular",
    publishDate: "11 Oct 2026",
    timeAgo: "1 hour ago",
    officialUrl: "https://www.rbi.org.in",
    pdfUrl: "https://rbi.org.in/scripts/BS_CircularIndexDisplay.aspx",
    verifiedTime: "Today, 08:45 AM",
    state: "All India",
    schemeSlug: "rbi-psl-guidelines",
    tags: ["RBI", "Priority Sector", "Working Capital", "Bank Loan"],
    isNew: true,
  },
  {
    id: "notif-gst-amnesty-relief",
    title: "GST Council Notification: MSME Delayed Return Late Fee Cap Relief",
    summary: "CBIC issues official notification limiting cumulative late fees on GSTR-3B filings for turnover under ₹5 Crore, providing compliance relief to small traders & manufacturers.",
    source: "GST Council",
    sourceBadge: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      border: "border-emerald-200",
    },
    category: "Notification",
    publishDate: "10 Oct 2026",
    timeAgo: "Yesterday",
    officialUrl: "https://gstcouncil.gov.in",
    pdfUrl: "https://cbic-gst.gov.in/notifications.html",
    verifiedTime: "10 Oct, 05:20 PM",
    state: "All India",
    schemeSlug: "gst-msme-relief",
    deadline: "Valid till 31 Dec 2026",
    tags: ["GST", "CBIC", "Late Fee Waiver", "MSME Compliance"],
  },
  {
    id: "notif-ka-msme-subsidy",
    title: "Karnataka Industries Dept: 25% Capital Subsidy for Industrial Machinery Announced",
    summary: "Karnataka Directorate of MSME opens online application window for Zone-2 & Zone-3 manufacturing units claiming capital investment subsidy on CNC & solar equipment.",
    source: "Karnataka Govt",
    sourceBadge: {
      bg: "bg-rose-50",
      text: "text-rose-700",
      border: "border-rose-200",
    },
    category: "Subsidy",
    publishDate: "10 Oct 2026",
    timeAgo: "Yesterday",
    officialUrl: "https://kum.karnataka.gov.in",
    pdfUrl: "https://kum.karnataka.gov.in/msme-policy",
    verifiedTime: "10 Oct, 03:15 PM",
    state: "Karnataka",
    schemeSlug: "karnataka-capital-subsidy",
    deadline: "Deadline: 30 Nov 2026",
    tags: ["Karnataka", "Capital Subsidy", "Plant & Machinery", "Zone-3"],
  },
  {
    id: "notif-sidbi-direct-fin",
    title: "SIDBI 4E Scheme: 6.5% Concessional Interest Loan for Energy Efficiency",
    summary: "SIDBI releases End-to-End Energy Efficiency (4E) scheme sanction quotas. Micro & small units can avail low-interest loans up to ₹5 Crore for solar rooftop and LED retrofitting.",
    source: "SIDBI",
    sourceBadge: {
      bg: "bg-teal-50",
      text: "text-teal-700",
      border: "border-teal-200",
    },
    category: "Scheme Update",
    publishDate: "09 Oct 2026",
    timeAgo: "2 days ago",
    officialUrl: "https://www.sidbi.in",
    pdfUrl: "https://www.sidbi.in/en/products-services/schemes",
    verifiedTime: "09 Oct, 11:30 AM",
    state: "All India",
    schemeSlug: "sidbi-4e",
    deadline: "Active for FY 2026-27",
    tags: ["SIDBI", "Energy Efficiency", "Green Loan", "6.5% Interest"],
  },
  {
    id: "notif-dpiit-startup-seed",
    title: "DPIIT: Startup India Seed Fund Scheme (SISFS) FY27 Incubator Calls Live",
    summary: "Department for Promotion of Industry and Internal Trade invites early-stage deeptech and manufacturing startups for up to ₹50 Lakh seed funding grant across 180+ approved incubators.",
    source: "DPIIT",
    sourceBadge: {
      bg: "bg-indigo-50",
      text: "text-indigo-700",
      border: "border-indigo-200",
    },
    category: "Policy",
    publishDate: "08 Oct 2026",
    timeAgo: "3 days ago",
    officialUrl: "https://seedfund.startupindia.gov.in",
    pdfUrl: "https://seedfund.startupindia.gov.in/guidelines",
    verifiedTime: "08 Oct, 04:00 PM",
    state: "All India",
    schemeSlug: "startup-india-seed-fund",
    deadline: "Closing in 28 Days",
    tags: ["Startup India", "DPIIT", "SISFS", "₹50 Lakh Grant"],
  },
  {
    id: "notif-gem-msme-procurement",
    title: "GeM Mandate: 25% Government Procurement from MSMEs Enforced via Portal",
    summary: "Government e-Marketplace (GeM) introduces automated invoice validation to ensure central PSUs meet mandatory 25% annual procurement quota from registered Udyam MSMEs.",
    source: "GeM Portal",
    sourceBadge: {
      bg: "bg-amber-50",
      text: "text-amber-800",
      border: "border-amber-300",
    },
    category: "Policy",
    publishDate: "07 Oct 2026",
    timeAgo: "4 days ago",
    officialUrl: "https://gem.gov.in",
    pdfUrl: "https://gem.gov.in/training/training_document",
    verifiedTime: "07 Oct, 02:10 PM",
    state: "All India",
    schemeSlug: "gem-procurement-policy",
    tags: ["GeM", "Tenders", "25% Quota", "Public Procurement"],
  },
];

export interface SchemeComparisonItem {
  id: string;
  name: string;
  tagline: string;
  ministry: string;
  maxAmount: string;
  subsidyRate: string;
  collateral: string;
  interestRate: string;
  eligibleSectors: string;
  processingTime: string;
  repaymentTenure: string;
  slug: string;
  officialBadge: string;
}

export const SCHEME_COMPARISON_DATA: SchemeComparisonItem[] = [
  {
    id: "pmegp",
    name: "PMEGP Scheme",
    tagline: "Prime Minister's Employment Generation Programme",
    ministry: "Ministry of MSME & KVIC",
    maxAmount: "₹50 Lakh (Mfg) / ₹20 Lakh (Service)",
    subsidyRate: "15% to 35% Margin Money Subsidy",
    collateral: "No collateral up to ₹10 Lakh (CGTMSE backed beyond)",
    interestRate: "Normal Bank Lending Rate (8.5% - 10.5%)",
    eligibleSectors: "New Manufacturing & Service Enterprises",
    processingTime: "45 to 60 Days",
    repaymentTenure: "3 to 7 Years with Moratorium",
    slug: "pmegp",
    officialBadge: "Best for New Units & High Subsidy",
  },
  {
    id: "cgtmse",
    name: "CGTMSE Scheme",
    tagline: "Credit Guarantee Fund Trust for Micro & Small Enterprises",
    ministry: "Ministry of MSME & SIDBI",
    maxAmount: "Up to ₹10 Crore",
    subsidyRate: "Zero Subsidy (100% Credit Guarantee Coverage)",
    collateral: "Strictly Collateral-Free / Zero Third-Party Guarantee",
    interestRate: "8.5% - 11.0% (Risk premium capped by banks)",
    eligibleSectors: "Existing & New MSMEs in Mfg, Service, Retail",
    processingTime: "25 to 45 Days",
    repaymentTenure: "Up to 10 Years (Term Loan / Cash Credit)",
    slug: "cgtmse",
    officialBadge: "Best for High Loan without Property Mortgage",
  },
  {
    id: "mudra",
    name: "Pradhan Mantri Mudra Yojana",
    tagline: "Shishu, Kishore & Tarun Collateral-Free Loans",
    ministry: "Department of Financial Services (DFS)",
    maxAmount: "₹50,000 to ₹20 Lakh (Tarun Plus)",
    subsidyRate: "Nil (Zero Subsidy)",
    collateral: "Zero Collateral Required",
    interestRate: "8.0% - 11.5% (Subsidized for prompt payers)",
    eligibleSectors: "Micro Units, Retail Shops, Vendors, Artisans",
    processingTime: "15 to 30 Days",
    repaymentTenure: "Up to 5 Years",
    slug: "mudra",
    officialBadge: "Best for Small Retail & Quick Working Capital",
  },
  {
    id: "standup",
    name: "Stand Up India",
    tagline: "Financing for SC/ST and Women Entrepreneurs",
    ministry: "Ministry of Finance & SIDBI",
    maxAmount: "₹10 Lakh to ₹1 Crore",
    subsidyRate: "Composite Loan (Term Loan + Working Capital)",
    collateral: "CGSSI Guarantee Coverage Available",
    interestRate: "Lowest Applicable Rate (MCLR + 3% + Tenor Premium)",
    eligibleSectors: "Greenfield Units in Mfg, Services, Agri-allied, Trading",
    processingTime: "30 to 50 Days",
    repaymentTenure: "Up to 7 Years with up to 18-month Moratorium",
    slug: "standup",
    officialBadge: "Best for Women & SC/ST Promoters",
  },
];

export const STATE_SCHEME_METRICS: Record<string, {
  activeSchemes: number;
  updatedToday: number;
  subsidiesCount: number;
  featuredScheme: string;
  source: string;
  highlights: string[];
}> = {
  Karnataka: {
    activeSchemes: 85,
    updatedToday: 6,
    subsidiesCount: 14,
    featuredScheme: "Karnataka New Industrial Policy Capital Subsidy (Zone 2/3)",
    source: "Directorate of MSME, Govt of Karnataka (kum.karnataka.gov.in)",
    highlights: ["25% Plant & Machinery Subsidy", "100% Stamp Duty Exemption", "Power Tariff Subsidy of ₹2/unit"],
  },
  Maharashtra: {
    activeSchemes: 134,
    updatedToday: 8,
    subsidiesCount: 22,
    featuredScheme: "Maharashtra PSI Scheme (Package Scheme of Incentives)",
    source: "Industries Department, Govt of Maharashtra (maharashtra.gov.in)",
    highlights: ["Interest Subsidy up to 5%", "Electricity Duty Exemption for 7 yrs", "100% SGST Reimbursement"],
  },
  Gujarat: {
    activeSchemes: 72,
    updatedToday: 4,
    subsidiesCount: 18,
    featuredScheme: "Gujarat Industrial Policy MSME Assistance",
    source: "Industries Commissionerate, Govt of Gujarat (ic.gujarat.gov.in)",
    highlights: ["Capital Investment Subsidy up to ₹35 Lakh", "Interest Subvention 7%", "Patent & Quality Subsidy"],
  },
  "Tamil Nadu": {
    activeSchemes: 78,
    updatedToday: 5,
    subsidiesCount: 15,
    featuredScheme: "Tamil Nadu NEEDS & Capital Subsidy Scheme",
    source: "MSME Department, Govt of Tamil Nadu (msme.tn.gov.in)",
    highlights: ["25% Capital Subsidy up to ₹50 Lakh", "3% Interest Subvention", "Additional 5% for Women"],
  },
  "Uttar Pradesh": {
    activeSchemes: 65,
    updatedToday: 3,
    subsidiesCount: 11,
    featuredScheme: "UP Mukhyamantri Yuva Swarojgar Yojana (MMYSY)",
    source: "MSME & Export Promotion, Govt of UP (diupmsme.upsdc.gov.in)",
    highlights: ["25% Margin Money Subsidy", "ODOP Margin Support", "ZED Certification Reimbursement"],
  },
  Rajasthan: {
    activeSchemes: 54,
    updatedToday: 3,
    subsidiesCount: 9,
    featuredScheme: "Rajasthan RIPS (Investment Promotion Scheme)",
    source: "BIP & MSME Directorate, Govt of Rajasthan (rajasthan.gov.in)",
    highlights: ["Interest Subsidy 5-8%", "75% SGST Reimbursement", "Employment Generation Subsidy"],
  },
};
