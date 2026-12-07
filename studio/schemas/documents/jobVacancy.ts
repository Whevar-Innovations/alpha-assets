import { defineType } from 'sanity';

export const jobVacancy = defineType({
  name: 'jobVacancy',
  title: 'Job Vacancy',
  type: 'document',
  icon: () => '💼',
  groups: [
    { name: 'settings', title: 'Settings', default: true },
    { name: 'content', title: 'Job Details' },
    { name: 'application', title: 'Application Method' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Settings & Status
    {
      name: 'status',
      type: 'string',
      title: 'Status',
      description:
        'A vacancy is visible on the website only while it is "Open" and its closing date has not passed. Set to "Closed" to take it down early.',
      options: {
        list: [
          { title: 'Open', value: 'Open' },
          { title: 'Closed', value: 'Closed' },
          { title: 'Draft', value: 'Draft' },
        ],
        layout: 'radio',
      },
      initialValue: 'Open',
      group: 'settings',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      type: 'number',
      title: 'Display Order',
      description: 'Optional custom order number (vacancies are sorted by date posted by default).',
      group: 'settings',
    },

    // Job Details
    {
      name: 'title',
      type: 'string',
      title: 'Job Title',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: { source: 'title' },
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'department',
      type: 'string',
      title: 'Department / Category',
      description: 'e.g. "Investment Management", "Operations & Risk", "Compliance", "Client Advisory"',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'location',
      type: 'string',
      title: 'Location',
      description: 'e.g. "Kampala, Uganda", "Remote", "Hybrid"',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'employmentType',
      type: 'string',
      title: 'Employment Type',
      options: {
        list: [
          { title: 'Full-time', value: 'Full-time' },
          { title: 'Part-time', value: 'Part-time' },
          { title: 'Contract', value: 'Contract' },
          { title: 'Internship', value: 'Internship' },
        ],
      },
      initialValue: 'Full-time',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'datePosted',
      type: 'date',
      title: 'Date Posted',
      initialValue: () => new Date().toISOString().split('T')[0],
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'deadline',
      type: 'date',
      title: 'Closing Date',
      description:
        'Last day applications are accepted (inclusive, Kampala time). The vacancy disappears from the website automatically after this date.',
      group: 'content',
      validation: (Rule) =>
        Rule.required().custom((value, context) => {
          const posted = (context.document as { datePosted?: string } | undefined)?.datePosted;
          if (value && posted && value < posted) {
            return 'Closing date cannot be before the date posted.';
          }
          return true;
        }),
    },
    {
      name: 'summary',
      type: 'text',
      title: 'Short Summary',
      rows: 3,
      description: 'A brief 2-3 sentence overview displayed on the listing card.',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      type: 'richText',
      title: 'Full Job Description',
      description: 'Role overview, responsibilities, key requirements, qualifications, and benefits.',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },

    // Application Method
    {
      name: 'showApplyButton',
      type: 'boolean',
      title: 'Show Apply Button',
      description: 'Toggle on to show the application button in the Call-to-Action section. Toggle off to hide it.',
      initialValue: true,
      group: 'application',
    },
    {
      name: 'applicationType',
      type: 'string',
      title: 'Application Type',
      description: 'Choose whether candidates apply via email or an external link/portal.',
      options: {
        list: [
          { title: 'Email', value: 'Email' },
          { title: 'External Link', value: 'External Link' },
        ],
        layout: 'radio',
      },
      initialValue: 'Email',
      group: 'application',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'applicationEmail',
      type: 'string',
      title: 'Application Email',
      description: 'e.g. careers@alphaeastafrica.com',
      hidden: ({ parent }) => parent?.applicationType !== 'Email',
      group: 'application',
    },
    {
      name: 'applicationUrl',
      type: 'url',
      title: 'Application URL',
      description: 'External application portal or link (e.g. LinkedIn, recruitment portal).',
      hidden: ({ parent }) => parent?.applicationType !== 'External Link',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
      group: 'application',
    },

    // SEO
    {
      name: 'seo',
      type: 'seo',
      group: 'seo',
    },
  ],
  orderings: [
    { title: 'Date Posted (Newest First)', name: 'datePostedDesc', by: [{ field: 'datePosted', direction: 'desc' }] },
    { title: 'Title A-Z', name: 'titleAsc', by: [{ field: 'title', direction: 'asc' }] },
  ],
  preview: {
    select: {
      title: 'title',
      department: 'department',
      location: 'location',
      status: 'status',
      deadline: 'deadline',
    },
    prepare({ title, department, location, status, deadline }) {
      const today = new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
      const msPerDay = 24 * 60 * 60 * 1000;
      let icon = '🟡';
      let badge: string = status ?? 'Draft';

      if (status === 'Open') {
        if (!deadline) {
          icon = '🟢';
          badge = 'Live (no closing date)';
        } else if (deadline < today) {
          icon = '🔴';
          badge = `Expired ${deadline}`;
        } else {
          const days = Math.round((Date.parse(deadline) - Date.parse(today)) / msPerDay);
          icon = days <= 7 ? '🟠' : '🟢';
          badge = days === 0 ? 'Closes today' : `Live · ${days} day${days === 1 ? '' : 's'} left`;
        }
      } else if (status === 'Closed') {
        icon = '⚪';
      }

      return {
        title: `${icon} ${title || 'Untitled Vacancy'}`,
        subtitle: [badge, department, location].filter(Boolean).join(' • '),
      };
    },
  },
});
