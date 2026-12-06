const fs = require('fs');

const newSchemes = [
  {
    slug: "msme-hackathon-3-0",
    name: "MSME Hackathon 3.0",
    tag: "Central Government",
    about: "MSME Hackathon provides financial support to innovative startups working on technology-driven solutions. - Grants of up to ₹15 lakh along with incubation, mentoring, and commercialization support to convert innovative ideas into market-ready products. Target Stage: Idea Stage, Prototype, MVP, Early Startup.",
    fundingOrg: "MSME",
    deadline: "Active",
    focus: ["IT/ITES", "Manufacturing", "Services"],
    state: "All India",
    fundType: "Grant",
    reservation: "General",
    portalLink: "",
    documents: ["Aadhar Card", "PAN Card", "Project Report", "Pitch Deck"]
  },
  {
    slug: "biotech-innovation-grant-support",
    name: "Biotech Innovation Grant Support",
    tag: "Central Government",
    about: "A government-backed program that helps early-stage entrepreneurs in transforming innovative ideas into proof-of-concept solutions. - Grants of up to ₹50,00,000 for idea stage to POC.",
    fundingOrg: "BIRAC / DBT",
    deadline: "Active",
    focus: ["Healthcare", "Agri-Tech", "IT/ITES"],
    state: "All India",
    fundType: "Grant",
    reservation: "General",
    portalLink: "",
    documents: ["Aadhar Card", "PAN Card", "Project Report", "Company Incorporation Certificate"]
  }
];

let generatedCode = "";
newSchemes.forEach(s => {
  generatedCode += `  {
    slug: "${s.slug}",
    name: "${s.name}",
    tag: "${s.tag}",
    about: "${s.about}",
    fundingOrg: "${s.fundingOrg}",
    deadline: "${s.deadline}",
    focus: ${JSON.stringify(s.focus)},
    state: "${s.state}",
    fundType: "${s.fundType}",
    reservation: "${s.reservation}",
    portalLink: "${s.portalLink}",
    documents: ${JSON.stringify(s.documents)}
  },\n`;
});

let content = fs.readFileSync('./src/lib/dashboardData.ts', 'utf8');
content = content.replace(/\];\s*$/, generatedCode + '];\n');
fs.writeFileSync('./src/lib/dashboardData.ts', content, 'utf8');
console.log('Added image data to dashboardData.ts');
