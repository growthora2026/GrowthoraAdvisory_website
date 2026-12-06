const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'public', 'incubators');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Definition of each logo with colors, acronym, full name and style
const logos = [
  // Government & Regulatory Bodies
  {
    file: 'startup-india.png',
    bg: '#ffffff',
    primary: '#FF5722',
    secondary: '#0F172A',
    badge: 'DPIIT',
    title: '#startupindia',
    sub: 'GOVT OF INDIA'
  },
  {
    file: 'sidbi.jpg',
    bg: '#ffffff',
    primary: '#0284C7',
    secondary: '#16A34A',
    badge: 'सिडबी',
    title: 'SIDBI',
    sub: 'Small Industries Bank'
  },
  {
    file: 'kvic.png',
    bg: '#ffffff',
    primary: '#D97706',
    secondary: '#1E293B',
    badge: 'KVIC',
    title: 'KVIC BHARAT',
    sub: 'Khadi & Village Ind.'
  },
  {
    file: 'ministry-msme.svg',
    bg: '#ffffff',
    primary: '#1E3A8A',
    secondary: '#EA580C',
    badge: 'MSME',
    title: 'Ministry of MSME',
    sub: 'Govt. of India'
  },
  {
    file: 'nsic.png',
    bg: '#ffffff',
    primary: '#0284C7',
    secondary: '#0F172A',
    badge: 'NSIC',
    title: 'एन एस आई सी NSIC',
    sub: 'ISO 9001 : 2015'
  },
  {
    file: 'gem-portal.svg',
    bg: '#ffffff',
    primary: '#EA580C',
    secondary: '#0F172A',
    badge: 'GeM',
    title: 'Government e-Market',
    sub: 'GeM Portal India'
  },
  {
    file: 'aim-niti-aayog.png',
    bg: '#ffffff',
    primary: '#EA580C',
    secondary: '#0D9488',
    badge: 'NITI',
    title: 'AIM NITI Aayog',
    sub: 'Atal Innovation Mission'
  },

  // IIT & IIM Incubators
  {
    file: 'sine-iit-bombay.jpg',
    bg: '#ffffff',
    primary: '#0284C7',
    secondary: '#0F172A',
    badge: 'IITB',
    title: 'SINE IIT Bombay',
    sub: 'Society for Innovation'
  },
  {
    file: 'fitt-iit-delhi.webp',
    bg: '#ffffff',
    primary: '#9333EA',
    secondary: '#1E293B',
    badge: 'IITD',
    title: 'FITT IIT Delhi',
    sub: 'Foundation for Innovation'
  },
  {
    file: 'tides-iit-roorkee.webp',
    bg: '#ffffff',
    primary: '#16A34A',
    secondary: '#0F172A',
    badge: 'IITR',
    title: 'TIDES IIT Roorkee',
    sub: 'Incubation Centre'
  },
  {
    file: 'iitm-incubation-cell.png',
    bg: '#ffffff',
    primary: '#E11D48',
    secondary: '#0F172A',
    badge: 'IITM',
    title: 'IITM Incubation Cell',
    sub: 'IIT Madras Research Park'
  },
  {
    file: 'catalyst-iit-mandi.webp',
    bg: '#ffffff',
    primary: '#EA580C',
    secondary: '#0F172A',
    badge: 'IIT Mandi',
    title: 'Catalyst IIT Mandi',
    sub: 'Technology Business Incubator'
  },
  {
    file: 'ciie-iima.png',
    bg: '#ffffff',
    primary: '#B91C1C',
    secondary: '#0F172A',
    badge: 'IIMA',
    title: 'IIMA Ventures',
    sub: 'CIIE IIM Ahmedabad'
  },

  // Innovation Hubs & Accelerators
  {
    file: 't-hub.svg',
    bg: '#ffffff',
    primary: '#EA580C',
    secondary: '#0F172A',
    badge: 'T-Hub',
    title: 'T-HUB HYDERABAD',
    sub: 'Innovation Ecosystem'
  },
  {
    file: 'jio-gennext.png',
    bg: '#ffffff',
    primary: '#2563EB',
    secondary: '#0F172A',
    badge: 'JIO',
    title: 'Jio GenNext',
    sub: 'Reliance Startup Hub'
  },
  {
    file: 'villgro.webp',
    bg: '#ffffff',
    primary: '#16A34A',
    secondary: '#0F172A',
    badge: 'Villgro',
    title: 'Villgro Innovations',
    sub: 'Social Enterprise Incubator'
  },
  {
    file: 'c-camp.webp',
    bg: '#ffffff',
    primary: '#7C3AED',
    secondary: '#0F172A',
    badge: 'C-CAMP',
    title: 'C-CAMP Biotech',
    sub: 'Centre for Cellular & Molecular'
  },
  {
    file: 'kiit-tbi.webp',
    bg: '#ffffff',
    primary: '#0284C7',
    secondary: '#0F172A',
    badge: 'KIIT',
    title: 'KIIT-TBI Odisha',
    sub: 'DST Recognised Incubator'
  },
  {
    file: 'venture-center.webp',
    bg: '#ffffff',
    primary: '#0D9488',
    secondary: '#0F172A',
    badge: 'CSIR',
    title: 'Venture Center',
    sub: 'NCL Innovation Park'
  },
  {
    file: 'nasscom.svg',
    bg: '#ffffff',
    primary: '#DC2626',
    secondary: '#0F172A',
    badge: '10,000',
    title: 'NASSCOM Startups',
    sub: '10,000 Startups Initiative'
  },
  {
    file: 'icreate-gujarat.png',
    bg: '#ffffff',
    primary: '#059669',
    secondary: '#0F172A',
    badge: 'iCreate',
    title: 'iCreate Gujarat',
    sub: 'International Centre for Tech'
  },
  {
    file: 'gusec.png',
    bg: '#ffffff',
    primary: '#E11D48',
    secondary: '#0F172A',
    badge: 'GUSEC',
    title: 'GUSEC Gujarat Univ.',
    sub: 'Startup & Entrepreneurship'
  }
];

function generateSvg(item) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 90" width="240" height="90">
  <rect width="240" height="90" fill="${item.bg}" rx="12"/>
  <g transform="translate(14, 18)">
    <!-- Emblem / Pill Badge -->
    <rect x="0" y="2" width="48" height="48" rx="10" fill="${item.primary}" fill-opacity="0.12" stroke="${item.primary}" stroke-width="1.5" stroke-opacity="0.4"/>
    <text x="24" y="31" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="900" fill="${item.primary}" text-anchor="middle">${item.badge}</text>
    
    <!-- Title & Subtitle -->
    <text x="58" y="22" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="800" fill="${item.secondary}">${item.title}</text>
    <text x="58" y="40" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="10.5" font-weight="500" fill="#64748B">${item.sub}</text>
  </g>
</svg>`;
}

logos.forEach(item => {
  const svgContent = generateSvg(item);
  const outPath = path.join(outDir, item.file);
  fs.writeFileSync(outPath, svgContent, 'utf8');
  console.log(`Generated: ${item.file}`);
});

console.log('All incubator logo assets successfully created.');
