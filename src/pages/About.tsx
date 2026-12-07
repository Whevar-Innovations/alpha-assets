import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FooterCTA } from "../components/UI/FooterCTA";
import { TeamSection } from "../components/About/TeamSection";
import { DynamicIcon } from "../components/UI/DynamicIcon";
import { Button } from "../components/UI/Button";
import { PortableText } from "../components/UI/PortableText";
import { SEO } from "../components/SEO";
import { SanityImage } from "../components/UI/SanityImage";
import { VideoFeatureSection } from "../components/UI/VideoFeatureSection";
import bannerBg from "../assets/images/banner_bg.jpg";
import aboutWoman from "../assets/images/about_woman.jpg";
import aboutChart from "../assets/images/about_chart.jpg";

import { useSanityPage } from "../sanity/hooks/useSanityPage";
import { ABOUT_QUERY } from "../sanity/lib/queries";
import { aboutDefaults } from "../sanity/defaults/about";
import { resolveImage } from "../sanity/lib/image";

import type { AboutPageData } from "../types";

export const About: React.FC = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useSanityPage<AboutPageData>(
    ABOUT_QUERY,
    aboutDefaults,
  );

  if (isLoading) {
    return <AboutSkeleton />;
  }

  if (data.pageVisible === false) {
    return <Navigate to="/" replace />;
  }

  // Fallbacks
  const hero = data.hero ?? aboutDefaults.hero;
  const heroVisible = data.heroVisible ?? true;

  const introVisible = data.introVisible ?? true;
  const introHeading = data.introHeading ?? aboutDefaults.introHeading;
  const introParagraphs = data.introParagraphs ?? aboutDefaults.introParagraphs;

  const videoFeaturesVisible = data.videoFeaturesVisible ?? true;
  const videoFeatures = data.videoFeatures?.length
    ? data.videoFeatures
    : (aboutDefaults.videoFeatures ?? []);

  const quoteVisible = data.quoteVisible ?? true;
  const quoteText = data.quoteText ?? aboutDefaults.quoteText;
  const quoteAuthor = data.quoteAuthor ?? aboutDefaults.quoteAuthor;
  const quoteAuthorTitle =
    data.quoteAuthorTitle ?? aboutDefaults.quoteAuthorTitle;

  const coreValuesVisible = data.coreValuesVisible ?? true;
  const coreValuesSubtitle = data.coreValuesSubtitle ?? aboutDefaults.coreValuesSubtitle;
  const coreValuesHeading = data.coreValuesHeading ?? aboutDefaults.coreValuesHeading;
  const coreValues = data.coreValues?.length ? data.coreValues : aboutDefaults.coreValues;
  
  const committeeVisible = data.committeeVisible ?? true;
  const committeeHeading = data.committeeHeading ?? aboutDefaults.committeeHeading;
  const committeeText = data.committeeText ?? aboutDefaults.committeeText;
  
  const teamVisible = data.teamVisible ?? true;
  const teamSubtitle = data.teamSubtitle ?? aboutDefaults.teamSubtitle;
  const teamHeading = data.teamHeading ?? aboutDefaults.teamHeading;
  const team = data.teamMembers?.length
    ? data.teamMembers
    : (aboutDefaults.teamMembers ?? []);

  const bgImgUrl = resolveImage(hero?.backgroundImage, bannerBg);

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <SEO
          title={data.seo?.metaTitle}
          description={data.seo?.metaDescription}
          ogImage={data.seo?.ogImage}
          preloadImage={bgImgUrl}
        />

        {/* Hero Banner */}
        {heroVisible && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-8 w-full">
            <section
              className="relative h-52 sm:h-64 md:h-72 flex items-center justify-center overflow-hidden rounded-2xl md:rounded-[28px]"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 56, 46, 0.78), rgba(0, 56, 46, 0.78)), url(${bgImgUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="flex flex-col items-center gap-6 text-center">
                <h1 className="text-4xl sm:text-5xl font-medium text-white tracking-tight">
                  {hero?.heading}
                </h1>
                {hero?.ctaButton?.isVisible && hero.ctaButton.label && (
                  <Button
                    variant={hero.ctaButton.variant}
                    onClick={() => {
                      const cta = hero.ctaButton;
                      if (cta) {
                        if (cta.linkType === "external") {
                          window.open(cta.url, "_blank");
                        } else {
                          void navigate(cta.url);
                        }
                      }
                    }}
                  >
                    {hero.ctaButton.label}
                  </Button>
                )}
              </div>
            </section>
          </div>
        )}

        {/* Intro Section */}
        {introVisible && (
          <section className="py-20 bg-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
              <h2 className="text-4xl sm:text-5xl font-medium text-brand-primary leading-tight">
                {introHeading}
              </h2>
              <div className="space-y-4 sm:text-base leading-relaxed text-[#4a7060] font-normal">
                <PortableText value={introParagraphs} />
              </div>
            </div>
          </section>
        )}

        {/* Quote Section */}
        {quoteVisible && (
          <section className="pb-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {/* Left image */}
                <div className="rounded-2xl overflow-hidden h-[320px] lg:h-[420px]">
                  <SanityImage
                    image={data.quoteLeftImage}
                    fallback={aboutWoman}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    alt="Professional female executive talking on phone"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Center quote card */}
                <div className="bg-brand-primary rounded-2xl p-8 sm:p-10 flex flex-col justify-center shadow-md relative min-h-[320px] lg:min-h-0 overflow-hidden">
                  <div
                    className="absolute bottom-4 right-6 text-[180px] font-serif leading-none select-none pointer-events-none"
                    style={{ color: "rgba(255,255,255,0.08)", lineHeight: 1 }}
                    aria-hidden="true"
                  >
                    "
                  </div>
                  <div className="relative z-10 space-y-6">
                    <p className="text-[17px] sm:text-lg leading-relaxed font-light text-white whitespace-pre-line">
                      {quoteText}
                    </p>
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-brand-green">
                        – {quoteAuthor},
                      </p>
                      <p className="text-sm font-semibold text-brand-green">
                        {" "}
                        {quoteAuthorTitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right image */}
                <div className="rounded-2xl overflow-hidden h-[320px] lg:h-[420px]">
                  <SanityImage
                    image={data.quoteRightImage}
                    fallback={aboutChart}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    alt="Hands analyzing market trends during meeting"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Video Feature Section (After Who We Are) */}
        {videoFeaturesVisible && videoFeatures.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 w-full">
            <section className="overflow-hidden rounded-2xl md:rounded-[32px] shadow-sm">
              <VideoFeatureSection items={videoFeatures} />
            </section>
          </div>
        )}

        {/* Core Values Section */}
        {coreValuesVisible && (
          <div id="investment-philosophy" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full scroll-mt-24">
            <section className="py-16 sm:py-20 bg-gradient-to-b from-brand-dark to-brand-primary rounded-3xl md:rounded-[40px] px-6 sm:px-12">
              <div className="text-center max-w-4xl mx-auto mb-14 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-green">
                  {coreValuesSubtitle}
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-brand-green leading-tight whitespace-pre-line">
                  {coreValuesHeading}
                </h2>
              </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {coreValues?.filter(v => v.isVisible !== false).map((value: { icon?: { name?: string }; title: string; description: string; isVisible?: boolean }, index: number) => (
                <div
                  key={index}
                  className="bg-brand-cardBg rounded-2xl p-6 sm:p-8 flex gap-5 items-start"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-primary shrink-0 flex items-center justify-center text-white" aria-hidden="true">
                    {value.icon?.name && <DynamicIcon name={value.icon.name} size={20} />}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-brand-dark">{value.title}</h3>
                    <p className="text-sm leading-relaxed font">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Investment Committee Section */}
      {committeeVisible && (
        <section id="corporate-governance" className="py-20 bg-white scroll-mt-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <h2 className="text-4xl sm:text-5xl font-medium text-brand-primary leading-tight">
              {committeeHeading}
            </h2>
            <div className="space-y-4  sm:text-base leading-relaxed text-[#4a7060] font-light">
              <PortableText value={committeeText} />
            </div>
          </div>
        </section>
      )}

        {/* Our Team Section */}
        {teamVisible && <TeamSection subtitle={teamSubtitle} heading={teamHeading} members={team} />}

        {/* Footer CTA */}
        <FooterCTA 
          isVisible={data.footerCtaVisible}
          text={data.footerCtaText} 
          boldText={data.footerCtaBoldText} 
          buttonConfig={data.footerCtaButton} 
        />
      </div>
    </>
  );
};

const AboutSkeleton: React.FC = () => (
  <div className="flex flex-col min-h-screen animate-pulse bg-white">
    {/* Hero Banner */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-8 w-full">
      <div className="h-52 sm:h-64 md:h-72 bg-gray-200 rounded-2xl md:rounded-[28px] w-full"></div>
    </div>

    {/* Intro Section */}
    <div className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6 flex flex-col items-center">
        <div className="h-12 bg-gray-200 rounded w-3/4"></div>
        <div className="space-y-4 w-full flex flex-col items-center">
          <div className="h-4 bg-gray-100 rounded w-full"></div>
          <div className="h-4 bg-gray-100 rounded w-5/6"></div>
          <div className="h-4 bg-gray-100 rounded w-4/6"></div>
        </div>
      </div>
    </div>

    {/* Quote Section */}
    <div className="pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          <div className="rounded-2xl bg-gray-200 h-[320px] lg:h-[420px]"></div>
          <div className="bg-gray-100 rounded-2xl p-8 sm:p-10 flex flex-col justify-center min-h-[320px] lg:min-h-0 space-y-6">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            <div className="space-y-2 mt-4">
              <div className="h-3 bg-gray-300 rounded w-1/3"></div>
              <div className="h-3 bg-gray-200 rounded w-1/4"></div>
            </div>
          </div>
          <div className="rounded-2xl bg-gray-200 h-[320px] lg:h-[420px]"></div>
        </div>
      </div>
    </div>

    {/* Core Values Section */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
      <div className="py-16 sm:py-20 bg-gray-100 rounded-3xl md:rounded-[40px] px-6 sm:px-12">
        <div className="text-center max-w-4xl mx-auto mb-14 space-y-3 flex flex-col items-center">
          <div className="h-3 bg-gray-200 rounded w-24"></div>
          <div className="h-10 bg-gray-300 rounded w-1/2 mt-3"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 sm:p-8 flex gap-5 items-start"
            >
              <div className="w-12 h-12 rounded-full bg-gray-200 shrink-0"></div>
              <div className="space-y-2 w-full">
                <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                <div className="h-3 bg-gray-100 rounded w-full"></div>
                <div className="h-3 bg-gray-100 rounded w-4/5"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Investment Committee Section */}
    <div className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6 flex flex-col items-center">
        <div className="h-12 bg-gray-200 rounded w-3/4"></div>
        <div className="space-y-4 w-full flex flex-col items-center">
          <div className="h-4 bg-gray-100 rounded w-full"></div>
          <div className="h-4 bg-gray-100 rounded w-5/6"></div>
          <div className="h-4 bg-gray-100 rounded w-4/6"></div>
        </div>
      </div>
    </div>

    {/* Team Section */}
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3 flex flex-col items-center">
          <div className="h-3 bg-gray-200 rounded w-24"></div>
          <div className="h-10 bg-gray-300 rounded w-1/2"></div>
        </div>

        <div className="flex justify-center mb-10">
          <div className="flex gap-4">
            <div className="h-8 w-24 bg-gray-200 rounded"></div>
            <div className="h-8 w-24 bg-gray-200 rounded"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="rounded-2xl flex flex-col overflow-hidden bg-gray-100"
              style={{ aspectRatio: "9/13" }}
            >
              <div className="flex-1 bg-gray-200"></div>
              <div className="px-4 py-4 shrink-0 space-y-2">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
