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

const OPERATIONS_DATA: ServiceGroup[] = [
  {
    group: "HR Support",
    items: [
      {
        id: "hr-support",
        label: "HR Support",
        title: "HR Support",
        description:
          "Human Resources is the operational backbone that determines whether your business can attract, retain, and develop the talent needed to execute your growth plans. For most growing businesses, the difference between scaling successfully and struggling operationally comes down to having the right HR systems, processes, and support structures in place. Growthora's HR support helps businesses build professional people operations that create high-performing, engaged teams.",
        keyBenefits: [
          "Structured Recruitment Pipeline: Systematic hiring processes that consistently attract and select high-quality candidates",
          "Employee Lifecycle Management: Clear frameworks for onboarding, development, performance management, and retention",
          "HR Compliance Assurance: Proper documentation, policies, and processes that protect your business from employment disputes",
          "Organisational Productivity Enhancement: Well-designed HR systems reduce confusion and increase individual and team output",
          "Professional Work Culture Creation: HR frameworks that define values, expectations, and behaviours that attract top talent",
          "Scalable People Infrastructure: HR processes designed to handle team growth from 5 to 50 to 500 employees smoothly",
        ],
        bestFor: ["Growing Startups", "MSMEs Scaling Teams", "Service Companies", "Technology Businesses", "Expanding Organisations"],
        whatWeDo: [
          "Recruitment Strategy & Support: Developing hiring plans, job descriptions, screening processes, and interview frameworks",
          "HR Policy Development: Creating employment policies, employee handbooks, and behavioural guidelines tailored to your culture",
          "Offer Letters & Employment Documentation: Drafting legally compliant offer letters, employment contracts, and appointment letters",
          "Onboarding Process Design: Building structured new employee orientation programs that reduce time-to-productivity",
          "Performance Management Systems: Developing goal-setting, review, and feedback frameworks that drive team performance",
          "HR Compliance Advisory: Ensuring your HR practices comply with applicable labour laws and employment regulations",
        ],
        whyChoose: [
          "People Are Your Only True Competitive Advantage: Every other business asset can be replicated except your team's capabilities",
          "Bad Hiring Costs 3x the Annual Salary: Systematic recruitment dramatically reduces expensive mis-hires and turnover",
          "Employee Disputes Are Existential Risks: Proper HR documentation and policies protect your business from serious legal exposure",
          "Culture Is Built or Destroyed by HR Practices: Deliberate HR management shapes the working environment that attracts or repels talent",
          "HR Systems Enable Leadership Leverage: When HR is systematised, founders and managers can focus on growth instead of people problems",
        ],
      },
    ],
  },
  {
    group: "CRM Solutions",
    items: [
      {
        id: "crm-solutions",
        label: "CRM Solutions",
        title: "CRM Solutions",
        description:
          "A Customer Relationship Management (CRM) system is the central nervous system of your sales and customer operations - it tracks every prospect interaction, manages your complete sales pipeline, organises customer communication history, and provides the data intelligence your team needs to close more deals and retain more customers. Growthora helps businesses select, implement, and customise CRM systems that transform chaotic customer management into a systematic, scalable revenue engine.",
        keyBenefits: [
          "Complete Pipeline Visibility: See every deal, at every stage, with every team member's activity - at a glance",
          "Zero Lead Leakage: Systematic lead tracking ensures no prospect ever falls through the cracks due to poor follow-up",
          "Accelerated Sales Cycles: Structured follow-up workflows and automated reminders speed up conversion timelines",
          "Customer Intelligence Centralisation: Every customer interaction, preference, and history stored and accessible instantly",
          "Team Collaboration & Accountability: Shared customer data eliminates information silos and creates team alignment",
          "Data-Driven Sales Decisions: Analytics and reporting reveal where deals are won, lost, and what drives conversion",
        ],
        bestFor: ["Sales-Driven Businesses", "Service Agencies", "B2B Companies", "Customer-Focused Startups", "Growing Teams"],
        whatWeDo: [
          "CRM Needs Assessment: Evaluating your sales process, team size, and requirements to recommend the right CRM platform",
          "CRM Platform Setup & Configuration: Installing, configuring, and customising your CRM for your specific sales workflow",
          "Sales Pipeline Architecture: Designing pipeline stages, deal properties, and workflow automations that match your process",
          "Team Training & Adoption Support: Training your sales team to use the CRM consistently and effectively",
          "Data Migration & Integration: Moving existing customer data into the CRM and integrating with email, calendar, and other tools",
          "Ongoing CRM Optimisation: Refining workflows, reports, and automations as your business processes evolve",
        ],
        whyChoose: [
          "Most Revenue Is Lost in Follow-Up Gaps: CRM-driven follow-up systems recover significant revenue that poor process management loses",
          "Customer Memory Is a Competitive Weapon: Knowing every detail of every customer relationship creates unmatched service experiences",
          "Sales Performance Becomes Measurable & Improvable: Without CRM data, sales management is guesswork - with it, it's science",
          "Scales With Your Team Growth: CRM systems maintain sales effectiveness as your team grows from 2 to 20 to 200 people",
          "Customer Retention Is 5x Cheaper Than Acquisition: CRM intelligence enables the proactive relationship management that drives loyalty",
        ],
      },
    ],
  },
  {
    group: "Business Strategy",
    items: [
      {
        id: "business-strategy",
        label: "Business Strategy",
        title: "Business Strategy",
        description:
          "Business strategy is the master plan that determines where your business is going, why it will win in the market, and exactly how it will get there. Without a clear, well-articulated strategy, businesses make reactive decisions, miss opportunities, and waste resources pursuing the wrong priorities. Growthora's business strategy consultation helps founders and business leaders develop the clarity, direction, and competitive frameworks needed to make consistently better decisions and build businesses that win.",
        keyBenefits: [
          "Strategic Clarity & Direction: A clearly defined strategy aligns your entire team around the most important priorities",
          "Competitive Advantage Identification: Strategic analysis reveals the unique strengths and positioning that differentiate you from competitors",
          "Opportunity Prioritisation: Strategic frameworks help you identify and focus on the highest-value growth opportunities available",
          "Resource Allocation Optimisation: Strategy ensures your time, capital, and team energy are invested in activities with highest returns",
          "Faster, More Confident Decision-Making: A clear strategy turns complex, paralysing decisions into straightforward choices",
          "Sustainable Business Model Development: Strategic thinking builds business models designed for profitable, long-term scalability",
        ],
        bestFor: ["Startups Defining Direction", "MSMEs Planning Growth", "Entrepreneurs at Crossroads", "Scaling Businesses", "Leaders Seeking Clarity"],
        whatWeDo: [
          "Business Situation Analysis: Assessing your current market position, competitive environment, strengths, and growth constraints",
          "Vision & Goals Alignment: Helping founders articulate a compelling long-term vision and translate it into actionable medium-term goals",
          "Market & Competitive Analysis: Researching your competitive landscape, market opportunities, and customer needs systematically",
          "Revenue Growth Planning: Developing specific, actionable plans for expanding revenue across existing and new market segments",
          "Operational Strategy Development: Designing operational improvements that reduce costs, increase efficiency, and enable scaling",
          "Strategic Implementation Roadmap: Creating prioritised action plans with clear ownership, timelines, and success metrics",
        ],
        whyChoose: [
          "Strategy Is the Difference Between Growth and Busyness: Without strategy, hard work generates activity, not progress",
          "External Perspective Reveals Blind Spots: Experienced advisors see opportunities and risks that founders close to their business miss",
          "Strategy Creates Organisational Alignment: A shared strategy ensures every team member's work contributes to the same goals",
          "Proactive Strategy Beats Reactive Management: Businesses with clear strategies navigate market changes with confidence and agility",
          "Strategy Multiplies Every Other Investment: Better strategy makes your marketing, hiring, and operations investments dramatically more effective",
        ],
      },
    ],
  },
  {
    group: "Sales Support",
    items: [
      {
        id: "sales-support",
        label: "Sales Support",
        title: "Sales Support",
        description:
          "Revenue is the lifeblood of every business - and your sales process is the system that generates it. Most businesses lose significant revenue not because their product isn't good enough, but because their sales process has leaks, gaps, and inefficiencies that prevent qualified prospects from converting. Growthora's sales support services help businesses design, implement, and optimise the sales systems, materials, and training that consistently convert more leads into paying customers.",
        keyBenefits: [
          "Higher Lead-to-Customer Conversion: Optimised sales processes systematically convert more qualified prospects into paying customers",
          "Reduced Sales Cycle Duration: Structured follow-up systems and qualification frameworks close deals faster",
          "Consistent Revenue Generation: Sales processes that don't depend on individual heroics create predictable monthly revenue",
          "Sales Team Performance Elevation: Training and process improvements raise the performance floor and ceiling of your entire team",
          "Professional Buyer Experience: Systematic sales processes create confident, trustworthy experiences that make prospects choose you",
          "Revenue Data & Forecasting: Structured sales systems generate the pipeline data needed for accurate revenue planning",
        ],
        bestFor: ["Service Businesses", "B2B Companies", "Agencies", "Growth-Stage Startups", "Sales Teams"],
        whatWeDo: [
          "Sales Process Audit & Design: Mapping your current sales journey and redesigning it for maximum conversion efficiency",
          "Lead Management System Implementation: Setting up structured processes for lead capture, qualification, assignment, and follow-up",
          "Sales Script & Collateral Development: Creating compelling sales presentations, proposals, and supporting materials",
          "Sales Team Training & Coaching: Developing the communication, objection handling, and closing skills of your sales team",
          "Performance Metrics & Reporting: Establishing KPIs and tracking systems that make sales performance visible and improvable",
          "Pipeline Review & Optimisation: Regular sales pipeline reviews that identify bottlenecks and coaching opportunities",
        ],
        whyChoose: [
          "A 10% Conversion Improvement Compounds Massively: Small improvements in sales conversion create disproportionate revenue impact",
          "Sales Is a System, Not a Talent Contest: Businesses with strong sales processes consistently outperform those relying on individual talent",
          "Lost Leads Are Lost Revenue Forever: Every prospect that falls through a leaky sales process is revenue permanently gone",
          "Sales Training ROI Is Among the Highest: Investment in sales process and training delivers among the fastest returns in business",
          "Predictable Revenue Enables Confident Growth: When you can forecast sales accurately, you can hire, invest, and scale with confidence",
        ],
      },
    ],
  },
  {
    group: "Customer Support",
    items: [
      {
        id: "customer-support",
        label: "Customer Support",
        title: "Customer Support",
        description:
          "Exceptional customer support is one of the most powerful, yet underutilised, competitive advantages available to any business. In an era where customers share experiences instantly and publicly, the quality of your support directly determines your reputation, retention rate, and revenue. Growthora helps businesses design and implement professional customer support systems that resolve issues efficiently, turn dissatisfied customers into loyal advocates, and build the service reputation that drives referrals and repeat business.",
        keyBenefits: [
          "Customer Retention Rate Improvement: Excellent support is the single most cost-effective way to retain customers and reduce churn",
          "Issue Resolution Speed: Structured support processes resolve customer problems faster, preventing frustration escalation",
          "Net Promoter Score Elevation: Exceptional support experiences convert satisfied customers into active brand advocates",
          "Revenue Protection: Proactive customer support prevents churn that would otherwise silently drain your monthly revenue",
          "Brand Reputation Strengthening: Consistent support excellence builds the service reputation that differentiates you in the market",
          "Valuable Product & Business Feedback: Customer support interactions are a rich source of product improvement intelligence",
        ],
        bestFor: ["E-commerce Businesses", "SaaS Companies", "Service Agencies", "Customer-Focused Brands", "B2B Companies"],
        whatWeDo: [
          "Customer Support System Design: Creating the processes, channels, and escalation frameworks for professional support delivery",
          "Support Ticketing System Setup: Implementing and configuring help desk and ticketing systems for organised support management",
          "Response Template & Communication Development: Creating professional, empathetic response templates for common support scenarios",
          "Support Team Training: Developing communication skills, product knowledge, and problem-solving capabilities of support staff",
          "SLA Development & Implementation: Establishing service level commitments that set appropriate customer expectations",
          "Customer Feedback Loop Creation: Building systematic processes to capture, analyse, and act on customer satisfaction data",
        ],
        whyChoose: [
          "Retention Is the Most Profitable Growth Strategy: A 5% increase in retention increases profits by 25-95% - support drives retention",
          "Support Costs Less Than Acquisition by 5x: Keeping existing customers is dramatically cheaper than replacing churned ones",
          "Every Support Interaction Is Brand Impression: How you handle problems defines your brand far more than your marketing",
          "Poor Support Goes Viral Instantly: One negative experience shared online can reach thousands and damage trust for years",
          "Great Support Transforms Customers into Salespeople: Delighted customers who receive exceptional support actively refer new business",
        ],
      },
    ],
  },
];

export function OperationsHub() {
  return (
    <ServiceHub
      data={OPERATIONS_DATA}
      sidebarPrompt="Not sure which operational service fits your business?"
    />
  );
}
