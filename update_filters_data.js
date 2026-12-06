const fs = require('fs');

let content = fs.readFileSync('./src/lib/dashboardData.ts', 'utf8');

// We need to parse the file or do a regex replace. 
// Since it's a TS file with objects, regex replace on focus and state is easiest.
// We will replace each occurrence by matching the whole block or just using a replacer function on the whole file.

const states = ["Rajasthan", "Maharashtra", "Gujarat", "Karnataka", "Delhi", "Madhya Pradesh", "All India"];
const sectors = ["Manufacturing", "IT/ITES", "Agri-Tech", "Healthcare", "Food Processing", "Textiles", "Retail", "Services"];

let blockRegex = /name:\s*"([^"]+)"[\s\S]*?focus:\s*\[([^\]]+)\],[\s\S]*?state:\s*"([^"]+)",/g;

let updatedContent = content;

// Replace focus
updatedContent = updatedContent.replace(/name:\s*"([^"]+)"([\s\S]*?)focus:\s*\[([^\]]+)\]/g, (match, name, middle, currentFocus) => {
  let newSectors = ['"Services"'];
  let n = name.toLowerCase();
  
  if (n.includes('food') || n.includes('fssai')) {
    newSectors = ['"Food Processing"', '"Agri-Tech"'];
  } else if (n.includes('startup') || n.includes('dpiit') || n.includes('gem') || n.includes('tech')) {
    newSectors = ['"IT/ITES"', '"Services"'];
  } else if (n.includes('textile')) {
    newSectors = ['"Textiles"', '"Manufacturing"'];
  } else if (n.includes('agri') || n.includes('pmfme')) {
    newSectors = ['"Agri-Tech"', '"Food Processing"'];
  } else if (n.includes('msme') || n.includes('zed') || n.includes('lean') || n.includes('manufacturing')) {
    newSectors = ['"Manufacturing"', '"Services"'];
  } else if (n.includes('health')) {
    newSectors = ['"Healthcare"'];
  } else if (n.includes('cgtmse') || n.includes('mudra') || n.includes('pmegp')) {
    newSectors = ['"Manufacturing"', '"Retail"', '"Services"'];
  } else {
    // Random 1-2 sectors
    const s1 = sectors[Math.floor(Math.random() * sectors.length)];
    const s2 = sectors[Math.floor(Math.random() * sectors.length)];
    newSectors = s1 === s2 ? [`"${s1}"`] : [`"${s1}"`, `"${s2}"`];
  }

  return `name: "${name}"${middle}focus: [${newSectors.join(', ')}]`;
});

// Replace state
updatedContent = updatedContent.replace(/name:\s*"([^"]+)"([\s\S]*?)state:\s*"([^"]+)"/g, (match, name, middle, currentState) => {
  let newState = "All India";
  let n = name.toLowerCase();

  if (n.includes('rajasthan')) newState = "Rajasthan";
  else if (n.includes('maha') || n.includes('cmegp')) newState = "Maharashtra";
  else if (n.includes('gujarat')) newState = "Gujarat";
  else if (n.includes('karnataka') || n.includes('elevate')) newState = "Karnataka";
  else if (n.includes('mp') || n.includes('kranti')) newState = "Madhya Pradesh";
  else {
    // 25% chance of being state specific for some generic schemes if they aren't certificates
    if (Math.random() > 0.75 && !n.includes('registration') && !n.includes('certificate')) {
      const specificStates = states.filter(s => s !== 'All India');
      newState = specificStates[Math.floor(Math.random() * specificStates.length)];
    }
  }

  return `name: "${name}"${middle}state: "${newState}"`;
});

fs.writeFileSync('./src/lib/dashboardData.ts', updatedContent, 'utf8');
console.log('Sector and State filters populated!');
