import type { CareersPageData } from '../../types';

export const careersDefaults: CareersPageData = {
  seo: {
    metaTitle: 'Careers | Alpha Asset Managers',
    metaDescription: 'Explore career opportunities and join the investment team at Alpha Asset Managers.',
  },
  pageVisible: true,
  heroVisible: true,
  hero: {
    heading: 'Careers',
    ctaButton: {
      label: 'View Open Roles',
      linkType: 'internal',
      url: '#vacancies',
      variant: 'white',
      isVisible: true,
    },
  },
  introHeading: 'Shape the Future of East African Investing',
  introDescription:
    'We are always looking for ambitious, disciplined, and forward-thinking individuals to contribute to institutional asset management in East Africa. Join our team of professionals committed to long-term value creation.',
  noVacanciesTitle: 'No open roles',
  noVacanciesMessage:
    "New roles are posted here as soon as they open. In the meantime, you're welcome to send us your CV and we'll keep it on file for future opportunities.",
  cvEmail: 'careers@alphaeastafrica.com',
  cvButtonLabel: 'Send us your CV',
  linkedinButtonLabel: 'Follow us on LinkedIn for new roles',
};
