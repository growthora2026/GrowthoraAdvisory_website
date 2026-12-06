import { createClient } from '@sanity/client';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';

try {
  const envFile = fs.readFileSync(path.join(process.cwd(), '.env'), 'utf8');
  envFile.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
      process.env[key.trim()] = value.trim();
    }
  });
} catch (e) {
  // Ignore if .env doesn't exist
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'x5yapanw',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN
});

const SERVICES = [
  {
    title: 'Business Registration',
    slug: 'business-registration',
    description: 'Register your Private Ltd, LLP, or OPC business quickly and easily.',
    blurb: 'Fast and compliant business registration services for your startup or enterprise.',
    idealFor: ['New entrepreneurs', 'Startups needing formal structure', 'Freelancers transitioning to agencies'],
    items: ['Name Approval', 'DIN & DSC Creation', 'Incorporation Certificate', 'PAN & TAN'],
    outcomes: ['A fully registered business entity', 'Ready for bank account opening'],
    timeline: '7-14 Days',
    detailedDescription: blockText([
      'Starting a new business requires laying down a solid legal foundation. Our Business Registration services are designed to simplify the complex incorporation process.',
      'We guide you through choosing the right entity type—whether it\'s a Private Limited Company, a Limited Liability Partnership (LLP), or a One Person Company (OPC). Our experts handle all the paperwork, ensuring complete compliance with the Ministry of Corporate Affairs (MCA).'
    ]),
    benefits: blockText([
      'Expert Guidance on Entity Selection',
      'End-to-end Handling of MCA Compliance',
      'Fast-track Name Approval and DSC/DIN Creation',
      'Dedicated Support for PAN & TAN Application'
    ]),
    process: blockText([
      '1. Initial Consultation and Document Collection',
      '2. DSC (Digital Signature) & DIN (Director Identification Number) Registration',
      '3. Name Approval Application (SPICe+ Part A)',
      '4. Final Incorporation Filing (SPICe+ Part B)',
      '5. Issuance of Incorporation Certificate, PAN, and TAN'
    ]),
    documentsRequired: blockText([
      'PAN Card of all Directors/Partners',
      'Aadhaar Card / Passport / Voter ID',
      'Latest Bank Statement / Utility Bill (for address proof)',
      'Passport size photographs',
      'NOC from the owner of the registered office address'
    ]),
    faqs: [
      { question: 'How long does the registration take?', answer: blockText(['Typically, it takes about 7-14 working days, subject to government processing times.']) },
      { question: 'Do I need a commercial space for registration?', answer: blockText(['No, a residential address can also be used as the registered office address, provided you have an NOC from the owner.']) }
    ]
  },
  {
    title: 'GST Registration',
    slug: 'gst-registration',
    description: 'Get your New GST Registration & File Returns efficiently.',
    blurb: 'Hassle-free GST registration and return filing for businesses across India.',
    idealFor: ['Businesses crossing threshold limits', 'E-commerce sellers', 'B2B service providers'],
    items: ['Application Filing', 'Document Verification', 'GSTIN Issuance', 'Initial Return Filing Guidance'],
    outcomes: ['Active GSTIN', 'Compliance with indirect tax laws'],
    timeline: '3-7 Days',
    detailedDescription: blockText([
      'Goods and Services Tax (GST) is a mandatory indirect tax registration for businesses crossing the threshold limit or selling goods across state lines.',
      'Our GST registration and advisory services ensure you remain fully compliant, helping you claim Input Tax Credit (ITC) efficiently and avoid hefty penalties.'
    ]),
    benefits: blockText([
      'Quick and Error-free Application Filing',
      'Assistance with Notice Replies and Department Queries',
      'Guidance on Invoicing and ITC Optimization',
      'Timely Return Filing Services (GSTR-1, GSTR-3B)'
    ]),
    process: blockText([
      '1. Document Collection and Review',
      '2. TRN Generation on the GST Portal',
      '3. Filing of Form GST REG-01',
      '4. Aadhaar Authentication',
      '5. Issuance of GSTIN and Certificate'
    ]),
    documentsRequired: blockText([
      'PAN Card of the Business / Proprietor',
      'Aadhaar Card of the Authorized Signatory',
      'Proof of Business Registration (Incorporation Certificate/Partnership Deed)',
      'Proof of Principal Place of Business (Utility Bill / Rent Agreement)',
      'Cancelled Cheque / Bank Statement'
    ]),
    faqs: [
      { question: 'Is GST mandatory for e-commerce sellers?', answer: blockText(['Yes, businesses selling goods or services through e-commerce operators must obtain GST registration regardless of their turnover.']) },
      { question: 'How soon will I get my GSTIN?', answer: blockText(['Usually within 3 to 7 working days, provided there are no queries from the tax department.']) }
    ]
  },
  {
    title: 'MSME Registration',
    slug: 'msme-registration',
    description: 'Udyam Registration for MSME Benefits.',
    blurb: 'Register as an MSME and unlock government benefits, subsidies, and priority lending.',
    idealFor: ['Manufacturing units', 'Service enterprises', 'Small business owners'],
    items: ['Udyam Portal Filing', 'Classification check', 'Certificate Issuance'],
    outcomes: ['Udyam Registration Certificate', 'Eligibility for MSME loans'],
    timeline: '1-3 Days',
    detailedDescription: blockText([
      'Micro, Small, and Medium Enterprises (MSME) registration, now known as Udyam Registration, unlocks numerous benefits offered by the government.',
      'We help you seamlessly register your business on the Udyam portal so you can access collateral-free loans, subsidized interest rates, and priority in government tenders.'
    ]),
    benefits: blockText([
      'Access to Collateral-Free Bank Loans',
      'Protection against Delayed Payments',
      'Discount on Trademark and Patent Registrations',
      'Priority in Government Tenders'
    ]),
    process: blockText([
      '1. Collection of Aadhaar and PAN details',
      '2. NIC Code Selection based on your business activity',
      '3. Filing application on the Udyam Portal',
      '4. OTP Verification',
      '5. Download and Delivery of Udyam Certificate'
    ]),
    documentsRequired: blockText([
      'Aadhaar Number of the applicant',
      'PAN Card of the Business',
      'Bank Account Details (Account Number and IFSC Code)',
      'Details of Investment and Turnover'
    ]),
    faqs: [
      { question: 'Is MSME registration free?', answer: blockText(['The government does not charge any fee on the portal. Our nominal fees cover the professional advisory and processing support to ensure correct NIC classification.']) }
    ]
  },
  {
    title: 'Startup India',
    slug: 'startup-india',
    description: 'DPIIT Recognition & Startup India Benefits.',
    blurb: 'Get recognized under Startup India to avail tax exemptions and funding opportunities.',
    idealFor: ['Innovative startups', 'Tech-driven enterprises', 'Early-stage founders'],
    items: ['DPIIT Application', 'Pitch Deck Review', 'Recognition Certificate'],
    outcomes: ['DPIIT Certificate', 'Access to Startup India Seed Fund'],
    timeline: '10-20 Days',
    detailedDescription: blockText([
      'The Startup India Initiative aims to build a strong ecosystem for nurturing innovation and startups in the country.',
      'We assist innovative startups in obtaining DPIIT recognition, enabling them to access tax exemptions (Section 80IAC), angel tax exemption, and the Startup India Seed Fund.'
    ]),
    benefits: blockText([
      '3-Year Income Tax Exemption',
      'Exemption from Angel Tax',
      'Fast-track Patent Applications with 80% fee rebate',
      'Easier access to Government Funds and Tenders'
    ]),
    process: blockText([
      '1. Review of Business Model and Pitch Deck',
      '2. Drafting the Write-up for Innovation / Scalability',
      '3. Filing the Application on Startup India Portal',
      '4. Query Resolution (if any)',
      '5. DPIIT Certificate Issuance'
    ]),
    documentsRequired: blockText([
      'Certificate of Incorporation',
      'Brief Write-up on Innovation and Scalability',
      'Website / App link / Pitch Deck',
      'Details of Directors/Founders'
    ]),
    faqs: [
      { question: 'Which entities can apply for DPIIT recognition?', answer: blockText(['Private Limited Companies, Registered Partnerships, and Limited Liability Partnerships (LLPs) incorporated within the last 10 years are eligible.']) }
    ]
  },
  {
    title: 'Taxation Services',
    slug: 'taxation-services',
    description: 'ITR, TDS, ROC Filings and complete tax compliance.',
    blurb: 'End-to-end taxation services to keep your business compliant and penalty-free.',
    idealFor: ['Private Limited Companies', 'LLPs', 'High net-worth individuals'],
    items: ['Income Tax Return', 'TDS Filing', 'ROC Annual Filing', 'Tax Advisory'],
    outcomes: ['Zero penalty compliance', 'Optimized tax savings'],
    timeline: 'Ongoing / Annual',
    detailedDescription: blockText([
      'Tax compliance is critical for the smooth functioning of any enterprise. Our comprehensive taxation services cover Direct and Indirect taxes, ensuring you never miss a deadline.',
      'From Income Tax Returns (ITR) to TDS filings and MCA/ROC compliances, our CAs provide strategic advice to optimize your tax liabilities legally.'
    ]),
    benefits: blockText([
      'Avoid Late Fees and Penalties',
      'Accurate Financial Reporting',
      'Proactive Tax Planning and Advisory',
      'Representation before Tax Authorities'
    ]),
    process: blockText([
      '1. Monthly/Quarterly Accounting and Bookkeeping review',
      '2. Tax Computation and Planning',
      '3. Review of Draft Returns with Management',
      '4. Final Filing of ITR, TDS, or ROC forms',
      '5. Archiving of Acknowledgements and Challans'
    ]),
    documentsRequired: blockText([
      'Bank Statements for the Financial Year',
      'Sales and Purchase Invoices',
      'Previous Year Tax Returns',
      'Investment Proofs (for individuals)'
    ]),
    faqs: [
      { question: 'What is ROC Annual Filing?', answer: blockText(['Every incorporated company must file its Audited Financial Statements and Annual Return with the Registrar of Companies (ROC) every year.']) }
    ]
  },
  {
    title: 'Trademark Registration',
    slug: 'trademark-registration',
    description: 'Protect your brand identity with Trademark Registration.',
    blurb: 'Secure your logo, name, and brand identity from infringement.',
    idealFor: ['Brands with unique names', 'D2C companies', 'Franchisors'],
    items: ['Trademark Search', 'Application Filing (TM)', 'Objection Handling', 'Final Registration (R)'],
    outcomes: ['Legal ownership of brand', 'Protection against copycats'],
    timeline: '6-12 Months (TM allowed in 1 day)',
    detailedDescription: blockText([
      'A trademark protects your brand name, logo, or slogan, giving you exclusive legal rights to use it. In a competitive market, securing your intellectual property is paramount.',
      'We handle the entire lifecycle of trademark registration, from a comprehensive initial search to responding to examiner objections and representing you at hearings.'
    ]),
    benefits: blockText([
      'Exclusive Legal Rights to your Brand Name',
      'Protection against Counterfeiting',
      'Builds Trust and Goodwill among customers',
      'Creates an Intangible Asset for your business'
    ]),
    process: blockText([
      '1. Comprehensive Trademark Search in relevant classes',
      '2. Filing of TM Application (You can use the TM symbol)',
      '3. Examination Report (Reply to objections if raised)',
      '4. Publication in the Trademark Journal',
      '5. Issuance of Registration Certificate (Use the R symbol)'
    ]),
    documentsRequired: blockText([
      'Logo/Brand Name to be registered',
      'Applicant details (Name, Address, Nationality)',
      'MSME / Startup India Certificate (for fee reduction)',
      'User Affidavit (if the mark is already in use)'
    ]),
    faqs: [
      { question: 'When can I use the TM symbol?', answer: blockText(['You can start using the TM symbol immediately after we file your application and provide you with the acknowledgement receipt.']) }
    ]
  },
  {
    title: 'ISO Certification',
    slug: 'iso-certification',
    description: 'ISO 9001, 14001 & More certifications for quality assurance.',
    blurb: 'Gain trust and bid for government tenders with internationally recognized ISO certificates.',
    idealFor: ['Manufacturers', 'B2B Service providers', 'Exporters'],
    items: ['Process Audit', 'Documentation', 'Implementation', 'Certification Issuance'],
    outcomes: ['ISO Certificate', 'Enhanced brand credibility'],
    timeline: '15-30 Days',
    detailedDescription: blockText([
      'ISO Certifications demonstrate your commitment to quality, security, and environmental standards. They are often mandatory for participating in government tenders and global supply chains.',
      'We assist with ISO 9001 (Quality), ISO 14001 (Environment), ISO 27001 (Information Security), and more, providing complete audit and documentation support.'
    ]),
    benefits: blockText([
      'Global Recognition and Credibility',
      'Eligibility for Large Corporate and Government Tenders',
      'Improved Internal Processes and Efficiency',
      'Higher Customer Satisfaction'
    ]),
    process: blockText([
      '1. Gap Analysis of current processes',
      '2. Preparation of Quality Manuals and Documentation',
      '3. Implementation and Internal Audit',
      '4. Final Certification Audit by the ISO body',
      '5. Issuance of ISO Certificate'
    ]),
    documentsRequired: blockText([
      'Business Registration Proof',
      'Scope of Business Activities',
      'Sales and Purchase Bills',
      'Company Letterhead'
    ]),
    faqs: [
      { question: 'Is ISO certification valid for a lifetime?', answer: blockText(['No, typically ISO certificates are valid for 3 years and require annual surveillance audits to maintain the certification.']) }
    ]
  },
  {
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    description: 'Grow your brand online with our digital marketing services.',
    blurb: 'Data-driven marketing to increase your reach, leads, and sales.',
    idealFor: ['Retailers', 'Tech startups', 'Local service providers'],
    items: ['SEO', 'Social Media Management', 'Performance Marketing (Ads)', 'Content Creation'],
    outcomes: ['Increased website traffic', 'Higher lead generation'],
    timeline: 'Monthly Retainer',
    detailedDescription: blockText([
      'In the digital age, a strong online presence is crucial. Our digital marketing services combine creativity with data-driven strategies to deliver measurable ROI.',
      'From ranking higher on Google to running highly targeted ad campaigns on Facebook and LinkedIn, we act as your extended growth team.'
    ]),
    benefits: blockText([
      'Targeted Lead Generation',
      'Improved Brand Awareness',
      'Higher ROI compared to traditional marketing',
      'Real-time Analytics and Performance Tracking'
    ]),
    process: blockText([
      '1. Digital Audit and Strategy Formulation',
      '2. Setup of Tracking and Analytics Tools',
      '3. Campaign Creation and Creative Design',
      '4. Execution and Continuous Optimization',
      '5. Monthly Performance Reporting'
    ]),
    documentsRequired: blockText([
      'Access to Website CMS',
      'Access to Social Media Accounts',
      'Brand Guidelines (Logos, Colors, Fonts)'
    ]),
    faqs: [
      { question: 'When can I expect results from SEO?', answer: blockText(['SEO is a long-term strategy. Typically, noticeable improvements in rankings and organic traffic take 3 to 6 months.']) }
    ]
  },
  {
    title: 'Project Report',
    slug: 'project-report',
    description: 'Bank Loan & Funding Project Reports.',
    blurb: 'Professionally drafted project reports and financial models to secure bank loans and funding.',
    idealFor: ['Businesses seeking bank loans', 'Founders raising VC funding', 'Subsidy applicants'],
    items: ['Financial Projections', 'Market Analysis', 'CMA Data preparation', 'Pitch Deck'],
    outcomes: ['Bank-ready report', 'Higher chances of loan approval'],
    timeline: '7-14 Days',
    detailedDescription: blockText([
      'Securing a bank loan, subsidy, or venture capital requires a highly detailed, professionally drafted Project Report and CMA Data.',
      'Our team of financial experts prepares robust financial projections, market analysis, and business plans tailored to meet the strict standards of banking institutions and investors.'
    ]),
    benefits: blockText([
      'Higher Approval Rates for Loans and Subsidies',
      'Accurate 5-year Financial Projections',
      'Comprehensive Market and Competitor Analysis',
      'Compliance with Bank formats (CMA Data)'
    ]),
    process: blockText([
      '1. Understanding Business Model and Revenue Streams',
      '2. Collection of Past Financial Data',
      '3. Drafting Financial Projections and Assumptions',
      '4. Review with the Client',
      '5. Final Report Delivery'
    ]),
    documentsRequired: blockText([
      'Past 3 Years Audited Financials (if existing business)',
      'Quotations for proposed Machinery/Assets',
      'Details of Promoters and their Net Worth',
      'Business Model and Sales Assumptions'
    ]),
    faqs: [
      { question: 'Do you guarantee loan approval with your project report?', answer: blockText(['While we guarantee a highly professional, bank-ready report that maximizes your chances, final approval depends on the bank\'s internal policies and your credit score.']) }
    ]
  },
  {
    title: 'Government Tenders',
    slug: 'government-tenders',
    description: 'Bid & Win Government Tenders easily.',
    blurb: 'Complete assistance in finding, applying, and winning government tenders on GeM and other portals.',
    idealFor: ['Contractors', 'Manufacturers', 'IT Service providers'],
    items: ['GeM Registration', 'Tender Search', 'Bid Preparation', 'Documentation Support'],
    outcomes: ['Successful bid submission', 'New government contracts'],
    timeline: 'Project Based',
    detailedDescription: blockText([
      'Government procurement represents a massive business opportunity, but the bidding process can be highly bureaucratic and complex.',
      'We provide end-to-end tender management services. From registering your business on the GeM portal to preparing technical and financial bids, we ensure your application stands out and complies with all tender terms.'
    ]),
    benefits: blockText([
      'Zero Error Bid Submission',
      'Save Time and Administrative Effort',
      'Access to High-value Government Contracts',
      'Expert Handling of EMD and BG Documentation'
    ]),
    process: blockText([
      '1. Vendor Registration on Portals (e.g., GeM)',
      '2. Tender Search based on your profile',
      '3. Preparation of Technical and Commercial Bids',
      '4. Final Online Submission using DSC',
      '5. Follow-up till Tender Opening'
    ]),
    documentsRequired: blockText([
      'Class 3 Digital Signature Certificate (DSC)',
      'Past Work Orders and Completion Certificates',
      'Turnover Certificate / Balance Sheets',
      'ISO / MSME Certificates (for exemptions)'
    ]),
    faqs: [
      { question: 'Can MSMEs get exemptions in tenders?', answer: blockText(['Yes, registered MSMEs are often exempted from paying Earnest Money Deposit (EMD) and tender document fees.']) }
    ]
  }
];

const SCHEMES = [
  {
    name: 'Prime Minister Employment Generation Programme (PMEGP)',
    slug: 'pmegp',
    shortDescription: 'Credit-linked subsidy scheme for setting up new micro-enterprises.',
    benefits: ['Up to 35% subsidy', 'For manufacturing up to ₹50L', 'For service sector up to ₹20L'],
    eligibility: ['Any individual above 18 years of age', 'Minimum VIII standard pass for projects above ₹10L (manufacturing)'],
    documentsRequired: ['Aadhaar Card', 'PAN Card', 'Project Report', 'Caste Certificate (if applicable)']
  },
  {
    name: 'Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)',
    slug: 'empoweredge-mse-cgtmse',
    shortDescription: 'Collateral-free loans for MSMEs backed by government guarantee.',
    benefits: ['Collateral free loan up to ₹5 Crore', 'Credit guarantee cover up to 85%'],
    eligibility: ['New and existing Micro and Small Enterprises', 'Manufacturing or Service sector'],
    documentsRequired: ['Udyam Registration', 'Project Report', 'Bank Loan Application', 'Financial Projections']
  },
  {
    name: 'Pradhan Mantri Mudra Yojana (PMMY)',
    slug: 'prime-minister-mudra-yojna',
    shortDescription: 'Loans up to ₹10 Lakhs for non-corporate, non-farm small/micro enterprises.',
    benefits: ['Shishu: up to ₹50,000', 'Kishor: ₹50,000 to ₹5 Lakhs', 'Tarun: ₹5 Lakhs to ₹10 Lakhs'],
    eligibility: ['Small business owners', 'Shopkeepers', 'Artisans', 'Vendors'],
    documentsRequired: ['ID Proof', 'Address Proof', 'Business Proof', 'Quotations for machinery/items']
  }
];

function blockText(textArray) {
  return textArray.map(text => ({
    _type: 'block',
    _key: uuidv4(),
    style: 'normal',
    children: [
      {
        _type: 'span',
        _key: uuidv4(),
        text: text,
        marks: []
      }
    ]
  }));
}

async function seed() {
  if (!process.env.SANITY_API_TOKEN) {
    console.error("Missing SANITY_API_TOKEN environment variable.");
    process.exit(1);
  }

  console.log("Starting migration...");

  // Create a default scheme category
  const categoryDoc = {
    _type: 'schemeCategory',
    _id: 'cat-general',
    title: 'General Schemes',
    slug: { _type: 'slug', current: 'general-schemes' },
    description: 'General government schemes.'
  };
  
  await client.createOrReplace(categoryDoc);
  console.log("Created/Updated category: General Schemes");

  for (const service of SERVICES) {
    const doc = {
      _type: 'servicePage',
      _id: `service-${service.slug}`,
      title: service.title,
      slug: { _type: 'slug', current: service.slug },
      description: service.description,
      blurb: service.blurb,
      idealFor: service.idealFor,
      items: service.items,
      outcomes: service.outcomes,
      timeline: service.timeline,
      detailedDescription: service.detailedDescription,
      benefits: service.benefits,
      process: service.process,
      documentsRequired: service.documentsRequired,
      faqs: service.faqs
    };
    await client.createOrReplace(doc);
    console.log(`Created service: ${service.title}`);
  }

  for (const scheme of SCHEMES) {
    const doc = {
      _type: 'schemePage',
      _id: `scheme-${scheme.slug}`,
      name: scheme.name,
      slug: { _type: 'slug', current: scheme.slug },
      category: {
        _type: 'reference',
        _ref: 'cat-general'
      },
      shortDescription: scheme.shortDescription,
      benefits: blockText(scheme.benefits),
      eligibility: blockText(scheme.eligibility),
      documentsRequired: blockText(scheme.documentsRequired)
    };
    await client.createOrReplace(doc);
    console.log(`Created scheme: ${scheme.name}`);
  }

  console.log("Migration complete!");
}

seed().catch(err => {
  console.error("Migration failed:", err);
});
