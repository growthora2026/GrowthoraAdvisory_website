import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'blogArticle',
  title: 'Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Blog Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) =>
        Rule.required().custom((slug) => {
          if (!slug?.current) return 'Slug is required';
          if (slug.current.length > 96) return 'Slug cannot exceed 96 characters';
          if (!/^[a-z0-9-]+$/.test(slug.current)) {
            return 'Slug can only contain lowercase letters, numbers, and hyphens (no spaces, punctuation, or script markup)';
          }
          return true;
        }),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'datePublished',
      title: 'Date Published',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dateModified',
      title: 'Date Modified',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
    }),
    defineField({
      name: 'keywords',
      title: 'Keywords',
      type: 'array',
      of: [{type: 'string'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bannerImage',
      title: 'Banner Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Important for SEO and accessibility.',
        },
        {
          name: 'title',
          type: 'string',
          title: 'Title Attribute',
          description: 'Optional tooltip text for the image.',
        }
      ]
    }),
    defineField({
      name: 'content',
      title: 'Blog Content (Rich Text)',
      type: 'array',
      of: [
        {type: 'block'}, 
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
              description: 'Important for SEO and accessibility.',
            },
            {
              name: 'title',
              type: 'string',
              title: 'Title Attribute',
              description: 'Optional tooltip text for the image.',
            }
          ]
        }, 
        {type: 'table'}
      ],
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      description: 'Custom title for search engines. If left blank, the blog title will be used.',
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      description: 'Custom description for search engines. If left blank, the summary will be used.',
    }),
    defineField({
      name: 'headScript',
      title: 'Head Script',
      type: 'text',
      description: 'Custom script tags to inject into the <head> of this specific blog post.',
    }),
    defineField({
      name: 'bodyScript',
      title: 'Body Script',
      type: 'text',
      description: 'Custom script tags to inject just before the closing </body> tag of this specific blog post.',
    }),
    defineField({
      name: 'schemaMarkup',
      title: 'Schema Markup (JSON-LD)',
      type: 'text',
      description: 'Custom JSON-LD schema markup for this blog post. Paste the raw JSON object.',
    }),
    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions (FAQs)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text',
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
      description: 'Add FAQs to display at the bottom of the blog post as an accordion.',
    }),
  ],
})
