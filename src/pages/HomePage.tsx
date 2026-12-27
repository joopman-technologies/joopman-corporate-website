import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { BusinessCardSlideshow } from '../components/BusinessCardSlideshow';
import { RevealSection } from '../components/RevealSection';
import { PlatformWordmark } from '../components/PlatformWordmark';
import {
  ImageReveal,
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  DIVISION_HERO_FALLBACK_SVG,
  HERITAGE_LAGOS_PHOTO,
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

export function HomePage() {
  const { cms } = useCms();
  const posterRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isPosterReady, setIsPosterReady] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  // Guarantee autoplay triggers smoothly on mount with muted property
  useEffect(() => {
    const imgEl = posterRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setIsPosterReady(true);
    }

    const el = videoRef.current;
    if (!el) return;
    if (el.readyState >= 2) {
      setIsVideoReady(true);
    }
    el.muted = true;
    el.play()
      .then(() => setIsVideoPlaying(true))
      .catch(() => {
        setIsVideoPlaying(false);
      });
  }, []);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (isVideoPlaying) {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    } else {
      videoRef.current
        .play()
        .then(() => setIsVideoPlaying(true))
        .catch(() => {});
    }
  };

  const coreDivisions = CORE_SLUGS.map((slug) =>
    cms.businesses.find((b) => b.slug === slug)
  ).filter((b): b is BusinessDivision => Boolean(b));

  const bimDivision = cms.businesses.find((b) => b.slug === 'bim-and-vdc');
  const droneDivision = cms.businesses.find((b) => b.slug === 'drone-surveying-and-mapping');
  const buildingProductsDivision = cms.businesses.find((b) => b.slug === 'building-products');

  const realEstateSector = VISION_SECTORS.find((s) => s.id === 'real-estate');
  const realEstateImg = realEstateSector
    ? buildUnsplashImageProps(realEstateSector.imageBaseUrl)
    : null;

  const featuredProjects = cms.projects.filter((p) => p.isFeatured);
  const leadProject = featuredProjects[0] || cms.projects[0];
  const secondaryProjects = (featuredProjects.length > 1
    ? featuredProjects.filter((p) => p.id !== leadProject?.id)
    : cms.projects.filter((p) => p.id !== leadProject?.id)
  ).slice(0, 4);

  const videoPoster = cms.hero.videoPoster || '/assets/aistudio/timeline_poster.webp';
  const videoMp4Src = cms.hero.videoUrl || '/assets/aistudio/joopman-hero-720.mp4';

  return (
    <>
      <SeoHead />

      {/* 1. CINEMATIC FULL-SCREEN HOMEPAGE HERO */}
      <section
        aria-label="JOOPMAN Hero Presentation — Tap screen to pause or play video"
        onClick={toggleVideo}
        className="relative flex min-h-screen w-full flex-col justify-between bg-[#0B0B0C] text-white overflow-hidden select-none cursor-pointer"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <ParallaxFrame mode="hero" maxOffset={40} className="h-full w-full">
            {videoPoster && (
              <img
                ref={posterRef}
                src={videoPoster}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                onLoad={() => setIsPosterReady(true)}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[400ms] ease-out ${
                  isPosterReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              poster={videoPoster}
              onLoadedData={() => setIsVideoReady(true)}
              onCanPlay={() => setIsVideoReady(true)}
              className={`relative h-full w-full object-cover object-center transition-opacity duration-[400ms] ease-out ${
                isVideoReady ? 'opacity-100' : 'opacity-0'
              }`}
              aria-hidden="true"
            >
              <source src={videoMp4Src} type="video/mp4" />
            </video>
          </ParallaxFrame>

          <div
            className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-black/50 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="h-28 sm:h-36 lg:h-44 w-full" aria-hidden="true" />

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14 pb-20 lg:pb-28">
          <RevealBlock y={18} duration={0.65} className="max-w-4xl text-left">
            <p
              className="text-xs sm:text-sm font-light tracking-[0.24em] text-white/90 uppercase"
              style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
            >
              DESIGN. DELIVER. DIGITISE.
            </p>

            <h1 className="mt-4 sm:mt-5 text-[clamp(2.1rem,5vw,4.5rem)] leading-[1.06]">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span
                  className="text-white font-[200] tracking-tight"
                  style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
                >
                  Engineering the Future of
                </span>

                <span className="relative inline-block pb-3 pr-2">
                  <span
                    className="relative z-10 text-white leading-none font-normal"
                    style={{
                      fontFamily: '"Caveat", cursive',
                      fontSize: '1.22em',
                      textShadow: '0 2px 14px rgba(0,0,0,0.6)',
                    }}
                  >
                    Built Environments.
                  </span>

                  <svg
                    viewBox="0 0 240 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-[104%] h-[18px] sm:h-[24px] pointer-events-none select-none z-0"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 3 14 C 28 11, 72 8, 120 10 C 168 12, 212 9, 237 12 C 222 16, 178 19, 120 18 C 64 17, 24 18, 3 14 Z"
                      fill="#E05206"
                      opacity="0.88"
                    />
                    <path
                      d="M 6 12 C 45 9, 92 7, 142 9 C 188 11, 226 8, 235 11 C 238 13, 228 17, 212 18 C 160 21, 100 20, 50 18 C 22 17, 2 16, 6 12 Z"
                      fill="#E64A19"
                    />
                    <path
                      d="M 12 11 Q 70 8 130 10 Q 192 12 228 10"
                      stroke="#FF5722"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.9"
                    />
                  </svg>
                </span>
              </div>
            </h1>

            <div className="mt-8 sm:mt-11" onClick={(e) => e.stopPropagation()}>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-4 sm:gap-6 py-2 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400]"
                aria-label="What do you want to build? Initiate project enquiry"
              >
                <span
                  className="jm-link-underline text-xs sm:text-sm md:text-base font-bold tracking-[0.22em] text-white uppercase whitespace-nowrap transition-colors duration-150"
                  style={{ fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif' }}
                >
                  WHAT DO YOU WANT TO BUILD?
                </span>

                <div className="relative flex items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2.5">
                  <div className="h-[2px] w-12 sm:w-20 md:w-28 bg-[#E05206]" />
                  <svg
                    viewBox="0 0 10 14"
                    fill="none"
                    className="h-3.5 w-2.5 -ml-0.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M 1 1 L 8 7 L 1 13"
                      stroke="#E05206"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Link>
            </div>
          </RevealBlock>
        </div>

        {/* Bottom Controls Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1520px] items-center justify-between px-6 sm:px-10 lg:px-14 pb-8 sm:pb-10 pointer-events-none">
          <div className="flex items-center gap-2.5" aria-label="Slide indicators" role="region">
            <span
              className="h-[2px] w-10 sm:w-14 bg-[#FFC400] rounded-full transition-all duration-300"
              aria-label="Slide 1 active"
            />
            <span
              className="h-[2px] w-6 sm:w-8 bg-white/40 rounded-full transition-all duration-300"
              aria-label="Slide 2"
            />
            <span
              className="h-[2px] w-6 sm:w-8 bg-white/40 rounded-full transition-all duration-300"
              aria-label="Slide 3"
            />
          </div>
        </div>
      </section>

      {/* 2. POSITIONING STATEMENT */}
      <RevealSection topo="white" topoDelay={5} className="border-b border-[#E5E5E2] bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <RevealBlock className="lg:col-span-8">
              <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-[#0B0B0C] sm:text-3xl lg:text-[2.15rem]">
                JOOPMAN is an integrated built-environment group. We design, deliver and digitise infrastructure.
              </p>
            </RevealBlock>

            <StaggerGrid className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <StaggerItem>
                <Link
                  to="/businesses#core"
                  className="jm-btn inline-flex items-center border border-[#E5E5E2] bg-[#F6F6F4] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase hover:border-[#0B0B0C]"
                >
                  <span>Core</span>
                </Link>
              </StaggerItem>
              <StaggerItem>
                <Link
                  to="/technology"
                  className="jm-btn inline-flex items-center border border-[#E5E5E2] bg-[#F6F6F4] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase hover:border-[#0B0B0C]"
                >
                  <span>Edge</span>
                </Link>
              </StaggerItem>
              <StaggerItem>
                <Link
                  to="/businesses#ventures"
                  className="jm-btn inline-flex items-center border border-[#E5E5E2] bg-[#F6F6F4] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase hover:border-[#0B0B0C]"
                >
                  <span>Ventures</span>
                </Link>
              </StaggerItem>
            </StaggerGrid>
          </div>
        </div>
      </RevealSection>

      {/* 3. CORE: DESIGN & DELIVERY */}
      <RevealSection topo="beige" topoDelay={16} className="bg-[#F6F6F4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-6 border-b border-[#DCDCDA] pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                CORE
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
                Core: Design &amp; Delivery
              </h2>
            </div>
            <Link
              to="/businesses#core"
              className="jm-btn group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:text-[#E05206] whitespace-nowrap shrink-0"
            >
              <span className="jm-link-underline">EXPLORE CORE DIVISIONS</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-px border border-[#E5E5E2] bg-[#E5E5E2] sm:grid-cols-2 lg:grid-cols-3">
            {coreDivisions.map((biz, idx) => {
              const isCrossCutting = biz.slug === 'sustainability-and-green-building';
              return (
                <StaggerItem key={biz.id} className="bg-white flex">
                  <article className="jm-card bg-white flex w-full flex-col justify-between">
                    <Link
                      to={`/businesses/${biz.slug}`}
                      className="group flex h-full flex-col justify-between p-6 sm:p-7 transition-colors hover:bg-[#F6F6F4]"
                    >
                      <div>
                        <div className="mb-5 overflow-hidden">
                          <div className="jm-card-media">
                            <BusinessCardSlideshow
                              slides={getDivisionPhotos(biz.id, biz.slug)}
                              fallbackVisualKey={
                                DIVISION_HERO_FALLBACK_SVG[biz.slug] || 'hero_architecture_build'
                              }
                              fallbackAlt={biz.visualAlt}
                              divisionTitle={biz.title}
                              cardIndex={idx}
                              aspectClassName="aspect-[16/10]"
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                          </div>
                        </div>
                        {isCrossCutting && (
                          <p className="mb-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#5C5C60] uppercase">
                            CROSS-CUTTING PRACTICE
                          </p>
                        )}
                        <h3 className="font-display text-lg font-semibold leading-snug text-[#0B0B0C] transition-colors group-hover:text-[#E05206]">
                          {biz.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C60]">{biz.summary}</p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E2] pt-4 text-xs font-semibold tracking-[0.1em] text-[#0B0B0C] group-hover:text-[#E05206]">
                        <span>EXPLORE DIVISION</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* 4. PROOF — FEATURED PROJECTS */}
      <RevealSection topo="white" topoDelay={29} className="border-t border-[#E5E5E2] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-6 border-b border-[#E5E5E2] pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                PROOF
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl lg:text-[2.75rem]">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="jm-btn group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] transition-colors hover:text-[#E05206] whitespace-nowrap shrink-0"
            >
              <span className="jm-link-underline">VIEW COMPLETE PORTFOLIO</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          {!leadProject && (
            <RevealBlock delay={0.06}>
              <p className="mt-10 max-w-2xl text-base leading-relaxed text-[#3A3A3E]">
                Project case studies are coming soon. We publish a project here only once its details
                are verified.
              </p>
            </RevealBlock>
          )}

          {leadProject && (
            <RevealBlock delay={0.06}>
              <article className="jm-card mt-12 border border-[#E5E5E2] bg-[#F6F6F4]">
                <Link
                  to={`/projects/${leadProject.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 lg:items-stretch"
                >
                  <div className="lg:col-span-8">
                    <ImageReveal className="h-full w-full">
                      <ArchitecturalVisual
                        visualKey={leadProject.visualKey}
                        alt={leadProject.visualAlt}
                        aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                        zoomOnHover
                      />
                    </ImageReveal>
                  </div>
                  <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5C60]">
                        <span>{leadProject.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadProject.sector}</span>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#0B0B0C] transition-colors group-hover:text-[#E05206] sm:text-3xl">
                        {leadProject.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-[#4A4A4E]">
                        {leadProject.shortDescription}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-[#E5E5E2] pt-5 flex items-center justify-between">
                      <span className="text-xs text-[#5C5C60]">{leadProject.businessDivision}</span>
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#E05206] whitespace-nowrap shrink-0">
                        <span className="jm-link-underline">VIEW PROJECT</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            </RevealBlock>
          )}

          {secondaryProjects.length > 0 && (
            <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {secondaryProjects.map((project) => (
                <StaggerItem key={project.id} className="flex">
                  <article className="jm-card flex w-full border border-[#E5E5E2] bg-white hover:border-[#0B0B0C]">
                    <Link to={`/projects/${project.slug}`} className="group flex h-full w-full flex-col">
                      <ArchitecturalVisual
                        visualKey={project.visualKey}
                        alt={project.visualAlt}
                        aspectClassName="aspect-[16/10]"
                        zoomOnHover
                      />
                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5C60]">
                            <span>{project.location}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.sector}</span>
                          </div>
                          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#0B0B0C] transition-colors group-hover:text-[#E05206] sm:text-2xl">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                            {project.shortDescription}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E2] pt-4">
                          <span className="text-xs text-[#5C5C60]">{project.businessDivision}</span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#E05206] whitespace-nowrap shrink-0">
                            <span className="jm-link-underline">VIEW PROJECT</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </RevealSection>

      {/* 5. OUR EDGE: TECHNOLOGY */}
      <RevealSection className="bg-[#0B0B0C] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-6 border-b border-neutral-800 pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
                EDGE
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Our Edge: Technology
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                BIM, drone mapping, site robotics and proprietary software connecting the field, the factory and the office.
              </p>
            </div>
            <Link
              to="/technology"
              className="jm-btn inline-flex min-h-[46px] items-center gap-2.5 bg-[#E05206] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#C24504] whitespace-nowrap shrink-0"
            >
              <span>EXPLORE TECHNOLOGY</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          {/* Compact 3-Item Capability Row: BIM, Drone, Robotics & AI */}
          <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {bimDivision && (
              <StaggerItem className="flex">
                <Link
                  to={`/businesses/${bimDivision.slug}`}
                  className="jm-card group flex w-full flex-col justify-between border border-neutral-800 bg-[#141416] p-6 transition-colors hover:border-[#FFC400]/50"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
                      DIGITAL MODELS
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white transition-colors group-hover:text-[#FFC400]">
                      BIM &amp; Virtual Design and Construction
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                      {bimDivision.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-neutral-300 uppercase group-hover:text-[#FFC400]">
                    <span className="jm-link-underline">EXPLORE BIM &amp; VDC</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              </StaggerItem>
            )}

            {droneDivision && (
              <StaggerItem className="flex">
                <Link
                  to={`/businesses/${droneDivision.slug}`}
                  className="jm-card group flex w-full flex-col justify-between border border-neutral-800 bg-[#141416] p-6 transition-colors hover:border-[#FFC400]/50"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
                      AERIAL INTELLIGENCE
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white transition-colors group-hover:text-[#FFC400]">
                      Drone Surveying &amp; Mapping
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                      {droneDivision.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-neutral-300 uppercase group-hover:text-[#FFC400]">
                    <span className="jm-link-underline">EXPLORE DRONE MAPPING</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              </StaggerItem>
            )}

            <StaggerItem className="flex">
              <Link
                to="/technology#robotics"
                className="jm-card group flex w-full flex-col justify-between border border-neutral-800 bg-[#141416] p-6 transition-colors hover:border-[#FFC400]/50"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
                    FIELD AUTOMATION
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white transition-colors group-hover:text-[#FFC400]">
                    Robotics &amp; AI
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                    Quadruped site robots walking active jobsites to capture reality and progress in hard-to-reach zones.
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-neutral-300 uppercase group-hover:text-[#FFC400]">
                  <span className="jm-link-underline">EXPLORE ROBOTICS &amp; AI</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </Link>
            </StaggerItem>
          </StaggerGrid>

          {/* Software Platforms Logos Strip (CEinspector & JOOPR) */}
          <StaggerGrid className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {cms.platforms.map((platform) => (
              <StaggerItem key={platform.id}>
                <div className="jm-card flex flex-wrap items-center justify-between gap-4 border border-neutral-800 bg-[#141416] px-6 py-5 sm:px-8">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <span aria-label={platform.name}>
                      <PlatformWordmark platform={platform} size="md" variant="dark" />
                    </span>
                    {platform.category && (
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-neutral-400 uppercase">
                        {platform.category}
                      </span>
                    )}
                  </div>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="jm-btn inline-flex min-h-[40px] items-center justify-center gap-2 bg-[#E05206] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#C24504] whitespace-nowrap shrink-0"
                  >
                    <span>Sign up</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* 6. VENTURES */}
      <RevealSection topo="beige" topoDelay={42} className="border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-6 border-b border-[#DCDCDA] pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-2.5 text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                VENTURES
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
                Group Companies &amp; Products
              </h2>
            </div>
            <Link
              to="/businesses#ventures"
              className="jm-btn group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:text-[#E05206] whitespace-nowrap shrink-0"
            >
              <span className="jm-link-underline">VIEW VENTURES</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {realEstateSector && realEstateImg && (
              <StaggerItem className="flex">
                <article className="jm-card flex w-full flex-col justify-between border border-[#E5E5E2] bg-white">
                  <Link to="/vision#real-estate" className="group flex h-full flex-col justify-between">
                    <ImageReveal className="aspect-[16/10] w-full bg-[#141416]">
                      <img
                        src={realEstateImg.src}
                        srcSet={realEstateImg.srcSet}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        alt={realEstateSector.alt}
                        loading="lazy"
                        decoding="async"
                        className="jm-card-media h-full w-full object-cover"
                      />
                    </ImageReveal>
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                          SOUTH AFRICA
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B0B0C] transition-colors group-hover:text-[#E05206]">
                          Real Estate
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                          {cms.contact.southAfrica.summary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E2] pt-4 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#E05206]">
                        <span className="jm-link-underline">EXPLORE REAL ESTATE</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                </article>
              </StaggerItem>
            )}

            {buildingProductsDivision && (
              <StaggerItem className="flex">
                <article className="jm-card flex w-full flex-col justify-between border border-[#E5E5E2] bg-white">
                  <Link
                    to="/businesses/building-products"
                    className="group flex h-full flex-col justify-between"
                  >
                    <div className="overflow-hidden">
                      <div className="jm-card-media">
                        <BusinessCardSlideshow
                          slides={getDivisionPhotos(buildingProductsDivision.id, buildingProductsDivision.slug)}
                          fallbackVisualKey={
                            DIVISION_HERO_FALLBACK_SVG[buildingProductsDivision.slug] ||
                            'hero_architecture_build'
                          }
                          fallbackAlt={buildingProductsDivision.visualAlt}
                          divisionTitle={buildingProductsDivision.title}
                          cardIndex={4}
                          aspectClassName="aspect-[16/10]"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                          NIGERIA
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B0B0C] transition-colors group-hover:text-[#E05206]">
                          Building Products
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                          {buildingProductsDivision.summary}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E2] pt-4 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#E05206]">
                        <span className="jm-link-underline uppercase">Explore division</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                    </div>
                  </Link>
                </article>
              </StaggerItem>
            )}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* 7. OUR FOUNDING IDEOLOGY */}
      <RevealSection topo="white" topoDelay={58} className="border-t border-[#E5E5E2] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-4 border-b border-[#E5E5E2] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                FOUNDING IDEOLOGY
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
                Our Founding Ideology
              </h2>
              <p className="mt-2 text-sm text-[#4A4A4E]">
                The four pillars that came before everything we build.
              </p>
            </div>
            <Link
              to="/vision"
              className="jm-btn group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase transition-colors hover:text-[#E05206] whitespace-nowrap shrink-0"
            >
              <span className="jm-link-underline">EXPLORE VISION</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VISION_SECTORS.map((sector) => {
              const imageProps = buildUnsplashImageProps(sector.imageBaseUrl);
              return (
                <StaggerItem key={sector.id} className="flex">
                  <Link
                    to={`/vision#${sector.id}`}
                    className="jm-card group flex h-full w-full flex-col justify-between border border-[#E5E5E2] bg-[#F6F6F4] hover:border-[#0B0B0C]"
                  >
                    <ImageReveal className="aspect-[16/10] w-full bg-[#141416]">
                      <img
                        src={imageProps.src}
                        srcSet={imageProps.srcSet}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        alt={sector.alt}
                        loading="lazy"
                        decoding="async"
                        className="jm-card-media h-full w-full object-cover"
                      />
                    </ImageReveal>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#E05206] uppercase">
                        {sector.eyebrow}
                      </span>
                      <div className="mt-2 flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-semibold leading-snug text-[#0B0B0C] transition-colors group-hover:text-[#E05206]">
                          {sector.title}
                        </h3>
                        <ArrowRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5C5C60] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-[#E05206]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* 8. WHO WE ARE / HERITAGE */}
      <RevealSection topo="beige" topoDelay={75} className="border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <figure className="jm-card border border-[#E5E5E2] bg-white p-2 sm:p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141416]">
                  <ImageReveal className="h-full w-full">
                    <ParallaxFrame mode="section" maxOffset={30} className="h-full w-full">
                      <img
                        src={HERITAGE_LAGOS_PHOTO.src}
                        srcSet={HERITAGE_LAGOS_PHOTO.srcSet}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        alt={HERITAGE_LAGOS_PHOTO.alt}
                        loading="lazy"
                        decoding="async"
                        className={`block h-full w-full object-cover ${
                          HERITAGE_LAGOS_PHOTO.objectPositionClass || 'object-center'
                        }`}
                      />
                    </ParallaxFrame>
                  </ImageReveal>
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
                    aria-hidden="true"
                  />
                  <figcaption className="pointer-events-none absolute bottom-3 left-3.5 text-xs font-medium tracking-[0.06em] text-white/95 drop-shadow-xs">
                    {HERITAGE_LAGOS_PHOTO.caption}
                  </figcaption>
                </div>
              </figure>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <RevealBlock>
                <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                  WHO WE ARE &amp; HERITAGE
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
                  Generational Craftsmanship Since 1979. Relaunched as JOOPMAN in 2018.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#3A3A3E]">
                  Our operational roots begin in a family-enterprise heritage established in{' '}
                  <strong className="font-semibold text-[#0B0B0C]">1979</strong>. In{' '}
                  <strong className="font-semibold text-[#0B0B0C]">2018</strong>, the unified{' '}
                  <strong className="font-semibold text-[#0B0B0C]">JOOPMAN</strong> identity was
                  relaunched to bring construction, architecture, engineering support, and proprietary
                  digital platforms together across three markets.
                </p>
              </RevealBlock>

              <StaggerGrid className="grid grid-cols-1 gap-5 border-t border-[#DCDCDA] pt-6 sm:grid-cols-2">
                <StaggerItem>
                  <div className="jm-card h-full border border-[#E5E5E2] bg-white p-5">
                    <span className="font-mono text-2xl font-medium text-[#E05206] tabular-nums">
                      1979
                    </span>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#0B0B0C]">
                      Family-Business Heritage
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C5C60]">
                      Decades of hands-on building discipline, structural accountability, and field trust.
                    </p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="jm-card h-full border border-[#E5E5E2] bg-white p-5">
                    <span className="font-mono text-2xl font-medium text-[#E05206] tabular-nums">
                      2018
                    </span>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#0B0B0C]">
                      JOOPMAN Relaunch
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C5C60]">
                      Unified design, infrastructure delivery, and digital construction technology.
                    </p>
                  </div>
                </StaggerItem>
              </StaggerGrid>

              <RevealBlock delay={0.1}>
                <Link
                  to="/about"
                  className="jm-btn inline-flex min-h-[46px] items-center gap-2.5 bg-[#0B0B0C] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#E05206] whitespace-nowrap shrink-0"
                >
                  <span>MORE ABOUT JOOPMAN</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </RevealBlock>
            </div>
          </div>

          {/* Where We Operate — Country Positioning */}
          <div className="mt-14 border-t border-[#DCDCDA] pt-10">
            <RevealBlock className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                  THREE MARKETS
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#0B0B0C]">
                  United States, Nigeria &amp; South Africa
                </h3>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-[#4A4A4E]">
                One group, the same capabilities in every market. In each country we lead with what
                that market needs today.
              </p>
            </RevealBlock>

            <StaggerGrid className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[cms.contact.unitedStates, cms.contact.nigeria, cms.contact.southAfrica].map(
                (region) => (
                  <StaggerItem key={region.regionName} className="flex">
                    <div className="jm-card w-full border border-[#E5E5E2] bg-white p-6">
                      <h4 className="font-display text-base font-semibold text-[#0B0B0C]">
                        {region.regionName}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A4E]">
                        {region.summary}
                      </p>
                    </div>
                  </StaggerItem>
                )
              )}
            </StaggerGrid>
          </div>
        </div>
      </RevealSection>

      {/* 9. CONTACT CTA */}
      <RevealSection className="bg-[#1A1A1C] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <RevealBlock className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                CONNECT WITH JOOPMAN
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                Discuss Your Next Project.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-300">
                Connect with our teams across the United States, Nigeria and South Africa — one group with the same capabilities in every market.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.1} className="shrink-0">
              <Link
                to="/contact"
                className="jm-btn inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#E05206] px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#C24504] whitespace-nowrap shrink-0"
              >
                <span>CONTACT US</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </RevealBlock>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
