const fs = require('fs');
const path = require('path');

const srcPagesDir = path.resolve('..', 'Growthora', 'src', 'pages');
const targetAppDir = path.resolve('src', 'app');

const pageMappings = [
  { src: 'RegistrationCategoryPage.jsx', dest: 'services/registration/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'ServiceDetailPage.jsx', dest: 'services/registration/[serviceId]/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'FinanceFundingCategoryPage.jsx', dest: 'services/finance-funding/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'FinanceFundingDetailPage.jsx', dest: 'services/finance-funding/[categoryId]/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'CertificationCategoryPage.jsx', dest: 'services/certifications/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'CertificationDetailPage.jsx', dest: 'services/certifications/[serviceSlug]/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'BrandingPage.jsx', dest: 'services/branding/page.tsx', styles: ['branding.css', 'serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'LegalCaCategoryPage.jsx', dest: 'services/legal-ca/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'LegalCaDetailPage.jsx', dest: 'services/legal-ca/[serviceSlug]/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'OperationsCategoryPage.jsx', dest: 'services/operations/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'OperationsDetailPage.jsx', dest: 'services/operations/[serviceSlug]/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'MsmeCategoryPage.jsx', dest: 'services/msme-benefits/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'MsmeDetailPage.jsx', dest: 'services/msme-benefits/[schemeSlug]/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'IpoPage.jsx', dest: 'services/ipo/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'ValuationPage.jsx', dest: 'services/valuation/page.tsx', styles: ['serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'IndustriesPage.jsx', dest: 'industries/page.tsx', styles: ['industries.css', 'serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'AgriculturePage.jsx', dest: 'industries/agriculture/page.tsx', styles: ['agriculture.css', 'industries.css', 'serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] },
  { src: 'ManufacturingPage.jsx', dest: 'industries/manufacturing/page.tsx', styles: ['manufacturing.css', 'industries.css', 'serviceDetail.css', 'blueprint.css', 'index.css', 'animations.css'] }
];

for (const mapping of pageMappings) {
  const srcPath = path.join(srcPagesDir, mapping.src);
  const destPath = path.join(targetAppDir, mapping.dest);
  
  if (!fs.existsSync(srcPath)) {
    console.error('Source not found:', srcPath);
    continue;
  }
  
  let content = fs.readFileSync(srcPath, 'utf8');
  
  // Style imports
  const styleImports = mapping.styles.map(s => `import '@/styles/${s}';`).join('\n');
  content = `'use client';\n${styleImports}\n` + content;
  
  // Replace react-router-dom with next/navigation and next/link
  content = content.replace(/import\s*\{([^}]+)\}\s*from\s*['"]react-router-dom['"];?/g, (match, p1) => {
    const hasParams = p1.includes('useParams');
    const hasNavigate = p1.includes('useNavigate');
    const hasLink = p1.includes('Link');
    const imports = [];
    if (hasParams || hasNavigate) {
      const navHooks = [];
      if (hasParams) navHooks.push('useParams');
      if (hasNavigate) navHooks.push('useRouter');
      imports.push(`import { ${navHooks.join(', ')} } from 'next/navigation';`);
    }
    if (hasLink) {
      imports.push(`import Link from 'next/link';`);
    }
    return imports.join('\n');
  });
  
  // Replace navigate with router
  content = content.replace(/const\s+navigate\s*=\s*useNavigate\(\);?/g, 'const router = useRouter();');
  content = content.replace(/\bnavigate\b/g, 'router');
  content = content.replace(/router\(/g, 'router.push(');
  
  // Fix relative data and style imports
  content = content.replace(/\.\.\/data\//g, '@/data/');
  content = content.replace(/\.\.\/styles\//g, '@/styles/');
  content = content.replace(/\.\.\/components\/ConsultationModal/g, '@/components/ConsultationModal');
  content = content.replace(/\.\.\/components\/AskGrowthoraModal/g, '@/components/AskGrowthoraModal');
  content = content.replace(/\.\.\/components\/FundingSolutionPopup/g, '@/components/FundingSolutionPopup');
  
  // Remove standalone Header and Footer tags
  content = content.replace(/<Header[\s\S]*?\/>/g, '{/* Header rendered globally */}');
  content = content.replace(/<Footer[\s\S]*?\/>/g, '{/* Footer rendered globally */}');
  content = content.replace(/import\s*\{?\s*Header\s*\}?\s*from\s*['"][^'"]+['"];?/g, '');
  content = content.replace(/import\s*\{?\s*Footer\s*\}?\s*from\s*['"][^'"]+['"];?/g, '');
  
  // Ensure destination directory exists
  const destDir = path.dirname(destPath);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  fs.writeFileSync(destPath, content, 'utf8');
  console.log('Created:', destPath);
}

// Also create grantId, ipo/[serviceSlug], valuation/[serviceSlug] routes
const extraRoutes = [
  { src: 'services/finance-funding/[categoryId]/page.tsx', dest: 'services/finance-funding/grants/[grantId]/page.tsx' },
  { src: 'services/ipo/page.tsx', dest: 'services/ipo/[serviceSlug]/page.tsx' },
  { src: 'services/valuation/page.tsx', dest: 'services/valuation/[serviceSlug]/page.tsx' },
];

for (const extra of extraRoutes) {
  const sPath = path.join(targetAppDir, extra.src);
  const dPath = path.join(targetAppDir, extra.dest);
  if (fs.existsSync(sPath)) {
    fs.mkdirSync(path.dirname(dPath), { recursive: true });
    fs.writeFileSync(dPath, fs.readFileSync(sPath, 'utf8'), 'utf8');
    console.log('Created extra dynamic route:', dPath);
  }
}
