import { useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SeoCollectorContext,
  canonicalUrl,
  isNoindexPath,
  pageSchema,
} from '../lib/seo';

interface SeoHeadProps {
  title?: string;
  description?: string;
  /** Keep this page out of search engines and the sitemap. */
  noindex?: boolean;
}

const PAGE_SCHEMA_ATTR = 'data-page-schema';

export function SeoHead({ title, description, noindex }: SeoHeadProps) {
  const location = useLocation();
  const { cms } = useCms();
  const collector = useContext(SeoCollectorContext);

  const matchedSeo = cms.seo?.find((entry) => entry.path === location.pathname);
  const resolvedTitle = title || matchedSeo?.title || DEFAULT_TITLE;
  const resolvedDesc = description || matchedSeo?.description || DEFAULT_DESCRIPTION;
  const resolvedNoindex = Boolean(noindex) || isNoindexPath(location.pathname);
  const canonical = canonicalUrl(location.pathname);
  const schema = resolvedNoindex ? [] : pageSchema(location.pathname, cms);

  // During build-time pre-rendering, report this page's head tags to the pre-render script.
  if (collector) {
    collector.title = resolvedTitle;
    collector.description = resolvedDesc;
    collector.canonical = canonical;
    collector.noindex = resolvedNoindex;
    collector.jsonLd = schema;
  }

  const schemaJson = JSON.stringify(schema);

  useEffect(() => {
    document.title = resolvedTitle;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = value;
    };

    setMeta('meta[name="description"]', 'name', 'description', resolvedDesc);
    setMeta('meta[property="og:title"]', 'property', 'og:title', resolvedTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', resolvedDesc);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    const existingOgImage = document.head.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (!existingOgImage || !existingOgImage.content.trim()) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
    }
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', resolvedTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', resolvedDesc);

    // Exactly one canonical link per indexable page; none on noindex pages (404, drafts).
    const canonicalLinks = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
    canonicalLinks.forEach((link, index) => {
      if (index > 0 || resolvedNoindex) link.remove();
    });
    if (!resolvedNoindex) {
      let canonicalEl = canonicalLinks[0];
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.rel = 'canonical';
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.href = canonical;
    }

    // Robots: only present on pages that must stay out of search results.
    const robotsEl = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (resolvedNoindex) {
      setMeta('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
    } else if (robotsEl) {
      robotsEl.remove();
    }

    // Page-specific structured data (the Organization schema in index.html stays as is).
    document.head.querySelectorAll(`script[${PAGE_SCHEMA_ATTR}]`).forEach((el) => el.remove());
    const parsed = JSON.parse(schemaJson) as Record<string, unknown>[];
    parsed.forEach((item) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute(PAGE_SCHEMA_ATTR, '');
      script.textContent = JSON.stringify(item);
      document.head.appendChild(script);
    });
  }, [resolvedTitle, resolvedDesc, canonical, resolvedNoindex, schemaJson]);

  return null;
}
