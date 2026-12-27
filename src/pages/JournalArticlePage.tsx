import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Share2, Check } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { BusinessCardSlideshow } from '../components/BusinessCardSlideshow';
import { NewsletterSection } from '../components/NewsletterSection';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import { NotFoundPage } from './NotFoundPage';
import { canonicalUrl } from '../lib/seo';
import {
  ImageReveal,
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  DIGITAL_DELIVERY_SLIDES,
  JOURNAL_FALLBACK_SVG,
} from '../data/businessDivisionPhotos';

export function JournalArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { cms } = useCms();
  const [copied, setCopied] = useState(false);

  const article = cms.journal.find((j) => j.slug === slug);
  if (!article) {
    return <NotFoundPage />;
  }

  const author = cms.authors.find((a) => a.id === article.authorId);
  const relatedArticles = cms.journal.filter((j) => j.id !== article.id).slice(0, 2);

  async function handleCopyShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${article?.title} — JOOPMAN Journal`,
          text: article?.summary,
          url,
        });
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore
    }
  }

  return (
    <>
      <SeoHead
        title={`${article.title} | JOOPMAN`}
        description={article.summary}
      />

      <article className="bg-white">
        {/* Article Header */}
        <header className="bg-[#0B0B0C] text-white">
          <div className="mx-auto max-w-[1100px] px-6 py-14 lg:px-12 lg:py-20">
            <RevealBlock>
              <Link
                to="/journal"
                className="jm-link-underline inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-neutral-400 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>BACK TO JOURNAL</span>
              </Link>

              <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs text-neutral-300">
                <span className="font-semibold tracking-wider text-[#FFC400]">
                  {article.category.toUpperCase()}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.publicationDate}</span>
                <span aria-hidden="true">·</span>
                <span>{author?.name || 'JOOPMAN Editorial Desk'}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
                {article.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                {article.summary}
              </p>
            </RevealBlock>
          </div>

          <div className="mx-auto max-w-[1380px]">
            {article.id === 'jour-bim-drone-coordination' ? (
              <ParallaxFrame mode="hero" maxOffset={30}>
                <BusinessCardSlideshow
                  slides={DIGITAL_DELIVERY_SLIDES}
                  fallbackVisualKey="hero_architecture_build"
                  fallbackAlt={article.visualAlt}
                  divisionTitle={article.title}
                  aspectClassName="aspect-[21/9] max-h-[560px] w-full"
                  sizes="(max-width: 1380px) 100vw, 1380px"
                  imageWidths={[800, 1600]}
                  imageQuality={85}
                />
              </ParallaxFrame>
            ) : article.slideshowImages && article.slideshowImages.length > 0 ? (
              <ParallaxFrame mode="hero" maxOffset={30}>
                <ArchitecturalVisual
                  visualKey={article.visualKey}
                  fallbackVisualKey={JOURNAL_FALLBACK_SVG[article.id]?.hero || 'hero_architecture_build'}
                  alt={article.visualAlt}
                  slideshowImages={article.slideshowImages}
                  aspectClassName="aspect-[21/9] max-h-[560px] w-full"
                />
              </ParallaxFrame>
            ) : (
              <ImageReveal>
                <ParallaxFrame mode="hero" maxOffset={30}>
                  <ArchitecturalVisual
                    visualKey={article.visualKey}
                    fallbackVisualKey={JOURNAL_FALLBACK_SVG[article.id]?.hero || 'hero_architecture_build'}
                    alt={article.visualAlt}
                    aspectClassName="aspect-[21/9] max-h-[560px] w-full"
                  />
                </ParallaxFrame>
              </ImageReveal>
            )}
          </div>
        </header>

        {/* Article Body */}
        <div className="relative isolate overflow-hidden bg-white">
          <TopoBackgroundLayer surface="white" delaySeconds={13} />
          <div className="relative z-10 mx-auto max-w-[1100px] px-6 py-16 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Sidebar Metadata */}
            <RevealBlock className="lg:col-span-4 space-y-6">
              <div className="jm-card border border-[#E5E5E2] bg-[#F6F6F4] p-6 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#5C5C60]">Author</p>
                  <p className="mt-1 text-sm font-semibold text-[#0B0B0C]">
                    {author?.name || 'JOOPMAN Editorial Desk'}
                  </p>
                  {author?.role && <p className="text-xs text-[#5C5C60]">{author.role}</p>}
                </div>

                <div className="border-t border-[#E5E5E2] pt-4">
                  <p className="text-xs font-medium text-[#5C5C60]">Published</p>
                  <p className="mt-1 text-sm font-medium text-[#0B0B0C]">
                    {article.publicationDate}
                  </p>
                </div>

                <div className="border-t border-[#E5E5E2] pt-4 space-y-2.5">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#0B0B0C]">
                    SHARE ARTICLE
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyShare}
                      className="jm-btn inline-flex min-h-[38px] items-center gap-1.5 border border-[#0B0B0C] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#0B0B0C] transition-colors hover:bg-[#0B0B0C] hover:text-white cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>SHARE / COPY LINK</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(
                        article.title
                      )}&body=${encodeURIComponent(
                        `${article.title}\n\n${article.summary}\n\n${canonicalUrl(`/journal/${article.slug}`)}`
                      )}`}
                      className="jm-btn inline-flex min-h-[38px] items-center border border-[#D4D4D0] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#3A3A3E] hover:border-[#0B0B0C] hover:text-[#0B0B0C]"
                    >
                      EMAIL
                    </a>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Reading Column */}
            <div className="lg:col-span-8 max-w-[68ch] space-y-7">
              <RevealBlock delay={0.08} className="space-y-7">
                {article.bodyParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`text-base leading-[1.8] text-[#262629] sm:text-[17px] ${
                      idx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#0B0B0C]'
                        : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}

                {/* Editorial Pull Quote */}
                {article.pullQuote && (
                  <blockquote className="my-10 border-t border-b border-[#D4D4D0] py-8">
                    <p className="font-display text-xl font-medium italic leading-relaxed text-[#0B0B0C] sm:text-2xl">
                      “{article.pullQuote}”
                    </p>
                  </blockquote>
                )}
              </RevealBlock>

              {/* Supporting Graphic */}
              {article.supportingVisualKey && (
                <figure className="jm-card my-10 border border-[#E5E5E2] bg-[#F6F6F4]">
                  <ImageReveal>
                    <ArchitecturalVisual
                      visualKey={article.supportingVisualKey}
                      fallbackVisualKey={JOURNAL_FALLBACK_SVG[article.id]?.supporting || 'hero_architecture_build'}
                      alt={article.supportingVisualAlt}
                      aspectClassName="aspect-[16/10]"
                    />
                  </ImageReveal>
                  {article.supportingVisualCaption && (
                    <figcaption className="p-4 text-xs leading-relaxed text-[#5C5C60]">
                      {article.supportingVisualCaption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </div>
          </div>
        </div>
      </article>

      {/* Related Stories */}
      {relatedArticles.length > 0 && (
        <section className="relative isolate overflow-hidden border-t border-[#E5E5E2] bg-[#F6F6F4] py-20">
          <TopoBackgroundLayer surface="beige" delaySeconds={49} />
          <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
            <RevealBlock className="flex items-center justify-between border-b border-[#DCDCDA] pb-6">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0B0B0C]">
                Related Journal Stories
              </h2>
              <Link
                to="/journal"
                className="jm-link-underline inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] hover:text-[#FFC400]"
              >
                <span>ALL STORIES</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </RevealBlock>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedArticles.map((rel) => (
                <StaggerItem key={rel.id} className="flex">
                  <article className="jm-card w-full border border-[#E5E5E2] bg-white">
                    <Link to={`/journal/${rel.slug}`} className="group flex h-full flex-col">
                      {rel.id === 'jour-bim-drone-coordination' ? (
                        <div className="overflow-hidden">
                          <div className="jm-card-media">
                            <BusinessCardSlideshow
                              slides={DIGITAL_DELIVERY_SLIDES}
                              fallbackVisualKey="hero_architecture_build"
                              fallbackAlt={rel.visualAlt}
                              divisionTitle={rel.title}
                              aspectClassName="aspect-[16/9]"
                              sizes="(max-width: 768px) 100vw, 50vw"
                              imageWidths={[800, 1600]}
                              imageQuality={85}
                            />
                          </div>
                        </div>
                      ) : (
                        <ArchitecturalVisual
                          visualKey={rel.visualKey}
                          fallbackVisualKey={JOURNAL_FALLBACK_SVG[rel.id]?.hero || 'hero_architecture_build'}
                          alt={rel.visualAlt}
                          aspectClassName="aspect-[16/9]"
                          zoomOnHover
                        />
                      )}
                      <div className="p-6 sm:p-7">
                        <p className="text-xs text-[#5C5C60]">
                          <span className="font-semibold text-[#FFC400]">{rel.category}</span> ·{' '}
                          {rel.publicationDate}
                        </p>
                        <h3 className="mt-2.5 font-display text-xl font-semibold text-[#0B0B0C] group-hover:text-[#FFC400]">
                          {rel.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#4A4A4E]">{rel.summary}</p>
                      </div>
                    </Link>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      <NewsletterSection />
    </>
  );
}
