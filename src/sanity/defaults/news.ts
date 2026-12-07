import type { NewsPageData } from '../../types';

export const newsDefaults: NewsPageData = {
  seo: {
    metaTitle: 'News & Insights on Uganda Markets | Alpha Asset Managers',
    metaDescription:
      'Market commentary from Alpha’s investment team on Uganda bond yields, the shilling, pensions and portfolio strategy for investors and trustees.',
    ogImage: undefined,
  },
  pageVisible: true,
  heroVisible: true,
  hero: {
    heading: 'News & Insights',
    ctaButton: {
      label: '',
      linkType: 'internal',
      url: '',
      variant: 'primary',
      isVisible: false
    }
  }
};
