import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { BusinessCardSlideshow } from '../components/BusinessCardSlideshow';
import { NewsletterSection } from '../components/NewsletterSection';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import {
  DIGITAL_DELIVERY_SLIDES,
  JOURNAL_FALLBACK_SVG,
} from '../data/businessDivisionPhotos';

const JOURNAL_CATEGORIES = [
  'ALL',
  'Company News',
  'Project Updates',
  'Industry Insights',
  'Innovation',
  'Sustainability',
  'Community',
  'Company Announcements',
] as const;

export function JournalPage() {
  const { cms } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'ALL';

  const setSelectedCategory = (category: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!category || category === 'ALL') {
          next.delete('category');
        } else {
          next.set('category', category);
        }
        return next;
      },
      { replace: true }
    );
  };

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'ALL') return cms.journal;
    return cms.journal.filter((a) => a.category === selectedCategory);
  }, [cms.journal, selectedCategory]);

  function getAuthorName(authorId: string): string {
    return cms.authors.find((a) => a.id === authorId)?.name || 'JOOPMAN Editorial Desk';
  }

  const leadArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <>
      <SeoHead />

      {/* Header */}
      <section className="bg-[#0B0B0C] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">JOURNAL</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Company News, Project Updates &amp; Engineering Perspectives.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Original editorial commentary on construction delivery, architectural design, digital
              coordination, and sustainability, alongside JOOPMAN updates across the United States, Nigeria and South Africa.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section aria-label="Filter journal by category" className="relative isolate overflow-hidden border-b border-[#E5E5E2] bg-[#F6F6F4] py-5">
        <TopoBackgroundLayer surface="beige" delaySeconds={21} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="flex flex-wrap items-center gap-2">
            {JOURNAL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] border px-4 py-2 text-xs font-semibold tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#0B0B0C] bg-[#0B0B0C] text-white'
                      : 'border-[#D4D4D0] bg-white text-[#3A3A3E] hover:border-[#0B0B0C] hover:text-[#0B0B0C]'
                  }`}
                >
                  {cat === 'ALL' ? 'ALL STORIES' : cat.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Salience Grid */}
      <section className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={55} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          {!leadArticle ? (
            <div className="border border-[#E5E5E2] bg-[#F6F6F4] p-12 text-center">
              <h2 className="text-xl font-semibold text-[#0B0B0C]">
                No stories published in “{selectedCategory}” yet.
              </h2>
              <p className="mt-2 text-sm text-[#5C5C60]">
                Select another category or subscribe below to receive upcoming JOOPMAN dispatches.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('ALL')}
                className="jm-btn mt-6 inline-flex min-h-[42px] items-center bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504] cursor-pointer"
              >
                SHOW ALL STORIES
              </button>
            </div>
          ) : (
            <div className="space-y-14">
              {/* Tier 1: Lead Story */}
              <RevealBlock>
                <article className="jm-card border border-[#E5E5E2] bg-[#F6F6F4]">
                  <Link
                    to={`/journal/${leadArticle.slug}`}
                    className="group grid grid-cols-1 lg:grid-cols-12 lg:items-stretch"
                  >
                    <div className="overflow-hidden lg:col-span-7">
                      {leadArticle.id === 'jour-bim-drone-coordination' ? (
                        <div className="jm-card-media h-full">
                          <BusinessCardSlideshow
                            slides={DIGITAL_DELIVERY_SLIDES}
                            fallbackVisualKey="hero_architecture_build"
                            fallbackAlt={leadArticle.visualAlt}
                            divisionTitle={leadArticle.title}
                            aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            imageWidths={[800, 1600]}
                            imageQuality={85}
                          />
                        </div>
                      ) : (
                        <ArchitecturalVisual
                          visualKey={leadArticle.visualKey}
                          fallbackVisualKey={JOURNAL_FALLBACK_SVG[leadArticle.id]?.hero || 'hero_architecture_build'}
                          alt={leadArticle.visualAlt}
                          slideshowImages={leadArticle.slideshowImages}
                          aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
                          zoomOnHover
                        />
                      )}
                    </div>
                    <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5C60]">
                          <span className="font-semibold text-[#FFC400]">{leadArticle.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{leadArticle.publicationDate}</span>
                        </div>
                        <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#0B0B0C] group-hover:text-[#FFC400] sm:text-3xl">
                          {leadArticle.title}
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-[#4A4A4E] sm:text-base">
                          {leadArticle.summary}
                        </p>
                      </div>

                      <div className="mt-8 flex items-center justify-between border-t border-[#DCDCDA] pt-5">
                        <span className="text-xs text-[#5C5C60]">
                          By {getAuthorName(leadArticle.authorId)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#FFC400] whitespace-nowrap shrink-0">
                          <span className="jm-link-underline">READ MORE</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              </RevealBlock>

              {/* Tier 2: Secondary Editorial Grid */}
              {remainingArticles.length > 0 && (
                <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {remainingArticles.map((article) => (
                    <StaggerItem key={article.id} className="flex">
                      <article className="jm-card flex w-full flex-col justify-between border border-[#E5E5E2] bg-white">
                        <Link to={`/journal/${article.slug}`} className="group flex h-full flex-col">
                          {article.id === 'jour-bim-drone-coordination' ? (
                            <div className="overflow-hidden">
                              <div className="jm-card-media">
                                <BusinessCardSlideshow
                                  slides={DIGITAL_DELIVERY_SLIDES}
                                  fallbackVisualKey="hero_architecture_build"
                                  fallbackAlt={article.visualAlt}
                                  divisionTitle={article.title}
                                  aspectClassName="aspect-[16/10]"
                                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                  imageWidths={[800, 1600]}
                                  imageQuality={85}
                                />
                              </div>
                            </div>
                          ) : (
                            <ArchitecturalVisual
                              visualKey={article.visualKey}
                              fallbackVisualKey={JOURNAL_FALLBACK_SVG[article.id]?.hero || 'hero_architecture_build'}
                              alt={article.visualAlt}
                              slideshowImages={article.slideshowImages}
                              aspectClassName="aspect-[16/10]"
                              zoomOnHover
                            />
                          )}
                          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5C60]">
                                <span className="font-semibold text-[#FFC400]">
                                  {article.category}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{article.publicationDate}</span>
                              </div>
                              <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#0B0B0C] group-hover:text-[#FFC400]">
                                {article.title}
                              </h3>
                              <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                                {article.summary}
                              </p>
                            </div>

                            <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E2] pt-4">
                              <span className="text-xs text-[#5C5C60]">
                                {getAuthorName(article.authorId)}
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#FFC400] whitespace-nowrap shrink-0">
                                <span className="jm-link-underline">READ MORE</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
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
          )}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
