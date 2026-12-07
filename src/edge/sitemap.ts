import { fetchGroq, isRecord } from './sanityFetch.ts';

const SITE_URL = 'https://alphaeastafrica.com';

const STATIC_PATHS: readonly string[] = [
  '/',
  '/about',
  '/invest',
  '/calculator',
  '/news',
  '/contact',
  '/careers',
  '/risk-advisory',
  '/legal/privacy-policy',
];

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

const COLLECTIONS: readonly { prefix: string; query: string }[] = [
  {
    prefix: '/news/',
    query: `*[_type == "article" && isActive == true && defined(slug.current)]{ "slug": slug.current, "updated": _updatedAt }`,
  },
  {
    prefix: '/invest/',
    query: `*[_type == "service" && isActive == true && defined(slug.current)]{ "slug": slug.current, "updated": _updatedAt }`,
  },
  {
    prefix: '/careers/',
    query: `*[_type == "jobVacancy" && defined(slug.current) && coalesce(status, "open") != "closed"]{ "slug": slug.current, "updated": _updatedAt }`,
  },
];

const escapeXml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const toEntries = (prefix: string, raw: unknown): SitemapEntry[] => {
  if (!Array.isArray(raw)) return [];
  const entries: SitemapEntry[] = [];
  for (const item of raw as unknown[]) {
    if (!isRecord(item) || typeof item.slug !== 'string') continue;
    entries.push({
      loc: `${SITE_URL}${prefix}${encodeURIComponent(item.slug)}`,
      lastmod: typeof item.updated === 'string' ? item.updated : undefined,
    });
  }
  return entries;
};

export const handleSitemap = async (): Promise<Response> => {
  const results = await Promise.all(COLLECTIONS.map(async (c) => toEntries(c.prefix, await fetchGroq(c.query))));
  const entries: SitemapEntry[] = [
    ...STATIC_PATHS.map((path) => ({ loc: `${SITE_URL}${path === '/' ? '' : path}` })),
    ...results.flat(),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (e) => `  <url><loc>${escapeXml(e.loc)}</loc>${e.lastmod ? `<lastmod>${escapeXml(e.lastmod)}</lastmod>` : ''}</url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=3600' },
  });
};
