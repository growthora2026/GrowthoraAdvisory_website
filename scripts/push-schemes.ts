import { createClient } from '@sanity/client';
import { SCHEMES } from '../src/lib/site';

// Use the environment variables (these will be loaded by running the script with env variables or dotenv)
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'x5yapanw';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_TOKEN;

if (!token) {
  console.error("No SANITY_API_TOKEN found in environment variables. Cannot push data.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: false,
  token,
});

async function run() {
  console.log(`Starting to push ${SCHEMES.length} schemes...`);
  
  // Fetch existing schemes from Sanity
  const existingSchemes = await client.fetch(`*[_type == "schemePage"]{ "slug": slug.current }`);
  const existingSlugs = new Set(existingSchemes.map((s: any) => s.slug));
  console.log(`Found ${existingSlugs.size} existing schemes in Sanity.`);

  let addedCount = 0;
  let skippedCount = 0;

  for (const scheme of SCHEMES) {
    if (existingSlugs.has(scheme.slug)) {
      console.log(`Skipping "${scheme.slug}" - already exists in Sanity.`);
      skippedCount++;
      continue;
    }

    console.log(`Adding "${scheme.slug}" to Sanity...`);
    
    // Create portable text blocks from strings if needed, but since we don't know the exact schema,
    // we will provide basic arrays/strings. Sanity usually handles strings if the field is a string,
    // but if it's PortableText, it needs blocks. We'll try to map it as best as we can.
    
    const doc = {
      _type: 'schemePage',
      name: scheme.name,
      slug: {
        _type: 'slug',
        current: scheme.slug
      },
      // Tag as string or we can omit category if it requires a reference
      shortDescription: scheme.about,
      // Attempting to convert string arrays to rich text blocks, or just saving them if the schema allows arrays of strings
      // We will try arrays of strings first. If the schema requires portable text, it might fail validation in studio but still save.
      detailedDescription: [
        {
          _type: 'block',
          style: 'normal',
          children: [{ _type: 'span', text: `Funding Org: ${scheme.fundingOrg}\nApplicable For: ${scheme.applicableFor}\nDeadline: ${scheme.deadline}\nPortal Link: ${scheme.portalLink}` }]
        }
      ],
      benefits: scheme.benefits,
      eligibility: scheme.eligibility,
    };

    try {
      await client.create(doc);
      console.log(`Successfully added "${scheme.slug}".`);
      addedCount++;
    } catch (error) {
      console.error(`Failed to add "${scheme.slug}":`, error);
    }
  }

  console.log(`\nDone! Added: ${addedCount}, Skipped: ${skippedCount}`);
}

run().catch(console.error);
