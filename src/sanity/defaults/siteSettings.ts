import type { SiteSettingsData, FooterLink } from '../../types';

const createCustomLink = (label: string, customPath: string): FooterLink => ({
  label,
  linkType: 'custom',
  customPath
});

export const siteSettingsDefaults: SiteSettingsData = {
  navItems: [
    { label: 'Home', path: '/', isDisabled: false, order: 1, isVisible: true },
    { label: 'About', path: '/about', isDisabled: false, order: 2, isVisible: true },
    { label: 'Invest', path: '/invest', isDisabled: false, order: 3, isVisible: true },
    { label: 'Calculator', path: '/calculator', isDisabled: false, order: 4, isVisible: true },
    { label: 'News & Insights', path: '/news', isDisabled: false, order: 5, isVisible: true },
    { label: 'Contact', path: '/contact', isDisabled: false, order: 6, isVisible: true },
  ],
  accountButton: {
    label: 'Create Account / Login',
    linkType: 'external',
    url: 'https://invest.alphaeastafrica.com/',
    variant: 'outline',
    isVisible: true,
  },
  socialHeading: 'Connect With Us',
  newsletterVisible: false,
  contactInfo: {
    address: 'Regency Plaza, 30 Lugogo Bypass\nKampala, Uganda',
    phone: '+256 393 003 397',
    email: 'invest@alphaeastafrica.com',
    officeHours: 'Monday - Friday: 8:00 AM - 5:00 PM\nClosed on Weekends & Public Holidays',
  },
  socialLinks: [
    { platform: 'Facebook', url: 'https://facebook.com', isVisible: true },
    { platform: 'Instagram', url: 'https://instagram.com', isVisible: true },
    { platform: 'LinkedIn', url: 'https://linkedin.com', isVisible: true },
    { platform: 'TikTok', url: 'https://tiktok.com', isVisible: true },
    { platform: 'YouTube', url: 'https://youtube.com', isVisible: true },
    { platform: 'X', url: 'https://x.com', isVisible: true },
  ],
  regulatoryText: 'Licensed & Regulated by the Capital Markets Authority',
  copyrightText: '© 2026 Alpha Asset Managers, All Rights Reserved',
  footerContent: [
    {
      title: 'Company',
      links: [
        createCustomLink('Invest Today', '/invest'),
        createCustomLink('Investment Philosophy', '/about#investment-philosophy'),
        createCustomLink('Corporate Governance', '/about#corporate-governance'),
      ]
    },
    {
      title: 'Resources',
      links: [
        createCustomLink('Macro Insights', '/news?category=Market+Update#articles'),
        createCustomLink('Finance knowledge', '/news?category=Investment+Advice#articles'),
        createCustomLink('Market research', '/news?category=Market+Update#articles'),
        createCustomLink('Risk advisory', '/risk-advisory'),
      ]
    },
    {
      title: 'Helpful Links',
      links: [
        createCustomLink('Privacy Policy', '/legal/privacy-policy'),
        createCustomLink('Careers', '/careers'),
      ]
    }
  ],
  footerCtaVisible: true,
  footerCtaText: 'Let us help you build a strategy that works for you',
  footerCtaBoldText: 'Start investing today',
  footerCtaButton: {
    label: 'Request your Confidential Portfolio Review',
    linkType: 'internal',
    url: '/contact',
    variant: 'primary',
    isVisible: true,
  },
};
