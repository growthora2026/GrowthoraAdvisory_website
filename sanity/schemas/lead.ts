import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'lead',
  title: 'Lead / Form Submission',
  type: 'document',
  fields: [
    defineField({
      name: 'formName',
      title: 'Form Name',
      type: 'string',
      description: 'The name of the form that was submitted (e.g., Booking Form, Newsletter).',
    }),
    defineField({
      name: 'sourceUrl',
      title: 'Source URL',
      type: 'url',
      description: 'The page URL where this lead was submitted.',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'string',
      description: 'The slug of the scheme, service, or page.',
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
    }),
    defineField({
      name: 'company',
      title: 'Company / Industry',
      type: 'string',
    }),
    defineField({
      name: 'stage',
      title: 'Business Stage',
      type: 'string',
    }),
    defineField({
      name: 'message',
      title: 'Message / Help Needed',
      type: 'text',
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'New', value: 'New' },
          { title: 'Contacted', value: 'Contacted' },
          { title: 'In Progress', value: 'In Progress' },
          { title: 'Closed', value: 'Closed' }
        ],
      },
      initialValue: 'New',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'formName',
      date: 'submittedAt',
    },
    prepare(selection) {
      const { title, subtitle, date } = selection;
      const formattedDate = date ? new Date(date).toLocaleDateString() : '';
      return {
        title: title || 'Anonymous (Newsletter)',
        subtitle: `${subtitle || 'Unknown Form'} - ${formattedDate}`,
      };
    },
  },
});
