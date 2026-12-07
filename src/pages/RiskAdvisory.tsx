import React from 'react';
import { Navigate } from 'react-router-dom';
import { PortableText as PortableTextReact, type PortableTextComponents } from '@portabletext/react';
import { Download } from 'lucide-react';
import { SEO } from '../components/SEO';
import { FooterCTA } from '../components/UI/FooterCTA';
import { DynamicIcon } from '../components/UI/DynamicIcon';
import bannerBg from '../assets/images/banner_bg.jpg';

import { useSanityPage } from '../sanity/hooks/useSanityPage';
import { RISK_ADVISORY_QUERY } from '../sanity/lib/queries';
import { riskAdvisoryDefaults } from '../sanity/defaults/riskAdvisory';
import { resolveImage } from '../sanity/lib/image';
import { toDownloadUrl } from '../utils/download';
import type { RiskAdvisoryPageData, RiskPointItem } from '../types';

const EYEBROW = 'text-[11px] sm:text-xs font-bold uppercase tracking-widest text-brand-primary';
const SECTION_HEADING = 'text-2xl sm:text-4xl font-light text-brand-primary leading-tight [text-wrap:balance]';
const CARD =
  'bg-white border border-gray-200 rounded-2xl p-5 sm:p-7 flex flex-col shadow-sm hover:shadow-md hover:border-brand-primary transition-all duration-200 group';

const infoComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="text-sm leading-[1.7] text-gray-500 font-light">{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-brand-dark">{children}</strong>,
  },
};

/** Keeps the last two words together so a heading never ends on a single orphaned word. */
const HeadingWithTail: React.FC<{ text: string }> = ({ text }) => {
  const words = text.trim().split(/\s+/);
  if (words.length < 4) return <>{text}</>;
  const head = words.slice(0, -2).join(' ');
  const tail = words.slice(-2).join(' ');
  return (
    <>
      {head} <span className="whitespace-nowrap">{tail}</span>
    </>
  );
};

interface SectionIntroProps {
  eyebrow?: string;
  heading?: string;
  className?: string;
  eyebrowClassName?: string;
  headingClassName?: string;
}

const SectionIntro: React.FC<SectionIntroProps> = ({
  eyebrow,
  heading,
  className = 'text-center space-y-3 mb-10',
  eyebrowClassName = EYEBROW,
  headingClassName = SECTION_HEADING,
}) => (
  <div className={className}>
    {eyebrow && <span className={`block ${eyebrowClassName}`}>{eyebrow}</span>}
    {heading && <h2 className={headingClassName}>{heading}</h2>}
  </div>
);

const visible = <T extends { isVisible?: boolean }>(items: T[] | null | undefined): T[] =>
  (items ?? []).filter((item) => item.isVisible !== false);

const pick = <T,>(cms: T[] | null | undefined, fallback: T[] | undefined): T[] =>
  cms?.length ? cms : (fallback ?? []);

export const RiskAdvisory: React.FC = () => {
  const { data } = useSanityPage<RiskAdvisoryPageData>(RISK_ADVISORY_QUERY, riskAdvisoryDefaults);
  const d = riskAdvisoryDefaults;

  if (data.pageVisible === false) {
    return <Navigate to="/" replace />;
  }

  const hero = data.hero ?? d.hero;
  const bgImgUrl = resolveImage(hero?.backgroundImage, bannerBg);

  const glanceItems = visible<RiskPointItem>(pick(data.glanceItems, d.glanceItems));
  const keyRisks = visible<RiskPointItem>(pick(data.keyRisks, d.keyRisks));
  const manageItems = visible(pick(data.manageItems, d.manageItems));
  const steps = visible<RiskPointItem>(pick(data.steps, d.steps));
  const importantInfo = data.importantInfo?.length ? data.importantInfo : d.importantInfo;

  const factSheetUrl = data.factSheetFile?.asset?.url;
  const factSheetName = data.factSheetFile?.asset?.originalFilename ?? 'Investment Risk Advisory.pdf';
  const showFactSheet = data.factSheetVisible !== false && Boolean(factSheetUrl);

  const introHeading = data.introHeading ?? d.introHeading ?? '';

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <SEO
        title={data.seo?.metaTitle ?? d.seo?.metaTitle}
        description={data.seo?.metaDescription ?? d.seo?.metaDescription}
        ogImage={data.seo?.ogImage}
        preloadImage={bgImgUrl}
      />

      {/* Hero */}
      {data.heroVisible !== false && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-8 w-full">
          <section
            className="relative min-h-[220px] sm:h-64 md:h-72 flex items-center justify-center overflow-hidden rounded-2xl md:rounded-[28px] py-10 px-4"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 56, 46, 0.78), rgba(0, 56, 46, 0.78)), url(${bgImgUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="flex flex-col items-center gap-4 sm:gap-6 text-center px-2">
              <h1 className="text-3xl sm:text-5xl font-light text-white tracking-tight [text-wrap:balance]">
                {hero?.heading ?? 'Investment Risk Advisory'}
              </h1>
            </div>
          </section>
        </div>
      )}

      {/* Intro */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4 sm:space-y-5">
          <span className={`block ${EYEBROW}`}>{data.introEyebrow ?? d.introEyebrow}</span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-light text-brand-primary leading-tight [text-wrap:balance]">
            <HeadingWithTail text={introHeading} />
          </h2>
          <p className="text-sm sm:text-lg leading-relaxed text-[#4a7060] font-light">{data.introLead ?? d.introLead}</p>
          <p className="text-sm sm:text-base leading-relaxed text-gray-500 font-light">{data.introNote ?? d.introNote}</p>
        </div>
      </section>

      <section className="pb-24 sm:pb-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16 md:gap-24">
          {/* At a glance */}
          {data.glanceVisible !== false && glanceItems.length > 0 && (
            <section id="at-a-glance" className="scroll-mt-28" aria-labelledby="at-a-glance-heading">
              <SectionIntro
                eyebrow={data.glanceEyebrow ?? d.glanceEyebrow}
                heading={data.glanceHeading ?? d.glanceHeading}
              />
              <div className="bg-brand-faqBg rounded-[1.25rem] overflow-hidden">
                {/* Each cell draws its own top/left rule; the negative margin hides the outer edges. */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 -ml-px -mt-px">
                  {glanceItems.map((item, idx) => (
                    <div
                      key={item._key ?? `${item.title}-${String(idx)}`}
                      className="px-[22px] py-[26px] border-l border-t border-brand-primary/15"
                    >
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-brand-primary mb-2.5">
                        {item.title}
                      </p>
                      <p className="text-[15px] leading-[1.45] font-medium text-brand-dark">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Key risks + fact sheet */}
          {data.keyRisksVisible !== false && (keyRisks.length > 0 || showFactSheet) && (
            <section id="key-risks" className="scroll-mt-28">
              <SectionIntro
                eyebrow={data.keyRisksEyebrow ?? d.keyRisksEyebrow}
                heading={data.keyRisksHeading ?? d.keyRisksHeading}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {keyRisks.map((risk, idx) => (
                  <article key={risk._key ?? `${risk.title}-${String(idx)}`} className={CARD}>
                    <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-teal-50 px-2.5 py-1 rounded">
                        Key risk
                      </span>
                      <span className="text-[10px] font-semibold text-brand-dark bg-gray-100 px-2.5 py-1 rounded">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-brand-dark leading-snug group-hover:text-brand-primary transition-colors mb-3">
                      {risk.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">{risk.description}</p>
                  </article>
                ))}

                {showFactSheet && factSheetUrl && (
                  <article className="bg-brand-faqBg border border-brand-primary rounded-2xl p-5 sm:p-7 flex flex-col shadow-sm hover:shadow-md transition-all duration-200">
                    <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-teal-50 px-2.5 py-1 rounded">
                        Fact sheet
                      </span>
                      <span className="text-[10px] font-semibold text-brand-dark bg-gray-100 px-2.5 py-1 rounded">PDF</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-brand-dark leading-snug mb-3">
                      {data.factSheetTitle ?? d.factSheetTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light mb-6">
                      {data.factSheetDescription ?? d.factSheetDescription}
                    </p>
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <span className="text-[11px] text-gray-400 font-light">{data.factSheetDate ?? d.factSheetDate}</span>
                      <span className="flex gap-4">
                        <a
                          href={factSheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${factSheetName} (opens in a new tab)`}
                          className="inline-flex items-center text-xs font-bold uppercase tracking-[0.08em] text-brand-primary hover:text-brand-dark"
                        >
                          View
                        </a>
                        <a
                          href={toDownloadUrl(factSheetUrl, factSheetName)}
                          download={factSheetName}
                          aria-label={`Download ${factSheetName}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-brand-primary hover:text-brand-dark"
                        >
                          Download
                          <Download size={14} aria-hidden="true" />
                        </a>
                      </span>
                    </div>
                  </article>
                )}
              </div>
            </section>
          )}

          {/* How we manage risk */}
          {data.manageVisible !== false && manageItems.length > 0 && (
            <section
              id="how-we-manage-risk"
              className="scroll-mt-28 bg-gradient-to-b from-brand-dark to-brand-primary rounded-[1.75rem] md:rounded-[2.5rem] px-5 py-10 md:px-12 md:py-16"
            >
              <SectionIntro
                eyebrow={data.manageEyebrow ?? d.manageEyebrow}
                heading={data.manageHeading ?? d.manageHeading}
                eyebrowClassName="text-xs font-semibold uppercase tracking-widest text-brand-green"
                headingClassName="text-2xl sm:text-4xl font-light text-brand-green leading-tight [text-wrap:balance]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                {manageItems.map((item, idx) => (
                  <div key={item._key ?? `${item.title}-${String(idx)}`} className="bg-brand-cardBg rounded-2xl px-[22px] py-[26px]">
                    <span className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center mb-4">
                      <DynamicIcon name={item.icon?.name ?? 'ShieldCheck'} size={20} aria-hidden="true" />
                    </span>
                    <h4 className="text-base font-bold text-brand-dark mb-1.5">{item.title}</h4>
                    <p className="text-sm leading-[1.55] text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
              {(data.manageCaveat ?? d.manageCaveat) && (
                <p className="max-w-5xl mx-auto mt-7 text-center text-white text-[17px] font-medium">
                  {data.manageCaveat ?? d.manageCaveat}
                </p>
              )}
            </section>
          )}

          {/* Before you invest */}
          {data.stepsVisible !== false && steps.length > 0 && (
            <section id="before-you-invest" className="scroll-mt-28">
              <SectionIntro
                eyebrow={data.stepsEyebrow ?? d.stepsEyebrow}
                heading={data.stepsHeading ?? d.stepsHeading}
              />
              <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
                {steps.map((step, idx) => (
                  <li key={step._key ?? `${step.title}-${String(idx)}`}>
                    <article className={`${CARD} h-full`}>
                      <span className="w-11 h-11 rounded-full bg-brand-green text-brand-dark flex items-center justify-center font-bold text-[17px] mb-4">
                        {idx + 1}
                      </span>
                      <h3 className="text-lg font-bold text-brand-dark leading-snug mb-2">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">{step.description}</p>
                    </article>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Important information */}
          {data.importantVisible !== false && importantInfo && importantInfo.length > 0 && (
            <section
              id="important-information"
              className="scroll-mt-28 max-w-3xl mx-auto w-full text-center flex flex-col gap-3.5 border-t border-gray-200 pt-10"
            >
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
                {data.importantHeading ?? d.importantHeading}
              </h3>
              <PortableTextReact value={importantInfo} components={infoComponents} />
            </section>
          )}
        </div>
      </section>

      <FooterCTA
        isVisible={data.footerCtaVisible}
        text={data.footerCtaText}
        boldText={data.footerCtaBoldText}
        buttonConfig={data.footerCtaButton}
      />
    </div>
  );
};
