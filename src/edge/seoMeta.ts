import { fetchGroq, isRecord } from './sanityFetch.ts';

/**
 * Edge handler that injects per-page SEO / Open Graph tags into the SPA's
 * index.html, so crawlers that don't run JavaScript (Facebook, LinkedIn,
 * WhatsApp, X, Slack, Googlebot's first pass) see the right preview.
 * On any failure the original response is returned untouched.
 */

const SITE_URL = 'https://alphaeastafrica.com';
const SITE_NAME = 'Alpha Asset Managers';
const DEFAULT_IMAGE = `${SITE_URL}/og-default.png`;

export interface EdgeContext {
  next: () => Promise<Response>;
}

type PageKind = 'singleton' | 'article' | 'service' | 'job' | 'policy';

interface Route {
  kind: PageKind;
  /** Singleton document id, or the slug for the other kinds. */
  key: string;
  type: 'website' | 'article';
}

interface PageMeta {
  title?: string;
  description?: string;
  image?: string;
  publishedAt?: string;
}

const SINGLETONS: Record<string, string> = {
  '/': 'homePage',
  '/about': 'aboutPage',
  '/invest': 'investPage',
  '/news': 'newsPage',
  '/contact': 'contactPage',
  '/careers': 'careersPage',
  '/calculator': 'pensionCalculatorPage',
  '/pensions-calculator': 'pensionCalculatorPage',
  '/risk-advisory': 'riskAdvisoryPage',
};

/** Used when the CMS has no value (e.g. the News page has no document yet). */
const STATIC_FALLBACKS: Record<string, PageMeta> = {
  newsPage: {
    title: 'News & Insights on Uganda Markets | Alpha Asset Managers',
    description:
      'Market commentary from Alpha’s investment team on Uganda bond yields, the shilling, pensions and portfolio strategy for investors and trustees.',
  },
};

const SEO_FIELDS = `"title": seo.metaTitle, "description": seo.metaDescription, "image": seo.ogImage.asset->url`;

const QUERIES: Record<PageKind, string> = {
  singleton: `*[_id == $key][0]{ ${SEO_FIELDS} }`,
  article: `*[_type == "article" && slug.current == $key && isActive == true][0]{
    "title": coalesce(seo.metaTitle, title), "description": coalesce(seo.metaDescription, excerpt),
    "image": coalesce(seo.ogImage.asset->url, coverImage.image.asset->url), publishedAt }`,
  service: `*[_type == "service" && slug.current == $key && isActive == true][0]{
    "title": coalesce(seo.metaTitle, title), "description": coalesce(seo.metaDescription, shortDescription),
    "image": coalesce(seo.ogImage.asset->url, detailImage.image.asset->url) }`,
  job: `*[_type == "jobVacancy" && slug.current == $key][0]{
    "title": coalesce(seo.metaTitle, title), "description": coalesce(seo.metaDescription, summary),
    "image": seo.ogImage.asset->url }`,
  policy: `*[_type == "policyPage" && policyType == $key][0]{ ${SEO_FIELDS} }`,
};

const SITE_DEFAULT_QUERY = `*[_id == "siteSettings"][0]{ ${SEO_FIELDS} }`;

export const resolveRoute = (pathname: string): Route | null => {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const singleton = SINGLETONS[path];
  if (singleton) return { kind: 'singleton', key: singleton, type: 'website' };

  const parts = path.split('/').filter(Boolean);
  const [section, slug] = parts;
  if (parts.length !== 2 || !section || !slug) return null;
  const decoded = decodeURIComponent(slug);
  switch (section) {
    case 'news':
      return { kind: 'article', key: decoded, type: 'article' };
    case 'invest':
      return { kind: 'service', key: decoded, type: 'website' };
    case 'careers':
      return { kind: 'job', key: decoded, type: 'website' };
    case 'legal':
      return { kind: 'policy', key: decoded, type: 'website' };
    default:
      return null;
  }
};

const asString = (value: unknown): string | undefined =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined;

const toMeta = (value: unknown): PageMeta | null => {
  if (!isRecord(value)) return null;
  return {
    title: asString(value.title),
    description: asString(value.description),
    image: asString(value.image),
    publishedAt: asString(value.publishedAt),
  };
};

const ogImageUrl = (url: string): string =>
  url.includes('cdn.sanity.io') ? `${url.split('?')[0] ?? url}?w=1200&h=630&fit=crop&fm=jpg&q=85` : url;

const finalTitle = (title: string): string =>
  title.toLowerCase().includes(SITE_NAME.toLowerCase()) ? title : `${title} | ${SITE_NAME}`;

const clip = (text: string, max: number): string =>
  text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : text;

export const escapeAttr = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escapeText = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Replaces `<meta {attr}="{key}" ...>` or appends it before </head>. */
const upsertMeta = (html: string, attr: 'name' | 'property', key: string, content: string): string => {
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`;
  const pattern = new RegExp(`<meta\\s+${attr}="${escapeRegExp(key)}"[^>]*>`, 'i');
  return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', () => `    ${tag}\n  </head>`);
};

const upsertCanonical = (html: string, href: string): string => {
  const tag = `<link rel="canonical" href="${escapeAttr(href)}" />`;
  const pattern = /<link\s+rel="canonical"[^>]*>/i;
  return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', () => `    ${tag}\n  </head>`);
};

export const injectMeta = (
  html: string,
  meta: { title: string; description: string; ogDescription: string; image: string; url: string; type: string; publishedAt?: string },
): string => {
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeText(meta.title)}</title>`);
  out = upsertCanonical(out, meta.url);
  out = upsertMeta(out, 'name', 'description', meta.description);
  out = upsertMeta(out, 'property', 'og:type', meta.type);
  out = upsertMeta(out, 'property', 'og:url', meta.url);
  out = upsertMeta(out, 'property', 'og:title', meta.title);
  out = upsertMeta(out, 'property', 'og:description', meta.ogDescription);
  out = upsertMeta(out, 'property', 'og:image', meta.image);
  out = upsertMeta(out, 'name', 'twitter:title', meta.title);
  out = upsertMeta(out, 'name', 'twitter:description', meta.ogDescription);
  out = upsertMeta(out, 'name', 'twitter:image', meta.image);
  if (meta.publishedAt) out = upsertMeta(out, 'property', 'article:published_time', meta.publishedAt);
  return out;
};

const shouldSkip = (url: URL, request: Request): boolean => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return true;
  if (url.pathname.startsWith('/studio') || url.pathname.startsWith('/assets')) return true;
  return /\.[a-z0-9]+$/i.test(url.pathname);
};

export const handleSeoMeta = async (request: Request, context: EdgeContext): Promise<Response> => {
  const url = new URL(request.url);
  if (shouldSkip(url, request)) return context.next();

  const route = resolveRoute(url.pathname);
  const response = await context.next();
  if (!route || !(response.headers.get('content-type') ?? '').includes('text/html')) return response;

  const [pageRaw, siteRaw] = await Promise.all([
    fetchGroq(QUERIES[route.kind], { key: route.key }),
    fetchGroq(SITE_DEFAULT_QUERY),
  ]);
  const page = toMeta(pageRaw);
  const site = toMeta(siteRaw);
  // Unknown slug or CMS unreachable: leave the SPA shell as is.
  if (!page && route.kind !== 'singleton') return response;
  if (!page && !site) return response;

  const fallback = route.kind === 'singleton' ? STATIC_FALLBACKS[route.key] : undefined;
  const title = page?.title ?? fallback?.title ?? site?.title;
  const description = page?.description ?? fallback?.description ?? site?.description;
  const image = page?.image ?? site?.image;
  if (!title && !description && !image) return response;

  const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '';
  const html = await response.text();
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('content-encoding');

  const fullDescription = description ?? 'Institutional investment management for East Africa.';
  const body = injectMeta(html, {
    title: finalTitle(title ?? SITE_NAME),
    description: clip(fullDescription, 160),
    ogDescription: clip(fullDescription, 125),
    image: image ? ogImageUrl(image) : DEFAULT_IMAGE,
    url: `${SITE_URL}${path}`,
    type: route.type,
    publishedAt: page?.publishedAt,
  });

  return new Response(request.method === 'HEAD' ? null : body, { status: response.status, headers });
};
