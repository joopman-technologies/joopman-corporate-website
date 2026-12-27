import { createContext } from 'react';
import type { CmsData } from '../types/cms';
import { SITE_ORIGIN, X_PROFILE_URL } from './siteConfig';

export const DEFAULT_TITLE = 'JOOPMAN — Engineering the Future of Built Environments';
export const DEFAULT_DESCRIPTION =
  'JOOPMAN — Engineering the Future of Built Environments. An integrated design, infrastructure and technology group operating across the United States, Nigeria and South Africa.';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

/** Addresses that must never be indexed or listed in the sitemap, even if a page is added later. */
export const NOINDEX_PATH_PREFIXES = ['/cms', '/diaspora-inspection', '/inspection-draft', '/site-monitor-demo'];

export function isNoindexPath(pathname: string): boolean {
  const path = normalizePath(pathname);
  return NOINDEX_PATH_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

/** Removes query strings, hashes and trailing slashes so every page has exactly one address. */
export function normalizePath(pathname: string): string {
  let path = (pathname || '/').split(/[?#]/)[0] || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path || '/';
}

export function canonicalUrl(pathname: string): string {
  const path = normalizePath(pathname);
  return path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

/** What a page tells the document head. Filled by <SeoHead> during rendering. */
export interface SeoCollector {
  title?: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
}

/** Present only during build-time pre-rendering, so <SeoHead> can report the page's head tags. */
export const SeoCollectorContext = createContext<SeoCollector | null>(null);

const ORG_ID = `${SITE_ORIGIN}/#organization`;

/** Organization schema built only from facts shown on the site. */
export function organizationSchema(cms: CmsData): Record<string, unknown> {
  const sameAs = (cms.contact.socialLinks || [])
    .filter((link) => !link.isPlaceholder && /^https:\/\//.test(link.url))
    .map((link) => (link.platform.toUpperCase() === 'X' ? X_PROFILE_URL : link.url));
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'JOOPMAN',
    url: `${SITE_ORIGIN}/`,
    logo: `${SITE_ORIGIN}/icon-512.png`,
    slogan: 'Engineering the Future of Built Environments',
    description: cms.contact.companyStatement,
    email: cms.contact.primaryEmail,
    sameAs: Array.from(new Set(sameAs)),
  };
}

function breadcrumb(items: Array<{ name: string; path: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

const MONTHS: Record<string, string> = {
  january: '01', february: '02', march: '03', april: '04', may: '05', june: '06',
  july: '07', august: '08', september: '09', october: '10', november: '11', december: '12',
};

/** Turns 'October 2026' into '2026-10' (a valid ISO 8601 date). Returns undefined if unclear. */
function isoMonth(value: string): string | undefined {
  const match = /^([A-Za-z]+)\s+(\d{4})$/.exec(value.trim());
  if (!match) return undefined;
  const month = MONTHS[match[1].toLowerCase()];
  return month ? `${match[2]}-${month}` : undefined;
}

/**
 * Page-specific structured data (Service, BreadcrumbList, Article) for a given address.
 * Uses only data that is already published on the page itself.
 */
export function pageSchema(pathname: string, cms: CmsData): Record<string, unknown>[] {
  const path = normalizePath(pathname);
  const parts = path.split('/').filter(Boolean);
  const home = { name: 'Home', path: '/' };

  if (parts[0] === 'businesses' && parts[1]) {
    const business = cms.businesses.find((b) => b.slug === parts[1]);
    if (!business) return [];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: business.title,
        serviceType: business.title,
        description: business.summary,
        url: canonicalUrl(path),
        provider: { '@id': ORG_ID },
      },
      breadcrumb([home, { name: 'Businesses', path: '/businesses' }, { name: business.title, path }]),
    ];
  }

  if (parts[0] === 'journal' && parts[1]) {
    const article = cms.journal.find((a) => a.slug === parts[1]);
    if (!article) return [];
    const author = cms.authors.find((a) => a.id === article.authorId);
    const published = isoMonth(article.publicationDate);
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        ...(published ? { datePublished: published } : {}),
        author: author
          ? { '@type': 'Organization', name: author.name }
          : { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: canonicalUrl(path),
        image: DEFAULT_OG_IMAGE,
      },
      breadcrumb([home, { name: 'Journal', path: '/journal' }, { name: article.title, path }]),
    ];
  }

  if (parts[0] === 'projects' && parts[1]) {
    const project = cms.projects.find((p) => p.slug === parts[1]);
    if (!project) return [];
    return [breadcrumb([home, { name: 'Projects', path: '/projects' }, { name: project.title, path }])];
  }

  if (parts[0] === 'careers' && parts[1]) {
    const job = cms.careers.find((c) => c.slug === parts[1] && !c.isDraft);
    if (!job) return [];
    return [breadcrumb([home, { name: 'Careers', path: '/careers' }, { name: job.title, path }])];
  }

  return [];
}

/** Every public, finished address that should be pre-rendered and listed in the sitemap. */
export function publicRoutes(cms: CmsData): { prerender: string[]; sitemap: string[] } {
  const staticPages = [
    '/',
    '/about',
    '/vision',
    '/businesses',
    '/projects',
    '/products',
    '/technology',
    '/innovation',
    '/sustainability',
    '/journal',
    '/careers',
    '/contact',
    '/privacy-policy',
    '/terms-of-use',
    '/accessibility',
  ];
  const businesses = cms.businesses.map((b) => `/businesses/${b.slug}`);
  const projects = cms.projects.map((p) => `/projects/${p.slug}`);
  const journal = cms.journal.map((a) => `/journal/${a.slug}`);
  const careers = cms.careers.filter((c) => !c.isDraft).map((c) => `/careers/${c.slug}`);

  const prerender = [...staticPages, ...businesses, ...projects, ...journal, ...careers].filter(
    (path) => !isNoindexPath(path)
  );

  // Journal articles still marked as temporary placeholders are published but not "finished",
  // so they are pre-rendered for visitors yet kept out of the sitemap.
  const placeholderArticles = new Set(
    cms.journal.filter((a) => a.isTemporaryPlaceholder).map((a) => `/journal/${a.slug}`)
  );
  const sitemap = prerender.filter((path) => !placeholderArticles.has(path));

  return { prerender, sitemap };
}
