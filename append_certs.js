const fs = require('fs');

const newSchemes = [
  { name: "Company / LLP Registration", org: "MCA", desc: "Certificate of Incorporation / LLP registration" },
  { name: "DPIIT Startup Recognition", org: "Startup India / DPIIT", desc: "Startup Recognition Certificate" },
  { name: "Design Registration", org: "IP India", desc: "Registered design" },
  { name: "FSSAI Registration / License", org: "FSSAI", desc: "Food business registration/license" },
  { name: "GST Registration", org: "CBIC / GST", desc: "GSTIN / Registration Certificate" },
  { name: "GeM Seller Registration", org: "GeM", desc: "Seller/service-provider account" },
  { name: "Geographical Indication", org: "IP India", desc: "GI registration" },
  { name: "IEC", org: "DGFT", desc: "Import Exporter Code" },
  { name: "LEAN Certification / Participation", org: "MSME", desc: "LEAN programme recognition/certification" },
  { name: "Patent", org: "IP India", desc: "Patent application / grant" },
  { name: "Trademark", org: "IP India", desc: "Trademark registration" },
  { name: "Udyam Registration", org: "MSME", desc: "MSME registration certificate / number" },
  { name: "ZED Certification", org: "MSME", desc: "ZED certification" }
];

let generatedCode = "";
newSchemes.forEach(s => {
  const slug = s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  
  generatedCode += `  {
    slug: "${slug}",
    name: "${s.name}",
    tag: "Certifications",
    about: "All Businesses - ${s.desc}",
    fundingOrg: "${s.org}",
    deadline: "Active",
    focus: ["All Sectors"],
    state: "All India",
    fundType: "Grant",
    reservation: "General",
    portalLink: "",
    documents: ["Aadhar Card", "PAN Card", "Business Incorporation Proof"]
  },\n`;
});

let content = fs.readFileSync('./src/lib/dashboardData.ts', 'utf8');
content = content.replace(/\];\s*$/, generatedCode + '];\n');
fs.writeFileSync('./src/lib/dashboardData.ts', content, 'utf8');
console.log('Added 13 certificates successfully.');
