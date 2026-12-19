import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

interface SeoHeadProps {
  title?: string;
  description?: string;
}

export function SeoHead({ title, description }: SeoHeadProps) {
  const location = useLocation();
  const { cms } = useCms();

  useEffect(() => {
    const matchedSeo = cms.seo?.find((entry) => entry.path === location.pathname);
    const resolvedTitle =
      title || matchedSeo?.title || 'JOOPMAN — Engineering the Future of Built Environments';
    const resolvedDesc =
      description ||
      matchedSeo?.description ||
      'JOOPMAN — Engineering the Future of Built Environments. An integrated design, infrastructure and technology group operating across the United States, Nigeria and South Africa.';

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
    const existingOgImage = document.head.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (!existingOgImage || !existingOgImage.content.trim()) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', 'https://joopman.co/og-image.jpg');
    }
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', resolvedTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', resolvedDesc);
  }, [location.pathname, cms.seo, title, description]);

  return null;
}
