import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, StaticRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { CmsProvider } from './context/CmsContext';
import { ThemeProvider } from './context/ThemeContext';
import { LoadingProvider, SuspenseLoadingSignal } from './context/LoadingContext';
import { Layout } from './components/Layout';

// Lazy-loaded pages for route-level Suspense support
const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const BusinessesPage = lazy(() =>
  import('./pages/BusinessesPage').then((m) => ({ default: m.BusinessesPage }))
);
const BusinessDetailPage = lazy(() =>
  import('./pages/BusinessDetailPage').then((m) => ({ default: m.BusinessDetailPage }))
);
const CeiServicePage = lazy(() =>
  import('./pages/CeiServicePage').then((m) => ({ default: m.CeiServicePage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const JournalPage = lazy(() =>
  import('./pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const JournalArticlePage = lazy(() =>
  import('./pages/JournalArticlePage').then((m) => ({ default: m.JournalArticlePage }))
);
const TechnologyPage = lazy(() =>
  import('./pages/TechnologyPage').then((m) => ({ default: m.TechnologyPage }))
);
const InnovationPage = lazy(() =>
  import('./pages/InnovationPage').then((m) => ({ default: m.InnovationPage }))
);
const SustainabilityPage = lazy(() =>
  import('./pages/SustainabilityPage').then((m) => ({ default: m.SustainabilityPage }))
);
const CareersPage = lazy(() =>
  import('./pages/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const CareerDetailPage = lazy(() =>
  import('./pages/CareerDetailPage').then((m) => ({ default: m.CareerDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const VisionPage = lazy(() =>
  import('./pages/VisionPage').then((m) => ({ default: m.VisionPage }))
);
const CmsManagerPage = lazy(() =>
  import('./pages/CmsManagerPage').then((m) => ({ default: m.CmsManagerPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsOfUsePage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.TermsOfUsePage }))
);
const AccessibilityPage = lazy(() =>
  import('./pages/LegalPages').then((m) => ({ default: m.AccessibilityPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function dismissBootLoader() {
  if (typeof document === 'undefined') return;
  const bootEl = document.getElementById('joopman-boot-loader');
  if (!bootEl) return;
  bootEl.classList.add('is-fading');
  window.setTimeout(() => {
    bootEl.remove();
  }, 280);
}

function BootLoaderDismiss() {
  useEffect(() => {
    const frameId = requestAnimationFrame(dismissBootLoader);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return null;
}

interface AppProps {
  /** Set only during build-time pre-rendering: the address being rendered. */
  location?: string;
}

function AppRouter({ location, children }: { location?: string; children: React.ReactNode }) {
  if (location !== undefined) {
    return <StaticRouter location={location}>{children}</StaticRouter>;
  }
  return <BrowserRouter>{children}</BrowserRouter>;
}

export default function App({ location }: AppProps = {}) {
  useEffect(() => {
    const safetyTimer = window.setTimeout(dismissBootLoader, 4000);
    return () => window.clearTimeout(safetyTimer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CmsProvider>
          <LoadingProvider>
            <AppRouter location={location}>
              <Layout>
                <Suspense fallback={<SuspenseLoadingSignal />}>
                  <BootLoaderDismiss />
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/businesses" element={<BusinessesPage />} />
                    <Route path="/businesses/construction-engineering-inspection" element={<CeiServicePage />} />
                    <Route
                      path="/services/construction-engineering-inspection"
                      element={<Navigate to="/businesses/construction-engineering-inspection" replace />}
                    />
                    <Route path="/businesses/:slug" element={<BusinessDetailPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/journal" element={<JournalPage />} />
                    <Route path="/journal/:slug" element={<JournalArticlePage />} />
                    <Route path="/technology" element={<TechnologyPage />} />
                    <Route path="/innovation" element={<InnovationPage />} />
                    <Route path="/sustainability" element={<SustainabilityPage />} />
                    <Route path="/careers" element={<CareersPage />} />
                    <Route path="/careers/:slug" element={<CareerDetailPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/vision" element={<VisionPage />} />
                    {import.meta.env.DEV && (
                      <Route path="/cms" element={<CmsManagerPage />} />
                    )}
                    <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="/terms-of-use" element={<TermsOfUsePage />} />
                    <Route path="/accessibility" element={<AccessibilityPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </Layout>
            </AppRouter>
          </LoadingProvider>
        </CmsProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
