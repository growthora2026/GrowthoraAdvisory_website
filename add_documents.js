const fs = require('fs');

let content = fs.readFileSync('./src/lib/dashboardData.ts', 'utf8');

// Update interface
content = content.replace(
  'portalLink: string;\n}',
  'portalLink: string;\n  documents: string[];\n}'
);

// We need to inject the documents array into every object in the DASHBOARD_SCHEMES array.
// We can use a regex to find each object and add the documents array.
// But a safer way is to just write a simple replacer.

const docsMapping = {
  'Loan': '["Aadhar Card", "PAN Card", "Udyam Registration", "Project Report", "Last 3 years ITR", "Bank Statement (6 months)"]',
  'Subsidy': '["Aadhar Card", "PAN Card", "Udyam Registration", "CA Certified Project Cost", "Bank Sanction Letter", "Machinery Invoices"]',
  'Certifications': '["Aadhar Card", "PAN Card", "Udyam/MSME Registration", "GST Certificate", "Business Incorporation Proof"]',
  'Equity': '["Pitch Deck", "Founders KYC (Aadhar/PAN)", "Certificate of Incorporation", "DPIIT Recognition", "Financial Projections"]',
  'Grant': '["Aadhar Card", "PAN Card", "DPIIT/Udyam Registration", "Detailed Project Report (DPR)", "Bank Account Details"]'
};

let match;
const regex = /fundType:\s*"([^"]+)",/g;
let newContent = content;

// We will do a manual replace by splitting or just regex replace
newContent = content.replace(/fundType:\s*"([^"]+)",/g, (match, fundType) => {
  const docs = docsMapping[fundType] || docsMapping['Grant'];
  return `${match}\n    documents: ${docs},`;
});

fs.writeFileSync('./src/lib/dashboardData.ts', newContent, 'utf8');
console.log('Documents added successfully!');
