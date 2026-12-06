export interface DashboardScheme {
  slug: string;
  name: string;
  tag: string;
  about: string;
  fundingOrg: string;
  deadline: string;
  focus: string[];
  state: string;
  fundType: string;
  reservation: string;
  portalLink: string;
  documents: string[];
}

export const DASHBOARD_SCHEMES: DashboardScheme[] = [
  {
    "slug": "young-innovators-grant",
    "name": "Young Innovators Grant",
    "tag": "Grant",
    "about": "Private Investor scheme run by Zerodha. Open pan-India. - Up To INR 20 Lakh Grant",
    "fundingOrg": "Zerodha",
    "deadline": "Rolling basis",
    "focus": [
      "All Sectors"
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "WTFund | All Things WTF",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "medtech-innovations",
    "name": "MEDTECH INNOVATIONS",
    "tag": "Grant",
    "about": "Government Authorized Incubator Scheme run by MEDIVALLEY INCUBATION COUNCIL Visakhapatnam. Open pan-India. - For less than ₹ 10 Lakhs of support, (as a grant)",
    "fundingOrg": "MEDIVALLEY INCUBATION COUNCIL Visakhapatnam",
    "deadline": "Rolling basis",
    "focus": [
      "MedTech"
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://www.medivalley-aic.in/medtech-innovation-call-2023-medical-devices-healthcare-domain/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "msme-design",
    "name": "MSME Design",
    "tag": "Grant",
    "about": "Government Scheme run by Ministry of Micro, Small & Medium Enterprises, Govt of India. Open pan-India. - MSME, 75% (Micro) and 60% (Small & Medium) of the total project cost",
    "fundingOrg": "Ministry of Micro, Small & Medium Enterprises, Govt of India",
    "deadline": "Rolling basis",
    "focus": [
      "Product design in the sectors listed below:",
      "Agriculture",
      "Electrical",
      "Mechanical",
      "Electronics",
      "Toys",
      "Others"
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://innovative.msme.gov.in/Home/Index",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "tide-20",
    "name": "TIDE 2.0",
    "tag": "Grant",
    "about": "Government Scheme run by MeitY: Ministry of Electronics and Information Technology. Open pan-India. - Non-refundable Grant up to INR 7 Lakh",
    "fundingOrg": "MeitY: Ministry of Electronics and Information Technology",
    "deadline": "Rolling basis",
    "focus": [
      "ICT",
      "Agri-Tech/Food-Tech",
      "Social Impact",
      "Health-Tech",
      "Green Energy",
      "Fintech",
      "Women-Led",
      "Deep-Tech",
      "Ed-Tech",
      "SaaS",
      "Infrastructure  & Transportation",
      "Clean-Teach",
      "EV"
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://msh.meity.gov.in/schemes/tide",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "funding-support-guj",
    "name": "Funding Support (Guj)",
    "tag": "Grant",
    "about": "Government Authorized Incubator Scheme run by GUIITAR Council. Open to applicants in Gujarat Only. - Grant support: Up to ₹30 lakh",
    "fundingOrg": "GUIITAR Council",
    "deadline": "Rolling basis",
    "focus": [
      "All Sector"
    ],
    "state": "Gujarat Only",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://www.guiitarstartupcouncil.org/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "seed-fund-hr",
    "name": "Seed Fund (HR)",
    "tag": "Grant",
    "about": "Government Scheme run by Haryana Govt. Open to applicants in Haryana. - Seed Funding: Non Refundable Grant up to INR 10 Lakh .",
    "fundingOrg": "Haryana Govt",
    "deadline": "Rolling Basis",
    "focus": [
      "All sectors"
    ],
    "state": "Haryana",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://startupharyana.gov.in/assets/images/pdf/Startup-Seed-Funding-Scheme.pdf",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "seed-fund-br",
    "name": "Seed Fund (BR)",
    "tag": "Grant",
    "about": "Government Scheme run by Department Of Industries, Govt. Of Bihar. Open to applicants in Bihar. - Seed Funding: Up to INR 10 Lakhs per Start-up as an interest-free loan for 10 years.",
    "fundingOrg": "Department Of Industries, Govt. Of Bihar",
    "deadline": "Rolling Basis",
    "focus": [
      "All Sector"
    ],
    "state": "Bihar",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://startup.bihar.gov.in/static/media/Bihar%20Start%20Up%20Policy%202022%20-%20English.819a44b43dd8fb4ddf0d.pdf",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "ivp-tn",
    "name": "IVP (TN)",
    "tag": "Grant",
    "about": "Government Funding run by Government of Tamil Nadu. Open to applicants in Tamil Nadu. - Voucher A: Grant upto Rs. 2 lakhs for converting the Idea into a working Prototype",
    "fundingOrg": "Government of Tamil Nadu",
    "deadline": "Rolling basis",
    "focus": [
      "Agriculture",
      "Environment",
      "Energy",
      "Horticulture",
      "Veterinary",
      "Fisheries",
      "Engineering",
      "Waste Management",
      "Health",
      "Automobiles",
      "Nanotechnology",
      "Electronics",
      "Deep Technology",
      "Etc"
    ],
    "state": "Tamil Nadu",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://www.editn.in/IVPmain.html",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "ngo-elevation-program",
    "name": "NGO Elevation Program",
    "tag": "Grant",
    "about": "Global funding organizer Scheme run by Avery Dennison Foundation (ADF). Open pan-India. - Grant up to ₹ 80 Lakh",
    "fundingOrg": "Avery Dennison Foundation (ADF)",
    "deadline": "Rolling basis",
    "focus": [
      "Education Access",
      "Environmental Sustainability",
      "Secure Livelihoods"
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://www.averydennison.com/en/home/company/avery-dennison-foundation/grantmaking.html#grantmaking",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "nidhi-prayas",
    "name": "Nidhi Prayas",
    "tag": "Grant",
    "about": "Government Authorised business incubator Scheme run by Department of Science & Technology (DST). Open pan-India. - Grant-in-Aid : Up to 10 lakhs product development grant for 12 months",
    "fundingOrg": "Department of Science & Technology (DST)",
    "deadline": "Rolling basis",
    "focus": [
      "Healthcare",
      "Manufacturing",
      "Agriculture",
      "Energy",
      "IoT",
      "Cleantech",
      "Other Technology Areas"
    ],
    "state": "PAN India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://www.nidhi-prayas.org/#parentVerticalTab11",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "srujan---2025",
    "name": "SRUJAN - 2025",
    "tag": "Grant",
    "about": "Government Authorised business incubator Scheme run by Gujarat Livelihood Promotion Company (GLPC). Open to applicants in Gujarat based funding opportunity. - Non-refundable Grant of ₹ 2.5 to 10 Lakh",
    "fundingOrg": "Gujarat Livelihood Promotion Company (GLPC)",
    "deadline": "Rolling basis",
    "focus": [
      "All sectors"
    ],
    "state": "Gujarat based funding opportunity",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://ihubgujarat.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "innovation-grant",
    "name": "Innovation Grant",
    "tag": "Grant",
    "about": "Government Scheme run by Govt of Kerala, Kerala Technology Startup Policy. Open pan-India. - 1. Idea Grant: Grant of upto INR 3 lakhs.",
    "fundingOrg": "Govt of Kerala, Kerala Technology Startup Policy",
    "deadline": "Rolling basis",
    "focus": [
      "Sector Agnostics"
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://grants.startupmission.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "drdo-technology-development-fund-tdf",
    "name": "DRDO Technology Development Fund (TDF)",
    "tag": "Grant",
    "about": "Government of India scheme run by DRDO (Defence Research & Development Organisation), Ministry of Defence, Govt. of India. Open pan-India. - Grant-in-aid up to ₹10 Cr (90% of project cost)",
    "fundingOrg": "DRDO (Defence Research & Development Organisation), Ministry of Defence, Govt. of India",
    "deadline": "Ongoing (rolling)",
    "focus": [
      "Deep-Tech & AI",
      "Defence & Aerospace"
    ],
    "state": "pan india",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://tdf.drdo.gov.in",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "stpi-grants",
    "name": "STPI Grants",
    "tag": "Grant",
    "about": "Government of India scheme run by Software Technology Parks of India (STPI), MeitY, Govt. of India. Open pan-India. - Seed funding up to ₹25 lakhs per startup",
    "fundingOrg": "Software Technology Parks of India (STPI), MeitY, Govt. of India",
    "deadline": "Ongoing (rolling)",
    "focus": [
      "Electronics",
      "FinTech",
      "Healthcare",
      "Information Technology"
    ],
    "state": "pan india",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://stpi.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "act",
    "name": "ACT",
    "tag": "Grant",
    "about": "Grant programme run by ACT (A Collective of Indian entrepreneurs, VCs & startups). Open pan-India. - Grant Support: Approx. ₹1.5 Crore (final amount subject to investment committee decisions, varying by vertical and solution).",
    "fundingOrg": "ACT (A Collective of Indian entrepreneurs, VCs & startups)",
    "deadline": "Rolling basis",
    "focus": [
      "Education, Environment, Health, Women Empowerment"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://actgrants.in/get_involved_with_act/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "istart-rajasthan-startup-grant-scheme",
    "name": "iSTART Rajasthan - Startup Grant Scheme",
    "tag": "Grant",
    "about": "Grant (Non-refundable support) run by Department of Information Technology & Communication (DoIT&C), Government of Rajasthan. Open to applicants in Rajasthan State. - Seed funding up to ₹10 lakh (Prototype stage) <br>  Scale-up grant up to ₹25 lakh (Early traction stage) <br>  Incubation, mentorship, and cloud credits",
    "fundingOrg": "Department of Information Technology & Communication (DoIT&C), Government of Rajasthan",
    "deadline": "Rolling basis",
    "focus": [
      "All innovation-driven sectors - AgriTech, HealthTech, EdTech, FinTech, Food Processing, Women-led Startups, etc"
    ],
    "state": "Rajasthan State",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://istart.rajasthan.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "google-for-startups-fund",
    "name": "Google for Startups Fund",
    "tag": "Grant",
    "about": "Grant/Equity run by Google. Open pan-India. - $100K-$500K funding( Approx Upto 5 Cr )",
    "fundingOrg": "Google",
    "deadline": "Rolling",
    "focus": [
      "AI, SaaS, Tech"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://docs.google.com/forms/d/e/1FAIpQLSfCIHArD8SMsb2_D27Q_p2ixy2imfU1MNPBWrrPE0ujLrK3Qg/viewform",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "gates-foundation-grant",
    "name": "Gates Foundation Grant",
    "tag": "Grant",
    "about": "Private Investor Scheme run by Gates Foundation. Open pan-India. - $100K-$1M+ funding ( Upto 10 Cr )",
    "fundingOrg": "Gates Foundation",
    "deadline": "Rolling basis",
    "focus": [
      "Education, Healthcare, Agriculture"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://submit.gatesfoundation.org/acc/r/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "nidhi-prayas-20",
    "name": "NIDHI PRAYAS 2.0",
    "tag": "Grant",
    "about": "Government Grant + Incubation + Prototype Support run by Department of Science & Technology, Government of India; Program Management Unit: SINE, IIT Bombay. Open pan-India. - For Incubators: Prototype grant up to ₹2 Cr for PRAYAS Centres and up to ₹4 Cr for Advance PRAYAS Centres. Fab Lab support up to ₹1.5 Cr. For Innovators: Grant support up to ₹20 Lakh through PC and up to ₹40 Lakh through APC for deep-tech/advanced prototypes.",
    "fundingOrg": "Department of Science & Technology, Government of India; Program Management Unit: SINE, IIT Bombay",
    "deadline": "19 Jun 2026",
    "focus": [
      "Deep Tech, Technology Innovation, Grassroots Innovation, Prototype Development, Scalable Solutions, Societal Impact Innovations"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://nidhi-prayas.org/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "dbs-foundation-grant-programme",
    "name": "DBS Foundation Grant Programme",
    "tag": "Grant",
    "about": "Grant / Non-refundable Support run by DBS Foundation. Open pan-India. - Grant support up to SGD 250,000 along with mentorship, capacity-building, banking support, ecosystem access, funder connections, and exposure to amplify business impact.",
    "fundingOrg": "DBS Foundation",
    "deadline": "13 Jul 2026",
    "focus": [
      "Social Impact, Healthcare, Nutrition, Education, Mental Health, Community Development, Financial Inclusion, Employability, Digital Literacy, Skill Development, Ageing & Elderly Care Solutions"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://go.dbs.com/4dXJnkH",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "women-startup-program-nsrcel",
    "name": "Women Startup Program (NSRCEL)",
    "tag": "Grant",
    "about": "Grant + Incubation run by IIM Bangalore. Open to applicants in Women-led startup. - ₹10L - ₹30L support + incubation",
    "fundingOrg": "IIM Bangalore",
    "deadline": "Ongoing",
    "focus": [
      "Tech, D2C, Services"
    ],
    "state": "Women-led startup",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://nsrcel.org/10000-women/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "herstart-accelerator",
    "name": "herSTART Accelerator",
    "tag": "Grant",
    "about": "Grant run by Gujarat Startup Mission. Open to applicants in Women Startup. - Up to ₹20L support",
    "fundingOrg": "Gujarat Startup Mission",
    "deadline": "Program based",
    "focus": [
      "Technology, Consumer Products"
    ],
    "state": "Women Startup",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://startup.gujarat.gov.in",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "women-entrepreneur-quest-weq",
    "name": "Women Entrepreneur Quest (WEQ)",
    "tag": "Grant",
    "about": "Grant run by TiE. Open to applicants in Women startup. - ₹5L - ₹10L grant",
    "fundingOrg": "TiE",
    "deadline": "Program based",
    "focus": [
      "Tech / Innovation"
    ],
    "state": "Women startup",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://tie.org/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "act-for-women",
    "name": "ACT For Women",
    "tag": "Grant",
    "about": "Grant (Non-refundable support) run by ACT (A Collective of Indian entrepreneurs, VCs & startups). Open pan-India. - Grant Support: Approx. ₹1.5 Crore (final amount subject to investment committee decisions, varying by vertical and solution).",
    "fundingOrg": "ACT (A Collective of Indian entrepreneurs, VCs & startups)",
    "deadline": "Rolling basis",
    "focus": [
      "Education, Environment, Health, Women Empowerment"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://actgrants.in/act-for-women/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "tie-women-global-program",
    "name": "TiE Women Global Program",
    "tag": "Grant",
    "about": "Grant (Non-refundable support) run by TiE Global. Open pan-India. - Equity-free cash prizes up to $100K+/ Upto 1 Crore, global mentorship, investor access, international exposure",
    "fundingOrg": "TiE Global",
    "deadline": "25/06/2026,",
    "focus": [
      "Women-led startups across sectors"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://tiewomen.pitchday.pro/events/1710/companies/add",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "rkvy-raftaar",
    "name": "RKVY RAFTAAR -",
    "tag": "Grant",
    "about": "Government grant scheme run by KRISHIK Agri-Business Incubator, UAS Dharwad under RKVY-RAFTAAR / Ministry of Agriculture & Farmers Welfare, Govt. of India. Open pan-India. - Grant-in-aid support up to ₹25 Lakhs for startup scaling, commercialization, mentoring, incubation support, business development guidance and market linkage.",
    "fundingOrg": "KRISHIK Agri-Business Incubator, UAS Dharwad under RKVY-RAFTAAR / Ministry of Agriculture & Farmers Welfare, Govt. of India",
    "deadline": "30 Jun 2026",
    "focus": [
      "Agriculture, AgriTech, Farm Mechanization, Precision Agriculture, AI/IoT/Drone in Agriculture, Supply Chain & Agri Logistics, Post-Harvest, Food Technology, Value Addition, Waste to Wealth, Green Energy, Animal Husbandry, Fisheries, Sericulture, Agri Fintech, Biotechnology, Natural Resource Management."
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://krishik-abiuasd.org/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "infosys-foundation-grant",
    "name": "Infosys Foundation_Grant",
    "tag": "Grant",
    "about": "Private Investor Scheme run by Infosys Foundation. Open pan-India. - Supports projects in education, healthcare, arts & culture; Grant amounts vary based on project scope.",
    "fundingOrg": "Infosys Foundation",
    "deadline": "Rolling",
    "focus": [
      "Education, Rural Development, Healthcare, Women"
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://www.infosys.org/infosys-foundation/initiatives/women-empowerment.html",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "azim-premji-foundation-grant-opportunity-for-ngos",
    "name": "Azim Premji Foundation Grant Opportunity for NGOs",
    "tag": "Grant",
    "about": "Private Investor Scheme run by Azim Premji Foundation. Open pan-India. - ₹0.02 Cr to ₹10+ Cr grant amount. Multi-year support (1-10 years, typically 3-5 years).",
    "fundingOrg": "Azim Premji Foundation",
    "deadline": "Rolling",
    "focus": [
      "Education Equity, Health & Nutrition, Livelihood & Skill Development, Women’s Safety & Empowerment, Disability Inclusion, Children at Risk, Support for Adivasi, marginal farmers, waste pickers, elderly, informal workers."
    ],
    "state": "Pan India",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://azimpremjifoundation.org/apply-for-a-grant/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "act-grant-for-ngo",
    "name": "ACT GRANT FOR NGO",
    "tag": "Grant",
    "about": "Private Investor Scheme run by ACT (A Collective of Indian entrepreneurs, VCs & startups). Open pan-India. - Grant Support: Approx. ₹1.5 Crore (final amount subject to investment committee decisions, varying by vertical and solution).",
    "fundingOrg": "ACT (A Collective of Indian entrepreneurs, VCs & startups)",
    "deadline": "Rolling basis",
    "focus": [
      "Education, Environment, Health, Women Empowerment"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://actgrants.in/get_involved_with_act/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "venture-fund",
    "name": "Venture Fund",
    "tag": "Equity",
    "about": "Govt body + Private investor joint venture run by IDBI Capital, Maharashtra State Innovation Society and Department Skills, Employment, Entrepreneurship and Innovation (Govt. of Maharashtra). Open to applicants in Maharashtra. - Equity based investment up to ₹ 5 Cr",
    "fundingOrg": "IDBI Capital, Maharashtra State Innovation Society and Department Skills, Employment, Entrepreneurship and Innovation (Govt. of Maharashtra)",
    "deadline": "Rolling basis",
    "focus": [
      "Health Care, Cyber Security",
      "Agriculture, Clean Energy",
      "Waste & Water Management",
      "Smart Infrastructure & Mobility",
      "Education, Skill Development, Fintech",
      "Other Sectors where Govt. of Maharashtra sees relevance"
    ],
    "state": "Maharashtra",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://idbicapital.com/aif/Maharashtra-Innovation-And-Technological-Development-Fund.html",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "cutting-edge-inception",
    "name": "Cutting-Edge Inception",
    "tag": "Equity",
    "about": "Private Investor Scheme run by NVIDIA. Open pan-India. - Expertise",
    "fundingOrg": "NVIDIA",
    "deadline": "Rolling basis",
    "focus": [
      "AI, ML, deep learning, data science, HPC, networking, graphics, AR/VR, and gaming and any other IT, IOT, AI powered solutions where CPU, DPU & NVIDIA play a vital role"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://www.nvidia.com/en-in/startups/?deeplink=expertise-faq--4",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "leap-fund",
    "name": "Leap Fund",
    "tag": "Equity",
    "about": "Government Authorized Incubator Scheme run by BIRAC and Govt Authorized INCUBATORS. Open pan-India. - Investment of up to INR 1 Cr",
    "fundingOrg": "BIRAC and Govt Authorized INCUBATORS",
    "deadline": "Rolling basis",
    "focus": [
      "Biotech in Agri, Health, Energy, Environment and other Emerging areas"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://www.birac.nic.in/webcontent/1616486900_leap_fund_guidelines.pdf",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "vc-fund-ka",
    "name": "VC Fund (KA)",
    "tag": "Equity",
    "about": "Private Investor Scheme run by Kitven Fund. Open to applicants in Karnataka Only. - Fund Type A",
    "fundingOrg": "Kitven Fund",
    "deadline": "Rolling basis",
    "focus": [
      "Fund Type A",
      "Animation, visual effects, Gaming, Comics, Media, Original IP Content and such other allied sectors",
      "Fund Type B",
      "AI, ML, MedTech, EV",
      "Other Disruptive Technologies"
    ],
    "state": "Karnataka Only",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "http://www.kitven.in/application-form",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "horizon-fund",
    "name": "Horizon Fund",
    "tag": "Equity",
    "about": "Private Investor Scheme run by Pedal Start and Faad (Angel & VC). Open pan-India. - Initial investment of USD 100,000",
    "fundingOrg": "Pedal Start and Faad (Angel & VC)",
    "deadline": "Rolling basis",
    "focus": [
      "All Sectors"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://docs.google.com/forms/d/e/1FAIpQLSd03xZBSCDiE7Oxe7QGYboVok8tDn-odqC0y7VWoeCWVpLlhQ/viewform",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "equity-linked-seed-fund",
    "name": "Equity Linked Seed Fund",
    "tag": "Equity",
    "about": "Government Authorized Incubator Scheme run by BIRAC and Govt Authorized INCUBATORS. Open pan-India. - Investment of up to INR 30 Lakhs",
    "fundingOrg": "BIRAC and Govt Authorized INCUBATORS",
    "deadline": "Rolling basis",
    "focus": [
      "Biotech in agri, health, energy, environment and other emerging areas"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://www.birac.nic.in/webcontent/1616486925_seed_fund_Guidelines.pdf",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "evolve-tech-funding-20",
    "name": "Evolve-Tech Funding 2.0",
    "tag": "Equity",
    "about": "Private Investor Scheme run by EvolveX Accelerator. Open pan-India. - This program typically invests up to $30K OR (up to ₹ 25 Lakh) in exchange of 5% of Equity.",
    "fundingOrg": "EvolveX Accelerator",
    "deadline": "Rolling basis",
    "focus": [
      "Sector-agnostic"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://evolvexaccelerator.com/our-team/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "fund-for-sc-youth-20",
    "name": "Fund for SC Youth 2.0",
    "tag": "Equity",
    "about": "Private Investor Scheme run by Sathyabama. Open pan-India. - Financial Support: Up to ₹30 Lakhs through equity funding.",
    "fundingOrg": "Sathyabama",
    "deadline": "Yet to announce",
    "focus": [
      "Ø  Social innovation and impact-driven ventures",
      "Ø  Technology-based solutions in sectors like:",
      "Healthcare",
      "Agriculture",
      "Education",
      "Environment",
      "Rural development",
      "Financial inclusion",
      "Smart technologies"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://www.sathyabama.ac.in/SeedFunding",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "omnivore-vc",
    "name": "Omnivore VC",
    "tag": "Equity",
    "about": "Equity run by Omnivore. Open pan-India. - ₹3 Cr - ₹20 Cr investment",
    "fundingOrg": "Omnivore",
    "deadline": "30/06/2026",
    "focus": [
      "AgriTech, Rural Tech"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://omnivore.vc/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "avaana-capital",
    "name": "Avaana Capital",
    "tag": "Equity",
    "about": "Equity run by Avaana Capital. Open pan-India. - ₹2 Cr - ₹10 Cr funding",
    "fundingOrg": "Avaana Capital",
    "deadline": "30/06/2027",
    "focus": [
      "Climate, AgriTech, Sustainability"
    ],
    "state": "Pan India",
    "fundType": "Equity",
    "reservation": "General",
    "portalLink": "https://avaanacapital.com/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "g-initiate-capital",
    "name": "G-Initiate Capital",
    "tag": "Grant/Equity/Debt",
    "about": "Private Funding Opportunity run by GVFL Institute. Open pan-India. - Seed Funding: Investment ranging from ₹50 Lakhs to ₹3 Crores.",
    "fundingOrg": "GVFL Institute",
    "deadline": "29 Jun 2026",
    "focus": [
      "GVFL's Prarambh fund is sector-agnostic, aiming to support a diverse range of innovative startups across various industries. However, emphasis is placed on ventures that demonstrate:",
      "Innovative Solutions: Unique value propositions or technologies.",
      "Market Potential: Addressing significant market needs or gaps.",
      "Sustainable Business Models: Clear revenue generation strategies and scalability."
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://gvfl.com",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "innovscheme-fund",
    "name": "InnovScheme Fund",
    "tag": "Grant/Equity/Debt",
    "about": "Private Funding Opportunity run by GVFL Institute. Open pan-India. - Financial Investment: Funding ranging from ₹5 Crore to ₹20 Crore.",
    "fundingOrg": "GVFL Institute",
    "deadline": "29 Jun 2026",
    "focus": [
      "Innov Scheme Fund focuses on startups that are:",
      "In the growth stage, specifically from Pre-Series A to Series B.",
      "Operating in sectors with high growth potential and innovation.",
      "Looking for strategic partnerships and networking opportunities to scale their operations."
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://gvfl.com/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "corestage-ventures-gujarat",
    "name": "CoreStage Ventures-Gujarat",
    "tag": "Grant/Equity/Debt",
    "about": "Private funding initiative run by GVFL. Open to applicants in Gujarat State. - Financial Support: Investment ranging from ₹25 Lakhs to ₹1.5 Crores.",
    "fundingOrg": "GVFL",
    "deadline": "29 Jun 2026",
    "focus": [
      "While the fund is sector-agnostic, it primarily focuses on:",
      "Technology-driven solutions",
      "Innovations addressing local and global challenges",
      "Startups with a clear value proposition and market potential"
    ],
    "state": "Gujarat State",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://gvfl.com",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "hardvora-startup-program",
    "name": "Hardvora Startup Program",
    "tag": "Grant/Equity/Debt",
    "about": "Government Authorized Incubator Scheme run by AIC - GGSIPU. Open pan-India. - Funding opportunities upto 4Cr.",
    "fundingOrg": "AIC - GGSIPU",
    "deadline": "29 Jun 2026",
    "focus": [
      "Smart Automation",
      "Internet of Things (IoT)",
      "Artificial Intelligence Sensor Technologies",
      "Embedded Systems",
      "Hardware-first products for:",
      "o   Manufacturing",
      "o   Healthcare",
      "o   Logistics",
      "o   Other deeptech and industrial applications"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://aic-ggsipu.org/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "mu-ventures-fund-masters-union",
    "name": "MU Ventures Fund (Masters’ Union)",
    "tag": "Grant/Equity/Debt",
    "about": "Equity-based Venture Fund run by Masters’ Union. Open pan-India. - ₹5 Lakh to ₹50 Lakh funding per startup; access to mentorship, network, and ecosystem support",
    "fundingOrg": "Masters’ Union",
    "deadline": "29 Jun 2026",
    "focus": [
      "Information Technology"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://mastersunion.org/mu-ventures",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "ongc-startup-fund",
    "name": "ONGC Startup Fund",
    "tag": "Grant/Equity/Debt",
    "about": "Proposed AIF / Startup Investment Fund run by ONGC - Oil and Natural Gas Corporation. Open pan-India. - Proposed startup funding support through a ₹200 Cr fund for selected startups. Funding amount may vary based on evaluation, stage, innovation potential, and strategic relevance.",
    "fundingOrg": "ONGC - Oil and Natural Gas Corporation",
    "deadline": "Ongoing",
    "focus": [
      "Energy Startups, AI/ML, DeepTech, Industrial Technology, Clean Energy, Sustainability, Applied R&D"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://startup.ongc.co.in/en/web/ongcstartup",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "fund-for-inclusion",
    "name": "Fund for Inclusion",
    "tag": "Grant/Equity/Debt",
    "about": "Accelerator + incubation + grant/equity support run by IIMA Ventures / Bill & Melinda Gates Foundation & others. Open pan-India. - Funding support ~₹45 L (USD 50,000+), mentorship, market access, investor connect, demo days, cloud credits",
    "fundingOrg": "IIMA Ventures / Bill & Melinda Gates Foundation & others",
    "deadline": "Rolling",
    "focus": [
      "Fintech & Financial Inclusion, Livelihoods & Skilling, Digital Public Infrastructure, Micro‑entrepreneur platforms"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://iimaventures.com/bharat-inclusion-initiative/?",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "deeptech-open-challenge-open-challenge-program-cohort-1",
    "name": "DeepTech Open Challenge / Open Challenge Program Cohort 1",
    "tag": "Grant/Equity/Debt",
    "about": "Incubation + Seed Funding + Mentorship Support run by STPI NERVE CoE, Nagpur / MeitY-backed DeepTech Incubator. Open pan-India. - Seed support up to ₹50 Lakhs, VC/funding agency introductions, GTM workshops, enterprise connects, IPR/legal/accounting support, 10,000 sq. ft. incubation workspace, GPU/AI infrastructure, mentoring and investor-readiness support",
    "fundingOrg": "STPI NERVE CoE, Nagpur / MeitY-backed DeepTech Incubator",
    "deadline": "15 Jul 2026",
    "focus": [
      "AgriTech, HealthTech, Forestry & Environment, Mining, AI and DeepTech sectors"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://sayuj.net/login",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "rdif-fund",
    "name": "RDIF Fund",
    "tag": "Grant/Equity/Debt",
    "about": "Loan / Equity-linked R&D funding support run by Technology Development Board, Department of Science & Technology, Government of India. Open pan-India. - Long-tenure collateral-free loan; funding up to 50% of project requirement; interest approx. 3%-4%; tenure around 12-15 years; equity support may also be available up to 25% of assistance sought from TDB, with remaining as loan",
    "fundingOrg": "Technology Development Board, Department of Science & Technology, Government of India",
    "deadline": "Open Now",
    "focus": [
      "Energy security & climate action, DeepTech, Quantum, Robotics, SpaceTech, AI, Biotechnology, Medical Devices, Digital Economy, Digital Agriculture, Strategic/Atmanirbhar technologies"
    ],
    "state": "PAN INDIA",
    "fundType": "Grant",
    "reservation": "General",
    "portalLink": "https://tdb.gov.in/rdi_slfm",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "start-up-support-scheme-sss",
    "name": "Start up Support Scheme SSS",
    "tag": "Debt/Equity",
    "about": "Government Scheme run by Department of Science & Technology. Open pan-India. - ₹25 Lakh to ₹1 Crore",
    "fundingOrg": "Department of Science & Technology",
    "deadline": "Rolling basis",
    "focus": [
      "Agriculture",
      "Healthcare",
      "Manufacturing",
      "Engineering",
      "IoT",
      "biotechnology",
      "Medical devices",
      "Water",
      "Waste management",
      "Energy",
      "Climate tech",
      "Fintech",
      "etc."
    ],
    "state": "Pan India",
    "fundType": "Debt",
    "reservation": "General",
    "portalLink": "https://www.nstedb.com/NIDHI-Seed-Support-Program-Guidelines.pdf",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "sustainability-sprint",
    "name": "Sustainability Sprint",
    "tag": "Debt/Equity",
    "about": "Government Authorized Incubator Scheme run by IIM Venture Ahmedabad. Open pan-India. - 1) Funding support of up to INR 40 Lakh (Equity/Debt)",
    "fundingOrg": "IIM Venture Ahmedabad",
    "deadline": "Rolling basis",
    "focus": [
      "ClimateTech Solutions",
      "Circular Economy Initiatives"
    ],
    "state": "Pan India",
    "fundType": "Debt",
    "reservation": "General",
    "portalLink": "https://iimaventures.com/programs/india-climatetech-initiative/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "fund-for-agri-mh",
    "name": "Fund for Agri (MH)",
    "tag": "Debt/Equity",
    "about": "Government Authorized NGO + Private Investor Scheme run by MCCIA & Mr Ajinkya Rahane. Open pan-India. - Funding opportunities as per the project/ask (debt/equity, subject to the revenue meeting and to be decided by the evaluating committee)",
    "fundingOrg": "MCCIA & Mr Ajinkya Rahane",
    "deadline": "Rolling basis",
    "focus": [
      "Agri-Tech"
    ],
    "state": "Pan India",
    "fundType": "Debt",
    "reservation": "General",
    "portalLink": "https://www.linkedin.com/posts/mcciapune_agritech-maharashtra-activity-7187768439401287681-Nevs?utm_source=share&utm_medium=member_desktop",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "seed-fund",
    "name": "Seed Fund",
    "tag": "Debt/Equity",
    "about": "Government Scheme run by Department for Promotion of Industry and Internal Trade, Govt of India. Open pan-India. - Up to Rs. 50 Lakh (Debt/Equity based)",
    "fundingOrg": "Department for Promotion of Industry and Internal Trade, Govt of India",
    "deadline": "Rolling basis",
    "focus": [
      "All Sectors"
    ],
    "state": "Pan India",
    "fundType": "Debt",
    "reservation": "General",
    "portalLink": "https://seedfund.startupindia.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "elevate-30-acceleration-program",
    "name": "ELEVATE 3.0 Acceleration Program",
    "tag": "Debt/Equity",
    "about": "Government Authorized NGO + Private Investor Scheme run by AIC-Pinnacle Entrepreneurship Forum. Open pan-India. - Funding opportunities up to ₹10 Cr subject to investor evaluation and startup readiness; pre-seed & seed funding assistance; angel/VC network access; 1:1 mentorship; training workshops; ecosystem events; IPR support and strategic guidance",
    "fundingOrg": "AIC-Pinnacle Entrepreneurship Forum",
    "deadline": "5 Jul 2026",
    "focus": [
      "All Sectors"
    ],
    "state": "Pan India",
    "fundType": "Debt",
    "reservation": "General",
    "portalLink": "https://www.aic-pinnacle.org/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "financial-assistance-for-st-sc-obc",
    "name": "Financial Assistance for ST ,SC & OBC",
    "tag": "Loan",
    "about": "Government Scheme run by Ministry of Social Justice and Empowermentc. Open pan-India. - Loan INR 10 Lakh to ₹ 5 Cr. for SC ST Entrepreneurs Funding Scheme",
    "fundingOrg": "Ministry of Social Justice and Empowermentc",
    "deadline": "Rolling basis",
    "focus": [
      "All Sectors",
      "Non eligible companies:",
      "Trading Company, Liqiuor, Commercial Vehicle, Dealership Businesses, Retailers, Petrol Pumps, School/College/Hospital, etc"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.vcfsc.in/asiim/index.html",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "seed-fund-kl",
    "name": "Seed Fund (KL)",
    "tag": "Loan",
    "about": "Government Scheme run by Govt of Kerala. Open pan-India. - Seed Fund of Rs.15 Lakhs at a subsidised interest rate of 6% per annum for Both Components in Seed Fund (KL).",
    "fundingOrg": "Govt of Kerala",
    "deadline": "Rolling basis",
    "focus": [
      "All Sectors"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://startupmission.kerala.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "prime-minister-mudra-yojna",
    "name": "Prime Minister Mudra Yojna",
    "tag": "Loan",
    "about": "Government Scheme run by Ministry Of Finance. Open pan-India. - Up to ₹ 20 Lakhs Loan",
    "fundingOrg": "Ministry Of Finance",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing and services"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.mudra.org.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "empoweredge-mse-cgtmse",
    "name": "EmpowerEdge MSE (CGTMSE)",
    "tag": "Loan",
    "about": "Government Scheme run by MSME. Open pan-India. - Up to 10 CR Loan",
    "fundingOrg": "MSME",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing and services"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.cgtmse.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "nbfc-non-banking-financial-company",
    "name": "NBFC Non-Banking Financial Company",
    "tag": "Loan",
    "about": "Government Scheme run by MSME. Open pan-India. - Up to 1 Crore (Without Collateral)",
    "fundingOrg": "MSME",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing and services"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.cgtmse.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "empowering-women-entrepreneurs-kl",
    "name": "Empowering Women Entrepreneurs (KL)",
    "tag": "Loan",
    "about": "Government Scheme run by Kerala Startup Mission. Open pan-India. - Funding up to INR 15 lakh ( Debt 6% simple interest )",
    "fundingOrg": "Kerala Startup Mission",
    "deadline": "Rolling basis",
    "focus": [
      "Sector agnostics"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://startupmission.kerala.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "credit-boost-plan-credit-guarantee-scheme-for-startups",
    "name": "Credit Boost Plan (Credit Guarantee Scheme for Startups)",
    "tag": "Loan",
    "about": "Government Scheme run by scheduled and non scheduled banks recognized by startup india. Open pan-India. - A. Credit Guarantee Coverage:",
    "fundingOrg": "scheduled and non scheduled banks recognized by startup india",
    "deadline": "Rolling basis",
    "focus": [
      "Sector agnostics"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.startupindia.gov.in/content/sih/en/credit-guarantee-scheme-for-startups.html",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "chief-minister-employment-generation-programme-cmegp-maharas",
    "name": "Chief Minister Employment Generation Programme (CMEGP), Maharashtra",
    "tag": "Loan",
    "about": "State Government Scheme run by Government of Maharashtra, Directorate of Industries in collaboration with District Industries Centers (DIC), Maharashtra Khadi & Village Industries Board (KVIB), and Banks.. Open pan-India. - Subsidy (Margin Money) varying by category & location: higher for SC/ST/Women/Ex-servicemen/differently-abled.",
    "fundingOrg": "Government of Maharashtra, Directorate of Industries in collaboration with District Industries Centers (DIC), Maharashtra Khadi & Village Industries Board (KVIB), and Banks.",
    "deadline": "Ongoing scheme; no fixed deadline published",
    "focus": [
      "New Micro & Small Enterprises across:",
      "Manufacturing",
      "Services",
      "Agro-based & primary agro-processing",
      "E-vehicle goods transport",
      "Village Industries & Traditional / Innovative/Inventive ideas ventures"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://maha-cmegp.gov.in",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "agri-infra-fund-polyhouse-support",
    "name": "Agri Infra Fund (Polyhouse Support)",
    "tag": "Loan",
    "about": "Government Scheme run by Ministry of Agriculture & Farmers Welfare, Govt. of India. Open pan-India. - 3% interest subvention on loans",
    "fundingOrg": "Ministry of Agriculture & Farmers Welfare, Govt. of India",
    "deadline": "Rolling basis",
    "focus": [
      "Agriculture",
      "Construction",
      "Logistics"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://agriinfra.dac.gov.in",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "sidbi-machinery-loan",
    "name": "SIDBI Machinery Loan",
    "tag": "Loan",
    "about": "Government Scheme run by SIDBI. Open pan-India. - Loan assistance for purchase/upgrade of machinery & equipment",
    "fundingOrg": "SIDBI",
    "deadline": "Ongoing",
    "focus": [
      "Manufacturing, MSMEs, Startups needing machinery"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://sidbi.in/home-product",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "sidbi-green-finance-loan",
    "name": "SIDBI Green Finance Loan",
    "tag": "Loan",
    "about": "Government Scheme run by SIDBI. Open pan-India. - Financing for renewable energy, clean energy, sustainable projects",
    "fundingOrg": "SIDBI",
    "deadline": "Ongoing",
    "focus": [
      "Solar, Wind, Renewable Energy, Energy Efficiency, ESG"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://sidbi.in/home-product",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "sidbi-project-loan",
    "name": "SIDBI Project Loan",
    "tag": "Loan",
    "about": "Government Scheme run by SIDBI. Open pan-India. - Funding for project setup, expansion, modernization",
    "fundingOrg": "SIDBI",
    "deadline": "Ongoing",
    "focus": [
      "Manufacturing, Infrastructure, MSMEs"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://sidbi.in/home-product",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "sidbi-working-capital-loan",
    "name": "SIDBI Working Capital Loan",
    "tag": "Loan",
    "about": "Government Scheme run by SIDBI. Open pan-India. - Short-term working capital to meet operational needs",
    "fundingOrg": "SIDBI",
    "deadline": "Ongoing",
    "focus": [
      "All Sectors"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://sidbi.in/home-product",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "credit-guarantee-scheme-for-startups-cgss",
    "name": "Credit Guarantee Scheme for Startups (CGSS)",
    "tag": "Loan",
    "about": "Eligible DPIIT-recognised startups. This credit-linked program offers accessible financing options to help businesses meet their capital requirements. It is tailored to support expansion, machinery upgrades, and working capital needs without undue financial strain. Through favorable terms and structured repayment plans, it enables sustainable enterprise growth. This is an excellent opportunity for entrepreneurs looking to strengthen their financial foundation and scale up confidently. - Credit guarantee",
    "fundingOrg": "DPIIT / Startup India",
    "deadline": "Listed in 2026 Startup India government-schemes playbook",
    "focus": [
      "IT/ITES",
      "Services"
    ],
    "state": "All India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.startupindia.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "vishwakarma-yuva-udyami-protsahan-yojana",
    "name": "Vishwakarma Yuva Udyami Protsahan Yojana",
    "tag": "Loan",
    "about": "Government Scheme run by Government of Rajasthan (via relevant state departments & financial institutions). Open pan-India. - Loans up to ₹2 crore; Interest subsidy up to 8%; Margin‐money assistance 25% or up to ₹5 lakh.",
    "fundingOrg": "Government of Rajasthan (via relevant state departments & financial institutions)",
    "deadline": "Ongoing",
    "focus": [
      "Youth entrepreneurship/self‐employment, business setup or expansion in Rajasthan"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://plan.rajasthan.gov.in/scheme/detail/1234",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "emergency-credit-line-guarantee-scheme-50",
    "name": "Emergency Credit Line Guarantee Scheme 5.0",
    "tag": "Loan",
    "about": "Government Scheme run by National Credit Guarantee Trustee Company Ltd. through eligible banks/NBFCs/member lending institutions.. Open pan-India. - Additional credit support up to 20% of peak working capital utilised during Q4 FY 2026, capped at ₹100 crore. For airlines, credit support may go up to 100% of outstanding credit, capped at ₹1,500 crore per borrower. Government guarantee cover is 100% for MSMEs and 90% for non-MSMEs/airlines.",
    "fundingOrg": "National Credit Guarantee Trustee Company Ltd. through eligible banks/NBFCs/member lending institutions.",
    "deadline": "31 Mar 2027",
    "focus": [
      "MSMEs, business enterprises, manufacturing, trading, service sector, export-oriented businesses, and airlines affected by West Asia crisis/liquidity pressure."
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.jansamarth.in/home",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "electricity-duty-exemption-for-mfg-unit-guj",
    "name": "Electricity Duty Exemption for Mfg Unit (Guj)",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Guj Govt. Open pan-India. - Electricity Duty Exemption for the first 5 years (10 years for Special Economic Zones) for new or expanding manufacturing units in Gujarat:",
    "fundingOrg": "Guj Govt",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://ceicedeservice.gujarat.gov.in/#home",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "udyam-kranti-yojana-mp",
    "name": "Udyam Kranti Yojana (MP)",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Govt. of Madhya Pradesh. Open pan-India. - Loans ranging from ₹1,00,000 to ₹50,00,000 will be provided to the youth setting up manufacturing units and enterprises and ₹1,00,000 to ₹25,00,000 for the service sector",
    "fundingOrg": "Govt. of Madhya Pradesh",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing",
      "Service",
      "Retail Trade"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://cmhelpline.mp.gov.in/KnowYourEntitleDetail.aspx?Schemeid=915",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "unnati-scheme",
    "name": "Unnati Scheme",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by DPIIT. Open pan-India. - Manufacturing",
    "fundingOrg": "DPIIT",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing and Service Sector for New and Expanding business units can apply"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.unnati.dpiit.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "pmfme-prime-minister-micro-food-processing-enterprises",
    "name": "PMFME Prime Minister Micro Food Processing Enterprises",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Ministry of Food Processing Industries. Open pan-India. - Credit-linked capital subsidy @35% of the eligible project cost - maximum of Rs. 10.0 lakhs per unit for upgradation or setting up of new units.",
    "fundingOrg": "Ministry of Food Processing Industries",
    "deadline": "Rolling basis",
    "focus": [
      "Food Processing"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://pmfme.mofpi.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "naiff-national-agri-infra-financing-facility",
    "name": "NAIFF National Agri Infra Financing Facility",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Department of Agriculture & Farmers Welfare. Open pan-India. - Up to 2 CR Loan",
    "fundingOrg": "Department of Agriculture & Farmers Welfare",
    "deadline": "Rolling basis",
    "focus": [
      "Only New Agriculture projects can apply, like cold storage, primary processing, warehouse, custome hiring, green house, poly house, verticle farming, etc.",
      "Land is mandatory own or on lease for 7 to 8 years"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://agriinfra.dac.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "loan-for-dairy-business-ahidf-animal-husbandry-infrastructur",
    "name": "Loan for Dairy Business (AHIDF) Animal Husbandry Infrastructure Development Fund",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Department of animal husbandry and dairying. Open pan-India. - Loan up to 90% of Projects",
    "fundingOrg": "Department of animal husbandry and dairying",
    "deadline": "Rolling basis",
    "focus": [
      "Dairy processing",
      "Value-addition Dairy product Manufacturing",
      "Animal Feed Manufacturing units",
      "Setting up of Veterinary Vaccine Manufacturing facilities",
      "Animal Waste to Wealth Management"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://ahidf.udyamimitra.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "uyegp-scheme-tn",
    "name": "UYEGP Scheme (TN)",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Govt. of TN. Open pan-India. - Individual Based Capital Subsidy @ 25% of the Project cost (Maximum Rs.3.75 lakh)",
    "fundingOrg": "Govt. of TN",
    "deadline": "Rolling basis",
    "focus": [
      "Trading and Business Activities"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://msmeonline.tn.gov.in/uyegp/uyegp_desc.php",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "needs-yojana-tn",
    "name": "NEEDS Yojana [TN]",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Govt. of TN. Open pan-India. - Project cost should be above ₹10 lakh, and below ₹5 crore.",
    "fundingOrg": "Govt. of TN",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing and service activities are eligible",
      "Note: PFA Attached PDF for Ineligible Projects under NEEDS Yojana"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://msmeonline.tn.gov.in/needs/index.php",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "arise-loan-tn",
    "name": "ARISE Loan (TN)",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Govt. of TN. Open pan-India. - Capital subsidy up to 35 %  up to INR 3.5 Lakh",
    "fundingOrg": "Govt. of TN",
    "deadline": "Rolling basis",
    "focus": [
      "Mostly all but checklist attached in email"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://newscheme.tahdco.com/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "kkt-program-tn",
    "name": "KKT Program (TN)",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by Govt. of TN. Open pan-India. - Subsidy assistance will be provided by the State Government up to 25% of the project cost (Subject to a maximum limit of ₹ 50,000 and 5 % interest subvention).",
    "fundingOrg": "Govt. of TN",
    "deadline": "Rolling basis",
    "focus": [
      "List mentioned in email"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.msmeonline.tn.gov.in/kkt/kkt_desc.php",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "pmegp",
    "name": "PMEGP",
    "tag": "Loan/Subsidy",
    "about": "New micro enterprises; manufacturing/services. This initiative is designed to empower businesses by providing vital financial and strategic support. It aims to accelerate growth, foster innovation, and improve operational efficiency for emerging enterprises. Eligible candidates can leverage this opportunity to scale their operations, enhance their market presence, and drive technological advancements. By participating, beneficiaries gain access to a comprehensive suite of resources and expert guidance. - Credit-linked subsidy / employment generation",
    "fundingOrg": "MSME",
    "deadline": "Active portal/dashboard data visible in 2026",
    "focus": [
      "Manufacturing",
      "Retail",
      "Services"
    ],
    "state": "Delhi",
    "fundType": "Subsidy",
    "reservation": "General",
    "portalLink": "https://www.kviconline.gov.in/pmegpeportal/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "CA Certified Project Cost",
      "Bank Sanction Letter",
      "Machinery Invoices"
    ]
  },
  {
    "slug": "aabcs-assistance-program---tn",
    "name": "AABCS Assistance Program - (TN)",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by MSME. Open pan-India. - 35% capital subsidy ( Not exceeding Rs 1.5 crore) on eligible project cost",
    "fundingOrg": "MSME",
    "deadline": "Rolling basis",
    "focus": [
      "List mentioned in email"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.msmeonline.tn.gov.in/aabcs/aabcs_desc.php",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "capital-assistance-boost---tn",
    "name": "Capital Assistance Boost - (TN)",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by MSME. Open pan-India. - 1. Capital Subsidy / Special Capital subsidy: 25% capital subsidy on the value of eligible plant and machinery, subject to a maximum of ₹ 150 Lakhs.",
    "fundingOrg": "MSME",
    "deadline": "Rolling basis",
    "focus": [
      "List mentioned in email"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://www.msmeonline.tn.gov.in/incentives/html_cye_CS.php",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "tn-cluster-growth-plan",
    "name": "TN-Cluster Growth Plan",
    "tag": "Loan/Subsidy",
    "about": "Government Scheme run by MSME. Open pan-India. - Funding Support: Government of India provides 60-80% funding for eligible projects based on the project cost and location.",
    "fundingOrg": "MSME",
    "deadline": "Rolling basis",
    "focus": [
      "Technology Improvement: Upgrading production methods, quality control, and production capacity.",
      "Infrastructure Development: Providing or improving essential facilities like roads, water, electricity, etc.",
      "Sustainability: Promoting eco-friendly practices and adopting green technologies.",
      "Market Access: Facilitating better market linkages and product distribution."
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "Offline Process",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "rajasthan-investment-promotion-scheme-rips-2024",
    "name": "Rajasthan Investment Promotion Scheme (RIPS) 2024",
    "tag": "Loan/Subsidy",
    "about": "State Incentive Policy run by Government of Rajasthan. Open pan-India. - Investment Subsidy (75% SGST reimbursement up to 7-10 years)",
    "fundingOrg": "Government of Rajasthan",
    "deadline": "Operative till 31 March 2029",
    "focus": [
      "Manufacturing",
      "Services",
      "Sunrise Sectors (Green Hydrogen, Ethanol, Medical Devices, Semiconductors, Drones, Defence, Agri-tech, Data Centres, etc.)",
      "MSMEs",
      "Startups",
      "Tourism",
      "Industrial Infrastructure"
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "Online",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "mini-nandini-krishak-samridhi-yojana",
    "name": "Mini Nandini Krishak Samridhi Yojana",
    "tag": "Loan/Subsidy",
    "about": "Subsidy / Grant + Bank Loan run by Uttar Pradesh Govt - Dairy Development Dept (Nand Baba Dugdh Mission). Open pan-India. - Up to ₹11.80 lakh subsidy (50% of project cost) for setting up a 10-cow dairy unit",
    "fundingOrg": "Uttar Pradesh Govt - Dairy Development Dept (Nand Baba Dugdh Mission)",
    "deadline": "Rolling basis",
    "focus": [
      "Dairy Farming, Animal Husbandry."
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "Online",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "national-livestock-mission-nlm",
    "name": "National Livestock Mission (NLM)",
    "tag": "Loan/Subsidy",
    "about": "Government Capital Subsidy Scheme run by Department of Animal Husbandry & Dairying, Government of India. Open pan-India. - 50% capital subsidy on eligible project cost. Subsidy caps: Sheep/Goat up to ₹50 lakh, Feed/Fodder up to ₹50 lakh, Piggery up to ₹30 lakh, Rural Poultry up to ₹25 lakh.",
    "fundingOrg": "Department of Animal Husbandry & Dairying, Government of India",
    "deadline": "Open / Rolling basis as per portal availability",
    "focus": [
      "Poultry, Sheep, Goat, Piggery, Feed & Fodder, Livestock breed improvement, Fodder value-addition units."
    ],
    "state": "Pan India",
    "fundType": "Loan",
    "reservation": "General",
    "portalLink": "https://nlm.udyamimitra.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "tender-through-gem-new",
    "name": "Tender through GeM (New)",
    "tag": "Certification/Registration",
    "about": "Certification / registration scheme run by GeM. Open pan-India. - Wider Market Access",
    "fundingOrg": "GeM",
    "deadline": "Rolling basis",
    "focus": [
      "All focus sectors"
    ],
    "state": "Pan India",
    "fundType": "Certification",
    "reservation": "General",
    "portalLink": "https://gem.gov.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "iec-code",
    "name": "IEC Code",
    "tag": "Certification/Registration",
    "about": "Certification / registration scheme run by MINISTRY OF COMMERCE AND INDUSTRY. Open pan-India. - An Importer -Exporter Code (IEC) is a key business identification number which mandatory for export from India or Import to India. No export or import shall be made by any person without obtaining an IEC unless specifically exempted. For services exports however, IEC shall be not be necessary except when the service provider is taking benefits under the Foreign Trade Policy.",
    "fundingOrg": "MINISTRY OF COMMERCE AND INDUSTRY",
    "deadline": "Rolling basis",
    "focus": [
      "Importer -Exporter"
    ],
    "state": "Pan India",
    "fundType": "Certification",
    "reservation": "General",
    "portalLink": "https://www.dgft.gov.in/CP/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "gobardhan-certificate",
    "name": "Gobardhan Certificate",
    "tag": "Certification/Registration",
    "about": "Certification / registration scheme run by MINISTRY OF JAL SHAKTI DEPARTMENT OF DRINKING WATER & SANITATION. Open pan-India. - The registration number is required to avail benefits/ support from other Ministries/ Departments.",
    "fundingOrg": "MINISTRY OF JAL SHAKTI DEPARTMENT OF DRINKING WATER & SANITATION",
    "deadline": "Rolling basis",
    "focus": [
      "Agriculture"
    ],
    "state": "Pan India",
    "fundType": "Certification",
    "reservation": "General",
    "portalLink": "https://gobardhan.co.in/",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  },
  {
    "slug": "spr-scheme-single-point-registration-scheme-nsic-certificate",
    "name": "SPR Scheme / NSIC Certificate",
    "tag": "Certification/Registration",
    "about": "Certification / registration scheme run by National Small Industries Corporation. Open pan-India. - Issue of Tender Sets Free of Cost",
    "fundingOrg": "National Small Industries Corporation",
    "deadline": "Rolling basis",
    "focus": [
      "Manufacturing & Services",
      "Note: Trading activities are not eligible"
    ],
    "state": "Pan India",
    "fundType": "Certification",
    "reservation": "General",
    "portalLink": "https://www.nsicspronline.com/appAdministrator/NewUnitRegistrationIntro.aspx",
    "documents": [
      "Aadhar Card",
      "PAN Card",
      "Udyam Registration",
      "Project Report",
      "Last 3 years ITR",
      "Bank Statement (6 months)"
    ]
  }
];
