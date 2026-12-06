import * as fs from 'fs';
import { SCHEMES } from './src/lib/site';

function generateNDJSON() {
  let ndjson = '';
  
  for (const scheme of SCHEMES) {
    const doc = {
      _type: 'schemePage',
      _id: `imported-scheme-${scheme.slug}`,
      name: scheme.name,
      slug: {
        _type: 'slug',
        current: scheme.slug,
      },
      shortDescription: scheme.about,
      // Map string array to PortableText list items
      benefits: scheme.benefits?.map((b: string) => ({
        _type: 'block',
        _key: Math.random().toString(36).substring(7),
        style: 'normal',
        listItem: 'bullet',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: Math.random().toString(36).substring(7),
            text: b,
            marks: []
          }
        ]
      })) || [],
      eligibility: scheme.eligibility?.map((e: string) => ({
        _type: 'block',
        _key: Math.random().toString(36).substring(7),
        style: 'normal',
        listItem: 'bullet',
        markDefs: [],
        children: [
          {
            _type: 'span',
            _key: Math.random().toString(36).substring(7),
            text: e,
            marks: []
          }
        ]
      })) || [],
    };
    ndjson += JSON.stringify(doc) + '\n';
  }
  
  fs.writeFileSync('../growthora_sanity/schemes.ndjson', ndjson);
  console.log('Successfully generated ../growthora_sanity/schemes.ndjson with Rich Text format');
}

generateNDJSON();
