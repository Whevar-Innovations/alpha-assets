export const SEO_PROJECTION = `seo{ metaTitle, metaDescription, "ogImage": select(defined(ogImage.asset) => { "image": ogImage }, null) }`;

const PARTNER_LOGO_PROJECTION = `name, logo{ image{ asset->{url, metadata} }, alt, url }, url, isVisible`;

export const HOME_QUERY =`*[_type == "homePage" && _id == "homePage"][0]{
  pageVisible, ${SEO_PROJECTION}, heroVisible,
  heroSlides[]{
    heading, highlightText, subtext,
    backgroundImage{ image{ asset->{url, metadata} }, alt, url },
    ctaButtons[]{ label, linkType, url, variant, isVisible }
  },
  hero{ heading, highlightText, subtext,
    backgroundImage{ image{ asset->{url, metadata} }, alt, url },
    ctaButtons[]{ label, linkType, url, variant, isVisible }
  },
  videoFeaturesVisible,
  videoFeatures[]{
    _key, youtubeUrl, watchLabel, quoteText, speakerName, speakerTitle,
    thumbnail{ image{ asset->{url, metadata} }, alt, url },
    speakerPhoto{ image{ asset->{url, metadata} }, alt, url }
  },
  servicesVisible, servicesHeading, servicesSubtext,
  servicesList[@->isActive == true]->{ _id, title, slug, shortDescription, icon, order },
  howWeWorkVisible, howWeWorkSubtitle, howWeWorkHeading, howWeWorkItems[],
  partnersVisible,
  regulatorsGroup{ heading, description, logos[]{ ${PARTNER_LOGO_PROJECTION} } },
  partnersGroup{ heading, description, logos[]{ ${PARTNER_LOGO_PROJECTION} } },
  clientsVisible, clientsHeading,
  clientLogos[]{ ${PARTNER_LOGO_PROJECTION} },
  faqVisible, faqHeading, faqSubtext, faqItems[],
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const ABOUT_QUERY = `*[_type == "aboutPage" && _id == "aboutPage"][0]{
  pageVisible, ${SEO_PROJECTION},
  heroVisible, hero{ heading, backgroundImage{ image{ asset->{url, metadata} }, alt, url }, ctaButton{ label, linkType, url, variant, isVisible } },
  introVisible, introHeading, introParagraphs,
  videoFeaturesVisible,
  videoFeatures[]{
    _key, youtubeUrl, watchLabel, quoteText, speakerName, speakerTitle,
    thumbnail{ image{ asset->{url, metadata} }, alt, url },
    speakerPhoto{ image{ asset->{url, metadata} }, alt, url }
  },
  quoteVisible,
  quoteLeftImage{ image{ asset->{url, metadata} }, alt, url },
  quoteText, quoteAuthor, quoteAuthorTitle,
  quoteRightImage{ image{ asset->{url, metadata} }, alt, url },
  coreValuesVisible, coreValuesSubtitle, coreValuesHeading, coreValues[],
  committeeVisible, committeeHeading, committeeText,
  teamVisible, teamSubtitle, teamHeading,
  teamMembers[@->isActive == true]->{_id, name, role, category, photo{ image{ asset->{url, metadata} }, alt, url }, bio, order} | order(order asc),
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const INVEST_QUERY = `*[_type == "investPage" && _id == "investPage"][0]{
  pageVisible, ${SEO_PROJECTION}, heroVisible, hero{ heading, backgroundImage{ image{ asset->{url, metadata} }, alt, url }, ctaButton{ label, linkType, url, variant, isVisible } },
  strategiesVisible, strategiesHeading, strategiesDescription, strategiesList[]{ _key, title, description },
  servicesVisible, servicesSubtitle, servicesHeading,
  servicesList[@->isActive == true]->{ _id, title, slug, shortDescription, icon, order },
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const NEWS_QUERY = `*[_type == "newsPage" && _id == "newsPage"][0]{
  pageVisible, ${SEO_PROJECTION}, heroVisible, hero{ heading, backgroundImage{ image{ asset->{url, metadata} }, alt, url }, ctaButton{ label, linkType, url, variant, isVisible } },
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const CONTACT_QUERY = `*[_type == "contactPage" && _id == "contactPage"][0]{
  pageVisible, ${SEO_PROJECTION}, heroVisible, hero{ heading, backgroundImage{ image{ asset->{url, metadata} }, alt, url }, ctaButton{ label, linkType, url, variant, isVisible } },
  contactVisible, contactHeading, contactSubtext,
  formVisible, formHeading, defaultPhoneCountry, formSuccessHeading, formSuccessMessage,
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  ${SEO_PROJECTION},
  navItems[] | order(order asc),
  accountButton{ label, linkType, url, variant, isVisible },
  socialHeading, newsletterVisible,
  footerContent[]{
    title,
    links[]{
      label,
      linkType,
      externalUrl,
      customPath,
      sectionAnchor,
      "fileUrl": file.asset->url,
      "fileName": file.asset->originalFilename,
      internalLink->{
        _type,
        title,
        "slug": slug.current,
        policyType
      }
    }
  }, contactInfo, socialLinks[],
  primaryLogo{ image{ asset->{url} }, alt, url },
  whiteLogo{ image{ asset->{url} }, alt, url },
  regulatoryText, copyrightText,
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const SERVICE_DETAIL_QUERY = `*[_type == "service" && slug.current == $slug && isActive == true][0]{
  title, slug, category, description, ${SEO_PROJECTION},
  detailImage, featuresVisible, bulletsTitle, bullets, factsheetVisible, factsheet{ asset->{url, originalFilename} },
  ctaHeading, ctaButton{ label, linkType, url, variant, isVisible },
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const ALL_SERVICES_QUERY = `*[_type == "service" && isActive == true] | order(order asc){
  _id, title, slug, shortDescription, icon, order
}`;

export const ARTICLES_QUERY = `*[_type == "article" && isActive == true] | order(publishedAt desc){
  _id, title, slug, excerpt, coverImage,
  "category": coalesce(category->title, category),
  "categorySlug": category->slug.current,
  publishedAt, readTime, isFeatured,
  author->{ name, photo }
}`;

export const ARTICLE_CATEGORIES_QUERY = `*[_type == "articleCategory" && isActive == true] | order(order asc, title asc){
  _id, title, "slug": slug.current, description, order
}`;

export const ARTICLE_DETAIL_QUERY = `*[_type == "article" && slug.current == $slug && isActive == true][0]{
  title, slug, excerpt, coverImage, body,
  "category": coalesce(category->title, category),
  "categorySlug": category->slug.current,
  publishedAt, readTime,
  author->{ name, role, photo, bio }, ${SEO_PROJECTION}
}`;

export const TEAM_QUERY = `*[_type == "teamMember" && isActive == true] | order(order asc){
  _id, name, role, category, photo, bio, order
}`;

export const POLICY_PAGE_QUERY = `*[_type == "policyPage" && policyType == $slug][0]{
  pageVisible, policyType, lastUpdated, ${SEO_PROJECTION}, pdfDocument{ asset->{url} }, content
}`;

export const CAREERS_PAGE_QUERY = `*[_type == "careersPage" && _id == "careersPage"][0]{
  pageVisible, ${SEO_PROJECTION},
  heroVisible, hero{ heading, backgroundImage{ image{ asset->{url, metadata} }, alt, url }, ctaButton{ label, linkType, url, variant, isVisible } },
  introHeading, introDescription, noVacanciesTitle, noVacanciesMessage,
  cvEmail, cvButtonLabel, linkedinButtonLabel, linkedinUrl,
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

/** `$today` is a `YYYY-MM-DD` date in Kampala time. The closing day is inclusive. */
export const JOB_VACANCIES_QUERY = `*[_type == "jobVacancy" && status == "Open" && (!defined(deadline) || deadline >= $today)] | order(datePosted desc, order asc){
  _id, title, slug, department, location, employmentType, datePosted, deadline, summary,
  applicationType, applicationEmail, applicationUrl, status, order
}`;

export const JOB_VACANCY_DETAIL_QUERY = `*[_type == "jobVacancy" && slug.current == $slug && status == "Open" && (!defined(deadline) || deadline >= $today)][0]{
  _id, title, slug, department, location, employmentType, datePosted, deadline, summary, description,
  applicationType, applicationEmail, applicationUrl, showApplyButton, status, ${SEO_PROJECTION}
}`;

export const RISK_ADVISORY_QUERY = `*[_type == "riskAdvisoryPage" && _id == "riskAdvisoryPage"][0]{
  pageVisible, ${SEO_PROJECTION},
  heroVisible, hero{ heading, backgroundImage{ image{ asset->{url, metadata} }, alt, url }, ctaButton{ label, linkType, url, variant, isVisible } },
  introEyebrow, introHeading, introLead, introNote,
  glanceVisible, glanceEyebrow, glanceHeading, glanceItems[]{ _key, title, description, isVisible },
  keyRisksVisible, keyRisksEyebrow, keyRisksHeading, keyRisks[]{ _key, title, description, isVisible },
  factSheetVisible, factSheetTitle, factSheetDescription, factSheetDate, factSheetFile{ asset->{url, originalFilename} },
  manageVisible, manageEyebrow, manageHeading, manageItems[]{ _key, title, description, icon, isVisible }, manageCaveat,
  stepsVisible, stepsEyebrow, stepsHeading, steps[]{ _key, title, description, isVisible },
  importantVisible, importantHeading, importantInfo,
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

export const PENSION_CALCULATOR_QUERY = `*[_type == "pensionCalculatorPage" && _id in ["pensionCalculatorPage", "drafts.pensionCalculatorPage"]] | order(_updatedAt desc)[0]{
  pageVisible, ${SEO_PROJECTION},
  heroVisible, heroSubtitle, heroHeading, heroDescription,
  advantagesVisible, advantagesSubtitle, advantagesHeading,
  advantagesItems[]{ title, description, icon, isVisible },
  faqVisible, faqSubtitle, faqHeading,
  faqItems[]{ _key, question, answer, isVisible },
  footerCtaVisible, footerCtaText, footerCtaBoldText, footerCtaButton
}`;

/**
 * The `pageVisible` flag of every singleton page, used to hide disabled pages
 * from the header menu and footer links. The calculator selector mirrors
 * PENSION_CALCULATOR_QUERY so the menu and the page always agree.
 */
export const PAGE_VISIBILITY_QUERY = `{
  "home": *[_type == "homePage" && _id == "homePage"][0].pageVisible,
  "about": *[_type == "aboutPage" && _id == "aboutPage"][0].pageVisible,
  "invest": *[_type == "investPage" && _id == "investPage"][0].pageVisible,
  "news": *[_type == "newsPage" && _id == "newsPage"][0].pageVisible,
  "contact": *[_type == "contactPage" && _id == "contactPage"][0].pageVisible,
  "careers": *[_type == "careersPage" && _id == "careersPage"][0].pageVisible,
  "riskAdvisory": *[_type == "riskAdvisoryPage" && _id == "riskAdvisoryPage"][0].pageVisible,
  "calculator": *[_type == "pensionCalculatorPage" && _id in ["pensionCalculatorPage", "drafts.pensionCalculatorPage"]] | order(_updatedAt desc)[0].pageVisible
}`;
