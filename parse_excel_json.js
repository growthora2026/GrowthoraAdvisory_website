const fs = require('fs');

const data = JSON.parse(fs.readFileSync('./src/lib/schemes_from_excel.json', 'utf8'));

let output = `export interface DashboardScheme {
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
}

export const DASHBOARD_SCHEMES: DashboardScheme[] = [
`;

data.forEach(item => {
  const name = item['Scheme'] || '';
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const ministry = item['Ministry/Department'] || '';
  const supportType = item['Support Type'] || '';
  const targetUse = item['Target / Use'] || '';
  const status = item['2026 Status Note'] || '';
  const portal = item['Official Application / Programme URL'] || '';

  let tag = 'Business Growth';
  const stLower = supportType.toLowerCase();
  if (stLower.includes('credit') || stLower.includes('loan') || stLower.includes('funding')) {
    tag = 'Capital';
  } else if (stLower.includes('subsidy')) {
    tag = 'Subsidies';
  } else if (stLower.includes('cert') || stLower.includes('quality')) {
    tag = 'Certifications';
  }

  let fundType = 'Grant';
  if (stLower.includes('subsidy')) fundType = 'Subsidy';
  else if (stLower.includes('credit') || stLower.includes('loan')) fundType = 'Loan';
  else if (stLower.includes('seed') || stLower.includes('equity')) fundType = 'Equity';

  let res = 'General';
  const tLower = targetUse.toLowerCase();
  const nLower = name.toLowerCase();
  if (tLower.includes('sc/st') || nLower.includes('sc/st')) res = 'SC/ST';
  else if (tLower.includes('women') || nLower.includes('women')) res = 'Women';
  else if (tLower.includes('minority') || nLower.includes('minority')) res = 'Minority';

  const about = `${targetUse} - ${supportType}`.replace(/"/g, '\\"').replace(/\n/g, ' ');

  output += `  {
    slug: "${slug}",
    name: "${name.replace(/"/g, '\\"')}",
    tag: "${tag}",
    about: "${about}",
    fundingOrg: "${ministry}",
    deadline: "${status.replace(/"/g, '\\"')}",
    focus: ["All Sectors"],
    state: "All India",
    fundType: "${fundType}",
    reservation: "${res}",
    portalLink: "${portal}"
  },
`;
});

output += '];\n';

fs.writeFileSync('./src/lib/dashboardData.ts', output, 'utf8');
console.log('Conversion successful!');
