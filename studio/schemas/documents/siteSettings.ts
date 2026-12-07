import { defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: () => '⚙️',
  preview: {
    prepare() {
      return {
        title: 'Site Settings',
      };
    },
  },
  groups: [
    { name: 'navigation', title: 'Navigation' },
    { name: 'footer', title: 'Footer' },
    { name: 'branding', title: 'Branding' },
    { name: 'seo', title: 'Default SEO', default: false },
  ],
  fields: [
    {
      name: 'seo',
      type: 'seo',
      title: 'Default SEO & Social Share Image',
      description: 'Fallback title, description and share image used when a page has none of its own.',
      group: 'seo',
    },

    // Navigation
    { name: 'navItems', type: 'array', of: [{ type: 'navItem' }], title: 'Main Navigation', group: 'navigation' },
    {
      name: 'accountButton',
      type: 'ctaButton',
      title: 'Create Account / Login Button',
      description: 'Shown at the end of the header menu. Switch off or clear the URL to hide it.',
      group: 'navigation',
    },

    // Footer
    { name: 'contactInfo', type: 'contactInfo', title: 'Global Contact Info', group: 'footer' },
    { name: 'socialHeading', type: 'string', title: 'Social Links Heading', initialValue: 'Connect With Us', group: 'footer' },
    { name: 'socialLinks', type: 'array', of: [{ type: 'socialLink' }], title: 'Social Media Links', group: 'footer' },
    {
      name: 'newsletterVisible',
      type: 'boolean',
      title: 'Show Newsletter Sign-up in Footer',
      description: 'Off by default. The approved design no longer shows the newsletter form.',
      initialValue: false,
      group: 'footer',
    },
    { name: 'regulatoryText', type: 'string', title: 'Regulatory Disclaimer', group: 'footer' },
    { name: 'copyrightText', type: 'string', title: 'Copyright Text', group: 'footer' },
    { 
      name: 'footerContent', 
      type: 'array', 
      title: 'Footer Link Columns', 
      group: 'footer',
      of: [
        {
          type: 'object',
          name: 'footerColumn',
          fields: [
            { 
              name: 'title', 
              type: 'string', 
              title: 'Column Title',
              options: { list: ['Helpful Links', 'Resources', 'Company'] }
            },
            { 
              name: 'links', 
              type: 'array', 
              title: 'Column Links',
              of: [{ type: 'footerLink' }]
            }
          ]
        }
      ]
    },
    
    // Global Footer CTA Fallback
    { name: 'footerCtaVisible', type: 'boolean', title: 'Show Global Footer CTA', initialValue: true, group: 'footer' },
    { name: 'footerCtaText', type: 'string', title: 'Global Footer CTA Text', group: 'footer' },
    { name: 'footerCtaBoldText', type: 'string', title: 'Global Footer CTA Bold Text', group: 'footer' },
    { name: 'footerCtaButton', type: 'ctaButton', title: 'Global Footer CTA Button', group: 'footer' },
    
    // Branding
    { name: 'primaryLogo', type: 'imageWithAlt', title: 'Primary Logo (Dark)', group: 'branding' },
    { name: 'whiteLogo', type: 'imageWithAlt', title: 'White Logo', group: 'branding' },
  ],
});
