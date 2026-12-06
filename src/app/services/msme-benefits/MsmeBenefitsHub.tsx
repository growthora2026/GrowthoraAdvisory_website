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

const MSME_DATA: ServiceGroup[] = [
  {
    group: "Government Schemes",
    items: [
      {
        id: "electricity-duty-exemption",
        label: "Electricity Duty Exemption (Guj)",
        title: "Electricity Duty Exemption for Manufacturing Units (Gujarat)",
        description:
          "Gujarat offers electricity duty exemption for new or expanding manufacturing units, providing significant cost relief on energy consumption. The exemption applies for the first 5 years (10 years for Special Economic Zones), making it one of the most impactful state-level incentives for manufacturers.",
        keyBenefits: [
          "15% exemption on consumption charges for High Tension (HT) energy consumers",
          "10% exemption on consumption charges for Low Tension (LT) energy consumers",
          "Valid for 5 years for standard manufacturing units, 10 years for SEZ units",
          "Applicable to both new units and existing units undergoing expansion",
        ],
        bestFor: ["New Manufacturing Units", "Expanding Manufacturers in Gujarat", "SEZ Units", "HT & LT Energy Consumers"],
        whatWeDo: [
          "Eligibility Assessment: Verifying unit qualification under Gujarat's industrial policy",
          "Application Filing: Submitting electricity duty exemption application with correct documentation",
          "Coordination with GEB: Liaising with Gujarat Energy Development Agency / utility boards",
          "Ongoing Compliance: Tracking renewal timelines and supporting continued exemption claims",
        ],
        whyChoose: [
          "Reduces one of the highest recurring costs for manufacturing units - energy bills",
          "Stacks with other Gujarat industrial incentives for maximum benefit",
          "Only manufacturing activities qualify - we ensure correct eligibility before application",
          "Significant savings compounded over 5-10 years on electricity costs alone",
        ],
      },
      {
        id: "pmfme",
        label: "PMFME Scheme",
        title: "PMFME - Prime Minister Micro Food Processing Enterprises",
        description:
          "PMFME provides credit-linked capital subsidy to micro food processing enterprises for upgradation or setting up new units. Operated under the Ministry of Food Processing Industries, it targets individual units, SHGs, FPOs, NGOs, cooperatives, and private companies in the food processing sector.",
        keyBenefits: [
          "Credit-linked capital subsidy at 35% of eligible project cost",
          "Maximum subsidy of ₹10.0 lakhs per unit for upgradation or new setup",
          "Covers food processing units across categories - individual, SHG, FPO, NGO, cooperative",
          "ROI and tenure governed by bank and loan facility provider terms",
        ],
        bestFor: ["Individual Food Processors", "SHGs & FPOs", "NGOs & Cooperatives", "Private Limited Companies in Food Processing"],
        whatWeDo: [
          "Project Report Preparation: Building a bankable project report that meets PMFME guidelines",
          "Subsidy Application Filing: End-to-end submission with all mandatory documentation",
          "Bank Coordination: Liaising with lenders to align loan and subsidy disbursement",
          "SHG / FPO Onboarding: Supporting group-level applications for maximum collective benefit",
        ],
        whyChoose: [
          "One of the highest capital subsidy rates available for food sector MSMEs at 35%",
          "Structured for businesses that are upgrading existing operations or starting new ones",
          "Eligibility spans a wide range of entity types - individual to corporate",
          "We handle documentation end-to-end so subsidy is not left on the table",
        ],
      },
      {
        id: "naiff",
        label: "NAIFF - Agri Infra Fund",
        title: "NAIFF - National Agri Infra Financing Facility",
        description:
          "NAIFF provides financing support for post-harvest management infrastructure and community farming assets. Only new agriculture projects qualify - including cold storage, primary processing, warehouses, custom hiring, greenhouse, polyhouse, and vertical farming. Land must be owned or on lease for 7-8 years.",
        keyBenefits: [
          "Loan up to ₹2 Crore for eligible agri-infrastructure projects",
          "3% Interest Subvention on the loan outstanding",
          "ROI: Approx 9% (effective rate after subvention)",
          "Re-payment period: 7 years including 2 years moratorium",
        ],
        bestFor: ["FPOs", "Private Companies in Agri", "Individual Entrepreneurs", "Startups & MSMEs in Agriculture"],
        whatWeDo: [
          "Project Scoping: Identifying eligible project types under NAIFF guidelines",
          "Land Documentation: Ensuring ownership or valid lease documentation is in order",
          "DPR Preparation: Detailed project report as required for bank submission",
          "Bank & NABARD Liaison: Coordinating with lenders and implementing agencies",
        ],
        whyChoose: [
          "3% interest subvention dramatically reduces effective borrowing cost",
          "Designed specifically for new agri-infrastructure - not for working capital",
          "2-year moratorium provides cash flow relief during project setup phase",
          "We verify land eligibility upfront to prevent rejection at application stage",
        ],
      },
      {
        id: "pmegp",
        label: "PMEGP",
        title: "PMEGP - Prime Minister's Employment Generation Programme",
        description:
          "PMEGP is one of India's flagship employment generation schemes, providing capital subsidy for setting up new micro-enterprises in manufacturing and service sectors. Run by MSME through KVIC, it targets individuals with basic documentation and supports both service and manufacturing projects across pan-India.",
        keyBenefits: [
          "Service sector: Up to ₹20 Lakhs project support",
          "Manufacturing sector: Up to ₹50 Lakhs project support",
          "Capital subsidy: 15% to 35% depending on category and geography",
          "ROI: Approx 8%-12% | Moratorium Period: Up to 1 year | Tenure: Approx 5 to 7 years",
        ],
        bestFor: ["Individual Entrepreneurs", "New Projects in Manufacturing", "Service Sector Startups", "Rural & Urban MSMEs"],
        whatWeDo: [
          "Eligibility Verification: Confirming applicant qualifies (individual docs, new project, own/leased land)",
          "Application Filing on KVIC Portal: Complete end-to-end submission",
          "EDP Training Coordination: Assisting applicants in fulfilling the mandatory training requirement",
          "Bank Tie-Up: Linking approved applications with participating lenders for disbursement",
        ],
        whyChoose: [
          "One of the widest-reach schemes - open to anyone with individual documentation",
          "Subsidy of up to 35% for SC/ST, women, ex-servicemen, and NER applicants",
          "Only new projects are eligible - we structure the application correctly from day one",
          "KVIC, KVIB, and DIC channels available - we identify the fastest route",
        ],
      },
      {
        id: "rips-2024",
        label: "RIPS 2024 (Rajasthan)",
        title: "Rajasthan Investment Promotion Scheme (RIPS) 2024",
        description:
          "RIPS 2024 is Rajasthan's flagship industrial incentive framework offering a comprehensive package of subsidies, exemptions, and incentives for businesses investing in the state. It covers manufacturing, services, sunrise sectors, MSMEs, startups, and tourism with varying thresholds and booster programs.",
        keyBenefits: [
          "Investment Subsidy: 75% SGST reimbursement for 7-10 years",
          "Capital Subsidy: Up to 28% of EFCI depending on project size and area",
          "Turnover Linked Incentive: Up to 2% of Net Sales",
          "Employment, Thrust, Anchor & Sunrise Boosters available",
          "Interest Subvention: 5% for loans",
          "Exemptions on Electricity Duty, Stamp Duty, Conversion Charges, Mandi Fee",
        ],
        bestFor: ["MSMEs Investing in Rajasthan", "Startups (Bronze Q-Rate or higher)", "FPOs/FPCs with 50+ Farmers", "Manufacturing & Services Enterprises"],
        whatWeDo: [
          "RIPS Eligibility Mapping: Identifying which booster and incentive category applies",
          "Application Filing: Submitting RIPS 2024 application with investment and project documentation",
          "EFCI Calculation: Ensuring correct eligible fixed capital investment computation",
          "Ongoing Incentive Claims: Supporting SGST reimbursement and other periodic claim filings",
        ],
        whyChoose: [
          "One of the most comprehensive state investment incentive packages in India",
          "Stacks SGST reimbursement + capital subsidy + interest subvention for maximum benefit",
          "Minimum thresholds: ₹25 Cr (Services/MSMEs), ₹50 Cr (Manufacturing), ₹10 Cr (Tourism)",
          "Startups capped at ₹5 Cr annually - we ensure claim is optimally structured",
        ],
      },
      {
        id: "ahidf",
        label: "Loan for Dairy Business (AHIDF)",
        title: "Loan for Dairy Business - AHIDF (Animal Husbandry Infrastructure Development Fund)",
        description:
          "AHIDF provides loans for dairy processing, value-addition, and animal husbandry infrastructure. It targets private sector investment in dairy processing, animal feed manufacturing, vaccine facilities, and animal waste management with attractive interest subvention and credit guarantee coverage.",
        keyBenefits: [
          "Loan up to 90% of eligible project cost",
          "3% Interest Subvention on the outstanding loan",
          "Credit Guarantee Coverage: 25% of loan amount",
          "Re-payment period: 8 years including 2 years moratorium",
        ],
        bestFor: ["FPOs in Dairy", "Private Companies in Animal Husbandry", "Individual Dairy Entrepreneurs", "Section 8 Companies & MSMEs"],
        whatWeDo: [
          "Project Identification: Mapping eligible dairy/animal husbandry activities under AHIDF",
          "DPR & Financial Model: Preparing detailed project report with repayment projections",
          "NABARD / Bank Coordination: Submitting and tracking applications through implementing banks",
          "Credit Guarantee Processing: Assisting with CGTMSE-linked guarantee coverage application",
        ],
        whyChoose: [
          "90% loan coverage means minimal promoter equity required for project execution",
          "3% interest subvention brings effective cost of capital down significantly",
          "25% credit guarantee reduces bank risk - improving approval probability",
          "2-year moratorium aligned with project gestation period in dairy infrastructure",
        ],
      },
    ],
  },
];

export function MsmeBenefitsHub() {
  return <ServiceHub data={MSME_DATA} sidebarPrompt="Not sure which MSME scheme applies to your business?" />;
}
