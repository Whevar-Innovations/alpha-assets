import { defineType } from 'sanity';

export const logoGroup = defineType({
  name: 'logoGroup',
  title: 'Logo Group',
  type: 'object',
  fields: [
    { name: 'heading', type: 'string', title: 'Heading' },
    { name: 'description', type: 'text', title: 'Description', rows: 3 },
    {
      name: 'logos',
      type: 'array',
      title: 'Logos',
      description: 'Up to 5 logos.',
      of: [{ type: 'partnerLogo' }],
      validation: (Rule) => Rule.max(5).error('A maximum of 5 logos fits in this group.'),
    },
  ],
  preview: {
    select: { title: 'heading', logos: 'logos' },
    prepare({ title, logos }) {
      const count = Array.isArray(logos) ? logos.length : 0;
      return { title: title ?? 'Logo group', subtitle: `${String(count)} logo${count === 1 ? '' : 's'}` };
    },
  },
});
