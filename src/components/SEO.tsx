import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import type { SanityImage } from '../types';
import { resolveOgImage } from '../sanity/lib/image';
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE_PATH, SITE_NAME, SITE_URL } from '../config/site';

interface SEOProps {
  title?: string;
  description?: string;
  ogImage?: SanityImage;
  preloadImage?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  jsonLd?: Record<string, unknown>;
}

const toAbsolute = (url: string): string => (url.startsWith('http') ? url : `${SITE_URL}${url}`);

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  ogImage,
  preloadImage,
  noIndex = false,
  type = 'website',
  publishedTime,
  jsonLd,
}) => {
  const { pathname } = useLocation();
  const cleanTitle = title?.trim();
  // CMS titles already carry the brand; plain titles (articles, services) get it appended.
  const fullTitle = !cleanTitle
    ? SITE_NAME
    : cleanTitle.toLowerCase().includes(SITE_NAME.toLowerCase())
      ? cleanTitle
      : `${cleanTitle} | ${SITE_NAME}`;
  const rawDesc = (description?.trim() ? description.trim() : DEFAULT_DESCRIPTION);
  const clip = (text: string, max: number): string =>
    text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : text;
  const desc = clip(rawDesc, 160);
  const ogDesc = clip(rawDesc, 125);
  const path = pathname === '/' ? '' : pathname.replace(/\/+$/, '');
  const canonical = `${SITE_URL}${path}`;
  const imageUrl = toAbsolute(resolveOgImage(ogImage) ?? DEFAULT_OG_IMAGE_PATH);
  const isDefaultImage = imageUrl === toAbsolute(DEFAULT_OG_IMAGE_PATH);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={canonical} />
      {noIndex && <meta name="robots" content="noindex" />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={ogDesc} />
      <meta property="og:image" content={imageUrl} />
      {isDefaultImage && <meta property="og:image:width" content="1200" />}
      {isDefaultImage && <meta property="og:image:height" content="630" />}
      {type === 'article' && publishedTime && <meta property="article:published_time" content={publishedTime} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={ogDesc} />
      <meta name="twitter:image" content={imageUrl} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
      {preloadImage && <link rel="preload" as="image" href={preloadImage} />}
    </Helmet>
  );
};
