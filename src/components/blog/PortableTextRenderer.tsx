import { PortableText, PortableTextComponents } from '@portabletext/react'
import Image from 'next/image'
import imageUrlBuilder from '@sanity/image-url'
import { projectId, dataset } from '@/lib/sanity'

const builder = imageUrlBuilder({ projectId, dataset })
function urlFor(source: any) {
  return builder.image(source)
}

const getSlug = (block: any) => {
  const text = block?.children?.map((child: any) => child.text).join('') || '';
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
};

// Add styles here that match the existing text styling
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-4 text-[1.02rem] leading-[1.82] inherit-color opacity-90">{children}</p>,
    h1: ({ children, value }) => <h1 id={getSlug(value)} className="mt-8 font-display text-[2rem] font-semibold inherit-color leading-tight scroll-mt-24">{children}</h1>,
    h2: ({ children, value }) => <h2 id={getSlug(value)} className="mt-8 font-display text-[1.75rem] font-semibold inherit-color leading-tight scroll-mt-24">{children}</h2>,
    h3: ({ children, value }) => <h3 id={getSlug(value)} className="mt-6 font-display text-[1.5rem] font-semibold inherit-color leading-tight scroll-mt-24">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="border-l-4 border-current pl-4 italic opacity-80 my-6">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 space-y-3.5 list-disc list-inside opacity-90">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 space-y-3.5 list-decimal list-inside opacity-90">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li className="text-[1rem] leading-[1.78]">{children}</li>,
    number: ({ children }) => <li className="text-[1rem] leading-[1.78]">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold inherit-color">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
      return (
        <a href={value?.href} target={target} rel={target === '_blank' ? 'noindex nofollow' : ''} className="text-[#3F1954] hover:text-[#2d123d] underline decoration-[#3F1954]/50 hover:decoration-[#2d123d] font-medium transition-colors">
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null
      
      return (
        <div className="my-8 relative rounded-xl overflow-hidden shadow-sm border border-neutral-200/20">
           <Image
             src={urlFor(value).url()}
             alt={value.alt || 'Blog image'}
             width={800}
             height={500}
             className="w-full h-auto object-cover"
           />
        </div>
      )
    },
    table: ({ value }) => {
      if (!value || !value.rows || !value.rows.length) return null;
      const headers = value.rows[0].cells;
      const rows = value.rows.slice(1);
      return (
        <div className="mt-6 overflow-x-auto rounded-xl border border-neutral-200 shadow-sm">
          <table className="w-full text-[0.92rem] border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-evergreen-900 text-left">
                {headers.map((h: string, i: number) => (
                  <th key={i} className="px-5 py-3.5 font-semibold text-white/90 first:rounded-tl-xl last:rounded-tr-xl">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row: any, ri: number) => (
                <tr key={row._key || ri} className={ri % 2 === 0 ? "bg-[#F1E9DF]" : "bg-[#F1E9DF]/80"}>
                  {row.cells.map((cell: string, ci: number) => (
                    <td
                      key={ci}
                      className={`border-t border-neutral-100 px-5 py-3.5 leading-snug text-neutral-700 ${ci === 0 ? "font-medium text-ink" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  }
}

export function PortableTextRenderer({ value }: { value: any[] }) {
  if (!value || !Array.isArray(value)) return null
  return <PortableText value={value} components={components} />
}
