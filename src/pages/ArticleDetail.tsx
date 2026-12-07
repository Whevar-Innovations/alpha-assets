import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, ArrowLeft, ArrowRight } from 'lucide-react';

import { FooterCTA } from '../components/UI/FooterCTA';
import { SEO } from '../components/SEO';
import { SITE_NAME, SITE_URL } from '../config/site';
import { PortableText } from '../components/UI/PortableText';
import { ArticleShareBar } from '../components/UI/ArticleShareBar';
import { ArticleShareRow } from '../components/UI/ArticleShareRow';
import bannerBg from '../assets/images/banner_bg.jpg';

import { useSanityPage } from '../sanity/hooks/useSanityPage';
import { ARTICLE_DETAIL_QUERY, ARTICLES_QUERY } from '../sanity/lib/queries';
import { resolveImage } from '../sanity/lib/image';
import { SanityImage } from '../components/UI/SanityImage';
import type { ArticleItem } from '../types';

// ─── Fallback articles ────────────────────────────────────────────────────────
const fallbackArticles: ArticleItem[] = [
  {
    _id: 'seed-article-1',
    title: 'East African Macroeconomic Outlook for H2 2026',
    slug: { current: 'east-african-macroeconomic-outlook-h2-2026' },
    excerpt:
      'An in-depth analysis of monetary policy shifts, inflationary trends, and currency performance across Uganda, Kenya, and Tanzania.',
    category: 'Market Update',
    publishedAt: '2026-07-10T00:00:00Z',
    readTime: '6 min read',
  },
  {
    _id: 'seed-article-2',
    title: 'Building a Resilient Portfolio: The Case for Private Credit',
    slug: { current: 'building-resilient-portfolio-private-credit' },
    excerpt:
      'Discover why sophisticated investors are moving towards senior secured debt funds to secure yields in volatile markets.',
    category: 'Investment Advice',
    publishedAt: '2026-06-28T00:00:00Z',
    readTime: '4 min read',
  },
];

// ─── Root component ───────────────────────────────────────────────────────────
export const ArticleDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: allArticles } = useSanityPage<ArticleItem[]>(ARTICLES_QUERY, fallbackArticles);

  return <ArticleDetailContent slug={slug ?? ''} allArticles={allArticles} />;
};

// ─── Props ────────────────────────────────────────────────────────────────────
interface ArticleDetailContentProps {
  slug: string;
  allArticles: ArticleItem[];
}

// ─── Content component ────────────────────────────────────────────────────────
const ArticleDetailContent: React.FC<ArticleDetailContentProps> = ({ slug, allArticles }) => {
  const navigate = useNavigate();

  const fallbackArticle: ArticleItem =
    fallbackArticles.find((a) => a.slug?.current === slug) ?? {
      _id: '',
      title: '',
      slug: { current: slug },
    };

  const { data: article, isLoading } = useSanityPage<ArticleItem>(
    ARTICLE_DETAIL_QUERY,
    fallbackArticle,
    { slug },
  );

  if (isLoading) {
    return <ArticleDetailSkeleton />;
  }

  if (!article.title) {
    void navigate('/news');
    return null;
  }

  const formattedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const coverUrl = resolveImage(article.coverImage, bannerBg);
  const hasBody = Array.isArray(article.body) && article.body.length > 0;
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const currentArticleUrl = `${currentOrigin}/news/${slug}`;

  // Previous & Next navigation
  const currentIndex = allArticles.findIndex((a) => a.slug?.current === slug);
  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < allArticles.length - 1
      ? allArticles[currentIndex + 1]
      : null;

  // Recent articles (top 3 excluding current article)
  const recentArticles = allArticles.filter((a) => a.slug?.current !== slug).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title={article.seo?.metaTitle ?? article.title}
        description={article.seo?.metaDescription ?? article.excerpt}
        ogImage={article.seo?.ogImage ?? article.coverImage}
        preloadImage={coverUrl}
        type="article"
        publishedTime={article.publishedAt}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.seo?.metaDescription ?? article.excerpt,
          datePublished: article.publishedAt,
          author: article.author?.name ? { '@type': 'Person', name: article.author.name } : undefined,
          publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}/news/${slug}`,
        }}
      />

      {/* ── Social Floating Share Bar (Desktop & Mobile) ─────────────── */}
      <ArticleShareBar
        url={currentArticleUrl}
        title={article.title}
        excerpt={article.excerpt}
      />

      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <div className="pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <section className="relative min-h-[14rem] sm:min-h-[16rem] md:min-h-[18rem] py-8 sm:py-12 md:py-16 px-4 sm:px-6 flex flex-col items-center justify-center rounded-2xl md:rounded-[28px] bg-gradient-to-br from-[#005b5c] to-[#002e2e] shadow-sm">
          <div className="text-center w-full max-w-4xl mx-auto flex flex-col items-center">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-[11px] sm:text-xs text-white/75 mb-3 sm:mb-4 font-medium flex-wrap"
            >
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span className="text-white/40">/</span>
              <Link to="/news" className="hover:text-white transition-colors">
                News
              </Link>
              <span className="text-white/40">/</span>
              <span className="text-brand-green font-bold uppercase tracking-wider">
                {article.category ?? 'Insights'}
              </span>
            </nav>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-normal sm:tracking-wide leading-snug sm:leading-tight break-words">
              {article.title}
            </h1>
          </div>
        </section>
      </div>

      {/* ── Article + Recent Articles sidebar ──────────────────────────── */}
      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12 lg:gap-12 items-start">
          {/* Recent Articles (left on desktop, below the article on smaller screens) */}
          {recentArticles.length > 0 && (
            <aside
              aria-labelledby="recent-articles-heading"
              className="order-2 lg:order-1 lg:sticky lg:top-28 lg:self-start"
            >
              <div className="bg-white border border-brand-primary rounded-3xl p-6 sm:p-8">
                <h2
                  id="recent-articles-heading"
                  className="text-[30px] leading-[1.2] font-light text-brand-primary mb-4"
                >
                  Recent Articles
                </h2>
                <ul className="flex flex-col">
                  {recentArticles.map((item) => {
                    const itemDate = item.publishedAt
                      ? new Date(item.publishedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })
                      : null;
                    return (
                      <li key={item._id} className="border-b border-brand-dark last:border-b-0">
                        <Link
                          to={`/news/${item.slug?.current ?? ''}`}
                          className="group flex items-start gap-3.5 py-4"
                        >
                          <div className="shrink-0 w-16 h-16 rounded-[10px] overflow-hidden bg-brand-dark">
                            {item.coverImage ? (
                              <SanityImage
                                image={item.coverImage}
                                fallback={bannerBg}
                                sizes="64px"
                                alt=""
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.06]"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-brand-dark to-brand-primary" />
                            )}
                          </div>
                          <div className="flex flex-col gap-1 min-w-0">
                            {item.category && (
                              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand-primary">
                                {item.category}
                              </span>
                            )}
                            <span className="text-[15px] leading-[1.35] font-bold text-brand-dark line-clamp-3 transition-colors group-hover:text-brand-primary">
                              {item.title}
                            </span>
                            {itemDate && <span className="text-xs text-[#6b7280]">{itemDate}</span>}
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  to="/news"
                  className="inline-flex items-center gap-1.5 mt-5 text-xs font-bold uppercase tracking-[0.08em] text-brand-primary hover:text-brand-dark transition-colors"
                >
                  View all news
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          )}

          <article className="order-1 lg:order-2 min-w-0 flex flex-col gap-10">
            {/* Cover image */}
            <div className="rounded-3xl overflow-hidden h-[300px] md:h-[400px] shadow-sm bg-brand-dark">
              <SanityImage
                image={article.coverImage}
                fallback={bannerBg}
                priority={true}
                sizes="(min-width: 1024px) 66vw, 100vw"
                alt={article.coverImage?.alt ?? article.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Meta row */}
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 text-xs text-brand-gray font-medium border-b border-gray-100 pb-5">
              {formattedDate && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} aria-hidden="true" />
                  {formattedDate}
                </span>
              )}
              {article.readTime && (
                <span className="flex items-center gap-1.5">
                  <Clock size={13} aria-hidden="true" />
                  {String(article.readTime)}
                </span>
              )}
              {article.author?.name && (
                <span className="flex items-center gap-1.5">
                  <User size={13} aria-hidden="true" />
                  {article.author.name}
                  {article.author.role && (
                    <span className="font-medium text-gray-400">· {article.author.role}</span>
                  )}
                </span>
              )}
            </div>

            {/* Excerpt / lead */}
            {article.excerpt && (
              <p className="relative bg-brand-faqBg border-l-[5px] border-brand-primary rounded-r-[1.25rem] px-[22px] py-[22px] md:px-8 md:py-7 text-lg md:text-[22px] leading-normal font-light text-brand-dark">
                {article.excerpt}
              </p>
            )}

            {/* Rich text body */}
            {hasBody && (
              <div className="text-gray-500 text-base sm:text-lg leading-relaxed space-y-6 font-normal">
                <PortableText value={article.body} />
              </div>
            )}

            {/* End-of-article share (tablet and up) */}
            <ArticleShareRow url={currentArticleUrl} title={article.title} excerpt={article.excerpt} />

          {/* ── Previous / Next Article Navigation ──────────────────────── */}
          {(prevArticle ?? nextArticle) && (
            <div className="pt-10 border-t border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {prevArticle ? (
                  <Link
                    to={`/news/${prevArticle.slug?.current ?? ''}`}
                    className="group border border-gray-200 hover:border-brand-primary rounded-xl p-4 sm:p-5 flex items-center gap-4 transition-all duration-200 bg-white shadow-sm hover:shadow-md"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0 bg-brand-dark">
                      {prevArticle.coverImage ? (
                        <SanityImage
                          image={prevArticle.coverImage}
                          fallback={bannerBg}
                          sizes="80px"
                          alt={prevArticle.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-brand-dark to-brand-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1 mb-1">
                        <ArrowLeft size={12} />
                        Previous Article
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-brand-dark group-hover:text-brand-primary line-clamp-2 transition-colors">
                        {prevArticle.title}
                      </h4>
                    </div>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextArticle ? (
                  <Link
                    to={`/news/${nextArticle.slug?.current ?? ''}`}
                    className="group border border-gray-200 hover:border-brand-primary rounded-xl p-4 sm:p-5 flex items-center gap-4 transition-all duration-200 bg-white shadow-sm hover:shadow-md sm:text-right"
                  >
                    <div className="flex-1 min-w-0 sm:order-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary flex items-center sm:justify-end gap-1 mb-1">
                        Next Article
                        <ArrowRight size={12} />
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-brand-dark group-hover:text-brand-primary line-clamp-2 transition-colors">
                        {nextArticle.title}
                      </h4>
                    </div>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0 bg-brand-dark sm:order-2">
                      {nextArticle.coverImage ? (
                        <SanityImage
                          image={nextArticle.coverImage}
                          fallback={bannerBg}
                          sizes="80px"
                          alt={nextArticle.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-brand-dark to-brand-primary " />
                      )}
                    </div>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}
              </div>
            </div>
          )}
          </article>
        </div>
      </section>

      <FooterCTA />
    </div>
  );
};

// ─── Loading skeleton ─────────────────────────────────────────────────────────
const ArticleDetailSkeleton: React.FC = () => (
  <div className="flex flex-col min-h-screen animate-pulse bg-white">
    {/* Hero skeleton */}
    <div className="pt-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <section className="relative h-52 sm:h-64 md:h-72 flex items-center justify-center overflow-hidden rounded-2xl md:rounded-[28px] bg-gray-200">
        <div className="text-center w-full px-4 space-y-4 flex flex-col items-center">
          <div className="h-4 bg-gray-300 rounded w-32" />
          <div className="h-10 sm:h-12 bg-gray-300 rounded w-3/4 max-w-lg" />
        </div>
      </section>
    </div>

    {/* Two-column article skeleton */}
    <section className="py-10 sm:py-14 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12 items-start">
        <div className="order-2 lg:order-1 border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="h-7 bg-gray-200 rounded w-3/4" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-3.5">
              <div className="w-16 h-16 rounded-[10px] bg-gray-200 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-100 rounded w-full" />
              </div>
            </div>
          ))}
        </div>

        <div className="order-1 lg:order-2 flex flex-col gap-10">
          <div className="rounded-3xl bg-gray-200 h-[300px] md:h-[400px]" />
          <div className="flex gap-5 border-b border-gray-100 pb-5">
            <div className="h-4 bg-gray-200 rounded w-28" />
            <div className="h-4 bg-gray-200 rounded w-20" />
          </div>
          <div className="border-l-[5px] border-gray-200 pl-5 space-y-2">
            <div className="h-5 bg-gray-200 rounded w-full" />
            <div className="h-5 bg-gray-200 rounded w-5/6" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`h-4 bg-gray-100 rounded ${i % 3 === 0 ? 'w-4/6' : 'w-full'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);
