/**
 * seo-content.mjs: single source of truth for the default SEO copy and OG
 * card content of Alpha Asset Managers. Used by og/render.mjs (images) and
 * seed-seo.mjs (Sanity). Titles target 50-60 chars, descriptions 120-160.
 *
 * Sanity `seo` titles already contain the brand, so the website does not
 * append it again (see src/components/SEO.tsx).
 */

export const SITE_URL = 'https://alphaeastafrica.com';

/** @typedef {{ kicker: string, headline: string, cta: string, sub?: string, image?: string }} OgCard */
/** @typedef {{ key: string, match: { id?: string, type: string, field?: string, value?: string }, title: string, description: string, og: string }} SeoEntry */

/** OG cards, keyed by name. `image` is a file in src/assets/images. */
export const OG_CARDS = {
  home: {
    kicker: 'Alpha Asset Managers',
    cta: 'Speak to an Advisor',
    headline: 'Institutional investment management, built for East Africa',
    sub: 'Transparent, risk-controlled portfolios for institutions, family offices and private clients.',
    image: 'hero_slide_2.jpg',
  },
  about: {
    kicker: 'About Us',
    cta: 'Meet Alpha',
    headline: 'Disciplined investing. Independent custody.',
    sub: 'A licensed fund manager regulated by Uganda’s Capital Markets Authority.',
    image: 'about_woman.jpg',
  },
  invest: {
    kicker: 'Invest',
    cta: 'Explore Strategies',
    headline: 'Strategies for every kind of investor',
    sub: 'Managed accounts, direct lending, advisory, unit trusts and pension mandates.',
    image: 'invest_tablet.jpg',
  },
  news: {
    kicker: 'News & Insights',
    cta: 'Read the Insights',
    headline: 'Market views from our investment team',
    sub: 'Uganda bonds, the shilling, pensions and portfolio strategy.',
    image: 'about_chart.jpg',
  },
  contact: {
    kicker: 'Contact Us',
    cta: 'Speak to an Advisor',
    headline: 'Speak to an Alpha advisor',
    sub: 'Regency Plaza, 30 Lugogo Bypass, Kampala',
    image: 'hero_person_laptop.jpg',
  },
  careers: {
    kicker: 'Careers',
    cta: 'View Open Roles',
    headline: 'Shape the future of East African investing',
    sub: 'Join our team in Kampala.',
    image: 'hero_man.jpg',
  },
  legal: {
    kicker: 'Legal & Compliance',
    cta: 'Read More',
    headline: 'Policies and disclosures',
    sub: 'How Alpha Asset Managers protects your data and your investments.',
    image: 'banner_bg.jpg',
  },
  'svc-sma': {
    kicker: 'Invest',
    cta: 'Learn More',
    headline: 'Separately Managed Accounts',
    sub: 'A portfolio managed to your own mandate.',
    image: 'invest_tablet.jpg',
  },
  'svc-pension': {
    kicker: 'Invest',
    cta: 'Learn More',
    headline: 'Pension & Retirement Mandates',
    sub: 'Specialist management for long-horizon institutional capital.',
    image: 'about_chart.jpg',
  },
  'svc-lending': {
    kicker: 'Invest',
    cta: 'Learn More',
    headline: 'Direct Lending',
    sub: 'Structured private credit for East African SMEs.',
    image: 'hero_slide_3.jpg',
  },
  'svc-unit-trusts': {
    kicker: 'Invest',
    cta: 'Learn More',
    headline: 'Unit Trusts',
    sub: 'An accessible entry into professionally managed portfolios.',
    image: 'hero_person_laptop.jpg',
  },
  'svc-advisory': {
    kicker: 'Invest',
    cta: 'Speak to an Advisor',
    headline: 'Investment Advisory',
    sub: 'Alpha advises. You decide.',
    image: 'about_woman.jpg',
  },
};

/** @type {SeoEntry[]} Entries are only written where the CMS field is empty. */
export const SEO_ENTRIES = [
  {
    key: 'home',
    match: { id: 'homePage', type: 'homePage' },
    title: 'Investment Management in East Africa | Alpha Asset Managers',
    description:
      'Alpha Asset Managers builds transparent, risk-controlled portfolios for institutions, family offices and private clients across Uganda and East Africa.',
    og: 'home',
  },
  {
    key: 'siteSettings',
    match: { id: 'siteSettings', type: 'siteSettings' },
    title: 'Investment Management in East Africa | Alpha Asset Managers',
    description:
      'Alpha Asset Managers builds transparent, risk-controlled portfolios for institutions, family offices and private clients across Uganda and East Africa.',
    og: 'home',
  },
  {
    key: 'about',
    match: { id: 'aboutPage', type: 'aboutPage' },
    title: 'About Alpha Asset Managers | CMA-Licensed Fund Manager',
    description:
      'Alpha is a licensed fund manager regulated by Uganda’s Capital Markets Authority, with client assets held in independent custody by ABSA and KCB Bank.',
    og: 'about',
  },
  {
    key: 'invest',
    match: { id: 'investPage', type: 'investPage' },
    title: 'Investment Strategies & Services | Alpha Asset Managers',
    description:
      'Explore Alpha’s investment services: separately managed accounts, direct lending, investment advisory, unit trusts and pension mandates in Uganda.',
    og: 'invest',
  },
  {
    key: 'news',
    match: { id: 'newsPage', type: 'newsPage' },
    title: 'News & Insights on Uganda Markets | Alpha Asset Managers',
    description:
      'Market commentary from Alpha’s investment team on Uganda bond yields, the shilling, pensions and portfolio strategy for investors and trustees.',
    og: 'news',
  },
  {
    key: 'contact',
    match: { id: 'contactPage', type: 'contactPage' },
    title: 'Contact Us | Alpha Asset Managers in Kampala, Uganda',
    description:
      'Speak to an Alpha advisor. Visit Regency Plaza, 30 Lugogo Bypass, Kampala, call +256 393 003 397 or email invest@alphaeastafrica.com.',
    og: 'contact',
  },
  {
    key: 'careers',
    match: { id: 'careersPage', type: 'careersPage' },
    title: 'Careers in Investment Management | Alpha Asset Managers',
    description:
      'Join Alpha Asset Managers in Kampala. Explore open roles and help shape institutional investing in East Africa, or send us a spontaneous application.',
    og: 'careers',
  },
  {
    key: 'pensionCalculator',
    match: { id: 'pensionCalculatorPage', type: 'pensionCalculatorPage' },
    title: 'Pension & Retirement Calculator | Alpha Asset Managers',
    description:
      'Simulate your pension nest egg and retirement monthly income. Calculate compound growth, employer matching and retirement goals with Alpha Asset Managers.',
    og: 'news',
  },
  {
    key: 'riskAdvisory',
    match: { id: 'riskAdvisoryPage', type: 'riskAdvisoryPage' },
    title: 'Investment Risk Advisory | Alpha Asset Managers',
    description:
      'All investments carry risk. Read the key risks, how Alpha Asset Managers manages them, and the steps to take before you invest.',
    og: 'legal',
  },
  {
    key: 'svc-sma',
    match: { type: 'service', field: 'slug.current', value: 'separately-managed-accounts' },
    title: 'Separately Managed Accounts in Uganda | Alpha Asset Managers',
    description:
      'A portfolio managed to your own mandate, with direct visibility of securities, transactions, income and performance. Discover Alpha’s managed accounts.',
    og: 'svc-sma',
  },
  {
    key: 'svc-pension',
    match: { type: 'service', field: 'slug.current', value: 'pension-and-retirement-mandates' },
    title: 'Pension & Retirement Mandates | Alpha Asset Managers',
    description:
      'Specialised investment management for long-horizon institutional capital, including retirement and provident schemes, from Alpha Asset Managers in Uganda.',
    og: 'svc-pension',
  },
  {
    key: 'svc-lending',
    match: { type: 'service', field: 'slug.current', value: 'direct-lending' },
    title: 'Direct Lending for SMEs in Uganda | Alpha Asset Managers',
    description:
      'Structured private credit for well-governed SMEs underserved by bank financing. Learn how Alpha’s Direct Lending strategy works and how to invest.',
    og: 'svc-lending',
  },
  {
    key: 'svc-unit-trusts',
    match: { type: 'service', field: 'slug.current', value: 'unit-trusts' },
    title: 'Unit Trusts in Uganda | Alpha Asset Managers',
    description:
      'Alpha’s Unit Trusts give investors an accessible entry point into professionally managed portfolios. Find out more about our upcoming funds.',
    og: 'svc-unit-trusts',
  },
  {
    key: 'svc-advisory',
    match: { type: 'service', field: 'slug.current', value: 'investment-advisory' },
    title: 'Investment Advisory in Uganda | Alpha Asset Managers',
    description:
      'Expert investment advice without giving up control. Alpha advises, you decide: ideal for SACCOs, investment clubs, corporates and individuals.',
    og: 'svc-advisory',
  },
  {
    key: 'legal-privacy',
    match: { type: 'policyPage', field: 'policyType', value: 'privacy-policy' },
    title: 'Privacy Policy | Alpha Asset Managers',
    description:
      'How Alpha Asset Managers collects, uses and protects your personal data when you use our website and services in Uganda.',
    og: 'legal',
  },
  {
    key: 'job-fixed-income',
    match: { type: 'jobVacancy', field: 'slug.current', value: 'senior-portfolio-manager-fixed-income' },
    title: 'Fixed Income Portfolio Manager | Alpha Asset Managers',
    description:
      'Lead sovereign and corporate debt strategies across East African markets, managing duration, yield-curve positioning and credit risk. Apply in Kampala.',
    og: 'careers',
  },
  {
    key: 'job-analyst',
    match: { type: 'jobVacancy', field: 'slug.current', value: 'investment-analyst-private-markets' },
    title: 'Investment Analyst, Private Markets | Alpha Asset Managers',
    description:
      'Join Alpha’s investment team in Kampala as a Private Markets analyst. See the role, requirements and how to apply to Alpha Asset Managers.',
    og: 'careers',
  },
  {
    key: 'job-compliance',
    match: { type: 'jobVacancy', field: 'slug.current', value: 'compliance-and-risk-officer' },
    title: 'Compliance & Risk Officer | Alpha Asset Managers',
    description:
      'Help safeguard governance and regulatory standards at a licensed fund manager. See the Compliance & Risk Officer role in Kampala and how to apply.',
    og: 'careers',
  },
  {
    key: 'article-making-your-money-work',
    match: { type: 'article', field: 'slug.current', value: 'making-your-money-work' },
    title: 'Where to Invest in Uganda: A Simple Guide',
    description:
      'Treasury bills and bonds, unit trusts, USE shares, SACCOs and foreign investments: a simple guide to where Ugandan investors can put money to work.',
    og: null,
  },
];

/** Returns lint messages for lengths. Empty array = all good. */
export function validate() {
  const problems = [];
  for (const e of SEO_ENTRIES) {
    if (e.title.length > 60) problems.push(`${e.key}: title ${e.title.length} chars (>60)`);
    if (e.title.length < 30) problems.push(`${e.key}: title ${e.title.length} chars (<30)`);
    if (e.description.length > 160) problems.push(`${e.key}: description ${e.description.length} chars (>160)`);
    if (e.description.length < 110) problems.push(`${e.key}: description ${e.description.length} chars (<110)`);
    if (e.og && !OG_CARDS[e.og]) problems.push(`${e.key}: unknown og card "${e.og}"`);
  }
  return problems;
}
