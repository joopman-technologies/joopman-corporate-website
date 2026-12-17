import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { BusinessCardSlideshow } from '../components/BusinessCardSlideshow';
import { RevealSection } from '../components/RevealSection';
import { NewsletterSection } from '../components/NewsletterSection';
import { PlatformWordmark } from '../components/PlatformWordmark';
import { ImageReveal, RevealBlock } from '../components/MotionPrimitives';
import {
  DIVISION_HERO_FALLBACK_SVG,
  getDivisionPhotos,
} from '../data/businessDivisionPhotos';
import { VISION_SECTORS, buildUnsplashImageProps } from '../data/visionSectors';
import { BusinessDivision } from '../types/cms';

const CORE_SLUGS = [
  'construction',
  'architecture-and-design',
  'project-and-construction-management',
  'engineering-support',
  'construction-engineering-inspection',
  'sustainability-and-green-building',
];

const EDGE_SLUGS = ['bim-and-vdc', 'drone-surveying-and-mapping'];
const VENTURE_SLUGS = ['building-products'];

function DivisionRow({
  biz,
  idx,
  cardBgClass,
  tagLabel,
}: {
  biz: BusinessDivision;
  idx: number;
  cardBgClass: string;
  tagLabel?: string;
}) {
  return (
    <RevealSection as="article" className={`jm-card border border-[#E5E5E2] ${cardBgClass}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
        <div className={`overflow-hidden lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
          <div className="jm-card-media h-full">
            <BusinessCardSlideshow
              slides={getDivisionPhotos(biz.id, biz.slug)}
              fallbackVisualKey={DIVISION_HERO_FALLBACK_SVG[biz.slug] || 'hero_architecture_build'}
              fallbackAlt={biz.visualAlt}
              divisionTitle={biz.title}
              cardIndex={idx}
              aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto min-h-[300px]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div
          className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-12 ${
            idx % 2 === 1 ? 'lg:order-1' : ''
          }`}
        >
          <div>
            {tagLabel && (
              <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                {tagLabel}
              </p>
            )}
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
              {biz.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#3A3A3E]">{biz.summary}</p>

            <div className="mt-6 border-t border-[#DCDCDA] pt-5">
              <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-[#5C5C60]">
                CORE CAPABILITIES
              </p>
              <ul className="space-y-2 text-sm text-[#1A1A1C]">
                {biz.coreCapabilities.slice(0, 4).map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#FFC400]" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
            <Link
              to={`/businesses/${biz.slug}`}
              className="jm-btn inline-flex min-h-[44px] items-center gap-2.5 bg-[#0B0B0C] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#E05206] whitespace-nowrap shrink-0"
            >
              <span>{biz.slug === 'building-products' ? 'Explore division' : 'VIEW CAPABILITIES'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export function BusinessesPage() {
  const { cms } = useCms();

  const coreBusinesses = CORE_SLUGS.map((slug) =>
    cms.businesses.find((b) => b.slug === slug)
  ).filter((b): b is BusinessDivision => Boolean(b));

  const edgeBusinesses = EDGE_SLUGS.map((slug) =>
    cms.businesses.find((b) => b.slug === slug)
  ).filter((b): b is BusinessDivision => Boolean(b));

  const ventureBusinesses = VENTURE_SLUGS.map((slug) =>
    cms.businesses.find((b) => b.slug === slug)
  ).filter((b): b is BusinessDivision => Boolean(b));

  const realEstateSector = VISION_SECTORS.find((s) => s.id === 'real-estate');
  const realEstateImg = realEstateSector
    ? buildUnsplashImageProps(realEstateSector.imageBaseUrl)
    : null;

  return (
    <>
      <SeoHead />

      {/* Page Hero */}
      <section className="bg-[#0B0B0C] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">WHAT WE DO</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Design, Deliver &amp; Digitise Infrastructure.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              JOOPMAN is an integrated built-environment group organised into Core delivery,
              technology at our Edge, and Venture platforms that extend our reach.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold tracking-[0.14em] uppercase">
              <a
                href="#core"
                className="jm-btn border border-white/20 px-4 py-2 text-white transition-colors hover:border-[#FFC400] hover:text-[#FFC400]"
              >
                Core
              </a>
              <a
                href="#edge"
                className="jm-btn border border-white/20 px-4 py-2 text-white transition-colors hover:border-[#FFC400] hover:text-[#FFC400]"
              >
                Edge
              </a>
              <a
                href="#ventures"
                className="jm-btn border border-white/20 px-4 py-2 text-white transition-colors hover:border-[#FFC400] hover:text-[#FFC400]"
              >
                Ventures
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
              {[cms.contact.unitedStates, cms.contact.nigeria, cms.contact.southAfrica].map(
                (region) => (
                  <div key={region.regionName} className="border border-white/10 bg-[#141416] p-5">
                    <h2 className="text-xs font-semibold tracking-[0.14em] text-[#FFC400] uppercase">
                      {region.regionName}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-300">{region.summary}</p>
                  </div>
                )
              )}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* CORE — DESIGN & DELIVERY */}
      <RevealSection
        id="core"
        topo="white"
        topoDelay={12}
        className="scroll-mt-[88px] lg:scroll-mt-[100px] bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="mb-12 border-b border-[#E5E5E2] pb-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
              CORE
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Core — Design &amp; Delivery
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#4A4A4E]">
              Integrated construction, architecture, project management, engineering support, and CEI, underpinned by sustainability.
            </p>
          </RevealBlock>

          <div className="space-y-14">
            {coreBusinesses.map((biz, idx) => (
              <DivisionRow
                key={biz.id}
                biz={biz}
                idx={idx}
                cardBgClass="bg-[#F6F6F4]"
                tagLabel={
                  biz.slug === 'sustainability-and-green-building'
                    ? 'CROSS-CUTTING PRACTICE'
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </RevealSection>

      {/* EDGE — TECHNOLOGY */}
      <RevealSection
        id="edge"
        topo="beige"
        topoDelay={29}
        className="scroll-mt-[88px] lg:scroll-mt-[100px] border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="mb-12 flex flex-col justify-between gap-6 border-b border-[#DCDCDA] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                EDGE
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
                Edge — Technology
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#4A4A4E]">
                Digital modeling, aerial mapping, field robotics, and proprietary platforms connecting site, factory, and office.
              </p>
            </div>
            <Link
              to="/technology"
              className="jm-btn inline-flex min-h-[44px] items-center gap-2 bg-[#0B0B0C] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#E05206] whitespace-nowrap shrink-0"
            >
              <span>EXPLORE TECHNOLOGY</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <div className="space-y-14">
            {edgeBusinesses.map((biz, idx) => (
              <DivisionRow key={biz.id} biz={biz} idx={idx} cardBgClass="bg-white" />
            ))}
          </div>

          {/* Edge Software & Robotics Quick Strip */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {cms.platforms.map((platform) => (
              <div
                key={platform.id}
                className="jm-card flex flex-col justify-between border border-[#E5E5E2] bg-white p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <PlatformWordmark platform={platform} size="sm" />
                    {platform.category && (
                      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#5C5C60] uppercase">
                        {platform.category}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A4A4E]">
                    {platform.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-[#E5E5E2] pt-4">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jm-link-underline inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#E05206] uppercase"
                  >
                    <span>Visit Platform</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}

            <div className="jm-card flex flex-col justify-between border border-[#E5E5E2] bg-white p-7">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                  FIELD INTELLIGENCE
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#0B0B0C]">
                  Robotics &amp; AI
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                  Quadruped site robots and connected capture feeding progress data back to project and inspection teams.
                </p>
              </div>
              <div className="mt-6 border-t border-[#E5E5E2] pt-4">
                <Link
                  to="/technology#robotics"
                  className="jm-link-underline inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase hover:text-[#E05206]"
                >
                  <span>Explore Robotics</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* VENTURES — GROUP COMPANIES & VISION */}
      <RevealSection
        id="ventures"
        topo="white"
        topoDelay={47}
        className="scroll-mt-[88px] lg:scroll-mt-[100px] border-t border-[#E5E5E2] bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="mb-12 border-b border-[#E5E5E2] pb-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
              VENTURES
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Ventures — Group Companies &amp; Vision
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#4A4A4E]">
              Real estate brokerage and development sales in South Africa alongside manufactured concrete building products.
            </p>
          </RevealBlock>

          <div className="space-y-14">
            {/* Real Estate (South Africa) Card */}
            {realEstateSector && realEstateImg && (
              <RevealSection as="article" className="jm-card border border-[#E5E5E2] bg-[#F6F6F4]">
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
                  <div className="overflow-hidden lg:col-span-6">
                    <ImageReveal className="aspect-[16/10] w-full lg:h-full lg:aspect-auto min-h-[300px]">
                      <img
                        src={realEstateImg.src}
                        srcSet={realEstateImg.srcSet}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        alt={realEstateSector.alt}
                        loading="lazy"
                        decoding="async"
                        className="jm-card-media h-full w-full object-cover"
                      />
                    </ImageReveal>
                  </div>

                  <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6 lg:p-12">
                    <div>
                      <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                        SOUTH AFRICA
                      </p>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
                        Real Estate
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-[#3A3A3E]">
                        {cms.contact.southAfrica.summary}
                      </p>
                      <div className="mt-6 border-t border-[#DCDCDA] pt-5">
                        <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-[#5C5C60]">
                          REGIONAL FOCUS
                        </p>
                        <ul className="space-y-2 text-sm text-[#1A1A1C]">
                          <li className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 bg-[#FFC400]" aria-hidden="true" />
                            <span>Residential and investment property brokerage</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 bg-[#FFC400]" aria-hidden="true" />
                            <span>Off-plan and turnkey development sales advisory</span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        to="/vision#real-estate"
                        className="jm-btn inline-flex min-h-[44px] items-center gap-2.5 bg-[#0B0B0C] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#E05206] whitespace-nowrap shrink-0"
                      >
                        <span>EXPLORE REAL ESTATE &amp; VISION</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </RevealSection>
            )}

            {/* Building Products Division Card */}
            {ventureBusinesses.map((biz, idx) => (
              <DivisionRow
                key={biz.id}
                biz={biz}
                idx={idx + 1}
                cardBgClass="bg-[#F6F6F4]"
                tagLabel="NIGERIA"
              />
            ))}
          </div>
        </div>
      </RevealSection>

      <NewsletterSection />
    </>
  );
}
