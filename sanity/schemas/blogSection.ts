import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'blogSection',
  title: 'Blog Section',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'body',
      title: 'Body Text (Rich)',
      type: 'array',
      of: [{type: 'block'}, {type: 'image'}],
    }),
    defineField({
      name: 'bullets',
      title: 'Bullets',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'term', title: 'Term', type: 'string'},
            {name: 'desc', title: 'Description', type: 'text'},
          ],
        },
      ],
    }),
    defineField({
      name: 'table',
      title: 'Table',
      type: 'object',
      fields: [
        {
          name: 'headers',
          title: 'Headers',
          type: 'array',
          of: [{type: 'string'}],
        },
        {
          name: 'rows',
          title: 'Rows',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'cells',
                  title: 'Cells',
                  type: 'array',
                  of: [{type: 'string'}],
                },
              ],
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'desc', title: 'Description', type: 'text'},
          ],
        },
      ],
    }),
  ],
})
