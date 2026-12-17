import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { BusinessCardSlideshow } from '../components/BusinessCardSlideshow';
import { RevealSection } from '../components/RevealSection';
import { PlatformWordmark } from '../components/PlatformWordmark';
import { NotFoundPage } from './NotFoundPage';
import {
  ImageReveal,
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  AFRICAN_ARCHITECTURE_SLIDES,
  DIGITAL_DELIVERY_SLIDES,
  DIVISION_HERO_FALLBACK_SVG,
  getDivisionPhotos,
  getUnsplashSrcSet,
  getUnsplashUrl,
} from '../data/businessDivisionPhotos';

export function BusinessDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { cms } = useCms();
  const jooprPlatform = cms.platforms.find((p) => p.id === 'platform-joopr');

  const business = cms.businesses.find((b) => b.slug === slug);

  if (!business) {
    return <NotFoundPage />;
  }

  const isArchitecture =
    business.slug === 'architecture-and-design' || business.id === 'biz-architecture';
  const isDrone =
    business.slug === 'drone-surveying-and-mapping' || business.id === 'biz-drone-surveying';
  const isBuildingProducts =
    business.slug === 'building-products' || business.id === 'biz-building-products';
  const isConstruction =
    business.slug === 'construction' || business.id === 'biz-construction';
  const isProjectManagement =
    business.slug === 'project-and-construction-management' ||
    business.id === 'biz-project-management';
  const isCei =
    business.slug === 'construction-engineering-inspection' || business.id === 'biz-cei';
  const useDivisionHeroSlideshow =
    isBuildingProducts || isConstruction || isProjectManagement || isCei;
  const isBim = business.slug === 'bim-and-vdc' || business.id === 'biz-bim-vdc';
  const heroFallbackSvg = DIVISION_HERO_FALLBACK_SVG[business.slug] || 'hero_architecture_build';

  const relatedProjects = cms.projects.filter((p) =>
    business.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <>
      <SeoHead
        title={`${business.title} | JOOPMAN`}
        description={business.summary}
      />

      {/* Hero */}
      <section className="bg-[#0B0B0C] text-white">
        <div className="mx-auto max-w-[1380px] px-6 py-14 lg:px-12 lg:py-20">
          <RevealBlock>
            <Link
              to="/businesses"
              className="jm-link-underline inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-neutral-400 transition-colors hover:text-[#FFC400]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ALL BUSINESSES</span>
            </Link>

            <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {business.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              {business.summary}
            </p>
          </RevealBlock>
        </div>

        {isArchitecture ? (
          <div className="relative mx-auto max-w-[1380px] px-6 lg:px-12 pb-14">
            <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
              African architecture
            </p>
            <div className="overflow-hidden border border-[#27272A] bg-black shadow-2xl">
              <ParallaxFrame mode="hero" maxOffset={30}>
                <BusinessCardSlideshow
                  slides={AFRICAN_ARCHITECTURE_SLIDES}
                  fallbackVisualKey={heroFallbackSvg}
                  fallbackAlt={business.visualAlt}
                  divisionTitle="African architecture"
                  aspectClassName="aspect-[16/9] lg:aspect-[21/9] max-h-[600px] w-full"
                  sizes="(max-width: 1380px) 100vw, 1380px"
                  imageWidths={[800, 1600]}
                  imageQuality={85}
                />
              </ParallaxFrame>
            </div>
          </div>
        ) : isDrone ? (
          <div className="relative mx-auto max-w-[1380px] px-6 lg:px-12 pb-14">
            <div className="overflow-hidden border border-[#27272A] bg-black shadow-2xl">
              <ParallaxFrame mode="hero" maxOffset={30}>
                <BusinessCardSlideshow
                  slides={DIGITAL_DELIVERY_SLIDES}
                  fallbackVisualKey="drone_surveying"
                  fallbackAlt={business.visualAlt}
                  divisionTitle={business.title}
                  aspectClassName="aspect-[21/9] max-h-[560px] w-full"
                  sizes="(max-width: 1380px) 100vw, 1380px"
                  imageWidths={[800, 1600]}
                  imageQuality={85}
                />
              </ParallaxFrame>
            </div>
          </div>
        ) : useDivisionHeroSlideshow ? (
          <div className="relative mx-auto max-w-[1380px] px-6 lg:px-12 pb-14">
            <div className="overflow-hidden border border-[#27272A] bg-black shadow-2xl">
              <ParallaxFrame mode="hero" maxOffset={30}>
                <BusinessCardSlideshow
                  slides={getDivisionPhotos(business.id, business.slug)}
                  fallbackVisualKey={heroFallbackSvg}
                  fallbackAlt={business.visualAlt}
                  divisionTitle={business.title}
                  aspectClassName="aspect-[21/9] max-h-[560px] w-full"
                  sizes="(max-width: 1380px) 100vw, 1380px"
                  imageWidths={[960, 1920]}
                  imageQuality={85}
                />
              </ParallaxFrame>
            </div>
          </div>
        ) : business.videoUrl ? (
          <div className="relative mx-auto max-w-[1380px] px-6 lg:px-12 pb-14">
            <div className="relative aspect-[16/9] lg:aspect-[21/9] max-h-[600px] w-full overflow-hidden border border-[#27272A] bg-black shadow-2xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster={business.videoPoster}
                className="h-full w-full object-cover"
                aria-label={business.title}
              >
                <source src={business.videoUrl} type="video/mp4" />
              </video>
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>
        ) : (
          <div className="relative mx-auto max-w-[1380px] px-6 lg:px-12 pb-14">
            <div className="overflow-hidden border border-[#27272A] bg-black shadow-2xl">
              <ImageReveal>
                <ParallaxFrame mode="hero" maxOffset={30}>
                  <ArchitecturalVisual
                    visualKey={business.visualKey}
                    fallbackVisualKey={heroFallbackSvg}
                    alt={business.visualAlt}
                    slideshowImages={isBim ? undefined : business.slideshowImages}
                    disableSlideshow={isBim}
                    aspectClassName="aspect-[21/9] max-h-[560px] w-full"
                  />
                </ParallaxFrame>
              </ImageReveal>
            </div>
          </div>
        )}
      </section>

      {/* Overview & Core Capabilities */}
      <RevealSection topo="white" topoDelay={14} className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">OVERVIEW</p>
              {business.overview.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-[#3A3A3E] sm:text-lg">
                  {paragraph}
                </p>
              ))}

              {isBuildingProducts && (
                <>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#E5E5E2] bg-[#F6F6F4] p-6">
                    <div className="max-w-lg">
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#E05206] uppercase">
                        CONCRETE BLOCK FACTORY · NIGERIA
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#3A3A3E]">
                        Our newly opened concrete block factory supplies JOOPMAN project sites and
                        local builders. Browse available block profiles or submit an order enquiry.
                      </p>
                    </div>
                    <Link
                      to="/products"
                      className="jm-btn inline-flex min-h-[42px] items-center gap-2 bg-[#0B0B0C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#E05206] whitespace-nowrap shrink-0"
                    >
                      <span>View Product Catalog</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="jm-card mt-5 flex flex-wrap items-center justify-between gap-4 border border-[#E5E5E2] bg-[#F6F6F4] px-6 py-4">
                    <div className="flex flex-wrap items-center gap-3.5">
                      {jooprPlatform && (
                        <>
                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <PlatformWordmark
                              platform={jooprPlatform}
                              size="sm"
                              variant="light"
                              className="shrink-0"
                            />
                            {jooprPlatform.category && (
                              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#5C5C60] uppercase">
                                {jooprPlatform.category}
                              </span>
                            )}
                          </div>
                          <span className="hidden sm:block h-5 w-px bg-[#DCDCDA]" aria-hidden="true" />
                        </>
                      )}
                      <p className="text-sm text-[#1A1A1C]">
                        Factory operations run on <strong className="font-semibold text-[#0B0B0C]">JOOPR</strong>, JOOPMAN&apos;s ERP and CRM platform.
                      </p>
                    </div>
                    <a
                      href={jooprPlatform?.url || 'https://joopr.io'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jm-btn jm-link-underline inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#E05206] uppercase transition-colors hover:text-[#C24504] whitespace-nowrap shrink-0"
                    >
                      <span>Sign up</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </>
              )}
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-5">
              <div className="jm-card border border-[#E5E5E2] bg-[#F6F6F4] p-8">
                <h2 className="text-xs font-semibold tracking-[0.16em] text-[#0B0B0C]">
                  CORE CAPABILITIES
                </h2>
                <ul className="mt-5 divide-y divide-[#E5E5E2] border-t border-[#E5E5E2] text-sm text-[#1A1A1C]">
                  {business.coreCapabilities.map((cap) => (
                    <li key={cap} className="py-3.5 leading-relaxed">
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          </div>
        </div>
      </RevealSection>

      {/* Dedicated Visual Showcase / Gallery */}
      {(isDrone || (business.slideshowImages && business.slideshowImages.length > 0)) && (
        <RevealSection topo="beige" topoDelay={43} className="border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
            <RevealBlock className="border-b border-[#DCDCDA] pb-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
                {business.slug === 'bim-and-vdc' || business.id === 'biz-bim-vdc'
                  ? 'DIGITAL TWIN & VDC MODELING'
                  : 'FIELD OPERATIONS & CAPTURES'}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
                {business.slug === 'bim-and-vdc' || business.id === 'biz-bim-vdc'
                  ? '3D Building Information Modeling, Structural Framing & MEP Systems'
                  : 'Aerial Photogrammetry, Topographic Mapping & Inspection'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C5C60]">
                {business.slug === 'bim-and-vdc' || business.id === 'biz-bim-vdc'
                  ? 'Coordinated digital models resolving structural clashes, foundation piles, MEP routing, and vertical core framing prior to field fabrication and concrete placement.'
                  : 'High-resolution drone site intelligence capturing topographic contours, tracking earthwork volumes, and conducting safety inspections across project locations.'}
              </p>
            </RevealBlock>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {(isDrone
                ? DIGITAL_DELIVERY_SLIDES.map((s) => ({
                    src: getUnsplashUrl(s.id, 1600, 85),
                    srcSet: getUnsplashSrcSet(s.id, [800, 1600], 85),
                    alt: s.alt,
                  }))
                : (business.slideshowImages || []).map((src) => ({
                    src,
                    srcSet: undefined,
                    alt: undefined,
                  }))
              ).map((item, i) => {
                const isBim = business.slug === 'bim-and-vdc' || business.id === 'biz-bim-vdc';
                const bimLabels = [
                  {
                    tag: 'MEP & FOUNDATION COORDINATION',
                    title: '3D MEP & Structural Systems Integration',
                    desc: 'Multi-disciplinary model detailing below-grade foundation pilings, sanitary piping, HVAC supply ductwork, and structural slab coordination.',
                  },
                  {
                    tag: 'HIGH-RISE CORE & FRAMING',
                    title: 'Structural Steel Framing & Interior Sequencing',
                    desc: 'Sectional high-rise structural framing cutaway verifying elevator core clearances, mechanical plant rooms, and commercial fitout layout.',
                  },
                  {
                    tag: 'VERTICAL CORE & ENVELOPE',
                    title: 'Multi-Story Architectural BIM Cutaway',
                    desc: 'Integrated BIM model validating vertical transportation shafts, egress stairwells, and floor-to-floor building service riser corridors.',
                  },
                ];

                const droneLabels = [
                  {
                    tag: 'TOPOGRAPHIC CONTOURS',
                    title: 'Aerial Photogrammetry & Site Mapping',
                    desc: 'Digital elevation contour overlays and orthomosaic data capturing precise site topography for civil engineering.',
                  },
                  {
                    tag: 'EARTHWORK & TELEMETRY',
                    title: 'Real-Time Telemetry & Progress Tracking',
                    desc: 'Field pilot workstation verifying cut-and-fill balances, stockpile volumes, and milestone execution.',
                  },
                  {
                    tag: 'CORRIDOR INSPECTION',
                    title: 'High-Resolution Visual Inspection',
                    desc: 'LiDAR-equipped aerial reconnaissance inspecting hard-to-reach terrain, river corridors, and structural foundations.',
                  },
                ];

                const labelSet = isBim ? bimLabels : droneLabels;
                const meta = labelSet[i] || {
                  tag: `FRAME 0${i + 1}`,
                  title: `${business.title} Model Showcase ${i + 1}`,
                  desc: 'High-resolution 3D digital model and coordination documentation.',
                };

                return (
                  <StaggerItem key={item.src + i} className="flex">
                    <div className="jm-card group w-full overflow-hidden border border-[#E5E5E2] bg-white shadow-xs">
                      <div className="relative aspect-[16/10] overflow-hidden bg-black">
                        <ImageReveal className="h-full w-full">
                          <img
                            src={item.src}
                            srcSet={item.srcSet}
                            sizes={item.srcSet ? '(max-width: 768px) 100vw, 33vw' : undefined}
                            alt={item.alt || meta.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                          />
                        </ImageReveal>
                        <span className="absolute top-3 left-3 z-10 bg-black/75 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#FFC400] backdrop-blur-xs">
                          {meta.tag}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-lg font-semibold text-[#0B0B0C] transition-colors group-hover:text-[#FFC400]">
                          {meta.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5C5C60]">
                          {meta.desc}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </RevealSection>
      )}

      {/* Relevant Projects */}
      {relatedProjects.length > 0 && (
        <RevealSection topo="beige" topoDelay={72} className="border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-24">
          <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DCDCDA] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
                  PORTFOLIO EXAMPLES
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
                  Relevant Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="jm-link-underline inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] hover:text-[#FFC400]"
              >
                <span>ALL PROJECTS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <StaggerItem key={project.id} className="flex">
                  <article className="jm-card flex w-full flex-col border border-[#E5E5E2] bg-white">
                    <Link to={`/projects/${project.slug}`} className="group flex h-full flex-col">
                      <ArchitecturalVisual
                        visualKey={project.visualKey}
                        alt={project.visualAlt}
                        aspectClassName="aspect-[16/10]"
                        zoomOnHover
                      />
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-xs text-[#5C5C60]">
                            {project.location} · {project.sector}
                          </p>
                          <h3 className="mt-2 font-display text-lg font-semibold text-[#0B0B0C] group-hover:text-[#FFC400]">
                            {project.title}
                          </h3>
                        </div>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#FFC400]">
                          <span className="jm-link-underline">VIEW PROJECT</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </RevealSection>
      )}

      {/* Contact CTA */}
      <section className="bg-[#1A1A1C] py-16 text-white lg:py-20">
        <RevealBlock className="mx-auto flex max-w-[1380px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FFC400]">
              DISCUSS YOUR PROJECT
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Connect with JOOPMAN {business.shortTitle}
            </h2>
          </div>
          <Link
            to="/contact"
            className="jm-btn inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#E05206] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504] whitespace-nowrap shrink-0"
          >
            <span>CONTACT JOOPMAN</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </RevealBlock>
      </section>
    </>
  );
}
