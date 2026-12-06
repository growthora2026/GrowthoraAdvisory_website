"use client";

import { ServiceHub } from "@/components/ServiceHub";

/* ── Types ─────────────────────────────────────────────────────────────────── */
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

/* ── Data ──────────────────────────────────────────────────────────────────── */
const FUNDING_DATA: ServiceGroup[] = [
  {
    group: "Grant Funding",
    items: [
      {
        id: "ivp-tn",
        label: "IVP (TN)",
        title: "IVP (TN) - Innovation Voucher Program",
        description:
          "The Innovation Voucher Program (IVP) by the Tamil Nadu government is a targeted grant initiative designed to support startups and early-stage innovators working on cutting-edge research, disruptive product development, and technology-driven business solutions. IVP bridges the critical funding gap between ideation and market validation for promising innovators in Tamil Nadu.",
        keyBenefits: [
          "Non-Repayable Innovation Grant: Receive direct government funding without any equity dilution or debt obligation",
          "R&D Cost Coverage: Funds research, prototype development, technical testing, and validation expenses",
          "State Government Recognition: Builds your startup's credibility with official Tamil Nadu government backing",
          "Accelerated Product Development: Provides capital at the critical early stage when ideas need resources most",
          "Ecosystem Access: Connects you with incubators, research institutions, and innovation networks in Tamil Nadu",
        ],
        bestFor: ["Tech Startups", "AI & Deep-Tech Businesses", "Product Innovators", "Early-Stage Research Ventures"],
        whatWeDo: [
          "Eligibility Assessment: Verifying if your startup and innovation concept meet IVP program criteria",
          "Innovation Proposal Writing: Crafting a compelling, technically strong proposal that resonates with evaluators",
          "Complete Documentation Preparation: Organizing all required business, financial, and technical documents",
          "Application Submission Management: Filing the complete application accurately on the official portal",
          "Follow-Up & Coordination Support: Managing post-submission queries and providing status tracking assistance",
        ],
        whyChoose: [
          "Zero Repayment Obligation: Unlike loans, grants require no repayment - keeping your equity and cash flow intact",
          "Critical Early-Stage Capital: Provides funds precisely when traditional investors and banks are least accessible",
          "Validated Innovation Pathway: Government grant approval signals strong business and technology credibility",
          "Tamil Nadu Startup Ecosystem Boost: Connects you with state-level incubators, mentors, and industry networks",
          "Accelerates Time to Market: Reduces the innovation-to-product timeline by eliminating early funding bottlenecks",
        ],
      },
      {
        id: "global-ai",
        label: "Global AI Innovation Challenge",
        title: "Global AI Innovation Challenge",
        description:
          "The Global AI Innovation Challenge is a prestigious competitive funding program designed for startups and businesses developing transformative Artificial Intelligence solutions addressing real-world challenges. It provides non-dilutive grant funding, international visibility, and powerful industry connections for AI-first companies ready to compete on the global stage.",
        keyBenefits: [
          "International Grant Funding: Access non-dilutive financial support for AI research, development, and commercialization",
          "Global Stage Visibility: Showcase your AI solution to a worldwide audience of investors, corporates, and innovators",
          "Competitive Market Positioning: A globally recognized program win dramatically elevates your startup's credibility",
          "Deep-Tech Development Support: Funds advanced AI model development, data infrastructure, and product scaling",
          "Strategic Industry Connections: Gain access to global mentors, technology partners, and potential enterprise clients",
        ],
        bestFor: ["AI & ML Startups", "SaaS & Automation Companies", "Deep-Tech Ventures", "Data-Driven Businesses"],
        whatWeDo: [
          "AI Program Eligibility Consultation: Evaluating whether your AI solution meets the challenge requirements",
          "Innovation Narrative Development: Crafting a compelling story around your AI's real-world impact and market potential",
          "Technical Documentation Preparation: Structuring detailed technical specifications, architecture, and use case documents",
          "Competitive Proposal Submission: Filing a polished, evaluation-ready application that stands out among global entrants",
          "End-to-End Application Management: Handling the complete application lifecycle from research to final submission",
        ],
        whyChoose: [
          "No Equity Surrender: Grant funding keeps your ownership structure intact while providing critical capital",
          "Global Brand Amplification: International recognition elevates your startup above local competition permanently",
          "Funds the Hard Problems: Specifically designed to finance breakthrough AI solutions that solve large-scale challenges",
          "Accelerates AI Commercialization: Bridges the gap between AI research and production-ready business products",
          "Opens International Business Doors: Creates partnerships, licensing opportunities, and global market entry paths",
        ],
      },
      {
        id: "growth-grant",
        label: "Growth Grant",
        title: "Growth Grant",
        description:
          "Growth Grants are structured non-dilutive funding programs specifically designed to help market-validated startups, SMEs, and growing businesses fund their next phase of operational expansion, infrastructure scaling, and market penetration. Unlike equity funding, growth grants allow businesses to scale aggressively without surrendering ownership or taking on debt.",
        keyBenefits: [
          "Non-Dilutive Expansion Capital: Fund business growth without giving away equity or creating loan repayment obligations",
          "Infrastructure & Technology Upgrades: Covers costs for machinery, software, systems, and operational infrastructure",
          "Market Expansion Financing: Funds new market entry, geographic expansion, and customer acquisition campaigns",
          "Operational Capacity Building: Supports hiring, training, and process improvements to handle increased demand",
          "Accelerated Revenue Growth: Provides the capital injection needed to move from steady growth to rapid scaling",
        ],
        bestFor: ["Growth-Stage Startups", "Market-Ready MSMEs", "Expanding Businesses", "Revenue-Generating Companies"],
        whatWeDo: [
          "Business Growth Evaluation: Assessing your business stage, expansion plan, and grant eligibility thoroughly",
          "Funding Readiness Assessment: Identifying gaps in financials, documentation, and business readiness for grant applications",
          "Grant Application Management: Preparing and submitting a compelling, complete application for optimal approval chances",
          "Expansion Proposal Documentation: Structuring detailed business plans, financial projections, and growth roadmaps",
          "End-to-End Application Support: Managing the complete process from initial assessment to final submission",
        ],
        whyChoose: [
          "Debt-Free Growth Capital: Grants eliminate the burden of EMIs and interest payments that constrain business growth",
          "Accelerates Market Capture: Provides the capital surge needed to move quickly and capture market share",
          "Reduces Personal Financial Risk: Founders avoid personal guarantees and collateral requirements associated with loans",
          "Improves Business Valuation: Grant-funded growth creates stronger financials and higher company valuations",
          "Demonstrates Market Credibility: Grant approvals validate your business model to investors and future partners",
        ],
      },
      {
        id: "spark-grant",
        label: "Spark Grant",
        title: "Spark Grant",
        description:
          "The Spark Grant is a targeted early-stage funding program designed to ignite bold startup ideas at their most vulnerable phase - the pre-revenue, pre-traction stage. It provides financial support for ideation, proof-of-concept development, initial prototype building, and market validation, helping first-time entrepreneurs and student founders transform raw ideas into real businesses.",
        keyBenefits: [
          "Pre-Revenue Startup Support: Purpose-built for founders who have a strong idea but haven't yet generated revenue",
          "Prototype & POC Funding: Covers costs for building your minimum viable product or proof-of-concept",
          "Zero Equity Requirement: Receive funding support without surrendering any ownership stake in your startup",
          "Low Eligibility Barriers: Accessible to first-time founders, student entrepreneurs, and emerging innovators",
          "Validation Capital: Provides the financial runway needed to test, validate, and refine your business concept",
        ],
        bestFor: ["First-Time Founders", "Student Entrepreneurs", "Innovation-Focused Startups", "Pre-Revenue Ventures"],
        whatWeDo: [
          "Startup Readiness Consultation: Evaluating your idea, team, and concept against Spark Grant eligibility criteria",
          "Business Idea Validation Support: Helping you structure your value proposition and market opportunity clearly",
          "Grant Application Drafting: Preparing a compelling application that communicates your innovation's potential",
          "Documentation Preparation: Organizing business, identity, and concept documents required for submission",
          "Application Filing Support: Managing the complete submission process accurately and on time",
        ],
        whyChoose: [
          "Ideal for Idea-Stage Entrepreneurs: Specifically designed for founders who need their first real financial boost",
          "Encourages Bold, Unconventional Thinking: Rewards creative problem-solving and innovative business approaches",
          "Validates Your Business Model Early: Grant approval is powerful external validation that your idea has merit",
          "Builds Foundational Startup Credibility: Early grant success creates a strong track record for future funding rounds",
          "Removes the Financial Barrier to Innovation: Allows talented founders to build regardless of personal financial constraints",
        ],
      },
      {
        id: "textile-grant",
        label: "Grant for Textile Industry",
        title: "Grant for Textile Industry",
        description:
          "Textile Industry Grants are sector-specific government and institutional funding programs designed to help textile manufacturers, garment producers, and fabric businesses modernize production infrastructure, adopt advanced technologies, improve export competitiveness, and expand manufacturing capacity. India's textile sector is one of the most heavily supported by government grant initiatives.",
        keyBenefits: [
          "Machinery & Equipment Funding: Grants cover capital expenditure for modern looms, stitching machines, and automated equipment",
          "Technology Modernization Support: Funds adoption of advanced manufacturing technologies and digital production systems",
          "Export Competitiveness Enhancement: Supports quality certifications, international compliance, and export market development",
          "Workforce Skill Development: Covers costs for employee training programs on modern textile production techniques",
          "Reduced Capital Expenditure Burden: Significantly lowers the financial pressure of upgrading manufacturing infrastructure",
        ],
        bestFor: ["Textile Manufacturers", "Garment & Apparel Businesses", "Export-Oriented Units", "Handloom & Powerloom Units"],
        whatWeDo: [
          "Textile Grant Identification: Researching and identifying the most suitable grant programs for your specific textile business",
          "Industry-Specific Documentation: Preparing all manufacturing, financial, and technical documents required for textile grants",
          "Business Eligibility Assessment: Evaluating your production scale, technology needs, and export plans against grant criteria",
          "Funding Application Management: Submitting complete, accurate, and compelling grant applications to relevant authorities",
          "Compliance & Post-Grant Guidance: Advising on grant utilization compliance, reporting requirements, and renewal opportunities",
        ],
        whyChoose: [
          "India's Textile Sector Gets Heavy Government Support: Multiple central and state schemes actively fund textile businesses",
          "Modernize Without Capital Strain: Replace outdated equipment and technology without depleting working capital",
          "Boosts Export Market Readiness: Grant-funded quality upgrades help meet international standards and buyer requirements",
          "Strengthens Industry Competitiveness: Modern machinery and processes reduce production costs and improve margins",
          "Long-Term Sector Growth Investment: Positions your business ahead of competitors who remain on outdated systems",
        ],
      },
    ],
  },
  {
    group: "Debt Funding",
    items: [
      {
        id: "medtech",
        label: "MedTech Startup Program",
        title: "MedTech Startup Program",
        description:
          "The MedTech Startup Program provides targeted debt funding and structured financial support for startups innovating in healthcare technology, medical devices, AI-powered diagnostics, digital health platforms, and biomedical engineering. As India's healthcare sector undergoes rapid digital transformation, this program bridges the funding gap for MedTech entrepreneurs developing life-improving solutions.",
        keyBenefits: [
          "Sector-Specific Healthcare Funding: Access capital specifically structured for medical technology development cycles",
          "Product Development Financing: Funds clinical testing, regulatory approvals, prototype iterations, and product validation",
          "Regulatory Compliance Support: Assistance navigating CDSCO, FDA, and international medical device compliance requirements",
          "Industry Expert Mentorship: Connect with experienced healthcare industry mentors, clinicians, and MedTech investors",
          "Accelerated Commercialization Path: Structured funding timelines designed to match MedTech's unique development milestones",
        ],
        bestFor: ["MedTech Startups", "Healthcare Technology Innovators", "Medical Device Companies", "Health-AI Businesses"],
        whatWeDo: [
          "MedTech Program Eligibility Consultation: Assessing your healthcare solution against program-specific funding criteria",
          "Healthcare Funding Strategy: Identifying the optimal combination of grants, debt, and equity for your MedTech venture",
          "Technical & Clinical Documentation: Preparing medical device specifications, clinical trial data, and regulatory documents",
          "Application Preparation & Filing: Building and submitting a compelling, technically accurate funding application",
          "Regulatory Navigation Guidance: Advising on compliance pathways that strengthen your funding eligibility",
        ],
        whyChoose: [
          "Healthcare Innovation Needs Specialized Capital: MedTech has unique development timelines that require patient, sector-specific funding",
          "India's MedTech Market Is Rapidly Growing: Government and private investors are actively seeking healthcare innovation funding opportunities",
          "Regulatory Credibility Booster: Program participation accelerates your path through complex medical regulatory processes",
          "Connects You with Strategic Partners: Healthcare networks open doors to hospitals, distributors, and global medical buyers",
          "Saves Lives While Building Business: MedTech funding transforms innovations into real healthcare impact at scale",
        ],
      },
      {
        id: "agrinext",
        label: "AgriNext",
        title: "AgriNext",
        description:
          "AgriNext is a structured debt funding and innovation support program focused on empowering agriculture-based startups, agritech companies, food technology businesses, and rural entrepreneurs building solutions that modernize Indian farming, improve supply chains, and transform food production. With agriculture employing over 50% of India's workforce, AgriNext funded businesses create outsized social and economic impact.",
        keyBenefits: [
          "Agritech Innovation Funding: Capital for developing smart farming, precision agriculture, and agri-IoT solutions",
          "Food-Tech Business Growth Support: Funds food processing, value-added agricultural products, and supply chain improvements",
          "Rural Entrepreneur Empowerment: Provides access to capital for innovators working in underserved rural markets",
          "Sustainable Farming Development: Supports eco-friendly, climate-resilient agricultural technology and practices",
          "Supply Chain Modernization: Funds solutions that reduce post-harvest losses and improve farm-to-market efficiency",
        ],
        bestFor: ["Agritech Startups", "Food Technology Businesses", "Farming Solution Providers", "Rural Innovation Ventures"],
        whatWeDo: [
          "Agri Funding Program Identification: Researching the best-fit AgriNext and related agribusiness funding programs",
          "Innovation Proposal Development: Creating compelling proposals that demonstrate your solution's agricultural impact",
          "Eligibility Assessment: Evaluating your business model, technology, and market against AgriNext criteria",
          "Documentation Preparation: Organizing technical, financial, and business documents for the application process",
          "End-to-End Application Support: Managing the complete funding application from preparation to submission",
        ],
        whyChoose: [
          "Massive Market Opportunity: India's agriculture sector is undergoing rapid digital transformation - be at the forefront",
          "Strong Government Priority: Agritech receives dedicated government funding support through multiple national programs",
          "Creates Deep Rural Impact: AgriNext businesses directly improve livelihoods for millions of Indian farmers",
          "Supports Sustainable Growth: Environmental and social impact credentials attract global ESG investors and partners",
          "Builds Long-Term Business Moats: Solving real agricultural problems creates defensible, scalable business models",
        ],
      },
      {
        id: "pitch-to-rise",
        label: "Pitch to Rise",
        title: "Pitch to Rise",
        description:
          "Pitch to Rise is a competitive structured funding program that gives high-growth startups the platform and capital they need to scale significantly. Through a curated pitching process, selected startups receive debt funding, investor connections, expert mentorship, and strategic acceleration support. It's designed for founders who have validated their market, built a strong team, and are ready to execute growth at speed.",
        keyBenefits: [
          "Structured Growth Capital: Access substantial debt funding structured specifically for scaling business operations",
          "Direct Investor Exposure: Pitch directly to a curated panel of experienced investors and industry decision-makers",
          "Startup Ecosystem Acceleration: Gain access to acceleration resources, mentors, and co-working infrastructure",
          "Strategic Business Partnerships: Build relationships with corporate partners who can become clients or distribution channels",
          "Credibility Signal to Market: Pitch to Rise selection elevates your startup's reputation significantly in the ecosystem",
        ],
        bestFor: ["Scalable Startups", "Growth-Stage Businesses", "Revenue-Generating Companies", "Technology-First Ventures"],
        whatWeDo: [
          "Pitch Readiness Assessment: Evaluating your business model, metrics, and story against Pitch to Rise selection criteria",
          "Investor Pitch Deck Development: Crafting a compelling, data-driven pitch presentation that commands investor attention",
          "Financial Projections & Modeling: Preparing detailed, credible financial forecasts and business growth projections",
          "Pitch Coaching & Presentation Guidance: Preparing founders to deliver confident, persuasive investor presentations",
          "Application Documentation Management: Organizing and filing complete application materials for program consideration",
        ],
        whyChoose: [
          "Accelerates Your Growth Timeline: The right funding at the right time compresses years of organic growth into months",
          "Builds Powerful Investor Relationships: Direct investor exposure creates relationships that extend far beyond the program",
          "Develops Pitch Mastery: The discipline of preparing for serious investors sharpens your entire business thinking",
          "Creates Momentum & Market Buzz: Pitch to Rise participation generates positive attention from media and ecosystem players",
          "Opens Multiple Funding Pathways: Success in structured programs often attracts additional follow-on investment interest",
        ],
      },
      {
        id: "bii",
        label: "BI Initiative",
        title: "BI Initiative - Bharat Inclusion Initiative",
        description:
          "The Bharat Inclusion Initiative (BII) is a mission-driven funding and acceleration program supporting startups building financial inclusion solutions, digital accessibility tools, and technology innovations for India's underserved and underbanked populations. BII-backed companies address fundamental economic inequality while building commercially sustainable, high-impact businesses that serve Bharat's 600 million underserved citizens.",
        keyBenefits: [
          "Mission-Driven Capital: Funding specifically structured for businesses creating measurable financial inclusion impact",
          "Underserved Market Access: Strategic support for reaching India's vast rural and semi-urban consumer markets",
          "ESG Investor Attractiveness: BII association creates powerful ESG credentials attractive to global impact investors",
          "FinTech Ecosystem Integration: Connect with India's leading financial institutions, NBFCs, and fintech networks",
          "Recognized Social Impact Validation: Program selection provides credible third-party validation of your social mission",
        ],
        bestFor: ["FinTech Startups", "Financial Inclusion Businesses", "Social Enterprises", "Rural Technology Providers"],
        whatWeDo: [
          "Social Impact Articulation: Helping you quantify and communicate your business's financial inclusion impact clearly",
          "BII Program Alignment Assessment: Evaluating your business model against Bharat Inclusion Initiative requirements",
          "Impact Documentation Preparation: Creating compelling social impact evidence, user stories, and market data",
          "Funding Application Development: Preparing a mission-aligned application that resonates with BII program evaluators",
          "Ecosystem Introduction Support: Facilitating connections with BII's network of financial institutions and accelerators",
        ],
        whyChoose: [
          "India's Largest Unaddressed Market: Bharat's underserved population represents a multi-trillion rupee financial opportunity",
          "Impact and Profit Are Not Opposites: BII businesses prove that serving underserved markets creates strong financial returns",
          "Strong Institutional Network: BII connects startups with India's most influential financial institutions and development banks",
          "Global ESG Capital Magnet: Social impact credentials attract dedicated global impact investment funds",
          "Creates Generational Business Legacy: Building financial inclusion tools creates transformative, lasting societal value",
        ],
      },
      {
        id: "master-fund",
        label: "Master Fund",
        title: "Master Fund",
        description:
          "Master Fund is a comprehensive structured debt funding program designed to provide substantial, flexible capital to businesses with proven market traction, strong operational foundations, and significant scaling potential. Unlike smaller grant or early-stage programs, the Master Fund targets established businesses that require larger capital commitments to execute major expansion plans, enter new markets, or build significant operational infrastructure.",
        keyBenefits: [
          "Large-Scale Capital Access: Structured debt funding designed for significant business expansion requirements",
          "Flexible Funding Architecture: Capital deployed across multiple tranches aligned with your business milestones",
          "Operational Capacity Scaling: Funds infrastructure, technology, workforce, and systems needed for enterprise-level growth",
          "Market Expansion Financing: Supports geographic expansion, new vertical entry, and international market development",
          "Institutional Network Integration: Access to premium investor networks, banking relationships, and strategic partnerships",
        ],
        bestFor: ["Established MSMEs", "Growth-Stage Startups", "Expansion-Ready Companies", "High-Revenue Businesses"],
        whatWeDo: [
          "Business Funding Readiness Evaluation: Comprehensive assessment of your business's financial health and expansion strategy",
          "Funding Structure Optimization: Designing the optimal debt structure, repayment schedule, and capital deployment plan",
          "Financial Modeling & Projections: Creating detailed, investor-grade financial forecasts and business growth models",
          "Complete Application Management: Preparing and submitting all required documentation for Master Fund consideration",
          "Ongoing Advisory Support: Providing strategic guidance throughout the funding process and post-disbursement period",
        ],
        whyChoose: [
          "Access Capital at the Scale You Need: Master Fund provides the large capital blocks that small programs simply can't match",
          "Structured Repayment Reduces Risk: Debt funding with clear schedules preserves equity while enabling substantial growth",
          "Validates Your Business Maturity: Master Fund selection signals to the broader market that your business is seriously scalable",
          "Enables Bold Strategic Moves: Large capital availability allows you to pursue acquisitions, partnerships, and new markets",
          "Backed by Institutional Credibility: Master Fund association opens doors with banks, investors, and enterprise clients",
        ],
      },
    ],
  },
  {
    group: "Equity",
    items: [
      {
        id: "ai-first-fund",
        label: "AI First Fund (TG)",
        title: "AI First Fund (TG)",
        description:
          "The AI First Fund (Telangana) is a dedicated equity investment program by the Telangana government designed to support startups building transformative Artificial Intelligence products, intelligent automation systems, machine learning platforms, and advanced deep-tech solutions. As Hyderabad emerges as India's premier AI hub, this fund provides both capital and strategic ecosystem access to AI-first companies ready for rapid scaling.",
        keyBenefits: [
          "Dedicated AI Investment Capital: Equity funding specifically allocated for AI product development and commercialization",
          "Telangana Startup Ecosystem Access: Strategic connections with Hyderabad's world-class technology and startup community",
          "Government Credibility Backing: State government investment significantly elevates your startup's institutional credibility",
          "Strategic Investor Network: Access to Telangana's curated network of AI investors, accelerators, and corporate partners",
          "Product Scaling Support: Funding structured to cover AI infrastructure, data acquisition, and enterprise sales development",
        ],
        bestFor: ["AI & ML Startups", "SaaS & Automation Companies", "Deep-Tech Ventures", "Hyderabad-Based Tech Businesses"],
        whatWeDo: [
          "AI Business Eligibility Assessment: Evaluating your AI product, technology stack, and business model against fund criteria",
          "Investor Pitch Deck Development: Creating a compelling, data-driven investor presentation showcasing your AI's commercial potential",
          "Business Valuation Guidance: Advising on appropriate startup valuation based on technology, market, and traction metrics",
          "Investment Documentation Preparation: Organizing term sheets, cap tables, financial models, and due diligence materials",
          "Strategic Positioning Consultation: Helping you articulate your AI solution's competitive advantage and market differentiation",
        ],
        whyChoose: [
          "Hyderabad Is India's Fastest-Growing AI Hub: Position your startup at the heart of India's most dynamic tech ecosystem",
          "Government Co-Investment Attracts Private Capital: State investment acts as powerful validation that attracts additional private investors",
          "Dedicated AI Fund Understands Your Space: AI-focused investors provide smarter, more strategic guidance than generalist funds",
          "Accelerates Enterprise Customer Acquisition: Government connections open doors to large enterprise and PSU customers",
          "Telangana's Global Tech Reputation Works For You: The state's international standing boosts your startup's global credibility",
        ],
      },
      {
        id: "sustainability-sprint",
        label: "Sustainability Sprint",
        title: "Sustainability Sprint",
        description:
          "The Sustainability Sprint is an equity funding and acceleration program designed for startups building solutions at the intersection of business and environmental responsibility. It supports clean technology, renewable energy, circular economy, sustainable agriculture, and climate-tech ventures that deliver both commercial returns and measurable environmental impact. As ESG investing becomes mainstream, Sustainability Sprint businesses are perfectly positioned to attract global capital.",
        keyBenefits: [
          "Green Business Equity Investment: Dedicated equity funding for sustainability-focused business models and technologies",
          "ESG Investor Magnet: Association with Sustainability Sprint attracts growing pools of global ESG and impact capital",
          "Clean Technology Development Support: Funds R&D, product development, and commercialization of green technologies",
          "International Market Access: Sustainability credentials open doors to global markets with strong green procurement mandates",
          "Regulatory Advantage: Climate-positive businesses benefit from favorable regulations and government incentive schemes",
        ],
        bestFor: ["CleanTech Startups", "Renewable Energy Businesses", "Circular Economy Ventures", "Climate-Tech Innovators"],
        whatWeDo: [
          "Sustainability Business Assessment: Evaluating your environmental impact model and sustainability credentials for program fit",
          "ESG Impact Documentation: Quantifying and articulating your business's environmental and social impact metrics",
          "Green Technology Proposal Development: Creating compelling proposals that demonstrate both commercial and climate value",
          "Investor Readiness Preparation: Positioning your business for ESG-focused investors and impact investment funds",
          "Application Submission & Follow-Up: Managing the complete program application and post-submission communication",
        ],
        whyChoose: [
          "ESG Is the Future of Global Capital: Sustainable businesses increasingly attract premium valuations and easier funding access",
          "Regulatory Tailwinds Are Accelerating: Government policies globally are creating massive advantages for green businesses",
          "Consumer Demand for Sustainability Is Soaring: ESG-aligned businesses command stronger customer loyalty and brand trust",
          "Opens International Funding Markets: Climate-tech credentials attract European, US, and global impact investors",
          "Creates Lasting Competitive Moats: Sustainable business models are structurally more resilient to future market disruptions",
        ],
      },
      {
        id: "sss",
        label: "Startup Support Scheme (SSS)",
        title: "Startup Support Scheme (SSS)",
        description:
          "The Startup Support Scheme (SSS) is a comprehensive government equity and acceleration program that provides early and growth-stage startups with investment capital, structured mentorship, ecosystem resources, and strategic business development support. SSS is designed to bridge the gap between promising startup ideas and scalable, market-ready businesses by providing holistic support that goes far beyond just capital.",
        keyBenefits: [
          "Government-Backed Equity Investment: Receive official government equity funding that validates your startup at the highest level",
          "Structured Mentorship Access: Engage with curated mentors including serial entrepreneurs, industry experts, and domain specialists",
          "Business Acceleration Resources: Access coworking spaces, technology resources, and operational support infrastructure",
          "Investor Network Introductions: Get connected with angel investors, VCs, and institutional funds actively looking for startups",
          "Market Development Support: Receive assistance with customer acquisition, market entry, and business development strategy",
        ],
        bestFor: ["Early-Stage Startups", "Technology Businesses", "Innovation-Driven Ventures", "Growth-Ready Companies"],
        whatWeDo: [
          "Startup Business Evaluation: Comprehensive assessment of your team, product, market, and business model readiness",
          "Investment Application Preparation: Building a complete, compelling application that clearly communicates startup value",
          "Investor Pitch Development: Crafting professional pitch materials that resonate with government and private investors",
          "Strategic Roadmap Development: Helping you articulate a clear, credible path from current stage to target milestones",
          "Program Application & Coordination: Managing the full SSS application process and coordinating all follow-up communications",
        ],
        whyChoose: [
          "Government Backing Opens Every Door: SSS selection is a master key that opens banking, partnership, and investment opportunities",
          "Holistic Support Beyond Capital: Mentorship, resources, and networks provided alongside funding dramatically increase success rates",
          "Accelerates Your Startup Journey: Structured programs compress the typical startup development timeline significantly",
          "Improves Investor Confidence: Government-backed startups command stronger investor attention and better funding terms",
          "Creates a Community of Builders: SSS cohorts provide peer learning, collaboration, and potential co-founder connections",
        ],
      },
    ],
  },
  {
    group: "MSME",
    items: [
      {
        id: "msme-loans",
        label: "MSME Loans",
        title: "MSME Loans",
        description:
          "MSME Loans provide registered small and medium enterprises with access to affordable, structured business financing for operations, machinery purchases, inventory management, working capital, capacity expansion, and business development. With MSME registration, businesses qualify for significantly lower interest rates and priority lending through government-backed schemes like MUDRA, CGTMSE, and Stand-Up India.",
        keyBenefits: [
          "Competitive Interest Rates: MSME-registered businesses access loans at significantly reduced interest rates under government schemes",
          "Collateral-Free Loan Options: CGTMSE scheme enables loans without property or asset collateral requirements",
          "Working Capital Solutions: Quick-access credit lines to manage inventory, payroll, and day-to-day operational expenses",
          "Capital Expenditure Financing: Term loans for machinery, equipment, technology, and infrastructure investments",
          "Government Guarantee Protection: CGTMSE-backed loans reduce bank risk, improving your loan approval probability significantly",
          "Flexible Repayment Structures: MSME loans offer repayment schedules aligned with business cash flow patterns",
        ],
        bestFor: ["Small & Medium Businesses", "Manufacturers", "Retail Enterprises", "Service Providers", "Expanding Companies"],
        whatWeDo: [
          "MSME Loan Consultation: Understanding your business needs and identifying the best-fit loan product and scheme",
          "Loan Eligibility Assessment: Evaluating your business financials, credit score, and MSME registration status",
          "Complete Documentation Support: Organizing financial statements, business proof, bank statements, and loan documents",
          "Bank & NBFC Application Management: Identifying the right lending institutions and managing the complete loan application",
          "Financial Planning Guidance: Advising on optimal loan amounts, tenures, and EMI structures for your cash flow",
          "End-to-End Process Management: Supporting you from initial consultation through final loan disbursement",
        ],
        whyChoose: [
          "Transforms MSME Registration into Real Financial Value: Your Udyam certificate becomes a powerful loan eligibility tool",
          "Government-Backed Schemes Reduce Risk for Lenders: Higher approval rates for businesses leveraging MSME loan programs",
          "Preserves Business Equity: Debt financing keeps full ownership intact while providing substantial growth capital",
          "Improves Cash Flow Management: Structured working capital loans prevent the cash crunches that kill growing businesses",
          "Creates Financial Track Record: Successful MSME loans build credit history that unlocks larger future financing",
        ],
      },
    ],
  },
  {
    group: "VC / Angel",
    items: [
      {
        id: "vc-angel",
        label: "VC / Angel Funding",
        title: "VC / Angel Funding",
        description:
          "Venture Capital (VC) and Angel Investment represent the premier equity funding pathways for high-growth startups ready to scale rapidly. Angel investors provide early-stage capital and mentorship, while VCs offer larger growth-stage funding rounds with strategic support. Growthora helps startups develop the investor readiness, pitch materials, and funding strategy needed to successfully raise from India's and the world's most active investors.",
        keyBenefits: [
          "High-Growth Capital Access: Raise significant equity funding that enables ambitious, rapid business scaling",
          "Strategic Investor Mentorship: Work with investors who bring deep industry expertise, networks, and operational experience",
          "Board-Level Business Support: Benefit from investor board participation that strengthens strategic decision-making",
          "Industry Network Amplification: Investors' networks open doors to customers, partners, and key talent instantly",
          "Signal to Market: VC or angel backing is a powerful market signal that attracts customers, talent, and future investors",
          "Long-Term Growth Partnership: Quality investors provide multi-round support across your entire startup journey",
        ],
        bestFor: ["Tech & SaaS Startups", "AI & Deep-Tech Companies", "Scalable Consumer Businesses", "High-Growth Ventures"],
        whatWeDo: [
          "Investor Pitch Deck Development: Crafting a visually compelling, data-driven pitch that tells your startup's most powerful story",
          "Startup Valuation Guidance: Advising on appropriate pre-money valuation based on market comps and traction metrics",
          "Business Model Evaluation & Optimization: Stress-testing your business model against sophisticated investor scrutiny",
          "Investor Targeting & Outreach Strategy: Identifying the right investors based on sector focus, stage, and ticket size",
          "Financial Model Development: Building detailed, credible 3-5 year financial projections that withstand due diligence",
          "Funding Readiness Assessment: Comprehensive evaluation of your startup's investor readiness across all key dimensions",
        ],
        whyChoose: [
          "Unlocks Transformative Capital Scales: VC and angel funding provides capital impossible to access through debt or grants",
          "Smart Money Beats Dumb Money Every Time: Experienced investors add strategic value far beyond their financial contribution",
          "Creates Exponential Network Effects: Investor networks multiply your market reach, partnership opportunities, and talent pipeline",
          "Validates Your Business at the Highest Level: VC backing is the ultimate external validation of your startup's potential",
          "Aligns Incentives for Maximum Growth: Equity investors are deeply motivated to help your business succeed and scale",
        ],
      },
    ],
  },
];

export function FundingHub() {
  return (
    <ServiceHub
      data={FUNDING_DATA}
      sidebarPrompt="Not sure which funding path suits your business?"
    />
  );
}
