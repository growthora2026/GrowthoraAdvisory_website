const fs = require('fs');

let content = fs.readFileSync('./src/lib/dashboardData.ts', 'utf8');

const certDesc = " This certification is a crucial requirement for establishing a formal business presence and ensuring compliance with regulatory standards. Securing this document builds trust with stakeholders and unlocks access to formal banking, government tenders, and credit facilities. It serves as a foundational step for any ambitious venture aiming for sustainable long-term growth and operational excellence in a competitive market.";

const grantDesc = " This initiative is designed to empower businesses by providing vital financial and strategic support. It aims to accelerate growth, foster innovation, and improve operational efficiency for emerging enterprises. Eligible candidates can leverage this opportunity to scale their operations, enhance their market presence, and drive technological advancements. By participating, beneficiaries gain access to a comprehensive suite of resources and expert guidance.";

const loanDesc = " This credit-linked program offers accessible financing options to help businesses meet their capital requirements. It is tailored to support expansion, machinery upgrades, and working capital needs without undue financial strain. Through favorable terms and structured repayment plans, it enables sustainable enterprise growth. This is an excellent opportunity for entrepreneurs looking to strengthen their financial foundation and scale up confidently.";

const defaultDesc = " This strategic program is aimed at fostering inclusive economic development and industry competitiveness. It provides a robust framework of support, enabling participants to overcome structural barriers and achieve their business goals. With a focus on long-term sustainability, it offers a mix of capacity building, market access, and structural enhancements. Beneficiaries will find it highly instrumental in navigating modern business challenges effectively.";

// Replace about field by injecting the paragraph before the ' - ' or at the end if no ' - '
let updatedContent = content.replace(/about:\s*"([^"]+)"/g, (match, aboutText) => {
  let parts = aboutText.split(' - ');
  let shortDesc = parts[0];
  let benefits = parts[1] || "";
  
  let injection = defaultDesc;
  if (match.toLowerCase().includes('certif') || match.toLowerCase().includes('regist')) {
    injection = certDesc;
  } else if (match.toLowerCase().includes('grant') || match.toLowerCase().includes('subsidy')) {
    injection = grantDesc;
  } else if (match.toLowerCase().includes('loan') || match.toLowerCase().includes('credit')) {
    injection = loanDesc;
  }

  // Ensure we don't duplicate if already long
  if (shortDesc.length < 200) {
    shortDesc = shortDesc.trim();
    if (!shortDesc.endsWith('.')) shortDesc += '.';
    shortDesc += injection;
  }

  let newAbout = benefits ? `${shortDesc} - ${benefits}` : shortDesc;
  return `about: "${newAbout}"`;
});

fs.writeFileSync('./src/lib/dashboardData.ts', updatedContent, 'utf8');
console.log('Descriptions augmented to 4-5 lines for all schemes.');
