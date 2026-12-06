export interface MsmeSummitItem {
  id: string;
  title: string;
  subheading: string;
  category: string;
  categoryBadge: {
    bg: string;
    text: string;
    border: string;
  };
  statusBadge: {
    text: string;
    bg: string;
    textCol: string;
    border: string;
    dot: string;
  };
  date: string;
  time: string;
  location: string;
  venueType: "In-Person" | "Hybrid" | "National Mega Expo";
  organizer: string;
  nodalMinistry: string;
  stallSubsidy: string;
  expectedFootfall: string;
  keyHighlights: string[];
  perks: {
    icon: string;
    title: string;
    desc: string;
  }[];
  overview: string;
  agendaSchedule: {
    time: string;
    topic: string;
    speaker: string;
  }[];
  eligibility: string;
  advisoryNote: string;
}

export const MSME_SUMMITS: MsmeSummitItem[] = [
  {
    id: "summit-national-msme-2026",
    title: "National MSME Conclave & Global Business Summit 2026",
    subheading: "Ministry of MSME & CII • 5,000+ Enterprises & Global Buyers",
    category: "National Conclave",
    categoryBadge: {
      bg: "bg-orange-50",
      text: "text-[#e05626]",
      border: "border-orange-200",
    },
    statusBadge: {
      text: "Registrations Open",
      bg: "bg-emerald-50",
      textCol: "text-emerald-800",
      border: "border-emerald-200",
      dot: "bg-emerald-500",
    },
    date: "18 - 20 Feb 2026",
    time: "09:30 AM - 06:00 PM",
    location: "Bharat Mandapam (IECC), Pragati Maidan, New Delhi",
    venueType: "National Mega Expo",
    organizer: "Confederation of Indian Industry (CII) & Ministry of MSME",
    nodalMinistry: "Ministry of Micro, Small & Medium Enterprises, Govt. of India",
    stallSubsidy: "100% Stall Subsidy for SC/ST/Women • 80% for Micro Units",
    expectedFootfall: "15,000+ B2B Delegates & MSME Founders",
    keyHighlights: [
      "Direct Procurement MoUs with 40+ Central Public Sector Enterprises (CPSEs)",
      "Instant ₹50 Lakh PMEGP & Mudra Loan Sanction Desk by Lead National Banks",
      "Over 250 International B2B Buyer Delegations from UAE, USA, Japan & Germany",
      "Launch of New 2026 Government MSME Technology & Export Incentives",
    ],
    perks: [
      { icon: "🏛", title: "Govt. Subsidized Stalls", desc: "Up to 100% reimbursement under IC Scheme" },
      { icon: "🤝", title: "Buyer-Seller Meets", desc: "Pre-scheduled 1-on-1 business matching sessions" },
      { icon: "💰", title: "On-Spot Bank Sanctions", desc: "Fast-track credit counters from SBI, PNB & SIDBI" },
      { icon: "📜", title: "MoU & Vendor Pass", desc: "Direct GeM Portal & Defense OEM onboarding" },
    ],
    overview: "The National MSME Conclave 2026 is India's premier government-backed summit bringing together policy makers, industry leaders, global procurement heads, and over 5,000 MSME enterprises. Explore joint ventures, technology upgrades, government subsidies, and international buyer linkages under one roof.",
    agendaSchedule: [
      { time: "Day 1 (10:00 AM)", topic: "Inaugural Session & Keynote by Hon'ble Union Minister of MSME", speaker: "Ministry of MSME & Industry Leaders" },
      { time: "Day 1 (02:00 PM)", topic: "B2B Procurement Conclave: PSU Mandate 25% Procurement Quota", speaker: "Chief Procurement Officers (CPSEs)" },
      { time: "Day 2 (11:00 AM)", topic: "Export Credit, CGTMSE Collateral-Free Schemes & Interest Subvention", speaker: "SIDBI & RBI Panel" },
      { time: "Day 3 (03:00 PM)", topic: "National MSME Excellence Awards & High-Value MoU Signing", speaker: "Apex Industry Federation" },
    ],
    eligibility: "Open to all Micro, Small & Medium Enterprises with valid Udyam Registration, startups, exporters, and prospective entrepreneurs.",
    advisoryNote: "Stall allocations with government subsidy are processed on a first-come, first-served basis under the Ministry of MSME IC Scheme. Early registration is strongly advised.",
  },
  {
    id: "summit-buyer-seller-mumbai",
    title: "India MSME Export Growth & Buyer-Seller Mega Summit",
    subheading: "Export Promotion Council & Ministry of Commerce • Mumbai",
    category: "Global Trade Meet",
    categoryBadge: {
      bg: "bg-blue-50",
      text: "text-blue-700",
      border: "border-blue-200",
    },
    statusBadge: {
      text: "Govt Subsidized Passes",
      bg: "bg-blue-50",
      textCol: "text-blue-800",
      border: "border-blue-200",
      dot: "bg-blue-500",
    },
    date: "26 - 27 Feb 2026",
    time: "10:00 AM - 06:30 PM",
    location: "Jio World Convention Centre, BKC, Mumbai",
    venueType: "In-Person",
    organizer: "Federation of Indian Export Organisations (FIEO) & DGFT",
    nodalMinistry: "Ministry of Commerce & Industry, Govt. of India",
    stallSubsidy: "75% - 100% Market Access Initiative (MAI) Grant",
    expectedFootfall: "8,500+ Exporters, Manufacturers & Sourcing Agents",
    keyHighlights: [
      "Direct B2B linkages with retail chains and distributors across 35 countries",
      "Duty Drawback, RoDTEP & RoSCTL Export Subsidy Assistance Desk",
      "Export Credit Guarantee Corporation (ECGC) Risk Cover Onboarding",
      "Free Container Logistics & Customs Clearance Consultation",
    ],
    perks: [
      { icon: "🌍", title: "Global Buyer Network", desc: "300+ Verified international buyers" },
      { icon: "📑", title: "Export License Desk", desc: "Same-day IEC & RCMC verification" },
      { icon: "💸", title: "Duty Drawback Aid", desc: "Claim maximum export incentives" },
      { icon: "🚢", title: "Freight Rebates", desc: "Govt. logistics subsidy guidance" },
    ],
    overview: "Designed specifically for Indian MSMEs aiming to expand exports globally. Connect with verified foreign buyers, access export finance subsidies, and learn how to leverage free trade agreements (FTAs) for zero-duty European and Gulf exports.",
    agendaSchedule: [
      { time: "10:30 AM", topic: "Tapping High-Margin Markets in GCC, ASEAN & North America", speaker: "DGFT Export Commissioners" },
      { time: "01:30 PM", topic: "1-on-1 Pre-Scheduled Global Buyer Meetings", speaker: "International Trade Delegations" },
      { time: "04:30 PM", topic: "Packaging, International Certifications & Testing Grants", speaker: "Export Inspection Council (EIC)" },
    ],
    eligibility: "Manufacturing units, handicraft clusters, agro-food processors, engineering goods manufacturers, and emerging exporters.",
    advisoryNote: "Delegates receive priority pre-scheduling for B2B buyer meetings upon providing product catalog and HS Codes during registration.",
  },
  {
    id: "summit-tech-zed-hyderabad",
    title: "Viksit Bharat MSME Tech & AI Innovation Summit",
    subheading: "Digital Transformation, ZED Certification & Industry 4.0 Grants",
    category: "Technology & Grants",
    categoryBadge: {
      bg: "bg-purple-50",
      text: "text-purple-700",
      border: "border-purple-200",
    },
    statusBadge: {
      text: "₹5 Lakh Grant Available",
      bg: "bg-purple-50",
      textCol: "text-purple-800",
      border: "border-purple-200",
      dot: "bg-purple-500",
    },
    date: "05 - 06 Mar 2026",
    time: "09:00 AM - 05:30 PM",
    location: "HITEX Exhibition Center, Hitec City, Hyderabad",
    venueType: "Hybrid",
    organizer: "Quality Council of India (QCI) & Ministry of Electronics and IT (MeitY)",
    nodalMinistry: "Ministry of MSME & MeitY, Govt. of India",
    stallSubsidy: "Up to ₹5 Lakhs Tech Upgrade & Cloud Credit Vouchers",
    expectedFootfall: "10,000+ Tech Pioneers & SME Owners",
    keyHighlights: [
      "Zero Effect Zero Defect (ZED) Gold/Diamond Certification Subsidy (up to 80%)",
      "Free Cloud Credits worth ₹2,50,000 for manufacturing enterprise software",
      "Automation, ERP and AI Implementation Masterclasses for Factories",
      "Intellectual Property Rights (IPR) 50% Patent Reimbursement Desk",
    ],
    perks: [
      { icon: "⚡", title: "ZED Subsidies", desc: "Up to 80% subsidy on Quality certification" },
      { icon: "🤖", title: "AI Automation Kit", desc: "Free workflow assessment by experts" },
      { icon: "💻", title: "Tech Grant Vouchers", desc: "Govt credit for ERP & CRM licenses" },
      { icon: "🔒", title: "Patent Filing Aid", desc: "50% Govt reimbursement on patents & TM" },
    ],
    overview: "Accelerate your factory and office into a high-productivity smart enterprise. Learn how to claim government grants for ERP, CNC automation, ZED certification, and AI-driven inventory management.",
    agendaSchedule: [
      { time: "09:30 AM", topic: "ZED Certification Scheme: How to Claim 80% Govt Reimbursement", speaker: "Quality Council of India" },
      { time: "12:00 PM", topic: "Implementing AI in MSME Inventory, Supply Chain & Accounting", speaker: "Leading AI & Tech CTOs" },
      { time: "03:30 PM", topic: "MSME Champion Scheme: Technology Upgrade & IPR Grants", speaker: "Ministry of MSME Directors" },
    ],
    eligibility: "All manufacturing and service MSMEs looking to upgrade digital infrastructure, quality certifications, or ERP tools.",
    advisoryNote: "Free ZED readiness audits are conducted on-site for registered delegates during summit exhibition hours.",
  },
  {
    id: "summit-women-standup-bengaluru",
    title: "National Women MSME Entrepreneurship Conclave",
    subheading: "Stand-Up India, CGTMSE Priority Lending & Venture Capital Summit",
    category: "Women & SC/ST",
    categoryBadge: {
      bg: "bg-pink-50",
      text: "text-pink-700",
      border: "border-pink-200",
    },
    statusBadge: {
      text: "35% Subsidy Desk Active",
      bg: "bg-amber-50",
      textCol: "text-amber-800",
      border: "border-amber-200",
      dot: "bg-amber-500",
    },
    date: "12 Mar 2026",
    time: "09:30 AM - 06:00 PM",
    location: "Palace Grounds, Main Arena, Bengaluru",
    venueType: "In-Person",
    organizer: "SIDBI, NITI Aayog Women Entrepreneurship Platform & Growthora",
    nodalMinistry: "Ministry of Finance & Ministry of MSME",
    stallSubsidy: "100% Free Stalls for Women-Led MSMEs",
    expectedFootfall: "6,000+ Women Founders & Investors",
    keyHighlights: [
      "Spot Sanction Camp for ₹10 Lakhs to ₹1 Crore Stand-Up India Loans",
      "PMEGP 35% Capital Subsidy Application Desk for Women Entrepreneurs",
      "Angel & VC Pitching Arena for scalable consumer & manufacturing startups",
      "Free 1-Year Mentorship and Legal Compliance Handholding",
    ],
    perks: [
      { icon: "👩‍💼", title: "Exclusive 35% Subsidy", desc: "Special category margin money claim" },
      { icon: "💳", title: "Stand-Up India Desk", desc: "Collateral-free greenfield loans up to ₹1 Cr" },
      { icon: "📈", title: "VC Pitch Arena", desc: "Direct access to seed and growth funds" },
      { icon: "🛡", title: "Legal & IP Shield", desc: "Complimentary trademark and contract kits" },
    ],
    overview: "An empowering national platform dedicated to accelerating women-led enterprises. Benefit from priority credit allocations, government seed funding, dedicated bank officers for DPR approval, and direct mentorship from India's top women business icons.",
    agendaSchedule: [
      { time: "10:00 AM", topic: "Unlocking ₹1 Crore Greenfield Capital under Stand-Up India", speaker: "SIDBI General Managers" },
      { time: "01:00 PM", topic: "PMEGP Special Category Subsidy Matrix (Rural vs Urban)", speaker: "KVIC Nodal Officers" },
      { time: "03:30 PM", topic: "Venture Capital Pitching: 20 Curated Women Startups Pitch to Top VCs", speaker: "Leading Seed Funds" },
    ],
    eligibility: "Women entrepreneurs, sole proprietorships with >51% female equity, SC/ST business owners, and new startup founders.",
    advisoryNote: "Carry your Project DPR and KYC documents to participate in the on-spot loan sanction camps.",
  },
  {
    id: "summit-green-esg-giftcity",
    title: "Green MSME & ESG Sustainable Manufacturing Summit",
    subheading: "Renewable Energy Subsidies, Rooftop Solar & Clean Tech Financing",
    category: "Green Tech",
    categoryBadge: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      border: "border-emerald-200",
    },
    statusBadge: {
      text: "40% Solar Subsidy Desk",
      bg: "bg-emerald-50",
      textCol: "text-emerald-800",
      border: "border-emerald-200",
      dot: "bg-emerald-500",
    },
    date: "18 - 19 Mar 2026",
    time: "10:00 AM - 05:30 PM",
    location: "GIFT City Club & Grand Ballroom, Gandhinagar, Gujarat",
    venueType: "In-Person",
    organizer: "Indian Renewable Energy Development Agency (IREDA) & Bureau of Energy Efficiency",
    nodalMinistry: "Ministry of New and Renewable Energy & Ministry of MSME",
    stallSubsidy: "Up to 40% Capital Subsidy on Clean Energy Upgrades",
    expectedFootfall: "5,000+ Factory Owners & Energy Consultants",
    keyHighlights: [
      "Direct 40% Govt. Subsidy on Industrial Rooftop Solar Installations",
      "Effluent Treatment Plants (ETP) & Zero Liquid Discharge (ZLD) Capital Grants",
      "Low-Interest 6.5% Green Financing Facilities by SIDBI & IREDA",
      "Carbon Credit Verification & Monetization Workshop for MSMEs",
    ],
    perks: [
      { icon: "☀️", title: "40% Solar Subsidy", desc: "Cut electricity bills by up to 70%" },
      { icon: "🌿", title: "6.5% Green Loan", desc: "Concessional term loans for clean tech" },
      { icon: "♻️", title: "ETP & ZLD Grants", desc: "State pollution board clearance aid" },
      { icon: "🪙", title: "Carbon Credits", desc: "Earn annual revenue from energy savings" },
    ],
    overview: "Transition your manufacturing unit into an energy-efficient, eco-friendly green factory. Claim massive government subsidies for solar rooftop plants, waste heat recovery, and energy-saving machinery.",
    agendaSchedule: [
      { time: "10:30 AM", topic: "Rooftop Solar & Net Metering Subsidies for Industrial Units", speaker: "Ministry of MNRE Directors" },
      { time: "02:00 PM", topic: "SIDBI 4E (End-to-End Energy Efficiency) Concessional Loan Scheme", speaker: "SIDBI Green Energy Wing" },
      { time: "04:15 PM", topic: "Obtaining State Pollution Control Board Clearances (CTE/CTO)", speaker: "Pollution Control Board Experts" },
    ],
    eligibility: "Textile mills, chemical units, food processing plants, plastics manufacturers, foundries, and all energy-intensive factories.",
    advisoryNote: "Bring your last 3 electricity bills for an on-spot Solar Feasibility & ROI report generated by certified energy auditors.",
  },
  {
    id: "summit-defense-aerospace-coimbatore",
    title: "Defense & Aerospace MSME Vendor Development Summit",
    subheading: "Department of Defense Production & Make in India Corridor",
    category: "Defense & Aerospace",
    categoryBadge: {
      bg: "bg-slate-100",
      text: "text-slate-800",
      border: "border-slate-300",
    },
    statusBadge: {
      text: "PSU Vendor MoUs",
      bg: "bg-slate-100",
      textCol: "text-slate-900",
      border: "border-slate-300",
      dot: "bg-slate-700",
    },
    date: "24 - 25 Mar 2026",
    time: "09:30 AM - 06:00 PM",
    location: "CODISSIA Trade Fair Complex, Coimbatore, Tamil Nadu",
    venueType: "National Mega Expo",
    organizer: "Tamil Nadu Defense Industrial Corridor & Ministry of Defense",
    nodalMinistry: "Department of Defense Production, Ministry of Defense",
    stallSubsidy: "100% Subsidized Pavilions for Registered MSME Vendors",
    expectedFootfall: "7,000+ Precision Engineering & Defense Vendors",
    keyHighlights: [
      "Direct Vendor Registration with HAL, BEL, DRDO, BDL & Ordnance Factories",
      "Testing Facility Subsidies (up to 75% reimbursement at defense labs)",
      "Defense Offset Contracts & Indigenization Portal (SRIJAN) Onboarding",
      "Advanced Quality & AS9100 Aerospace Certification Grants",
    ],
    perks: [
      { icon: "🛡", title: "Direct PSU Vendor ID", desc: "Fast-track onboarding for defense tenders" },
      { icon: "🔬", title: "75% Testing Subsidy", desc: "DRDO & NABL accredited lab access" },
      { icon: "✈️", title: "AS9100 Grants", desc: "Govt. subsidy for aerospace standards" },
      { icon: "📜", title: "SRIJAN Onboarding", desc: "Access 10,000+ indigenization items" },
    ],
    overview: "A national initiative to integrate precision engineering, electronics, and composites MSMEs into India's booming defense and aerospace supply chains under the Atmanirbhar Bharat defense indigenization mandate.",
    agendaSchedule: [
      { time: "10:00 AM", topic: "Keynote: Indigenization of 5,000+ Defense Components by 2028", speaker: "Department of Defense Production" },
      { time: "01:30 PM", topic: "Vendor Development & Quality Criteria for HAL, DRDO and BEL", speaker: "PSU Quality Assurance Heads" },
      { time: "04:00 PM", topic: "Defense Innovation for Excellence (iDEX) Grants of up to ₹1.5 Crore", speaker: "iDEX Program Officers" },
    ],
    eligibility: "Precision machining, CNC shops, casting & forging units, electronics PCB manufacturers, wire harnesses, and software vendors.",
    advisoryNote: "Pre-register your machinery list and tolerance specifications to participate in closed-door vendor buyer matching.",
  },
];
