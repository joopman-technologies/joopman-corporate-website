import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Share2, Check, X, Maximize2 } from 'lucide-react';
import { useCms, isVerifiedCmsValue } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { EvenHotelSwipeGallery } from '../components/EvenHotelSwipeGallery';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import { NotFoundPage } from './NotFoundPage';
import {
  ImageReveal,
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { cms } = useCms();

  const [copied, setCopied] = useState(false);
  const lightboxStorageKey = `joopman-project-lightbox:${slug || ''}`;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(() => {
    try {
      const raw = window.sessionStorage.getItem(lightboxStorageKey);
      if (raw !== null) {
        const parsed = Number(raw);
        if (Number.isInteger(parsed) && parsed >= 0) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return null;
  });

  useEffect(() => {
    try {
      if (lightboxIndex !== null) {
        window.sessionStorage.setItem(lightboxStorageKey, String(lightboxIndex));
      } else {
        window.sessionStorage.removeItem(lightboxStorageKey);
      }
    } catch {
      // Ignore storage write errors
    }
  }, [lightboxIndex, lightboxStorageKey]);

  const projectIndex = cms.projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? cms.projects[projectIndex] : undefined;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && lightboxIndex !== null) {
        setLightboxIndex(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = cms.projects[(projectIndex + 1) % cms.projects.length];
  const relatedProjects = cms.projects
    .filter(
      (p) =>
        p.id !== project.id &&
        (p.sector === project.sector || p.country === project.country)
    )
    .slice(0, 3);

  async function handleShare() {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${project?.title} — JOOPMAN`,
          text: project?.shortDescription,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore
    }
  }

  return (
    <>
      <SeoHead
        title={`${project.title} | JOOPMAN`}
        description={project.shortDescription}
      />

      {/* Project Hero */}
      <section className="bg-[#0B0B0C] text-white">
        <div className="mx-auto max-w-[1380px] px-6 py-14 lg:px-12 lg:py-20">
          <RevealBlock>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/projects"
                className="jm-link-underline inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-neutral-400 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>BACK TO PROJECTS</span>
              </Link>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleShare}
                  className="jm-btn inline-flex min-h-[38px] items-center gap-2 border border-neutral-700 px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-neutral-200 transition-colors hover:border-white hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>LINK COPIED</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>SHARE PROJECT</span>
                    </>
                  )}
                </button>
                <a
                  href={`mailto:?subject=${encodeURIComponent(
                    `${project.title} — JOOPMAN`
                  )}&body=${encodeURIComponent(
                    `${project.title} (${project.location})\n\n${project.shortDescription}\n\n${window.location.href}`
                  )}`}
                  className="jm-btn inline-flex min-h-[38px] items-center border border-neutral-700 px-4 py-1.5 text-xs font-semibold tracking-[0.12em] text-neutral-200 transition-colors hover:border-white hover:text-white"
                >
                  EMAIL
                </a>
              </div>
            </div>

            <p className="mt-8 text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
              {project.sector.toUpperCase()} · {project.country.toUpperCase()}
            </p>

            <h1 className="mt-3 max-w-4xl font-display text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              {project.shortDescription}
            </p>
          </RevealBlock>
        </div>

        <ImageReveal>
          <ParallaxFrame mode="hero" maxOffset={30}>
            <ArchitecturalVisual
              visualKey={project.visualKey}
              alt={project.visualAlt}
              aspectClassName="aspect-[21/9] max-h-[580px] w-full"
            />
          </ParallaxFrame>
        </ImageReveal>
      </section>

      {/* Metadata Matrix & Project Overview */}
      <section className="relative isolate overflow-hidden bg-white py-20 lg:py-28">
        <TopoBackgroundLayer surface="white" delaySeconds={18} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Project Record Specification Sheet */}
            <RevealBlock className="lg:col-span-4">
              <div className="jm-card border border-[#E5E5E2] bg-[#F6F6F4] p-7">
                <h2 className="text-xs font-semibold tracking-[0.16em] text-[#0B0B0C]">
                  PROJECT RECORD
                </h2>
                <dl className="mt-5 divide-y divide-[#E5E5E2] border-t border-[#E5E5E2] text-sm">
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-[#5C5C60]">Location</dt>
                    <dd className="mt-1 font-medium text-[#0B0B0C]">{project.location}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-[#5C5C60]">Sector</dt>
                    <dd className="mt-1 font-medium text-[#0B0B0C]">{project.sector}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-[#5C5C60]">JOOPMAN Role</dt>
                    <dd className="mt-1 font-medium text-[#0B0B0C]">{project.joopmanRole}</dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-[#5C5C60]">Lead Business Division</dt>
                    <dd className="mt-1">
                      <Link
                        to={`/businesses/${project.businessSlug}`}
                        className="jm-link-underline font-medium text-[#FFC400]"
                      >
                        {project.businessDivision}
                      </Link>
                    </dd>
                  </div>
                  {isVerifiedCmsValue(project.completionYear) && (
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-[#5C5C60]">Completion Year</dt>
                      <dd className="mt-1 font-mono text-xs text-[#3A3A3E] tabular-nums">
                        {project.completionYear}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </RevealBlock>

            {/* Project Narrative & Scope */}
            <div className="lg:col-span-8 space-y-10">
              <RevealBlock delay={0.08} className="space-y-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
                  PROJECT OVERVIEW
                </p>
                {project.overview.map((para, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#3A3A3E] sm:text-lg">
                    {para}
                  </p>
                ))}
              </RevealBlock>

              <div className="border-t border-[#E5E5E2] pt-8">
                <h2 className="text-xs font-semibold tracking-[0.16em] text-[#0B0B0C]">
                  SCOPE &amp; CAPABILITIES APPLIED
                </h2>
                <StaggerGrid className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.scopeAndCapabilities.map((item) => (
                    <StaggerItem key={item} className="flex">
                      <div className="w-full border border-[#E5E5E2] bg-[#F6F6F4] p-4 text-sm text-[#1A1A1C]">
                        {item}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>

              {project.placeholderNotice && (
                <div className="border border-[#E5E5E2] bg-[#F6F6F4] p-5 text-xs leading-relaxed text-[#5C5C60]">
                  <strong className="font-semibold text-[#1A1A1C]">Archival Data Note: </strong>
                  {project.placeholderNotice}
                </div>
              )}
            </div>
          </div>

          {/* Gallery */}
          {project.slug === 'even-hotel-miami-airport' ? (
            <EvenHotelSwipeGallery images={project.gallery} title={project.title} />
          ) : (
            project.gallery.length > 0 && (
              <div className="mt-20 border-t border-[#E5E5E2] pt-16">
                <RevealBlock>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">GALLERY</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
                    Visual Documentation
                  </h2>
                </RevealBlock>

                <StaggerGrid className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                  {project.gallery.map((item, idx) => (
                    <StaggerItem key={idx} className="flex">
                      <figure className="jm-card group w-full border border-[#E5E5E2] bg-[#F6F6F4]">
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          aria-label={`Enlarge gallery visualization ${idx + 1}: ${item.alt}`}
                          className="relative block w-full text-left cursor-pointer"
                        >
                          <ImageReveal>
                            <ArchitecturalVisual
                              visualKey={item.visualKey}
                              alt={item.alt}
                              aspectClassName="aspect-[16/10]"
                              zoomOnHover
                            />
                          </ImageReveal>
                          <span className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 bg-[#0B0B0C]/80 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white">
                            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>EXPAND</span>
                          </span>
                        </button>
                        <figcaption className="p-4 text-xs leading-relaxed text-[#5C5C60]">
                          {item.caption}
                        </figcaption>
                      </figure>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            )
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && project.gallery[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project gallery view"
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#0B0B0C]/95 p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-neutral-400 tabular-nums">
              {lightboxIndex + 1} / {project.gallery.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="inline-flex items-center gap-2 border border-neutral-700 px-4 py-2 text-xs font-semibold tracking-wider text-white hover:border-white cursor-pointer"
            >
              <span>CLOSE (ESC)</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto my-6 w-full max-w-5xl">
            <ArchitecturalVisual
              visualKey={project.gallery[lightboxIndex].visualKey}
              alt={project.gallery[lightboxIndex].alt}
              aspectClassName="aspect-[16/9]"
            />
            <p className="mt-4 text-center text-xs text-neutral-300">
              {project.gallery[lightboxIndex].caption}
            </p>
          </div>

          <div className="flex justify-center gap-4">
            {project.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + project.gallery.length) % project.gallery.length
                    )
                  }
                  className="border border-neutral-700 px-5 py-2 text-xs font-semibold tracking-wider hover:border-white cursor-pointer"
                >
                  PREVIOUS
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % project.gallery.length)}
                  className="border border-neutral-700 px-5 py-2 text-xs font-semibold tracking-wider hover:border-white cursor-pointer"
                >
                  NEXT
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="relative isolate overflow-hidden border-t border-[#E5E5E2] bg-[#F6F6F4] py-20">
          <TopoBackgroundLayer surface="beige" delaySeconds={52} />
          <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
            <RevealBlock>
              <h2 className="text-2xl font-semibold tracking-tight text-[#0B0B0C]">
                Related Projects
              </h2>
            </RevealBlock>
            <StaggerGrid className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedProjects.map((rel) => (
                <StaggerItem key={rel.id} className="flex">
                  <article className="jm-card flex w-full flex-col border border-[#E5E5E2] bg-white">
                    <Link to={`/projects/${rel.slug}`} className="group flex h-full flex-col">
                      <ArchitecturalVisual
                        visualKey={rel.visualKey}
                        alt={rel.visualAlt}
                        aspectClassName="aspect-[16/10]"
                        zoomOnHover
                      />
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-xs text-[#5C5C60]">
                            {rel.location} · {rel.sector}
                          </p>
                          <h3 className="mt-2 font-display text-lg font-semibold text-[#0B0B0C] group-hover:text-[#FFC400]">
                            {rel.title}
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
        </section>
      )}

      {/* Next Project Strip */}
      {nextProject && nextProject.id !== project.id && (
        <section className="bg-[#0B0B0C] py-16 text-white">
          <RevealBlock className="mx-auto flex max-w-[1380px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">NEXT PROJECT</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                {nextProject.title}
              </h2>
              <p className="mt-1 text-xs text-neutral-400">
                {nextProject.location} · {nextProject.sector}
              </p>
            </div>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="jm-btn inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#E05206] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504] whitespace-nowrap shrink-0"
            >
              <span>CONTINUE TO PROJECT</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealBlock>
        </section>
      )}
    </>
  );
}
