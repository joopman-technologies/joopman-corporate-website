import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, LayoutGrid, List, RotateCcw } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { ArchitecturalVisual } from '../components/ArchitecturalVisual';
import { NewsletterSection } from '../components/NewsletterSection';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

export function ProjectsPage() {
  const { cms } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get('q') || '';
  const selectedCountry = searchParams.get('country') || 'ALL';
  const selectedSector = searchParams.get('sector') || 'ALL';
  const selectedBusiness = searchParams.get('business') || 'ALL';
  const viewMode: 'grid' | 'list' = searchParams.get('view') === 'list' ? 'list' : 'grid';

  const updateFilterParam = (key: string, value: string, defaultValue: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!value || value === defaultValue) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: true }
    );
  };

  const setSearchQuery = (val: string) => updateFilterParam('q', val, '');
  const setSelectedCountry = (val: string) => updateFilterParam('country', val, 'ALL');
  const setSelectedSector = (val: string) => updateFilterParam('sector', val, 'ALL');
  const setSelectedBusiness = (val: string) => updateFilterParam('business', val, 'ALL');
  const setViewMode = (mode: 'grid' | 'list') => updateFilterParam('view', mode, 'grid');

  const countries = useMemo(() => {
    const unique = new Set<string>([
      ...(cms.projectCategories?.countries || ['United States', 'Nigeria', 'South Africa']),
      ...cms.projects.map((p) => p.country),
    ]);
    return Array.from(unique);
  }, [cms.projectCategories, cms.projects]);

  const sectors = useMemo(() => {
    const unique = new Set<string>(cms.projects.map((p) => p.sector));
    return Array.from(unique);
  }, [cms.projects]);

  const businessDivisions = useMemo(() => {
    const unique = new Set<string>(cms.projects.map((p) => p.businessDivision));
    return Array.from(unique);
  }, [cms.projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return cms.projects.filter((project) => {
      if (selectedCountry !== 'ALL' && project.country !== selectedCountry) return false;
      if (selectedSector !== 'ALL' && project.sector !== selectedSector) return false;
      if (selectedBusiness !== 'ALL' && project.businessDivision !== selectedBusiness) return false;
      if (q) {
        const text = `${project.title} ${project.location} ${project.sector} ${project.businessDivision} ${project.shortDescription}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [cms.projects, searchQuery, selectedCountry, selectedSector, selectedBusiness]);

  const showFilterControls = cms.projects.length >= 6;
  const effectiveViewMode = showFilterControls ? viewMode : 'grid';

  const hasActiveFilters =
    showFilterControls &&
    (searchQuery.trim() !== '' ||
      selectedCountry !== 'ALL' ||
      selectedSector !== 'ALL' ||
      selectedBusiness !== 'ALL');

  function resetFilters() {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('q');
        next.delete('country');
        next.delete('sector');
        next.delete('business');
        return next;
      },
      { replace: true }
    );
  }

  return (
    <>
      <SeoHead />

      {/* Header Banner */}
      <section className="bg-[#0B0B0C] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">PORTFOLIO</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Selected Works &amp; Portfolio.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              {cms.projects.length > 0
                ? 'Featured hospitality, commercial, and multi-discipline works demonstrating JOOPMAN’s comprehensive planning and construction capabilities.'
                : 'Selected JOOPMAN projects will be published here once their details are verified.'}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Filter & Search Bar (hidden while there are no published projects) */}
      {cms.projects.length > 0 && (
      <section aria-label="Portfolio summary and filters" className="relative isolate overflow-hidden border-b border-[#E5E5E2] bg-[#F6F6F4] py-6 lg:py-8">
        <TopoBackgroundLayer surface="beige" delaySeconds={12} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12 space-y-5">
          {showFilterControls && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
              {/* Search Input */}
              <div className="relative lg:col-span-4">
                <label htmlFor="projects-search-input" className="sr-only">
                  Search projects by title, city, or sector
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C5C60]"
                  aria-hidden="true"
                />
                <input
                  id="projects-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search project or location..."
                  className="min-h-[44px] w-full border border-[#D4D4D0] bg-white py-2.5 pr-4 pl-10 text-sm text-[#0B0B0C] placeholder:text-[#78787E] focus:border-[#0B0B0C] focus:outline-none"
                />
              </div>

              {/* Location Filter */}
              <div className="lg:col-span-2">
                <label htmlFor="filter-country" className="sr-only">
                  Filter by location
                </label>
                <select
                  id="filter-country"
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="min-h-[44px] w-full border border-[#D4D4D0] bg-white px-3.5 py-2.5 text-sm text-[#0B0B0C] focus:border-[#0B0B0C] focus:outline-none"
                >
                  <option value="ALL">All Locations</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sector Filter */}
              <div className="lg:col-span-3">
                <label htmlFor="filter-sector" className="sr-only">
                  Filter by sector
                </label>
                <select
                  id="filter-sector"
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="min-h-[44px] w-full border border-[#D4D4D0] bg-white px-3.5 py-2.5 text-sm text-[#0B0B0C] focus:border-[#0B0B0C] focus:outline-none"
                >
                  <option value="ALL">All Sectors</option>
                  {sectors.map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>

              {/* Business Division Filter */}
              <div className="lg:col-span-3">
                <label htmlFor="filter-business" className="sr-only">
                  Filter by business division
                </label>
                <select
                  id="filter-business"
                  value={selectedBusiness}
                  onChange={(e) => setSelectedBusiness(e.target.value)}
                  className="min-h-[44px] w-full border border-[#D4D4D0] bg-white px-3.5 py-2.5 text-sm text-[#0B0B0C] focus:border-[#0B0B0C] focus:outline-none"
                >
                  <option value="ALL">All Business Divisions</option>
                  {businessDivisions.map((biz) => (
                    <option key={biz} value={biz}>
                      {biz}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-4">
              {cms.projects.length > 0 && (
              <p className="font-mono text-xs text-[#5C5C60] tabular-nums">
                {showFilterControls
                  ? `SHOWING ${filteredProjects.length} OF ${cms.projects.length} ${cms.projects.length === 1 ? 'PROJECT' : 'PROJECTS'}`
                  : `${cms.projects.length} ${cms.projects.length === 1 ? 'FEATURED PROJECT' : 'FEATURED PROJECTS'}`}
              </p>
              )}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#E05206] hover:text-[#0B0B0C] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>RESET FILTERS</span>
                </button>
              )}
            </div>

            {/* Grid / List View Switch */}
            {showFilterControls && (
              <div
                role="group"
                aria-label="Portfolio layout view"
                className="inline-flex border border-[#D4D4D0] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#0B0B0C] text-white'
                      : 'text-[#5C5C60] hover:text-[#0B0B0C]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GRID</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#0B0B0C] text-white'
                      : 'text-[#5C5C60] hover:text-[#0B0B0C]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LIST</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      )}

      {/* Portfolio Results */}
      <section className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={46} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          {cms.projects.length === 0 ? (
            <div className="border border-[#E5E5E2] bg-[#F6F6F4] p-12 text-center">
              <h2 className="text-xl font-semibold text-[#0B0B0C]">
                Project case studies are coming soon.
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5C60]">
                We publish a project here only once its details are verified. To discuss your own
                project in the meantime, contact our team.
              </p>
              <Link
                to="/contact"
                className="jm-btn mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504]"
              >
                CONTACT US
              </Link>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="border border-[#E5E5E2] bg-[#F6F6F4] p-12 text-center">
              <h2 className="text-xl font-semibold text-[#0B0B0C]">
                No projects match your current filters.
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5C60]">
                Adjust your location, sector, or business division criteria to explore the complete
                JOOPMAN project portfolio.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="jm-btn mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504] cursor-pointer"
              >
                CLEAR ALL FILTERS
              </button>
            </div>
          ) : effectiveViewMode === 'grid' ? (
            <StaggerGrid className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <StaggerItem
                  key={project.id}
                  className={`flex ${
                    index === 0 && !hasActiveFilters ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <article className="jm-card flex w-full flex-col border border-[#E5E5E2] bg-white transition-colors hover:border-[#0B0B0C]">
                    <Link to={`/projects/${project.slug}`} className="group flex h-full flex-col">
                      <ArchitecturalVisual
                        visualKey={project.visualKey}
                        alt={project.visualAlt}
                        aspectClassName={
                          index === 0 && !hasActiveFilters ? 'aspect-[16/9]' : 'aspect-[16/10]'
                        }
                        zoomOnHover
                      />
                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5C60]">
                            <span>{project.location}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.sector}</span>
                            {project.completionYear ? (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">{project.completionYear}</span>
                              </>
                            ) : null}
                          </div>

                          <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-[#0B0B0C] transition-colors group-hover:text-[#FFC400] sm:text-2xl">
                            {project.title}
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                            {project.shortDescription}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-[#E5E5E2] pt-4">
                          <span className="text-xs text-[#5C5C60]">{project.businessDivision}</span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#FFC400] whitespace-nowrap shrink-0">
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
          ) : (
            <StaggerGrid className="divide-y divide-[#E5E5E2] border-t border-b border-[#E5E5E2]">
              {filteredProjects.map((project) => (
                <StaggerItem key={project.id}>
                  <article className="py-8">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="group grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center"
                    >
                      <div className="md:col-span-4">
                        <ArchitecturalVisual
                          visualKey={project.visualKey}
                          alt={project.visualAlt}
                          aspectClassName="aspect-[16/10]"
                          zoomOnHover
                        />
                      </div>
                      <div className="md:col-span-6 space-y-2">
                        <p className="text-xs text-[#5C5C60]">
                          {project.location} · {project.sector} · {project.businessDivision}
                          {project.completionYear ? ` · ${project.completionYear}` : ''}
                        </p>
                        <h2 className="font-display text-2xl font-semibold text-[#0B0B0C] group-hover:text-[#FFC400]">
                          {project.title}
                        </h2>
                        <p className="text-sm leading-relaxed text-[#4A4A4E]">
                          {project.shortDescription}
                        </p>
                      </div>
                      <div className="md:col-span-2 md:text-right">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B0B0C] group-hover:text-[#FFC400] whitespace-nowrap shrink-0">
                          <span className="jm-link-underline">VIEW PROJECT</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
