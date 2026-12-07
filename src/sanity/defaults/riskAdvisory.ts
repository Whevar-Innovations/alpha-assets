import type { RiskAdvisoryPageData } from '../../types';

export const riskAdvisoryDefaults: RiskAdvisoryPageData = {
  seo: {
    metaTitle: 'Investment Risk Advisory',
    metaDescription:
      'All investments carry risk. Read the key risks, how Alpha Asset Managers manages them, and the steps to take before you invest.',
  },
  pageVisible: true,
  heroVisible: true,
  hero: { heading: 'Investment Risk Advisory' },
  introEyebrow: 'Risk Disclosure',
  introHeading: 'Invest with a clear understanding of risk.',
  introLead: 'All investments carry risk. Investment values and income may rise or fall, and you may receive less than you invest.',
  introNote:
    'Capital preservation is an objective, not a guarantee. Past performance and projected or target returns do not guarantee future results.',

  glanceVisible: true,
  glanceEyebrow: 'At a glance',
  glanceHeading: 'What every investor should know',
  glanceItems: [
    { title: 'Investment values', description: 'May rise or fall; you may receive less than you invest' },
    { title: 'Capital preservation', description: 'An objective, not a guarantee' },
    {
      title: 'Past performance',
      description: 'Neither past performance nor projected or target returns guarantee future results',
    },
    { title: 'Fees & taxes', description: 'Fees, expenses and applicable taxes reduce returns' },
    {
      title: 'Liquidity terms',
      description: 'Lock-in periods, notice requirements and withdrawal restrictions may apply',
    },
  ],

  keyRisksVisible: true,
  keyRisksEyebrow: 'Key risks',
  keyRisksHeading: 'Risks to consider before you invest',
  keyRisks: [
    {
      title: 'Market & interest rate risk',
      description:
        'Changes in economic conditions, interest rates and market prices may reduce investment values, including those of government bonds.',
    },
    {
      title: 'Credit risk',
      description:
        'Borrowers or issuers may delay payments or default. Security or collateral does not guarantee full recovery.',
    },
    {
      title: 'Liquidity risk',
      description:
        'Some investments cannot be sold quickly or at their assessed value. Lock-in periods, notice requirements and withdrawal restrictions may apply.',
    },
    {
      title: 'Currency & inflation risk',
      description: 'Exchange rate movements may reduce returns, while inflation may erode purchasing power.',
    },
    {
      title: 'Private market risk',
      description:
        'Private credit, private equity and other alternative investments may involve greater uncertainty, limited pricing information and longer investment periods.',
    },
  ],
  factSheetVisible: true,
  factSheetTitle: 'Investment Risk Advisory',
  factSheetDescription: 'The full risk disclosure on one page, to read or keep for your records.',
  factSheetDate: 'October 2026',

  manageVisible: true,
  manageEyebrow: 'How we manage risk',
  manageHeading: 'Discipline at every stage of the investment process',
  manageItems: [
    { title: 'Research', description: 'Analysis that informs every investment decision.', icon: { name: 'Search' } },
    { title: 'Due diligence', description: 'Investments assessed before capital is committed.', icon: { name: 'ShieldCheck' } },
    { title: 'Diversification', description: 'Less reliance on any single asset or counterparty.', icon: { name: 'PieChart' } },
    { title: 'Monitoring', description: 'Portfolios reviewed on an ongoing basis.', icon: { name: 'Activity' } },
  ],
  manageCaveat: 'These measures cannot eliminate the possibility of loss.',

  stepsVisible: true,
  stepsEyebrow: 'Before you invest',
  stepsHeading: 'Three steps to take first',
  steps: [
    { title: 'Review the documents', description: 'Offering documents and investment mandate.' },
    { title: 'Understand the terms', description: 'Fees and withdrawal terms.' },
    { title: 'Assess suitability', description: 'Against your objectives, risk tolerance and liquidity needs.' },
  ],

  importantVisible: true,
  importantHeading: 'Important information',
  importantInfo: [
    {
      _type: 'block',
      _key: 'imp1',
      style: 'normal',
      markDefs: [],
      children: [
        {
          _type: 'span',
          _key: 'imp1s',
          marks: [],
          text: 'Information in this fact sheet is general and does not constitute a personal investment recommendation. Before investing, review the relevant offering documents, investment mandate, fees and withdrawal terms, and assess suitability against your objectives, risk tolerance and liquidity needs. Fees, expenses and applicable taxes reduce investment returns.',
        },
      ],
    },
    {
      _type: 'block',
      _key: 'imp2',
      style: 'normal',
      markDefs: [],
      children: [
        { _type: 'span', _key: 'imp2a', marks: ['strong'], text: 'Licensing:' },
        {
          _type: 'span',
          _key: 'imp2b',
          marks: [],
          text: ' Alpha Asset Managers Limited is licensed and regulated by the Capital Markets Authority (CMA) of Uganda, and holds a fund manager licence for retirement benefits schemes issued by the Uganda Retirement Benefits Regulatory Authority (URBRA), effective 1 January 2027.',
        },
      ],
    },
  ],
  footerCtaVisible: true,
};
