import { Link } from 'react-router-dom';
import { X_PROFILE_URL } from '../lib/siteConfig';
import { isVerifiedCmsValue, isSeparateRegionalEmail, useCms } from '../context/CmsContext';
import { JoopmanLogo } from './JoopmanLogo';
import { NewsletterSection } from './NewsletterSection';
import { PlatformWordmark } from './PlatformWordmark';

export function Footer() {
  const { cms } = useCms();
  const currentYear = new Date().getFullYear();

  const hoverAccent = 'jm-link-underline inline-block hover:text-[#E05206]';
  const badgeColor = 'text-[#E05206]';

  return (
    <footer className="bg-[#0B0B0C] text-white border-t border-neutral-900">
      <div className="mx-auto max-w-[1380px] px-6 py-16 lg:px-12 lg:py-20">
        {/* Top Row: Brand Statement + Compact Newsletter */}
        <div className="grid grid-cols-1 gap-12 border-b border-neutral-800 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <Link to="/" aria-label="JOOPMAN Home" className="inline-block">
              <JoopmanLogo variant="light" responsiveWidth={false} className="w-[185px] h-auto" />
            </Link>
            <p className="max-w-lg text-sm leading-relaxed text-neutral-400">
              {cms.contact.companyStatement}
            </p>
            <div className="pt-1 text-xs text-neutral-400">
              <span>Corporate Enquiries: </span>
              <a
                href="mailto:contact@joopman.co"
                className="font-medium text-white underline decoration-neutral-600 underline-offset-4 transition-colors hover:text-[#E05206]"
              >
                contact@joopman.co
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className={`mb-2 text-xs font-semibold tracking-[0.14em] ${badgeColor}`}>
              STAY INFORMED
            </p>
            <p className="mb-4 text-sm text-neutral-400">
              Subscribe for JOOPMAN project updates, company news, and engineering insights.
            </p>
            <NewsletterSection compact />
          </div>
        </div>

        {/* Middle Row: Core, Edge, Ventures, Company Columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-neutral-800 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.14em] text-neutral-400 uppercase">
              CORE
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/businesses/construction" className={`${hoverAccent} transition-colors`}>
                  Construction
                </Link>
              </li>
              <li>
                <Link to="/businesses/architecture-and-design" className={`${hoverAccent} transition-colors`}>
                  Architecture &amp; Design
                </Link>
              </li>
              <li>
                <Link to="/businesses/project-and-construction-management" className={`${hoverAccent} transition-colors`}>
                  Project &amp; Construction Management
                </Link>
              </li>
              <li>
                <Link to="/businesses/engineering-support" className={`${hoverAccent} transition-colors`}>
                  Engineering Support
                </Link>
              </li>
              <li>
                <Link to="/businesses/construction-engineering-inspection" className={`${hoverAccent} transition-colors`}>
                  Construction Engineering &amp; Inspection (CEI)
                </Link>
              </li>
              <li>
                <Link to="/businesses/sustainability-and-green-building" className={`${hoverAccent} transition-colors`}>
                  Sustainability &amp; Green Building
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.14em] text-neutral-400 uppercase">
              EDGE
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/businesses/bim-and-vdc" className={`${hoverAccent} transition-colors`}>
                  BIM &amp; Virtual Design and Construction
                </Link>
              </li>
              <li>
                <Link to="/businesses/drone-surveying-and-mapping" className={`${hoverAccent} transition-colors`}>
                  Drone Surveying &amp; Mapping
                </Link>
              </li>
              <li>
                <Link to="/technology#robotics" className={`${hoverAccent} transition-colors`}>
                  Robotics &amp; AI
                </Link>
              </li>
              {cms.platforms.map((platform) => (
                <li key={platform.id} className="pt-0.5">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      platform.category
                        ? `${platform.name} — ${platform.category} (opens in a new tab)`
                        : `${platform.name} (opens in a new tab)`
                    }
                    className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 hover:text-[#E05206] transition-colors"
                  >
                    {platform.logoImageDark || platform.logoImage ? (
                      <PlatformWordmark
                        platform={platform}
                        size="sm"
                        variant="dark"
                        className="opacity-90 transition-opacity hover:opacity-100 shrink-0"
                      />
                    ) : (
                      platform.name
                    )}
                    {platform.category && (
                      <span className="text-[10px] font-semibold tracking-[0.12em] text-neutral-400 uppercase whitespace-nowrap">
                        <span aria-hidden="true">— </span>{platform.category}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.14em] text-neutral-400 uppercase">
              VENTURES
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/vision#real-estate" className={`${hoverAccent} transition-colors`}>
                  Real Estate (South Africa)
                </Link>
              </li>
              <li>
                <Link to="/businesses/building-products" className={`${hoverAccent} transition-colors`}>
                  Building Products
                </Link>
              </li>
              <li>
                <Link to="/products" className={`${hoverAccent} transition-colors`}>
                  Concrete Block Catalog
                </Link>
              </li>
              <li>
                <Link to="/businesses#ventures" className={`${hoverAccent} transition-colors`}>
                  Group Companies Overview
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.14em] text-neutral-400 uppercase">
              COMPANY
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link to="/about" className={`${hoverAccent} transition-colors`}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/vision" className={`${hoverAccent} transition-colors`}>
                  Vision
                </Link>
              </li>
              <li>
                <Link to="/projects" className={`${hoverAccent} transition-colors`}>
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/technology" className={`${hoverAccent} transition-colors`}>
                  Technology
                </Link>
              </li>
              <li>
                <Link to="/journal" className={`${hoverAccent} transition-colors`}>
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/innovation" className={`${hoverAccent} transition-colors`}>
                  Innovation
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className={`${hoverAccent} transition-colors`}>
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/careers" className={`${hoverAccent} transition-colors`}>
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className={`${hoverAccent} transition-colors`}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* International Presence & Official Channels Row */}
        <div className="border-b border-neutral-800 py-12 space-y-8">
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-[0.14em] text-neutral-400 uppercase">
              INTERNATIONAL PRESENCE
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="border border-neutral-800 bg-[#121214] p-5">
                <p className="text-xs font-semibold tracking-[0.1em] text-white uppercase">
                  {cms.contact.unitedStates.regionName}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                  {cms.contact.unitedStates.summary}
                </p>
                {isVerifiedCmsValue(cms.contact.unitedStates.addressPlaceholder) && (
                  <p className="mt-3 text-[11px] leading-relaxed text-neutral-500">
                    {cms.contact.unitedStates.addressPlaceholder}
                  </p>
                )}
                {isVerifiedCmsValue(cms.contact.unitedStates.phonePlaceholder) && (
                  <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
                    {cms.contact.unitedStates.phonePlaceholder}
                  </p>
                )}
                {isSeparateRegionalEmail(cms.contact.unitedStates.inquiryEmail, cms.contact.primaryEmail) && (
                  <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                    <a
                      href={`mailto:${cms.contact.unitedStates.inquiryEmail.trim()}`}
                      className="underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-[#E05206]"
                    >
                      {cms.contact.unitedStates.inquiryEmail.trim()}
                    </a>
                  </p>
                )}
              </div>

              <div className="border border-neutral-800 bg-[#121214] p-5">
                <p className="text-xs font-semibold tracking-[0.1em] text-white uppercase">
                  {cms.contact.nigeria.regionName}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                  {cms.contact.nigeria.summary}
                </p>
                {isVerifiedCmsValue(cms.contact.nigeria.addressPlaceholder) && (
                  <p className="mt-3 text-[11px] leading-relaxed text-neutral-500">
                    {cms.contact.nigeria.addressPlaceholder}
                  </p>
                )}
                {isVerifiedCmsValue(cms.contact.nigeria.phonePlaceholder) && (
                  <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
                    {cms.contact.nigeria.phonePlaceholder}
                  </p>
                )}
                {isSeparateRegionalEmail(cms.contact.nigeria.inquiryEmail, cms.contact.primaryEmail) && (
                  <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                    <a
                      href={`mailto:${cms.contact.nigeria.inquiryEmail.trim()}`}
                      className="underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-[#E05206]"
                    >
                      {cms.contact.nigeria.inquiryEmail.trim()}
                    </a>
                  </p>
                )}
              </div>

              <div className="border border-neutral-800 bg-[#121214] p-5">
                <p className="text-xs font-semibold tracking-[0.1em] text-white uppercase">
                  {cms.contact.southAfrica.regionName}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                  {cms.contact.southAfrica.summary}
                </p>
                {isVerifiedCmsValue(cms.contact.southAfrica.addressPlaceholder) && (
                  <p className="mt-3 text-[11px] leading-relaxed text-neutral-500">
                    {cms.contact.southAfrica.addressPlaceholder}
                  </p>
                )}
                {isVerifiedCmsValue(cms.contact.southAfrica.phonePlaceholder) && (
                  <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
                    {cms.contact.southAfrica.phonePlaceholder}
                  </p>
                )}
                {isSeparateRegionalEmail(cms.contact.southAfrica.inquiryEmail, cms.contact.primaryEmail) && (
                  <p className="mt-2 text-[11px] leading-relaxed text-neutral-400">
                    <a
                      href={`mailto:${cms.contact.southAfrica.inquiryEmail.trim()}`}
                      className="underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-[#E05206]"
                    >
                      {cms.contact.southAfrica.inquiryEmail.trim()}
                    </a>
                  </p>
                )}
                {isVerifiedCmsValue(cms.contact.southAfrica.ppraFfcNumber) && (
                  <div className="mt-3 text-[11px] leading-relaxed text-neutral-400">
                    <p className="font-medium text-neutral-300">Registered with the PPRA</p>
                    <p>FFC No. {cms.contact.southAfrica.ppraFfcNumber?.trim()}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-neutral-400 uppercase">
              OFFICIAL CHANNELS
            </p>
            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold tracking-[0.14em] uppercase">
              <a
                href="https://www.linkedin.com/company/joopman-africa/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="JOOPMAN on LinkedIn"
                className="jm-link-underline text-neutral-300 transition-colors hover:text-[#FFC400]"
              >
                LINKEDIN
              </a>
              <a
                href={X_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="jm-link-underline text-neutral-300 transition-colors hover:text-[#FFC400]"
              >
                X
              </a>
              <a
                href="https://www.instagram.com/joopman.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="jm-link-underline text-neutral-300 transition-colors hover:text-[#FFC400]"
              >
                INSTAGRAM
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Governance Row */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>© {currentYear} JOOPMAN. All rights reserved.</p>
            <span className="text-neutral-600" aria-hidden="true">·</span>
            <p className="text-neutral-500">Photography: Unsplash, Pexels</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="jm-link-underline hover:text-white transition-colors whitespace-nowrap shrink-0">
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="jm-link-underline hover:text-white transition-colors whitespace-nowrap shrink-0">
              Terms of Use
            </Link>
            <Link to="/accessibility" className="jm-link-underline hover:text-white transition-colors whitespace-nowrap shrink-0">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
