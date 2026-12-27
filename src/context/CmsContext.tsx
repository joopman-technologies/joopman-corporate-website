import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { HIDDEN_PLATFORM_IDS, HIDDEN_PROJECT_SLUGS } from '../lib/siteConfig';
import {
  CareerApplication,
  CmsData,
  ContactSubmission,
  NewsletterSubscriber,
  ProductOrder,
} from '../types/cms';
import { DEFAULT_CMS_DATA } from '../data/defaultCmsData';

interface CmsContextValue {
  cms: CmsData;
  subscribers: NewsletterSubscriber[];
  inquiries: ContactSubmission[];
  applications: CareerApplication[];
  orders: ProductOrder[];
  updateCms: (nextCms: CmsData) => { ok: boolean; error?: string };
  resetCms: () => { ok: boolean };
  subscribeNewsletter: (email: string, firstName: string, consentGiven: boolean) => {
    ok: boolean;
    error?: string;
    message?: string;
  };
  submitContact: (submission: Omit<ContactSubmission, 'id' | 'submittedAt'>) => {
    ok: boolean;
    referenceId?: string;
    message?: string;
    error?: string;
  };
  submitApplication: (application: Omit<CareerApplication, 'id' | 'submittedAt'>) => {
    ok: boolean;
    referenceId?: string;
    message?: string;
    error?: string;
  };
  submitProductOrder: (order: Omit<ProductOrder, 'status'>) => {
    ok: boolean;
    orderNumber?: string;
    message?: string;
    error?: string;
  };
}

export function isVerifiedCmsValue(value?: string | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !trimmed.includes('[Editable Placeholder');
}

export function isSeparateRegionalEmail(
  email?: string | null,
  primaryEmail = 'contact@joopman.co'
): boolean {
  if (!isVerifiedCmsValue(email)) return false;
  const trimmed = email!.trim();
  if (!/^[^\s@<>,"';]+@[^\s@<>,"';]+\.[^\s@<>,"';]{2,}$/.test(trimmed)) return false;
  return trimmed.toLowerCase() !== primaryEmail.trim().toLowerCase();
}

const STORAGE_KEY_CMS = 'joopman_cms_data_v11';
const STORAGE_KEY_CMS_PREV = 'joopman_cms_data_v10';
const STORAGE_KEY_SUBS = 'joopman_subscribers_v1';
const STORAGE_KEY_INQ = 'joopman_inquiries_v1';
const STORAGE_KEY_APP = 'joopman_applications_v1';
const STORAGE_KEY_ORD = 'joopman_orders_v1';

const REMOVED_PROJECT_SLUGS = new Set([
  'amen-estate-phase-2-ibeju-lekki',
  'cgmi-cathedral-benin',
  'faculty-of-law-igbinedion-university',
  'residence-inn-waldorf',
  'rehobot-homes-and-gardens-ughelli',
  'azura-city-park-ubeji-lekki',
  'charisa-restaurant-and-lounge',
  'aviation-village-fct-townhouses',
]);

const REMOVED_PROJECT_IDS = new Set([
  'proj-amen-estate-phase-2',
  'proj-cgmi-cathedral-benin',
  'proj-faculty-of-law-igbinedion',
  'proj-residence-inn-waldorf',
  'proj-rehobot-homes-ughelli',
  'proj-azura-city-park',
  'proj-charisa-restaurant-lounge',
  'proj-aviation-village-fct',
]);

const CmsContext = createContext<CmsContextValue | undefined>(undefined);

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [cms, setCms] = useState<CmsData>(() => {
    // Saved CMS edits are only used by the development editor (/cms). The public site
    // always shows the content in the code, so every visitor and the pre-rendered HTML match.
    if (import.meta.env.DEV && typeof window !== 'undefined') {
      try {
        const saved =
          localStorage.getItem(STORAGE_KEY_CMS) ||
          localStorage.getItem(STORAGE_KEY_CMS_PREV);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.contact) {
            parsed.contact.primaryEmail = 'contact@joopman.co';
            parsed.contact.socialLinks = DEFAULT_CMS_DATA.contact.socialLinks;
            if (
              typeof parsed.contact.companyStatement === 'string' &&
              (parsed.contact.companyStatement.includes('across the United States and Nigeria') ||
                parsed.contact.companyStatement.includes('across the United States, Nigeria and South Africa'))
            ) {
              parsed.contact.companyStatement = DEFAULT_CMS_DATA.contact.companyStatement;
            }
            const normalizeRegionalEmail = (region: { inquiryEmail?: string } | undefined) => {
              if (!region) return;
              if (
                typeof region.inquiryEmail !== 'string' ||
                region.inquiryEmail.trim().toLowerCase() === 'contact@joopman.co'
              ) {
                region.inquiryEmail = '';
              }
            };
            normalizeRegionalEmail(parsed.contact.unitedStates);
            if (parsed.contact.unitedStates) {
              if (
                typeof parsed.contact.unitedStates.regionName !== 'string' ||
                parsed.contact.unitedStates.regionName === 'United States Operations'
              ) {
                parsed.contact.unitedStates.regionName =
                  DEFAULT_CMS_DATA.contact.unitedStates.regionName;
              }
              if (
                typeof parsed.contact.unitedStates.summary !== 'string' ||
                parsed.contact.unitedStates.summary === 'Project delivery, management and CEI' ||
                parsed.contact.unitedStates.summary.startsWith(
                  'Supporting hospitality, commercial, project management'
                )
              ) {
                parsed.contact.unitedStates.summary =
                  DEFAULT_CMS_DATA.contact.unitedStates.summary;
              }
            }
            normalizeRegionalEmail(parsed.contact.nigeria);
            if (parsed.contact.nigeria) {
              if (
                typeof parsed.contact.nigeria.regionName !== 'string' ||
                parsed.contact.nigeria.regionName === 'Nigeria Operations'
              ) {
                parsed.contact.nigeria.regionName = DEFAULT_CMS_DATA.contact.nigeria.regionName;
              }
              if (
                typeof parsed.contact.nigeria.summary !== 'string' ||
                parsed.contact.nigeria.summary === 'Design, construction and development' ||
                parsed.contact.nigeria.summary.startsWith(
                  'Delivering architecture, civil and building construction'
                )
              ) {
                parsed.contact.nigeria.summary = DEFAULT_CMS_DATA.contact.nigeria.summary;
              }
            }
            if (!parsed.contact.southAfrica) {
              parsed.contact.southAfrica = { ...DEFAULT_CMS_DATA.contact.southAfrica };
            } else {
              normalizeRegionalEmail(parsed.contact.southAfrica);
              if (
                typeof parsed.contact.southAfrica.regionName !== 'string' ||
                parsed.contact.southAfrica.regionName === 'South Africa Operations'
              ) {
                parsed.contact.southAfrica.regionName =
                  DEFAULT_CMS_DATA.contact.southAfrica.regionName;
              }
              if (
                typeof parsed.contact.southAfrica.summary !== 'string' ||
                parsed.contact.southAfrica.summary ===
                  'Real estate brokerage and development sales' ||
                parsed.contact.southAfrica.summary.includes(
                  'Supporting construction, architecture, project management and engineering engagements across South Africa.'
                ) ||
                parsed.contact.southAfrica.summary.startsWith(
                  'Real estate brokerage and development sales across South Africa, connecting'
                )
              ) {
                parsed.contact.southAfrica.summary =
                  DEFAULT_CMS_DATA.contact.southAfrica.summary;
              }
              if (typeof parsed.contact.southAfrica.ppraFfcNumber !== 'string') {
                parsed.contact.southAfrica.ppraFfcNumber = '';
              }
            }
          }
          if (parsed && parsed.projectCategories && Array.isArray(parsed.projectCategories.countries)) {
            if (!parsed.projectCategories.countries.includes('South Africa')) {
              parsed.projectCategories.countries = [
                ...parsed.projectCategories.countries,
                'South Africa',
              ];
            }
          }
          if (parsed && Array.isArray(parsed.seo)) {
            parsed.seo = DEFAULT_CMS_DATA.seo;
          }
          if (parsed && (!Array.isArray(parsed.platforms) || parsed.platforms.length === 0)) {
            parsed.platforms = DEFAULT_CMS_DATA.platforms;
          } else if (parsed && Array.isArray(parsed.platforms)) {
            const defaultJooprPlatform = DEFAULT_CMS_DATA.platforms.find(
              (p) => p.id === 'platform-joopr'
            );
            const defaultCeiPlatform = DEFAULT_CMS_DATA.platforms.find(
              (p) => p.id === 'platform-ceinspector'
            );
            parsed.platforms = parsed.platforms.map((p: any) => {
              if (p?.id === 'platform-joopr' && defaultJooprPlatform) {
                return {
                  ...p,
                  category: p.category || defaultJooprPlatform.category,
                  logoImage: p.logoImage || defaultJooprPlatform.logoImage,
                  logoImageDark: p.logoImageDark || defaultJooprPlatform.logoImageDark,
                };
              }
              if (p?.id === 'platform-ceinspector' && defaultCeiPlatform) {
                return {
                  ...p,
                  category: p.category || defaultCeiPlatform.category,
                  description:
                    p.description === 'Construction engineering and inspection app built by JOOPMAN.' ||
                    !p.description
                      ? defaultCeiPlatform.description
                      : p.description,
                  logoImage: p.logoImage || defaultCeiPlatform.logoImage,
                  logoImageDark: p.logoImageDark || defaultCeiPlatform.logoImageDark,
                  logoIcon: p.logoIcon || defaultCeiPlatform.logoIcon,
                };
              }
              return p;
            });
          }
          // Purge the 4 removed projects from any stored state
          if (parsed && Array.isArray(parsed.projects)) {
            parsed.projects = parsed.projects.filter(
              (p: any) =>
                !REMOVED_PROJECT_SLUGS.has(p?.slug) &&
                !REMOVED_PROJECT_IDS.has(p?.id)
            );

            // Ensure EVEN Hotel has the daytime exterior cover and updated 18-item gallery (renders last)
            const evenProjIdx = parsed.projects.findIndex(
              (p: any) => p.slug === 'even-hotel-miami-airport' || p.id === 'proj-even-hotel-miami'
            );
            const defaultEvenProj = DEFAULT_CMS_DATA.projects.find(
              (p) => p.slug === 'even-hotel-miami-airport'
            );
            if (evenProjIdx >= 0 && defaultEvenProj) {
              const cachedEven = parsed.projects[evenProjIdx];
              const needsGalleryMigration =
                !Array.isArray(cachedEven.gallery) ||
                cachedEven.gallery.length < 18 ||
                cachedEven.visualKey === '/assets/aistudio/cf6e20656da486716f583083274438a6_3f0644ab.jpg' ||
                !cachedEven.gallery[cachedEven.gallery.length - 1]?.isPreConstructionRender;
              if (needsGalleryMigration) {
                cachedEven.gallery = defaultEvenProj.gallery;
                cachedEven.visualKey = defaultEvenProj.visualKey;
                cachedEven.visualAlt = defaultEvenProj.visualAlt;
              }
            }
          }
          // Sanitize and ensure CEI and Drone Surveying in businesses
          const LEGACY_SVG_KEYS = new Set([
            'hero_architecture_build',
            'project_hospitality_commercial',
            'project_residential_estate',
            'project_civic_cathedral',
            'project_institutional_civic',
            'engineering_support_structural',
            'sustainability_green_building',
            'cei_inspection_engineering',
            'project_urban_park_pavilion',
          ]);

          if (parsed && Array.isArray(parsed.businesses)) {
            const hasCei = parsed.businesses.some(
              (b: any) => b.id === 'biz-cei' || b.slug === 'construction-engineering-inspection'
            );
            if (!hasCei) {
              const defaultCei = DEFAULT_CMS_DATA.businesses.find((b) => b.id === 'biz-cei');
              if (defaultCei) {
                parsed.businesses.push(defaultCei);
              }
            }
            parsed.businesses.forEach((b: any) => {
              if (Array.isArray(b.relatedProjectSlugs)) {
                b.relatedProjectSlugs = b.relatedProjectSlugs.filter(
                  (slug: string) => !REMOVED_PROJECT_SLUGS.has(slug)
                );
              }
              const defaultMatch = DEFAULT_CMS_DATA.businesses.find(
                (db) => db.id === b.id || db.slug === b.slug
              );
              if (defaultMatch && defaultMatch.slideshowImages) {
                b.slideshowImages = defaultMatch.slideshowImages;
                b.visualKey = defaultMatch.visualKey;
                b.visualAlt = defaultMatch.visualAlt;
              }
              if (
                defaultMatch &&
                typeof b.visualKey === 'string' &&
                (LEGACY_SVG_KEYS.has(b.visualKey) ||
                  b.visualKey.includes('082977c5efa30dd2864b95b98fd2ec9b') ||
                  b.visualKey.includes('1775049525334-6a797b803823'))
              ) {
                b.visualKey = defaultMatch.visualKey;
                b.visualAlt = defaultMatch.visualAlt;
              }
              if (
                typeof b.videoUrl === 'string' &&
                b.videoUrl.includes('Clean_Architecture_Slideshow')
              ) {
                delete b.videoUrl;
              }
              if (
                typeof b.videoPoster === 'string' &&
                b.videoPoster.includes('architecture_design_poster')
              ) {
                delete b.videoPoster;
              }
              if (
                defaultMatch &&
                (b.id === 'biz-construction' || b.slug === 'construction') &&
                Array.isArray(b.overview) &&
                b.overview.some(
                  (line: unknown) =>
                    typeof line === 'string' &&
                    line.includes('across the United States, Nigeria and South Africa.')
                )
              ) {
                b.overview = defaultMatch.overview;
              }
              if (defaultMatch && (b.id === 'biz-building-products' || b.slug === 'building-products')) {
                delete b.isProductsDivision;
                if (
                  typeof b.summary !== 'string' ||
                  b.summary.includes('currently preparing its portfolio')
                ) {
                  b.summary = defaultMatch.summary;
                  b.overview = defaultMatch.overview;
                  b.coreCapabilities = defaultMatch.coreCapabilities;
                }
              }
              if (
                defaultMatch &&
                (b.id === 'biz-drone-surveying' || b.slug === 'drone-surveying-and-mapping') &&
                Array.isArray(b.overview) &&
                b.overview.some(
                  (line: unknown) => typeof line === 'string' && line.includes('master-planned')
                )
              ) {
                b.overview = defaultMatch.overview;
                b.coreCapabilities = defaultMatch.coreCapabilities;
              }
            });
          }

          // Ensure journal articles have latest real photography and updated regional copy
          if (parsed && Array.isArray(parsed.journal)) {
            parsed.journal.forEach((j: any) => {
              const defaultArticle = DEFAULT_CMS_DATA.journal.find(
                (dj) => dj.id === j.id || dj.slug === j.slug
              );
              if (defaultArticle && defaultArticle.slideshowImages) {
                j.slideshowImages = defaultArticle.slideshowImages;
                j.visualKey = defaultArticle.visualKey;
                j.visualAlt = defaultArticle.visualAlt;
              }
              if (
                defaultArticle &&
                typeof j.visualKey === 'string' &&
                LEGACY_SVG_KEYS.has(j.visualKey)
              ) {
                j.visualKey = defaultArticle.visualKey;
                j.visualAlt = defaultArticle.visualAlt;
              }
              if (
                defaultArticle &&
                typeof j.supportingVisualKey === 'string' &&
                (LEGACY_SVG_KEYS.has(j.supportingVisualKey) ||
                  j.supportingVisualKey.includes('edf7b45c') ||
                  j.supportingVisualKey.includes('f879cfd3') ||
                  j.supportingVisualKey.includes('4d28760b'))
              ) {
                j.supportingVisualKey = defaultArticle.supportingVisualKey;
                j.supportingVisualAlt = defaultArticle.supportingVisualAlt;
              }
              if (
                defaultArticle &&
                typeof j.summary === 'string' &&
                (j.summary.includes('across the United States and Nigeria.') ||
                  j.summary.includes('across the United States, Nigeria and South Africa.') ||
                  j.summary.includes('master-planned'))
              ) {
                j.title = defaultArticle.title;
                j.summary = defaultArticle.summary;
                j.bodyParagraphs = defaultArticle.bodyParagraphs;
              }
            });
          }
          return parsed;
        }
      } catch {
        // fallback
      }
    }
    return DEFAULT_CMS_DATA;
  });

  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_SUBS);
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  const [inquiries, setInquiries] = useState<ContactSubmission[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_INQ);
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  const [applications, setApplications] = useState<CareerApplication[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_APP);
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  const [orders, setOrders] = useState<ProductOrder[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_KEY_ORD);
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    try {
      localStorage.setItem(STORAGE_KEY_CMS, JSON.stringify(cms));
    } catch {
      // ignore quota
    }
  }, [cms]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SUBS, JSON.stringify(subscribers));
    } catch {
      // ignore quota
    }
  }, [subscribers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_INQ, JSON.stringify(inquiries));
    } catch {
      // ignore quota
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_APP, JSON.stringify(applications));
    } catch {
      // ignore quota
    }
  }, [applications]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ORD, JSON.stringify(orders));
    } catch {
      // ignore quota
    }
  }, [orders]);

  const updateCms = useCallback((nextCms: CmsData) => {
    setCms(nextCms);
    return { ok: true };
  }, []);

  const resetCms = useCallback(() => {
    setCms(DEFAULT_CMS_DATA);
    return { ok: true };
  }, []);

  const subscribeNewsletter = useCallback(
    (rawEmail: string, firstName: string, consentGiven: boolean) => {
      const email = rawEmail.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!email || !emailRegex.test(email)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (!consentGiven) {
        return {
          ok: false,
          error: 'Please confirm your consent to receive JOOPMAN updates before subscribing.',
        };
      }
      const isDuplicate = subscribers.some((s) => s.email.toLowerCase() === email);
      if (isDuplicate) {
        return {
          ok: false,
          error: 'This email address is already subscribed to JOOPMAN updates.',
        };
      }
      const newSub: NewsletterSubscriber = {
        id: `sub_${Date.now()}`,
        email,
        firstName: firstName.trim(),
        consentGiven: true,
        subscribedAt: new Date().toISOString(),
      };
      setSubscribers((prev) => [newSub, ...prev]);
      return {
        ok: true,
        message: 'Thank you for subscribing. Your email has been registered for JOOPMAN updates.',
      };
    },
    [subscribers]
  );

  const submitContact = useCallback(
    (submission: Omit<ContactSubmission, 'id' | 'submittedAt'>) => {
      const refId = `inq_${Date.now()}`;
      const newInquiry: ContactSubmission = {
        ...submission,
        id: refId,
        submittedAt: new Date().toISOString(),
      };
      setInquiries((prev) => [newInquiry, ...prev]);
      return {
        ok: true,
        referenceId: refId,
        message:
          'Your enquiry has been recorded by JOOPMAN. A member of our team will review and respond.',
      };
    },
    []
  );

  const submitApplication = useCallback(
    (application: Omit<CareerApplication, 'id' | 'submittedAt'>) => {
      const refId = `app_${Date.now()}`;
      const newApp: CareerApplication = {
        ...application,
        id: refId,
        submittedAt: new Date().toISOString(),
      };
      setApplications((prev) => [newApp, ...prev]);
      return {
        ok: true,
        referenceId: refId,
        message: 'Your career submission has been recorded with JOOPMAN Human Resources.',
      };
    },
    []
  );

  const submitProductOrder = useCallback(
    (order: Omit<ProductOrder, 'status'>) => {
      const newOrder: ProductOrder = {
        ...order,
        status: 'received',
      };
      setOrders((prev) => [newOrder, ...prev]);
      return {
        ok: true,
        orderNumber: order.orderNumber,
        message:
          'Your order request has been received. A JOOPMAN representative will contact you to confirm availability, price, payment and delivery.',
      };
    },
    []
  );

  // Hidden projects and platforms stay in the data but never reach the public pages.
  const publicCms = useMemo<CmsData>(
    () => ({
      ...cms,
      projects: cms.projects.filter((p) => !HIDDEN_PROJECT_SLUGS.has(p.slug)),
      platforms: cms.platforms.filter((p) => !HIDDEN_PLATFORM_IDS.has(p.id)),
      businesses: cms.businesses.map((b) => ({
        ...b,
        relatedProjectSlugs: b.relatedProjectSlugs.filter((slug) => !HIDDEN_PROJECT_SLUGS.has(slug)),
      })),
    }),
    [cms]
  );

  return (
    <CmsContext.Provider
      value={{
        cms: publicCms,
        subscribers,
        inquiries,
        applications,
        orders,
        updateCms,
        resetCms,
        subscribeNewsletter,
        submitContact,
        submitApplication,
        submitProductOrder,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within CmsProvider');
  }
  return ctx;
}
