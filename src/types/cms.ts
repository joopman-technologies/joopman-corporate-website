export interface HeroContent {
  headline: string;
  introduction: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  visualKey: string;
  visualAlt: string;
  videoUrl?: string;
  videoPoster?: string;
}

export interface ProjectGalleryItem {
  id?: string;
  visualKey: string;
  alt: string;
  caption: string;
  isCover?: boolean;
  isPreConstructionRender?: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  country: 'United States' | 'Nigeria' | 'South Africa';
  sector: string;
  businessDivision: string;
  businessSlug: string;
  joopmanRole: string;
  completionYear: string;
  isFeatured: boolean;
  shortDescription: string;
  overview: string[];
  scopeAndCapabilities: string[];
  placeholderNotice: string;
  visualKey: string;
  visualAlt: string;
  gallery: ProjectGalleryItem[];
}

export interface BusinessDivision {
  id: string;
  slug: string;
  indexNumber: string;
  title: string;
  shortTitle: string;
  summary: string;
  visualKey: string;
  visualAlt: string;
  videoUrl?: string;
  videoPoster?: string;
  slideshowImages?: string[];
  overview: string[];
  coreCapabilities: string[];
  relatedProjectSlugs: string[];
  isProductsDivision?: boolean;
}

export interface AuthorProfile {
  id: string;
  name: string;
  role: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Company News'
    | 'Project Updates'
    | 'Industry Insights'
    | 'Innovation'
    | 'Sustainability'
    | 'Community'
    | 'Company Announcements';
  publicationDate: string;
  authorId: string;
  summary: string;
  isTemporaryPlaceholder: boolean;
  visualKey: string;
  visualAlt: string;
  bodyParagraphs: string[];
  pullQuote: string;
  supportingVisualKey: string;
  supportingVisualAlt: string;
  supportingVisualCaption: string;
  slideshowImages?: string[];
}

export interface CareerPosition {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  country: 'United States' | 'Nigeria' | 'South Africa';
  employmentType: string;
  isDraft: boolean;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
}

export interface RegionalPresence {
  regionName: string;
  summary: string;
  addressPlaceholder: string;
  phonePlaceholder: string;
  inquiryEmail: string;
  ppraFfcNumber?: string;
}

export interface SiteContactConfig {
  officialLogoUrl: string;
  primaryEmail: string;
  companyStatement: string;
  unitedStates: RegionalPresence;
  nigeria: RegionalPresence;
  southAfrica: RegionalPresence;
  socialLinks: Array<{
    platform: string;
    url: string;
    isPlaceholder: boolean;
  }>;
}

export interface PageSeoEntry {
  path: string;
  title: string;
  description: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  firstName: string;
  consentGiven: boolean;
  subscribedAt: string;
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  organization: string;
  region: string;
  enquiryType?: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface CareerApplication {
  id: string;
  positionSlug: string;
  positionTitle: string;
  fullName: string;
  email: string;
  location: string;
  portfolioOrLinkedin: string;
  coverNote: string;
  submittedAt: string;
}

export interface ProductOrder {
  orderNumber: string;
  selectedProduct: string;
  quantity: number;
  fullName: string;
  phone: string;
  email?: string;
  submittedAt: string;
  status: 'received' | 'contacted' | 'completed';
}

export interface SoftwarePlatform {
  id: string;
  name: string;
  category?: string;
  url: string;
  description: string;
  logoText: string;
  logoStyle: 'joopr' | 'ceinspector';
  logoImage?: string;
  logoImageDark?: string;
  logoIcon?: string;
}

export interface CmsData {
  hero: HeroContent;
  projectCategories: {
    countries: string[];
    sectors: string[];
    businesses: string[];
  };
  projects: ProjectItem[];
  businesses: BusinessDivision[];
  platforms: SoftwarePlatform[];
  authors: AuthorProfile[];
  journal: JournalArticle[];
  careers: CareerPosition[];
  contact: SiteContactConfig;
  seo: PageSeoEntry[];
}
