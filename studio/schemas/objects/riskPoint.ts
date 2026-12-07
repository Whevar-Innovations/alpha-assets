import { defineType } from 'sanity';

export const riskPoint = defineType({
  name: 'riskPoint',
  title: 'Title & Text',
  type: 'object',
  fields: [
    { name: 'title', type: 'string', title: 'Title', validation: (Rule) => Rule.required() },
    { name: 'description', type: 'text', title: 'Text', rows: 3 },
    { name: 'isVisible', type: 'boolean', title: 'Visible on Website', initialValue: true },
  ],
  preview: {
    select: { title: 'title', subtitle: 'description', isVisible: 'isVisible' },
    prepare({ title, subtitle, isVisible }) {
      return { title: `${isVisible !== false ? '🟢' : '🔴'} ${title ?? ''}`, subtitle };
    },
  },
});
