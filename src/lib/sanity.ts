import { createClient } from 'next-sanity'
import type { BlogPost } from './site'

// We are using placeholder values here as requested, until the user provides the actual Project ID
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'x5yapanw'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Set to false so CMS updates reflect immediately without waiting for CDN purge; Next.js handles caching via ISR
})

export async function getSanityInsights(): Promise<BlogPost[]> {
  if (projectId === 'YOUR_PROJECT_ID') return []
  
  const query = `*[_type == "growthoraInsight"] | order(coalesce(datePublished, _createdAt) desc, _createdAt desc) {
    title,
    "slug": slug.current,
    category,
    minutes,
    summary,
    takeaways,
    intro,
    sections[] {
      heading,
      body,
      bullets[] { term, desc },
      table { headers, rows[] { cells } },
      steps[] { title, desc }
    },
    datePublished,
    dateModified,
    keywords
  }`
  
  try {
    const posts = await client.fetch(query)
    // Transform table format from Sanity (array of objects with cells array)
    // to the static format (2D array of strings) to match BlogSection type perfectly
    return posts.map((post: any) => ({
      ...post,
      sections: post.sections?.map((section: any) => {
        if (section.table && section.table.rows) {
          return {
            ...section,
            table: {
              headers: section.table.headers,
              rows: section.table.rows.map((row: any) => row.cells || [])
            }
          }
        }
        return section
      })
    }))
  } catch (error) {
    console.error("Failed to fetch from Sanity:", error)
    return []
  }
}

export async function getSanityBlogs(): Promise<any[]> {
  const query = `*[_type == "blogArticle"] | order(coalesce(datePublished, _createdAt) desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    category,
    summary,
    datePublished,
    dateModified,
    _createdAt,
    _updatedAt,
    author,
    keywords,
    "bannerImage": {
      "url": bannerImage.asset->url,
      "alt": bannerImage.alt,
      "title": bannerImage.title
    },
    seoTitle,
    seoDescription
  }`
  
  try {
    const data = await client.fetch(query, {}, { next: { revalidate: 60 } })
    return data
      .map((item: any) => {
        let slug = item.slug;
        if (typeof slug === 'string' && (slug.length > 96 || slug.includes(' ') || slug.includes('<') || slug.includes('{') || slug.includes('\n'))) {
          const match = slug.match(/\/blog\/([a-z0-9-_]+)/i);
          if (match && match[1]) {
            slug = match[1];
          } else {
            slug = slug.trim().split(/[\s\r\n]+/)[0].slice(0, 80);
          }
        }
        return {
          ...item,
          slug,
        };
      })
      .filter((item: any) => item.slug && /^[a-z0-9-_]+$/i.test(item.slug) && item.slug.length <= 120);
  } catch (error) {
    console.error("Error fetching Sanity blogs:", error)
    return []
  }
}

export async function getSanityBlog(slug: string): Promise<any | null> {
  const query = `*[_type == "blogArticle" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    category,
    summary,
    datePublished,
    dateModified,
    author,
    keywords,
    "bannerImage": {
      "url": bannerImage.asset->url,
      "alt": bannerImage.alt,
      "title": bannerImage.title
    },
    content,
    seoTitle,
    seoDescription,
    headScript,
    bodyScript,
    schemaMarkup
  }`
  
  try {
    const item = await client.fetch(query, { slug }, { next: { revalidate: 60 } })
    if (!item) return null;
    return {
      ...item,
      slug: item.slug || slug,
      body: item.content
    };
  } catch (error) {
    console.error("Error fetching Sanity blog post:", error)
    return null
  }
}

export async function getSanitySchemes(): Promise<any[]> {
  const query = `*[_type == "schemePage"] {
    name,
    "slug": slug.current,
    "category": category->title,
    shortDescription
  }`
  try {
    return await client.fetch(query)
  } catch (error) {
    console.error("Error fetching Sanity schemes:", error)
    return []
  }
}

export async function getSanityScheme(slug: string): Promise<any | null> {
  const query = `*[_type == "schemePage" && slug.current == $slug][0] {
    name,
    "slug": slug.current,
    "category": category->title,
    shortDescription,
    detailedDescription,
    benefits,
    eligibility,
    documentsRequired,
    faqs,
    conclusion,
    seoTitle,
    seoDescription,
    seoKeywords,
    headScript,
    bodyScript,
    schemaMarkup
  }`
  try {
    return await client.fetch(query, { slug })
  } catch (error) {
    console.error("Error fetching Sanity scheme:", error)
    return null
  }
}

export async function getSanityServices(): Promise<any[]> {
  const query = `*[_type == "servicePage"] {
    title,
    "slug": slug.current,
    description,
    blurb,
    idealFor,
    items,
    outcomes,
    timeline
  }`
  try {
    return await client.fetch(query)
  } catch (error) {
    console.error("Error fetching Sanity services:", error)
    return []
  }
}

export async function getSanityService(slug: string): Promise<any | null> {
  const query = `*[_type == "servicePage" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    description,
    blurb,
    detailedDescription,
    benefits,
    process,
    documentsRequired,
    faqs,
    idealFor,
    items,
    outcomes,
    timeline
  }`
  try {
    return await client.fetch(query, { slug })
  } catch (error) {
    console.error("Error fetching Sanity service:", error)
    return null
  }
}
