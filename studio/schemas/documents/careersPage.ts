import { defineType } from 'sanity';

export const careersPage = defineType({
  name: 'careersPage',
  title: 'Careers Page',
  type: 'document',
  icon: () => '💼',
  preview: {
    prepare() {
      return {
        title: 'Careers Page Settings',
      };
    },
  },
  groups: [
    { name: 'seo', title: 'SEO', default: false },
    { name: 'hero', title: 'Page Header', default: true },
    { name: 'intro', title: 'Intro & Settings' },
    { name: 'footerCta', title: 'Footer CTA' },
  ],
  fields: [
    { name: 'pageVisible', type: 'boolean', title: 'Page is Visible (Active)', initialValue: true },
    { name: 'seo', type: 'seo', group: 'seo' },

    // Page Header (Hero Banner)
    { name: 'heroVisible', type: 'boolean', title: 'Show Page Header', initialValue: true, group: 'hero' },
    { name: 'hero', type: 'pageHeader', title: 'Page Header', group: 'hero' },

    // Intro & Content Settings
    {
      name: 'introHeading',
      type: 'string',
      title: 'Intro Subheading / Tagline',
      initialValue: 'Join Our Team',
      group: 'intro',
    },
    {
      name: 'introDescription',
      type: 'text',
      title: 'Intro Description Text',
      rows: 3,
      initialValue: 'We are always looking for ambitious, disciplined, and forward-thinking individuals to contribute to institutional asset management in East Africa.',
      group: 'intro',
    },
    {
      name: 'noVacanciesTitle',
      type: 'string',
      title: 'No Vacancies Heading',
      initialValue: 'No open roles',
      group: 'intro',
    },
    {
      name: 'noVacanciesMessage',
      type: 'text',
      title: 'No Vacancies Message',
      rows: 3,
      initialValue: "New roles are posted here as soon as they open. In the meantime, you're welcome to send us your CV and we'll keep it on file for future opportunities.",
      group: 'intro',
    },
    {
      name: 'cvEmail',
      type: 'string',
      title: 'CV Email Address',
      description: 'Where the "Send us your CV" button sends candidates when there are no open roles.',
      initialValue: 'careers@alphaeastafrica.com',
      validation: (Rule) => Rule.email(),
      group: 'intro',
    },
    { name: 'cvButtonLabel', type: 'string', title: 'CV Button Label', initialValue: 'Send us your CV', group: 'intro' },
    {
      name: 'linkedinButtonLabel',
      type: 'string',
      title: 'LinkedIn Button Label',
      initialValue: 'Follow us on LinkedIn for new roles',
      group: 'intro',
    },
    {
      name: 'linkedinUrl',
      type: 'url',
      title: 'LinkedIn URL (Optional)',
      description: 'Leave blank to use the LinkedIn link from Site Settings → Social Media Links.',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
      group: 'intro',
    },

    // Footer CTA
    { name: 'footerCtaVisible', type: 'boolean', title: 'Show Footer CTA', initialValue: true, group: 'footerCta' },
    { name: 'footerCtaText', type: 'string', title: 'CTA Text', group: 'footerCta' },
    { name: 'footerCtaBoldText', type: 'string', title: 'Bold Text', group: 'footerCta' },
    { name: 'footerCtaButton', type: 'ctaButton', group: 'footerCta' },
  ],
});
