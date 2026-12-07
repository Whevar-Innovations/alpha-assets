import { defineType } from 'sanity';

export const riskAdvisoryPage = defineType({
  name: 'riskAdvisoryPage',
  title: 'Risk Advisory Page',
  type: 'document',
  icon: () => '⚖️',
  preview: {
    prepare() {
      return { title: 'Investment Risk Advisory Page' };
    },
  },
  groups: [
    { name: 'seo', title: 'SEO', default: false },
    { name: 'hero', title: 'Page Header', default: true },
    { name: 'intro', title: 'Introduction' },
    { name: 'glance', title: 'At a Glance' },
    { name: 'keyRisks', title: 'Key Risks & Fact Sheet' },
    { name: 'manage', title: 'How We Manage Risk' },
    { name: 'steps', title: 'Before You Invest' },
    { name: 'important', title: 'Important Information' },
    { name: 'footerCta', title: 'Footer CTA' },
  ],
  fields: [
    { name: 'pageVisible', type: 'boolean', title: 'Page is Visible (Active)', initialValue: true },
    { name: 'seo', type: 'seo', group: 'seo' },

    { name: 'heroVisible', type: 'boolean', title: 'Show Page Header', initialValue: true, group: 'hero' },
    { name: 'hero', type: 'pageHeader', title: 'Page Header', group: 'hero' },

    { name: 'introEyebrow', type: 'string', title: 'Eyebrow', initialValue: 'Risk Disclosure', group: 'intro' },
    { name: 'introHeading', type: 'string', title: 'Heading', group: 'intro' },
    { name: 'introLead', type: 'text', title: 'Lead Paragraph', rows: 3, group: 'intro' },
    { name: 'introNote', type: 'text', title: 'Second Paragraph', rows: 3, group: 'intro' },

    { name: 'glanceVisible', type: 'boolean', title: 'Show Section', initialValue: true, group: 'glance' },
    { name: 'glanceEyebrow', type: 'string', title: 'Eyebrow', group: 'glance' },
    { name: 'glanceHeading', type: 'string', title: 'Heading', group: 'glance' },
    { name: 'glanceItems', type: 'array', title: 'Items', of: [{ type: 'riskPoint' }], group: 'glance' },

    { name: 'keyRisksVisible', type: 'boolean', title: 'Show Section', initialValue: true, group: 'keyRisks' },
    { name: 'keyRisksEyebrow', type: 'string', title: 'Eyebrow', group: 'keyRisks' },
    { name: 'keyRisksHeading', type: 'string', title: 'Heading', group: 'keyRisks' },
    {
      name: 'keyRisks',
      type: 'array',
      title: 'Key Risks',
      description: 'Numbered 01, 02, 03… automatically in the order shown here.',
      of: [{ type: 'riskPoint' }],
      group: 'keyRisks',
    },
    { name: 'factSheetVisible', type: 'boolean', title: 'Show Fact Sheet Card', initialValue: true, group: 'keyRisks' },
    { name: 'factSheetTitle', type: 'string', title: 'Fact Sheet Title', group: 'keyRisks' },
    { name: 'factSheetDescription', type: 'text', title: 'Fact Sheet Description', rows: 2, group: 'keyRisks' },
    { name: 'factSheetDate', type: 'string', title: 'Fact Sheet Date Label', description: 'e.g. "October 2026"', group: 'keyRisks' },
    { name: 'factSheetFile', type: 'file', title: 'Fact Sheet PDF', description: 'Powers the View and Download buttons.', group: 'keyRisks' },

    { name: 'manageVisible', type: 'boolean', title: 'Show Section', initialValue: true, group: 'manage' },
    { name: 'manageEyebrow', type: 'string', title: 'Eyebrow', group: 'manage' },
    { name: 'manageHeading', type: 'string', title: 'Heading', group: 'manage' },
    { name: 'manageItems', type: 'array', title: 'Items', of: [{ type: 'featureItem' }], group: 'manage' },
    { name: 'manageCaveat', type: 'string', title: 'Closing Statement', group: 'manage' },

    { name: 'stepsVisible', type: 'boolean', title: 'Show Section', initialValue: true, group: 'steps' },
    { name: 'stepsEyebrow', type: 'string', title: 'Eyebrow', group: 'steps' },
    { name: 'stepsHeading', type: 'string', title: 'Heading', group: 'steps' },
    { name: 'steps', type: 'array', title: 'Steps', description: 'Numbered 1, 2, 3… automatically.', of: [{ type: 'riskPoint' }], group: 'steps' },

    { name: 'importantVisible', type: 'boolean', title: 'Show Section', initialValue: true, group: 'important' },
    { name: 'importantHeading', type: 'string', title: 'Heading', initialValue: 'Important information', group: 'important' },
    { name: 'importantInfo', type: 'richText', title: 'Text', group: 'important' },

    { name: 'footerCtaVisible', type: 'boolean', title: 'Show Footer CTA', initialValue: true, group: 'footerCta' },
    { name: 'footerCtaText', type: 'string', title: 'CTA Text', group: 'footerCta' },
    { name: 'footerCtaBoldText', type: 'string', title: 'Bold Text', group: 'footerCta' },
    { name: 'footerCtaButton', type: 'ctaButton', group: 'footerCta' },
  ],
});
