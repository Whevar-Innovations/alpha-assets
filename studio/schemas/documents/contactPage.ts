import { defineType } from 'sanity';

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  icon: () => '📞',
  preview: {
    prepare() {
      return {
        title: 'Contact Page',
      };
    },
  },
  groups: [
    { name: 'seo', title: 'SEO', default: false },
    { name: 'hero', title: 'Page Header', default: true },
    { name: 'contact', title: 'Contact Details' },
    { name: 'form', title: 'Form Settings' },
    { name: 'footerCta', title: 'Footer CTA' },
  ],
  fields: [
    { name: 'pageVisible', type: 'boolean', title: 'Page is Visible (Active)', initialValue: true },
    { name: 'seo', type: 'seo', group: 'seo' },
    { name: 'heroVisible', type: 'boolean', title: 'Show Page Header', initialValue: true, group: 'hero' },
    { name: 'hero', type: 'pageHeader', title: 'Page Header', group: 'hero' },
    
    // Contact Info (overrides global if set)
    { name: 'contactVisible', type: 'boolean', title: 'Show Contact Details', initialValue: true, group: 'contact' },
    { name: 'contactHeading', type: 'text', title: 'Heading', rows: 2, group: 'contact' },
    { name: 'contactSubtext', type: 'text', title: 'Subtext', rows: 2, group: 'contact' },
    
    // Form Config
    { name: 'formVisible', type: 'boolean', title: 'Show Contact Form', initialValue: true, group: 'form' },
    { name: 'formHeading', type: 'text', title: 'Form Heading', rows: 2, group: 'form' },
    {
      name: 'defaultPhoneCountry',
      type: 'string',
      title: 'Default Phone Country',
      description:
        "Country pre-selected in the phone field when the visitor's country can't be detected from their browser. Visitors can always change it.",
      group: 'form',
      initialValue: 'UG',
      options: {
        list: [
          { title: 'Uganda (+256)', value: 'UG' },
          { title: 'Kenya (+254)', value: 'KE' },
          { title: 'Tanzania (+255)', value: 'TZ' },
          { title: 'Rwanda (+250)', value: 'RW' },
          { title: 'Burundi (+257)', value: 'BI' },
          { title: 'South Sudan (+211)', value: 'SS' },
          { title: 'DR Congo (+243)', value: 'CD' },
          { title: 'United Kingdom (+44)', value: 'GB' },
          { title: 'United States (+1)', value: 'US' },
        ],
      },
    },
    { name: 'formSuccessHeading', type: 'string', title: 'Success Heading', group: 'form' },
    { name: 'formSuccessMessage', type: 'text', title: 'Success Message', rows: 2, group: 'form' },

    // Footer CTA
    { name: 'footerCtaVisible', type: 'boolean', title: 'Show Footer CTA', initialValue: true, group: 'footerCta' },
    { name: 'footerCtaText', type: 'string', title: 'CTA Text', group: 'footerCta' },
    { name: 'footerCtaBoldText', type: 'string', title: 'Bold Text', group: 'footerCta' },
    { name: 'footerCtaButton', type: 'ctaButton', group: 'footerCta' },
  ],
});
